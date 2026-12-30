import { Icon } from './Icon'

type NoticeProps = { title: string; text: string; icon?: string }

export function Notice({ title, text, icon = 'shield' }: NoticeProps) {
  return <aside className="flex items-start gap-3 rounded-xl border border-[#e2d5b7] bg-[#f8f2e6] p-4"><span className="mt-0.5 text-[#78571e]"><Icon name={icon}/></span><div><h2 className="font-bold text-[#674b20]">{title}</h2><p className="mt-0.5 text-[#58482d]">{text}</p></div></aside>
}
