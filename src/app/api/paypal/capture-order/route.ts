import { NextResponse } from 'next/server'
import { captureOrder } from '../../../../lib/paypal'

async function deliverToServer(payload: {
  packId: string
  identifier: string
  amount?: number
  paypalOrderId: string
}) {
  const url = process.env.DELIVERY_WEBHOOK_URL
  if (!url) return { ok: false, error: 'No DELIVERY_WEBHOOK_URL' }
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Auth': process.env.DELIVERY_WEBHOOK_TOKEN || '' },
    body: JSON.stringify(payload)
  })
  const text = await res.text()
  return { ok: res.ok, text }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { orderId, packId, identifier } = body || {}
    if (!orderId || !packId || !identifier) {
      return NextResponse.json({ error: 'Datos inválidos' }, { status: 400 })
    }
    const capture = await captureOrder(orderId)
    const status = capture?.status
    if (status !== 'COMPLETED') {
      return NextResponse.json({ error: 'Pago no completado' }, { status: 400 })
    }
    const delivery = await deliverToServer({
      packId,
      identifier,
      amount: Number(capture?.purchase_units?.[0]?.payments?.captures?.[0]?.amount?.value ?? 0),
      paypalOrderId: orderId
    })
    if (!delivery.ok) {
      return NextResponse.json({ error: 'Entrega fallida', details: delivery }, { status: 502 })
    }
    return NextResponse.json({ message: 'Pago validado y entrega realizada.' })
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? 'Error capturando orden' }, { status: 500 })
  }
}
