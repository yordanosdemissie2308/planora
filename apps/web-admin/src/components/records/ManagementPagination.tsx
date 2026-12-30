import { iconButton } from '../../styles'
import { Icon } from '../ui/Icon'

type ManagementPaginationProps = {
  number: number
  pages: number
  filteredLength: number
  shownLength: number
  onPageChange: (page: number) => void
}

export function ManagementPagination({ number, pages, filteredLength, shownLength, onPageChange }: ManagementPaginationProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3 text-muted sm:px-5">
      <p aria-live="polite">{filteredLength ? `${(number - 1) * 5 + 1}–${(number - 1) * 5 + shownLength} of ${filteredLength} sample records` : '0 sample records'}</p>
      <div className="flex items-center gap-1">
        <button aria-label="Previous page" disabled={number === 1} className={`${iconButton} disabled:opacity-45`} onClick={() => onPageChange(number - 1)}><span className="rotate-180"><Icon name="right" size={17}/></span></button>
        <span>Page {number} of {pages}</span>
        <button aria-label="Next page" disabled={number === pages} className={`${iconButton} disabled:opacity-45`} onClick={() => onPageChange(number + 1)}><Icon name="right" size={17}/></button>
      </div>
    </div>
  )
}
