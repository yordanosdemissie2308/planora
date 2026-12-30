import { BrandMark } from '../../../components/ui/Icon'

export function Brand({ footer = false }: { footer?: boolean }) {
  return <a className={`inline-flex min-h-11 items-center gap-2.5 ${footer ? 'text-white' : 'text-forest'}`} href="#top" aria-label="Occasion home"><BrandMark /><span className="font-editorial text-[27px] font-semibold leading-none tracking-[-.05em]">Occasion<span className="text-[#ad8a48]">.</span></span></a>
}
