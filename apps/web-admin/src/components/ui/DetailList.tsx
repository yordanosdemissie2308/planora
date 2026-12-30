export function DetailList({ data }: { data: [string, string][] }) {
  return <dl className="divide-y divide-line rounded-lg border border-line bg-ivory px-3">{data.map(([label, value]) => <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-start gap-3 py-2.5"><dt className="font-semibold wrap-break-word">{label}</dt><dd className="text-right wrap-break-word text-muted">{value}</dd></div>)}</dl>
}
