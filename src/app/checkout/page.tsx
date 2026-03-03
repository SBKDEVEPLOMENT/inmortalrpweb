/* eslint-disable @next/next/no-img-element */
'use client'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js'
import { PACKS } from '../page'

export default function CheckoutPage() {
  const params = useSearchParams()
  const defaultPack = params.get('pack') ?? PACKS[0].id
  const [selectedPack, setSelectedPack] = useState(defaultPack)
  const [identifier, setIdentifier] = useState('')
  const [{ isPending }] = usePayPalScriptReducer()

  const pack = useMemo(() => PACKS.find(p => p.id === selectedPack) ?? PACKS[0], [selectedPack])

  useEffect(() => {
    setSelectedPack(defaultPack)
  }, [defaultPack])

  return (
    <main className="container py-12">
      <Link href="/" className="text-white/70 hover:text-white/90">&larr; Volver</Link>
      <h1 className="text-3xl font-bold mt-4">Checkout</h1>

      <div className="grid md:grid-cols-3 gap-8 mt-8">
        <div className="md:col-span-2 card">
          <label className="block mb-2 text-sm text-white/70">Selecciona tu pack</label>
          <div className="grid sm:grid-cols-3 gap-4">
            {PACKS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPack(p.id)}
                className={`card p-4 text-left ${selectedPack === p.id ? 'ring-2 ring-brand-500' : ''}`}
              >
                <p className="font-semibold">{p.name}</p>
                <p className="text-sm text-white/70">{p.description}</p>
                <p className="mt-2 font-bold text-brand-300">${p.price}</p>
              </button>
            ))}
          </div>

          <div className="mt-6">
            <label className="block mb-2 text-sm text-white/70">
              Identificador del jugador (Steam Hex / License)
            </label>
            <input
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500"
              placeholder="ej: steam:110000112345678"
            />
            <p className="text-xs text-white/50 mt-2">Usamos este identificador para acreditar automáticamente tu compra en el servidor.</p>
          </div>
        </div>

        <div className="card">
          <p className="font-semibold">Resumen</p>
          <div className="flex items-center justify-between mt-2">
            <span>{pack.name}</span>
            <span className="font-bold text-brand-300">${pack.price}</span>
          </div>
          <div className="mt-4">
            <PayPalButtons
              style={{ layout: 'vertical' }}
              disabled={!identifier}
              createOrder={async () => {
                const res = await fetch('/api/paypal/create-order', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    packId: pack.id,
                    amount: pack.price,
                    identifier
                  })
                })
                const data = await res.json()
                return data.id
              }}
              onApprove={async (data) => {
                const res = await fetch('/api/paypal/capture-order', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    orderId: data.orderID,
                    packId: pack.id,
                    identifier
                  })
                })
                const result = await res.json()
                alert(result.message || 'Pago completado y entrega procesada.')
              }}
            />
          </div>
          {isPending && <p className="text-white/60 text-sm mt-2">Cargando PayPal...</p>}
        </div>
      </div>
    </main>
  )
}
