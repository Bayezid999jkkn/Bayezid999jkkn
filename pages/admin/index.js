export default function Admin() {
  return (
    <div className="min-h-screen bg-[#020217] text-white">
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold">Admin Panel (Protected)</h2>
        <p className="mt-4 text-slate-400">This is a scaffolded admin UI. Admin routes are protected via Supabase Auth and role checks in production.</p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#07102a] rounded-lg">Apps Management (CRUD)</div>
          <div className="p-6 bg-[#07102a] rounded-lg">Media Manager (Uploads, CDN)</div>
          <div className="p-6 bg-[#07102a] rounded-lg">Purchases & Users</div>
        </div>
      </div>
    </div>
  )
}
