import { createHmac } from 'crypto'

const INSTAMOJO_API_BASE = 'https://www.instamojo.com/api/1.1'

export interface DonationPlan {
  value: number
  label: string
  description: string
}

export const DONATION_PLANS: DonationPlan[] = [
  { value: 10, label: '₹10', description: 'A rose petal' },
  { value: 50, label: '₹50', description: 'A rose' },
  { value: 100, label: '₹100', description: 'A bouquet' },
  { value: 500, label: '₹500', description: 'A garden' },
]

export interface CreatePaymentRequestParams {
  amount: number
  purpose: string
  redirectUrl: string
  webhookUrl: string
  buyerName?: string
  email?: string
  phone?: string
}

export interface PaymentRequestResponse {
  id: string
  longurl: string
  shorturl: string | null
  status: string
}

function getAuthHeaders(): Record<string, string> {
  const apiKey = process.env.INSTAMOJO_PRIVATE_API_KEY
  const authToken = process.env.INSTAMOJO_PRIVATE_AUTH_TOKEN

  if (!apiKey || !authToken) {
    throw new Error('Instamojo credentials not configured')
  }

  return {
    'X-Api-Key': apiKey,
    'X-Auth-Token': authToken,
    'Content-Type': 'application/x-www-form-urlencoded',
  }
}

export async function createPaymentRequest(
  params: CreatePaymentRequestParams
): Promise<PaymentRequestResponse> {
  const headers = getAuthHeaders()

  const body = new URLSearchParams({
    allow_repeated_payments: 'False',
    amount: params.amount.toFixed(2),
    purpose: params.purpose,
    redirect_url: params.redirectUrl,
    webhook: params.webhookUrl,
    send_email: 'False',
    send_sms: 'False',
  })

  if (params.buyerName) body.set('buyer_name', params.buyerName)
  if (params.email) body.set('email', params.email)
  if (params.phone) body.set('phone', params.phone)

  const response = await fetch(`${INSTAMOJO_API_BASE}/payment-requests/`, {
    method: 'POST',
    headers,
    body,
  })

  const errorText = await response.text()

  if (!response.ok) {
    let message = `Instamojo returned HTTP ${response.status}`
    try {
      const errBody = JSON.parse(errorText)
      if (errBody.message) {
        if (typeof errBody.message === 'string') {
          message = errBody.message
        } else if (typeof errBody.message === 'object') {
          const firstKey = Object.keys(errBody.message)[0]
          if (firstKey && Array.isArray(errBody.message[firstKey])) {
            message = errBody.message[firstKey][0]
          } else {
            message = JSON.stringify(errBody.message)
          }
        }
      }
    } catch {
      message = errorText || message
    }
    throw new Error(message)
  }

  const data = JSON.parse(errorText)
  const pr = data.payment_request || data

  return {
    id: pr.id,
    longurl: pr.longurl,
    shorturl: pr.shorturl || null,
    status: pr.status,
  }
}

export function verifyWebhookMac(
  data: Record<string, string>,
  providedMac: string
): boolean {
  const salt = process.env.INSTAMOJO_PRIVATE_SALT
  if (!salt) return false

  const dataCopy = { ...data }
  delete dataCopy.mac

  const sortedKeys = Object.keys(dataCopy).sort((a, b) =>
    a.toLowerCase().localeCompare(b.toLowerCase())
  )

  const message = sortedKeys.map((key) => dataCopy[key]).join('|')

  const calculatedMac = createHmac('sha1', salt)
    .update(message)
    .digest('hex')

  return calculatedMac === providedMac
}
