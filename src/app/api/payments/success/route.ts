import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const paymentStatus = searchParams.get('payment_status')
  const paymentId = searchParams.get('payment_id')
  const paymentRequestId = searchParams.get('payment_request_id')

  if (paymentStatus === 'Credit') {
    return NextResponse.redirect(
      new URL(`/support?payment=success&payment_id=${paymentId || ''}`, req.url),
      302
    )
  }

  if (paymentStatus === 'Failed') {
    return NextResponse.redirect(
      new URL(`/support?payment=failed`, req.url),
      302
    )
  }

  return NextResponse.redirect(
    new URL(`/support?payment=pending&payment_request_id=${paymentRequestId || ''}`, req.url),
    302
  )
}
