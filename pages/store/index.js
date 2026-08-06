import Link from 'next/link'
import apps from '../../data/apps.json'

export default function Store() {
  return (
    <div className="min-h-screen bg-[#070816] text-white">
      <header className="container mx-auto px-6 py-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold">ApexHub Store</h2>
        <nav className="space-x-4">
          <Link href="/"><a className="text-slate-300">Home</a></Link>
          <Link href="/profile"><a className="text-slate-300">Profile</a></Link>
        </nav>
      </header>
      <main className="container mx-auto px-6 py-10">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {apps.map((app) => (
            <article key={app.id} className="bg-gradient-to-br from-[#0b1020] to-[#0b0b12] p-4 rounded-2xl shadow-premium-soft hover:scale-[1.02] transition-transform">
              <img src={app.image} alt={app.title} className="w-full h-48 object-cover rounded-lg" />
              <div className="mt-3 flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{app.title}</h3>
                  <p className="text-sm text-slate-400">{app.subtitle}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-300">{app.price}</p>
                  <Link href={`/app/${app.id}`}><a className="mt-2 inline-block text-xs text-indigo-300">Details →</a></Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}
