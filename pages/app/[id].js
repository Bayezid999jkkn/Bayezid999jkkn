import { useRouter } from 'next/router'
import apps from '../../data/apps.json'

export default function AppDetails() {
  const router = useRouter()
  const { id } = router.query
  const app = apps.find((a) => String(a.id) === String(id))

  if (!app) return <div className="p-8">Loading...</div>

  return (
    <div className="min-h-screen bg-[#04050a] text-white">
      <header className="container mx-auto px-6 py-6">
        <h2 className="text-2xl font-semibold">{app.title}</h2>
      </header>
      <main className="container mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <img src={app.image} alt={app.title} className="w-full rounded-2xl shadow-premium-soft" />
          <section className="mt-6 bg-[#0b0b10] p-5 rounded-lg">
            <h3 className="text-xl font-semibold">About</h3>
            <p className="mt-2 text-slate-300">{app.description}</p>
          </section>
        </div>
        <aside className="p-5 bg-[#071027] rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Price</p>
              <p className="text-xl font-bold">{app.price}</p>
            </div>
          </div>
          <div className="mt-6">
            <button className="w-full py-3 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6]">Buy & Download</button>
          </div>
        </aside>
      </main>
    </div>
  )
}
