export default function StatCard({ icon, label, value }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
      <div className="mb-3 inline-flex rounded-2xl bg-white/10 p-3">{icon}</div>
      <p className="text-sm text-slate-300">{label}</p>
      <h3 className="mt-1 text-xl font-bold text-white">{value}</h3>
    </div>
  );
}