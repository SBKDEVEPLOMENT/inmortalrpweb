import { NextResponse } from 'next/server'
import { createOrder } from '../../../../lib/paypal'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { amount, packId, identifier } = body || {}
    if (!amount || !packId || !identifier) {
      return NextResponse.json({ error: 'Datos inválidos' }, { status: 400 })
    }
    const order = await createOrder(amount, `Compra ${packId} para ${identifier}`)
    return NextResponse.json(order)
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? 'Error creando orden' }, { status: 500 })
  }
}
