import { lifecycle } from '../../data/enterprise'
import { box, h2 } from '../../styles'

export function VerificationLifecycle() {
  return (
    <section className={`${box} p-4 sm:p-5`}>
      <h2 className={h2}>Organizer verification lifecycle</h2>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {lifecycle.map(([title, text], i) => (
          <li key={title} className="rounded-lg border border-line p-3">
            <span className="mb-2 grid size-7 place-items-center rounded-full bg-[#eaf0eb] font-bold text-forest">{i + 1}</span>
            <strong>{title}</strong><p className="mt-1 text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
