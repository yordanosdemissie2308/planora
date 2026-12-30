import { box, h2, secondary } from '../../styles'
import type { Go } from '../../types'
import { Icon } from '../../components/ui/Icon'

export function SignInPreviewPage({ go }: { go: Go }) {
  return (
    <section className={`${box} mx-auto grid max-w-3xl gap-5 p-5 sm:grid-cols-2 sm:p-7`}>
      <div className="rounded-xl bg-forest p-5 text-white"><p className="font-semibold text-[#efd49d]">PLANORA · SECURE WORKSPACE</p><h2 className="mt-5 font-display text-3xl">Super Admin access</h2><p className="mt-3 text-[#e1ebe5]">Your Vision. Our Planning. Your Moment.</p></div>
      <div className="self-center"><h2 className={h2}>Sign-in preview</h2><p className="mt-2 text-muted">A production sign-in would use Planora’s approved authentication and MFA. No identity provider is connected, and this screen does not accept credentials.</p><button onClick={() => go('overview')} className={`${secondary} mt-4`}>Return to dashboard preview <Icon name="arrow" size={16}/></button></div>
    </section>
  )
}
