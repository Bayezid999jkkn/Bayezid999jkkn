import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#020617] text-white">
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.6}} className="text-5xl font-extrabold tracking-tight">
            ApexHub — Premium App Store
          </motion.h1>
          <p className="mt-6 text-lg text-slate-300">High fidelity storefront to browse, preview and securely get premium APKs — polished UI, premium graphics and sound.</p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/store"><a className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] shadow-premium-soft">Enter Store</a></Link>
            <Link href="/admin"><a className="px-6 py-3 rounded-lg border border-slate-700">Admin</a></Link>
          </div>
        </div>
      </section>
    </main>
  )
}
