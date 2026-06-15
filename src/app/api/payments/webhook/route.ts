import { NextRequest, NextResponse } from 'next/server'
import { verifyWebhookMac } from '@/lib/instamojo'

export async function POST(req: NextRequest) {
  try {
    const text = await req.text()
    const params = new URLSearchParams(text)
    const data: Record<string, string> = {}
    for (const [key, val] of params.entries()) {
      data[key] = val
    }

    const providedMac = data.mac
    if (!providedMac || !verifyWebhookMac(data, providedMac)) {
      return NextResponse.json({ success: false, error: 'MAC mismatch' }, { status: 200 })
    }

    const status = data.status
    const paymentId = data.payment_id
    const paymentRequestId = data.payment_request_id
    const amount = data.amount
    const buyerName = data.buyer_name
    const buyerEmail = data.buyer_email
    const purpose = data.purpose

    if (status === 'Credit') {
      console.log('[PAYMENT] Completed:', {
        paymentId,
        paymentRequestId,
        amount,
        buyerName,
        buyerEmail,
        purpose,
      })
    } else if (status === 'Failed') {
      console.log('[PAYMENT] Failed:', {
        paymentId,
        paymentRequestId,
        amount,
        buyerName,
        buyerEmail,
        purpose,
      })
    } else {
      console.log('[PAYMENT] Pending:', {
        paymentId,
        paymentRequestId,
        status,
        purpose,
      })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[PAYMENT] Webhook error:', err)
    return NextResponse.json({ success: false }, { status: 200 })
  }
}
