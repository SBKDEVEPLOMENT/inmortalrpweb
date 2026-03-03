import Link from 'next/link'

export default function Home() {
  return (
    <main>
      <header className="container py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-brand-500 shadow-glow" />
          <span className="text-xl font-bold">Inmortal Shop</span>
        </div>
        <nav className="flex items-center gap-6">
          <Link href="#packs" className="hover:text-brand-300">Packs</Link>
          <Link href="/checkout" className="btn btn-primary">Comprar</Link>
        </nav>
      </header>

      <section className="container py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Monetiza tu servidor FiveM con estilo
          </h1>
          <p className="mt-6 text-white/80 text-lg">
            Vende monedas y membresías VIP con pagos por PayPal y entrega automática al servidor.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href="/checkout" className="btn btn-primary">Empieza a comprar</Link>
            <a href="#packs" className="btn glass border-white/20">Ver packs</a>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-4">
            <div className="card">
              <p className="font-semibold">Entrega automática</p>
              <p className="text-sm text-white/70 mt-2">Los ítems se acreditan al instante tras el pago.</p>
            </div>
            <div className="card">
              <p className="font-semibold">Seguro y confiable</p>
              <p className="text-sm text-white/70 mt-2">Validación de pagos con la API oficial de PayPal.</p>
            </div>
            <div className="card">
              <p className="font-semibold">Diseño profesional</p>
              <p className="text-sm text-white/70 mt-2">Interfaz elegante optimizada para Vercel.</p>
            </div>
          </div>
        </div>
        <div className="glass rounded-2xl p-6 border-white/10">
          <div className="h-[420px] rounded-xl bg-gradient-to-br from-brand-500/30 to-brand-700/30 border border-white/10" />
        </div>
      </section>

      <section id="packs" className="container py-16">
        <h2 className="text-3xl font-bold">Packs populares</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PACKS.map((p) => (
            <div key={p.id} className="card">
              <div className="flex items-center justify-between">
                <p className="text-xl font-semibold">{p.name}</p>
                <p className="text-brand-300 font-bold">${p.price}</p>
              </div>
              <p className="text-white/70 mt-2">{p.description}</p>
              <Link
                href={`/checkout?pack=${p.id}`}
                className="btn btn-primary mt-4 w-full"
              >
                Comprar
              </Link>
            </div>
          ))}
        </div>
      </section>

      <footer className="container py-10 text-white/60">
        © {new Date().getFullYear()} Inmortal Shop. Todos los derechos reservados.
      </footer>
    </main>
  )
}

export const PACKS = [
  { id: 'coins-1000', name: 'Monedas x 1000', price: 5, description: 'Ideal para empezar' },
  { id: 'coins-5000', name: 'Monedas x 5000', price: 20, description: 'Mejor relación precio' },
  { id: 'vip-30', name: 'VIP 30 días', price: 15, description: 'Beneficios exclusivos' },
]
