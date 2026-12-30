export function Status({ value }: { value: string }) {
  const c = ['Active', 'Completed', 'Verified', 'Published', 'Confirmed', 'Available', 'Approve', 'Successful'].includes(value) ? 'bg-[#e8f0e9] text-[#285844]' : ['Pending', 'Upcoming', 'Consent required', 'Invited', 'Requires review', 'Manual review required', 'Under review'].includes(value) ? 'bg-[#f7efd9] text-[#765522]' : ['Open', 'Suspended', 'Failed', 'Integration unavailable'].includes(value) ? 'bg-[#f8ebe6] text-[#8c4639]' : 'bg-[#f0efe9] text-muted'
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${c}`}><span className="size-1.5 rounded-full bg-current" />{value}</span>
}
