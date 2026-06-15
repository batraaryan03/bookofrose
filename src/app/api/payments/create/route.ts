import { NextRequest, NextResponse } from 'next/server'
import { createPaymentRequest, DONATION_PLANS } from '@/lib/instamojo'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://bookofrose.100xsystems.dev'

export async function POST(req: NextRequest) {
  try {
    const { amount, name, email, phone } = await req.json()

    if (!amount || typeof amount !== 'number' || amount < 10) {
      return NextResponse.json(
        { error: 'Invalid amount. Minimum donation is ₹10.' },
        { status: 400 }
      )
    }

    const plan = DONATION_PLANS.find((p) => p.value === amount)
    const purpose = `Book of Rose — ${plan ? plan.description : 'Donation'}`

    const result = await createPaymentRequest({
      amount,
      purpose,
      redirectUrl: `${SITE_URL}/api/payments/success`,
      webhookUrl: `${SITE_URL}/api/payments/webhook`,
      buyerName: name || undefined,
      email: email || undefined,
      phone: phone || undefined,
    })

    return NextResponse.json({
      longurl: result.longurl,
      paymentRequestId: result.id,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create payment'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
