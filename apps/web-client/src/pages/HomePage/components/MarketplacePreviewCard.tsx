import { Button } from '../../../components/ui/Button'

export function MarketplacePreviewCard({ onClearSearch }: { onClearSearch: () => void }) {
  return <div className="mt-4 rounded-xl bg-white p-6"><p className="mb-3 text-muted">No sample profiles match those details. Try a different location, date, or guest count.</p><Button tone="outline" onClick={onClearSearch}>Clear Filters</Button></div>
}
