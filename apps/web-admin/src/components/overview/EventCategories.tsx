import { card, titleClass } from '../../styles'

export function EventCategories() {
  return (
    <section className={`${card} p-4 sm:p-5`}>
      <h2 className={titleClass}>Event categories</h2>
      <p className="mt-1 text-muted">Share of sample listings.</p>
      <div className="mt-3 space-y-2">
        {[['Weddings', 44], ['Corporate', 32], ['Private celebrations', 24]].map(([label, amount]) => (
          <div key={label}>
            <div className="mb-1 flex justify-between gap-2 font-medium"><span>{label}</span><span>{amount}%</span></div>
            <div className="h-1.5 rounded-full bg-[#eeece3]"><div className="h-full rounded-full bg-[#386755]" style={{ width: `${amount}%` }}/></div>
          </div>
        ))}
      </div>
    </section>
  )
}
