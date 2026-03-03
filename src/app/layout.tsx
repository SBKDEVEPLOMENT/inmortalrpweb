import './globals.css'
import type { Metadata } from 'next'
import { PayPalScriptProvider } from '@paypal/react-paypal-js'

export const metadata: Metadata = {
  title: 'Inmortal Shop | FiveM',
  description: 'Compra monedas y VIP para tu servidor FiveM. Entrega automática y segura.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const initialOptions = {
    clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '',
    currency: 'USD',
    intent: 'capture'
  }

  return (
    <html lang="es">
      <body>
        <PayPalScriptProvider options={initialOptions}>
          {children}
        </PayPalScriptProvider>
      </body>
    </html>
  )
}
