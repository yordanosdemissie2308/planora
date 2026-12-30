import { usePublicPreview } from '../../../app/providers/PublicPreviewProvider'
import { SearchBar } from '../../../components/common/SearchBar'
import { wrap } from '../../../lib/styles'

export function HeroSearchForm() {
  const { query, setQuery, submitSearch } = usePublicPreview()
  return <div className={`${wrap} relative z-10 -mt-10 sm:-mt-14`}>
    <SearchBar query={query} onChange={setQuery} onSubmit={submitSearch} />
  </div>
}
