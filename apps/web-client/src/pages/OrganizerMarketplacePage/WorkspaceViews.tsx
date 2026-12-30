import { useState } from 'react'
import type { Dispatch, FormEvent, SetStateAction } from 'react'
import {
  Badge, Button, Empty, Eyebrow, Icon, Input, Photo, Select, eventImage, field, panel,
} from './OrganizerMarketplacePage'
import {
  availabilityKey, availableOn, cities, dateKey, money, newApplication, packages, services,
} from './marketplace'
import type {
  Application, Booking, BookingDetails, Organizer,
  
} from './marketplace'

export type ChatMessage = {
  from: 'client' | 'organizer'
  text: string
  at: string
}

export type Chat = {
  key: string
  id: number
  ref: string
  messages: ChatMessage[]
  blocked: boolean
}

export type Report = {
  id: number
  subject: string
  reason: string
  status: string
}

type ProfileProps = {
  o: Organizer
  availability: Record<string, boolean>
  reviewHidden: boolean
  save: () => void
  saved: boolean
  book: (initial?: Partial<BookingDetails>) => void
  message: () => void
  report: () => void
  notify: (value: string) => void
}

const sampleReviews = [
  { name: 'Elena R.', event: 'Private celebration', text: 'Every detail felt calm, personal, and beautifully timed. Our guests are still talking about the dinner.', rating: '5.0' },
  { name: 'Marcus T.', event: 'Weekend wedding', text: 'Clear communication from the first brief to the final toast. The team handled every change with grace.', rating: '5.0' },
  { name: 'Sofia L.', event: 'Milestone dinner', text: 'Thoughtful styling and a genuinely warm team. Planning from another city felt effortless.', rating: '4.8' },
]

function timeLabel(): string {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

function shortDate(date: string): string {
  if (!date) return 'Date to be agreed'
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function Profile({ o, availability, reviewHidden, save, saved, book, message, report, notify }: ProfileProps) {
  const gallery = [eventImage(o.image), ...o.media.filter(src => src !== eventImage(o.image))]
  const [selectedPhoto, setSelectedPhoto] = useState(gallery[0])
  const [checkDate, setCheckDate] = useState(dateKey(21))
  const dateOpen = availableOn(o, checkDate, availability)

  return <div className="grid gap-6">
    <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start">
      <div>
        <Photo key={selectedPhoto} src={selectedPhoto} alt={`${o.name} portfolio`} className="h-64 w-full rounded-2xl sm:h-96" eager/>
        <div className="mt-3 flex flex-wrap gap-2">{gallery.map((src, index) => <button key={src} type="button" aria-label={`View portfolio photo ${index + 1}`} aria-pressed={selectedPhoto === src} onClick={() => setSelectedPhoto(src)} className={`size-20 overflow-hidden rounded-xl border-2 ${selectedPhoto === src ? 'border-forest' : 'border-transparent opacity-80'}`}><img src={src} alt="" className="h-full w-full object-cover" onError={e => { e.currentTarget.style.display = 'none' }}/></button>)}</div>
      </div>
      <div className={panel}>
        <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-muted">{o.type}<Badge>{o.city}</Badge>{o.verified && <Badge><Icon name="shield" size={13}/> Verified</Badge>}</div>
        <h2 className="mt-3 font-display text-4xl leading-tight text-forest">{o.name}</h2>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted"><span className="flex items-center gap-1"><span className="text-[#94651d]"><Icon name="star" fill size={15}/></span><strong className="text-ink">{o.rate.toFixed(1)}</strong> ({o.reviews} reviews)</span><span>{o.years} years experience</span><span>{o.events} events</span></p>
        <p className="mt-4 leading-relaxed text-muted">{o.description}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-line py-4"><div><span className="block text-xs font-bold tracking-wider text-muted uppercase">Starting investment</span><strong className="font-display text-3xl text-forest">{o.price ? `From ${money(o.price)}` : money(o.price)}</strong></div><div className="text-sm"><span className={`mr-2 inline-block size-2 rounded-full ${o.available ? 'bg-[#438156]' : 'bg-[#a5753f]'}`}/>{o.available ? 'Open dates on most weekdays' : 'Limited dates · weekends mainly'}<span className="block text-xs text-muted">Up to {o.capacity} guests</span></div></div>
        <div className="mt-5 grid gap-2 sm:grid-cols-2"><Button onClick={() => book()}>Request booking</Button><Button variant="outline" onClick={message}><Icon name="chat" size={16}/> Send message</Button><Button variant={saved ? 'primary' : 'outline'} onClick={() => { save(); notify(saved ? 'Removed from saved organizers.' : 'Saved to your favorites in this tab.') }}><Icon name="heart" size={16} fill={saved}/> {saved ? 'Saved' : 'Save organizer'}</Button><Button variant="plain" onClick={report}>Report profile</Button></div>
      </div>
    </section>

    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <div className="grid gap-6">
        <section className={panel}><div className="text-[#6b5533]"><Eyebrow>Expertise</Eyebrow></div><h3 className="mt-2 font-display text-2xl text-forest">Services & event types</h3><div className="mt-4 grid gap-4 sm:grid-cols-2"><div><h4 className="text-sm font-bold text-forest">Services offered</h4><div className="mt-2 flex flex-wrap gap-2">{o.offers.map(item => <Badge key={item}>{item}</Badge>)}</div></div><div><h4 className="text-sm font-bold text-forest">Best suited for</h4><div className="mt-2 flex flex-wrap gap-2">{o.cats.map(item => <Badge key={item}>{item}</Badge>)}</div></div></div><p className="mt-4 text-sm text-muted"><strong className="text-ink">Languages:</strong> {o.languages.join(', ')} <span className="mx-2">·</span> <strong className="text-ink">Settings:</strong> {o.setting}</p></section>

        {(o.hasPackages || o.customPackage) && <section className={panel}><div className="text-[#6b5533]"><Eyebrow>Packages</Eyebrow></div><h3 className="mt-2 font-display text-2xl text-forest">Ways to work together</h3><div className="mt-4 grid gap-4 md:grid-cols-3">{o.hasPackages && packages.map(pkg => <article key={pkg.name} className="flex flex-col rounded-xl border border-line bg-ivory p-4"><h4 className="font-display text-xl text-forest">{pkg.name}</h4><p className="mt-1 text-lg font-bold text-forest">{money(pkg.price)}</p><p className="mt-2 text-sm text-muted">{pkg.tagline}</p><ul className="mt-3 grid flex-1 content-start gap-2 text-sm text-muted">{pkg.features.map(feature => <li key={feature} className="flex gap-2"><Icon name="check" size={15}/>{feature}</li>)}</ul><div className="mt-4"><Button variant="outline" onClick={() => book({ package: pkg.name, budget: String(pkg.price) })}>Choose {pkg.name}</Button></div></article>)}{o.customPackage && <article className="flex flex-col rounded-xl border border-line bg-ivory p-4 md:col-span-1"><h4 className="font-display text-xl text-forest">Custom package</h4><p className="mt-2 text-sm text-muted">{o.customPackage} tailored around your brief and guest count.</p><div className="mt-auto pt-4"><Button variant="outline" onClick={() => book({ package: o.customPackage })}>Ask about this package</Button></div></article>}</div></section>}

        <section className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-2"><div><div className="text-[#6b5533]"><Eyebrow>Kind words</Eyebrow></div><h3 className="mt-2 font-display text-2xl text-forest">Client reviews</h3></div><Badge>{o.rate.toFixed(1)} average · sample reviews</Badge></div>
          {reviewHidden ? <p className="mt-4 rounded-lg bg-ivory p-4 text-sm text-muted">Reviews are currently hidden by the marketplace moderation preview.</p> : <div className="mt-4 grid gap-3 md:grid-cols-3">{sampleReviews.map(review => <article key={review.name} className="rounded-xl border border-line p-4"><div className="flex items-center justify-between text-sm"><strong className="text-forest">{review.name}</strong><span className="flex items-center gap-1 font-bold"><Icon name="star" size={13} fill/> {review.rating}</span></div><p className="mt-1 text-xs text-muted">{review.event}</p><p className="mt-3 text-sm leading-relaxed text-muted">{review.text}</p></article>)}</div>}
          <p className="mt-4 text-xs text-muted">Illustrative reviews for prototype preview only.</p>
        </section>
      </div>

      <aside className={`${panel} lg:sticky lg:top-24`}>
        <h3 className="font-display text-2xl text-forest">Check a date</h3>
        <p className="mt-1 text-sm text-muted">Sample availability for {o.name}. Final dates are confirmed by the organizer.</p>
        <div className="mt-4"><Input label="Event date" type="date" min={dateKey()} value={checkDate} onChange={setCheckDate}/></div>
        <p className="mt-3 rounded-lg bg-ivory p-3 text-sm font-semibold text-forest">{checkDate ? (dateOpen ? `Looks open on ${shortDate(checkDate)}` : `Limited availability on ${shortDate(checkDate)}`) : 'Choose a date to check'}</p>
        <div className="mt-4"><Button onClick={() => book({ date: checkDate })}>Request this date</Button></div>
      </aside>
    </div>
  </div>
}

type BookingFormProps = {
  organizer: Organizer
  initial: Partial<BookingDetails>
  categories: string[]
  availability: Record<string, boolean>
  submit: (data: BookingDetails) => void
}

export function BookingForm({ organizer, initial, categories, availability, submit }: BookingFormProps) {
  const [form, setForm] = useState<BookingDetails>(() => ({
    ...bookingDefaultsFor(organizer),
    ...initial,
  }))
  const serviceOptions = [...new Set([...organizer.offers, ...(form.service ? [form.service] : []), ...services.slice(0, 2)])]
  const packageOptions = [...new Set(packages.map(pkg => pkg.name).concat(organizer.customPackage ? [organizer.customPackage] : []).concat(form.package ? [form.package] : []))]
  const dateOpen = !form.date || availableOn(organizer, form.date, availability)

  function bookingDefaultsFor(o: Organizer): BookingDetails {
    return { name: '', email: '', date: '', guests: '', location: o.city, category: o.cats[0] || '', service: o.offers[0] || '', package: '', budget: o.price ? String(o.price) : '', notes: '' }
  }

  function submitForm(event: FormEvent) {
    event.preventDefault()
    submit(form)
  }

  return <form onSubmit={submitForm} className="grid gap-5">
    <div className="rounded-xl border border-line bg-white p-4 text-sm"><strong className="text-forest">{organizer.name}</strong><p className="mt-1 text-muted">Prototype inquiry · saved only in this browser tab. Nothing is sent to a real organizer.</p></div>
    <div className="grid gap-4 sm:grid-cols-2">
      <Input label="Your name" required value={form.name} onChange={name => setForm({ ...form, name })} placeholder="Full name"/>
      <Input label="Email address" type="email" required value={form.email} onChange={email => setForm({ ...form, email })} placeholder="you@example.com"/>
      <Input label="Event date" type="date" min={dateKey()} required value={form.date} onChange={date => setForm({ ...form, date })}/>
      <Input label="Estimated guests" type="number" min="1" required value={form.guests} onChange={guests => setForm({ ...form, guests })}/>
      <Select label="Event type" value={form.category} options={categories} placeholder="Choose an event type" onChange={category => setForm({ ...form, category })}/>
      <Input label="Event city or venue" value={form.location} onChange={location => setForm({ ...form, location })} placeholder="City or venue"/>
      <Select label="Service needed" value={form.service} options={serviceOptions} placeholder="Choose a service" onChange={service => setForm({ ...form, service })}/>
      <Select label="Package preference" value={form.package} options={packageOptions} placeholder="Flexible / custom quote" onChange={pkg => setForm({ ...form, package: pkg })}/>
      <Input label="Estimated budget" type="number" min="0" value={form.budget} onChange={budget => setForm({ ...form, budget })}/>
    </div>
    {form.date && <p role="status" className="rounded-lg bg-white p-3 text-sm font-semibold text-forest">{dateOpen ? `The selected date is currently marked open in sample availability.` : `This date is limited in sample availability; the organizer can still review your brief.`}</p>}
    <label className="grid gap-1.5 text-sm font-semibold">Tell the organizer about your event<textarea className={`${field} py-2`} rows={4} value={form.notes} onChange={event => setForm({ ...form, notes: event.target.value })} placeholder="Occasion, style, timing, and anything already decided…"/></label>
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4"><p className="text-sm text-muted">Typical starting price: <strong className="text-forest">{money(organizer.price)}</strong></p><Button type="submit">Send booking request</Button></div>
  </form>
}

type InboxProps = {
  all: Organizer[]
  chats: Chat[]
  setChats: Dispatch<SetStateAction<Chat[]>>
  selected: string
  select: (value: string) => void
  browse: () => void
  report: (subject: string) => void
}

export function Inbox({ all, chats, setChats, selected, select, browse, report }: InboxProps) {
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const active = chats.find(c => c.key === selected) || chats[0]
  const organizer = active ? all.find(o => o.id === active.id) || null : null
  const draft = active ? drafts[active.key] || '' : ''

  function send(event: FormEvent) {
    event.preventDefault()
    if (!active || active.blocked || !draft.trim()) return
    const text = draft.trim()
    setChats(current => current.map(c => c.key === active.key ? { ...c, messages: [...c.messages, { from: 'client', text, at: timeLabel() }] } : c))
    setDrafts(current => ({ ...current, [active.key]: '' }))
  }

  function sampleReply() {
    if (!active || active.blocked) return
    setChats(current => current.map(c => c.key === active.key ? { ...c, messages: [...c.messages, { from: 'organizer', text: 'Thank you for sharing your brief — this is a sample local reply. Add your preferred date and guest count to a booking request when you are ready.', at: timeLabel() }] } : c))
  }

  return <div>
    {!!chats.length && <div className="mb-4 flex flex-wrap justify-end"><Button variant="outline" onClick={browse}><Icon name="search" size={16}/> Find another organizer</Button></div>}
    {!chats.length || !active
      ? <Empty title="No conversations yet"><p className="text-sm text-muted">Message an organizer from their profile, or send a booking request first.</p><Button onClick={browse}>Browse organizers</Button></Empty>
      : <div className="grid items-start gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className={`${panel} !p-3`}><h2 className="px-2 py-2 font-display text-xl text-forest">Conversations ({chats.length})</h2><ul className="mt-1 grid gap-1">{chats.map(chat => {
          const person = all.find(o => o.id === chat.id)
          const last = chat.messages[chat.messages.length - 1]
          return <li key={chat.key}><button type="button" onClick={() => select(chat.key)} className={`w-full rounded-xl p-3 text-left transition ${active.key === chat.key ? 'bg-[#e9efe8] text-forest' : 'hover:bg-ivory'}`}><span className="flex items-center justify-between gap-2 font-bold text-sm">{person?.name || 'Organizer'}{chat.ref && <span className="text-[11px] font-semibold text-muted">{chat.ref}</span>}</span><span className="mt-1 block truncate text-xs text-muted">{last ? `${last.from === 'client' ? 'You: ' : ''}${last.text}` : 'No messages yet — say hello'}</span></button></li>
        })}</ul></aside>
        <section className={panel}>
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4"><div><h2 className="font-display text-2xl text-forest">{organizer?.name || 'Conversation'}</h2><p className="text-sm text-muted">{organizer?.city}{active.ref ? ` · Linked request ${active.ref}` : ''} · Sample local chat</p></div><div className="flex flex-wrap gap-2"><Button variant="outline" onClick={() => setChats(current => current.map(c => c.key === active.key ? { ...c, blocked: !c.blocked } : c))}>{active.blocked ? 'Unblock' : 'Mute chat'}</Button><Button variant="plain" onClick={() => organizer && report(organizer.name)}>Report</Button></div></div>
          <div className="my-4 grid max-h-[26rem] min-h-60 content-start gap-3 overflow-y-auto pr-1">
            {!active.messages.length && <div className="rounded-xl bg-ivory p-4 text-sm text-muted">Start the conversation below. Messages stay in this browser tab and are never sent to a server.</div>}
            {active.messages.map((message, index) => <div key={`${message.at}-${index}`} className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${message.from === 'client' ? 'justify-self-end bg-forest text-white' : 'justify-self-start bg-ivory text-ink'}`}><p className="whitespace-pre-wrap">{message.text}</p><span className={`mt-1 block text-[11px] ${message.from === 'client' ? 'text-white/75' : 'text-muted'}`}>{message.from === 'client' ? 'You' : organizer?.name} · {message.at}</span></div>)}
          </div>
          {active.blocked && <p role="status" className="mb-3 rounded-lg bg-ivory p-3 text-sm text-muted">This conversation is muted in preview. Unmute to send more messages.</p>}
          <form onSubmit={send} className="grid gap-3"><Input label="Write a message" value={draft} onChange={value => setDrafts(current => ({ ...current, [active.key]: value }))} placeholder="Share your date, guest count, and vision…"/><div className="flex flex-wrap justify-between gap-2"><Button variant="plain" disabled={active.blocked} onClick={sampleReply}>Preview organizer reply</Button><Button type="submit" disabled={active.blocked || !draft.trim()}>Send message</Button></div></form>
        </section>
      </div>}
  </div>
}

type RequestsProps = {
  bookings: Booking[]
  all: Organizer[]
  update: (ref: string, change: Partial<Booking>) => void
  message: (o: Organizer, ref?: string) => void
  browse: () => void
}

export function Requests({ bookings, all, update, message, browse }: RequestsProps) {
  const [status, setStatus] = useState('')
  const shown = bookings.filter(b => !status || b.status === status)

  return <div>
    {!!bookings.length && <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div className="w-full max-w-xs"><Select label="Filter by status" value={status} options={['Pending', 'Confirmed', 'Declined', 'Completed', 'Cancelled']} placeholder="All statuses" onChange={setStatus}/></div><Button variant="outline" onClick={browse}>Explore more organizers</Button></div>}
    {!bookings.length
      ? <Empty title="No booking requests yet"><p className="text-sm text-muted">Send an inquiry from any organizer profile to track it here.</p><Button onClick={browse}>Find an organizer</Button></Empty>
      : !shown.length
        ? <Empty title={`No ${status.toLowerCase()} requests`}><Button variant="outline" onClick={() => setStatus('')}>Show all requests</Button></Empty>
        : <div className="grid gap-4">{shown.map(booking => {
          const organizer = all.find(o => o.id === booking.id)
          return <article key={booking.ref} className={panel}>
            <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold tracking-wider text-muted uppercase">{booking.ref} · Requested in this tab</p><h2 className="mt-1 font-display text-2xl text-forest">{organizer?.name || 'Organizer'}</h2></div><Badge>{booking.status}</Badge></div>
            <dl className="mt-4 grid gap-3 rounded-xl bg-ivory p-4 text-sm sm:grid-cols-2 lg:grid-cols-4"><div><dt className="text-xs font-bold text-muted uppercase">Event date</dt><dd className="mt-1 font-semibold">{shortDate(booking.date)}</dd></div><div><dt className="text-xs font-bold text-muted uppercase">Guests</dt><dd className="mt-1 font-semibold">{booking.guests || 'Flexible'}</dd></div><div><dt className="text-xs font-bold text-muted uppercase">Event type</dt><dd className="mt-1 font-semibold">{booking.category || 'Custom event'}</dd></div><div><dt className="text-xs font-bold text-muted uppercase">Budget</dt><dd className="mt-1 font-semibold">{money(Number(booking.budget))}</dd></div></dl>
            {(booking.service || booking.package || booking.location) && <p className="mt-3 text-sm text-muted">{[booking.service, booking.package && `${booking.package} package`, booking.location].filter(Boolean).join(' · ')}</p>}
            {booking.notes && <p className="mt-3 text-sm text-muted">Brief: {booking.notes}</p>}
            <div className="mt-4 flex flex-wrap gap-2">{organizer && <Button variant="outline" onClick={() => message(organizer, booking.ref)}><Icon name="chat" size={16}/> Message organizer</Button>}{booking.status === 'Pending' && <Button variant="plain" onClick={() => update(booking.ref, { status: 'Cancelled' })}>Cancel request</Button>}</div>
          </article>
        })}</div>}
  </div>
}

type OnboardingProps = {
  application: Application
  setApplication: Dispatch<SetStateAction<Application>>
  categories: string[]
  notify: (value: string) => void
  dashboard: () => void
}

export function Onboarding({ application, setApplication, categories, notify, dashboard }: OnboardingProps) {
  function submit(event: FormEvent) {
    event.preventDefault()
    setApplication({ ...application, status: 'Pending' })
    notify('Sample application submitted for review in this tab.')
  }

  return <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
    <form onSubmit={submit} className={`${panel} grid gap-5`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4"><h2 className="font-display text-2xl text-forest">Organizer application</h2><Badge>Status: {application.status}</Badge></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Business or professional name" required value={application.name} onChange={name => setApplication({ ...application, name })} placeholder="Studio or your name"/>
        <Select label="Profile type" required value={application.type} options={['Individual', 'Company']} placeholder="Select type" onChange={type => setApplication({ ...application, type })}/>
        <Select label="Home city" required value={application.city} options={cities} placeholder="Choose a city" onChange={city => setApplication({ ...application, city })}/>
        <Select label="Primary event category" required value={application.category} options={categories} placeholder="Choose a category" onChange={category => setApplication({ ...application, category })}/>
        <Select label="Lead service" value={application.service} options={services} placeholder="Full planning" onChange={service => setApplication({ ...application, service })}/>
        <Input label="Years of experience" type="number" min="0" value={application.years} onChange={years => setApplication({ ...application, years })} placeholder="5"/>
        <Input label="Starting package name" value={application.package} onChange={pkg => setApplication({ ...application, package: pkg })} placeholder="Signature planning"/>
        <Input label="Portfolio image URL (optional)" value={application.media} onChange={media => setApplication({ ...application, media })} placeholder="https://…"/>
        <Input label="Contact person" required value={application.contactName} onChange={contactName => setApplication({ ...application, contactName })} placeholder="Full name"/>
        <Input label="Contact email" type="email" required value={application.email} onChange={email => setApplication({ ...application, email })} placeholder="hello@studio.example"/>
      </div>
      <label className="grid gap-1.5 text-sm font-semibold">About your studio<textarea className={`${field} py-2`} rows={4} required value={application.about} onChange={event => setApplication({ ...application, about: event.target.value })} placeholder="Describe your planning style, typical events, and what makes your team distinctive…"/></label>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4"><Button variant="plain" onClick={() => { setApplication(newApplication); notify('Application draft reset in this tab.') }}>Reset draft</Button><Button type="submit">{application.status === 'Pending' ? 'Update submitted application' : 'Submit for review'}</Button></div>
    </form>

    <aside className={`${panel} grid gap-4`}>
      <h2 className="font-display text-2xl text-forest">How preview review works</h2>
      <ol className="grid gap-3 text-sm text-muted"><li className="flex gap-2"><strong className="text-forest">1.</strong> Complete your studio profile and submit it in this tab.</li><li className="flex gap-2"><strong className="text-forest">2.</strong> Open the account menu above → <strong className="text-ink">Admin preview</strong> to approve or suspend the sample application.</li><li className="flex gap-2"><strong className="text-forest">3.</strong> Once approved, your studio appears in the public directory and opens a published studio workspace.</li></ol>
      <div className="rounded-xl bg-ivory p-4 text-sm"><p className="font-bold text-forest">Current status: {application.status}</p><p className="mt-1 text-muted">{application.status === 'Approved' ? 'Published in the sample directory (profile ID 99).' : application.status === 'Suspended' ? 'Hidden from public directory while suspended.' : application.status === 'Pending' ? 'Waiting for sample admin review.' : 'Draft only — not visible in the directory.'}</p></div>
      <Button variant="outline" onClick={dashboard}>Open organizer studio</Button>
    </aside>
  </div>
}

type DashboardProps = {
  me: Organizer
  bookings: Booking[]
  all: Organizer[]
  update: (ref: string, change: Partial<Booking>) => void
  message: (o: Organizer, ref?: string) => void
  browse: () => void
  availability: Record<string, boolean>
  setAvailability: Dispatch<SetStateAction<Record<string, boolean>>>
  application: Application
  go: (page: string) => void
  chats: Chat[]
  setChats: Dispatch<SetStateAction<Chat[]>>
  manage: (id: number, edit: Partial<Organizer>) => void
  notify: (value: string) => void
}

export function Dashboard({ me, bookings, all, update, message, browse, availability, setAvailability, application, go, chats, notify, manage }: DashboardProps) {
  const [profileDraft, setProfileDraft] = useState({ description: me.description, price: String(me.price), capacity: String(me.capacity) })
  const studioBookings = bookings.filter(b => b.id === me.id)
  const studioChats = chats.filter(c => c.id === me.id)
  const days = Array.from({ length: 14 }, (_, i) => dateKey(i))
  const cityPeers = all.filter(o => o.city === me.city).length

  function saveProfile(event: FormEvent) {
    event.preventDefault()
    manage(me.id, { description: profileDraft.description, price: Number(profileDraft.price) || 0, capacity: Number(profileDraft.capacity) || me.capacity })
    notify('Studio profile updated in this sample session.')
  }

  return <div className="grid gap-6">
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[
        ['Requests for this studio', String(studioBookings.length), 'Only sample bookings sent to this organizer'],
        ['Awaiting response', String(studioBookings.filter(b => b.status === 'Pending').length), 'Pending organizer action below'],
        ['Active conversations', String(studioChats.length), 'Linked sample message threads'],
        ['City peer studios', String(cityPeers), `${cityPeers} sample listings in ${me.city}`],
      ].map(([label, value, note]) => <div key={label} className={panel}><p className="text-xs font-bold tracking-wider text-muted uppercase">{label}</p><p className="mt-2 font-display text-4xl text-forest">{value}</p><p className="mt-1 text-xs text-muted">{note}</p></div>)}
    </div>

    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="grid gap-6">
        <section className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-2xl text-forest">Booking requests for {me.name}</h2><Button variant="plain" onClick={browse}>Open public directory</Button></div>
          {!studioBookings.length
            ? <div className="mt-4 rounded-xl bg-ivory p-5 text-sm text-muted"><p>No requests sent to this studio yet. Submit a booking request to <strong className="text-ink">{me.name}</strong> from the directory or its profile, and it will appear here immediately.</p><div className="mt-4"><Button variant="outline" onClick={browse}>Browse organizers</Button></div></div>
            : <div className="mt-4 grid gap-3">{studioBookings.map(booking => <article key={booking.ref} className="rounded-xl border border-line p-4"><div className="flex flex-wrap items-center justify-between gap-2"><strong className="text-forest">{booking.name} · {shortDate(booking.date)}</strong><Badge>{booking.status}</Badge></div><p className="mt-1 text-sm text-muted">{booking.ref} · {booking.guests || 'Flexible'} guests · {booking.category || 'Custom event'} · Budget {money(Number(booking.budget))}</p>{booking.notes && <p className="mt-2 text-sm text-muted">{booking.notes}</p>}<div className="mt-3 flex flex-wrap gap-2">{booking.status !== 'Confirmed' && <Button onClick={() => update(booking.ref, { status: 'Confirmed' })}>Confirm</Button>}{booking.status === 'Pending' && <Button variant="outline" onClick={() => update(booking.ref, { status: 'Declined' })}>Decline</Button>}{booking.status === 'Confirmed' && <Button variant="outline" onClick={() => update(booking.ref, { status: 'Completed' })}>Mark completed</Button>}<Button variant="plain" onClick={() => message(me, booking.ref)}>Open client chat</Button></div></article>)}</div>}
        </section>

        <section className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-2"><div><h2 className="font-display text-2xl text-forest">Next 14 days availability</h2><p className="mt-1 text-sm text-muted">Click a date to toggle sample availability. Public filters and date checks update live.</p></div></div>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-7">{days.map(day => {
            const open = availableOn(me, day, availability)
            return <button key={day} type="button" aria-pressed={open} onClick={() => { setAvailability(current => ({ ...current, [availabilityKey(me.id, day)]: !open })); notify(`${shortDate(day)} marked ${!open ? 'available' : 'unavailable'} for this sample studio.`) }} className={`rounded-xl border p-3 text-left text-xs transition ${open ? 'border-forest/30 bg-[#edf3ec] text-forest' : 'border-line bg-ivory text-muted'}`}><span className="block font-bold">{shortDate(day)}</span><span className="mt-1 block text-[11px]">{open ? 'Available' : 'Unavailable'}</span></button>
          })}</div>
        </section>
      </div>

      <aside className="grid gap-6">
        <form onSubmit={saveProfile} className={`${panel} grid gap-4`}><h2 className="font-display text-2xl text-forest">Edit public listing</h2><label className="grid gap-1.5 text-sm font-semibold">Description<textarea className={`${field} py-2`} rows={4} value={profileDraft.description} onChange={event => setProfileDraft({ ...profileDraft, description: event.target.value })}/></label><Input label="Starting price" type="number" min="0" value={profileDraft.price} onChange={price => setProfileDraft({ ...profileDraft, price })}/><Input label="Guest capacity" type="number" min="1" value={profileDraft.capacity} onChange={capacity => setProfileDraft({ ...profileDraft, capacity })}/><Button type="submit">Save listing changes</Button></form>

        <div className={`${panel} grid gap-3`}>
          <h2 className="font-display text-2xl text-forest">Workspace tools</h2>
          <p className="text-sm text-muted">Organizer application status: <strong className="text-forest">{application.status}</strong></p>
          <Button variant="outline" onClick={() => go('apply')}>View organizer application</Button>
          <Button variant="outline" onClick={() => go('messages')}>Open all messages ({studioChats.length} studio)</Button>
        </div>
      </aside>
    </div>
  </div>
}

type AdminProps = {
  application: Application
  setApplication: Dispatch<SetStateAction<Application>>
  all: Organizer[]
  hidden: number[]
  setHidden: Dispatch<SetStateAction<number[]>>
  bookings: Booking[]
  reports: Report[]
  setReports: Dispatch<SetStateAction<Report[]>>
  categories: string[]
  customCategories: string[]
  setCustomCategories: Dispatch<SetStateAction<string[]>>
  reviewHidden: boolean
  setReviewHidden: Dispatch<SetStateAction<boolean>>
}

export function Admin({ application, setApplication, all, hidden, setHidden, bookings, reports, setReports, categories, customCategories, setCustomCategories, reviewHidden, setReviewHidden }: AdminProps) {
  const [categoryName, setCategoryName] = useState('')
  const [listingQuery, setListingQuery] = useState('')
  const shownListings = all.filter(o => `${o.name} ${o.city} ${o.type}`.toLowerCase().includes(listingQuery.trim().toLowerCase()))

  function addCategory(event: FormEvent) {
    event.preventDefault()
    const value = categoryName.trim()
    if (!value || categories.includes(value)) {
      setCategoryName('')
      return
    }
    setCustomCategories([...customCategories, value])
    setCategoryName('')
  }

  return <div className="grid items-start gap-6 lg:grid-cols-2">
    <section className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-2xl text-forest">Organizer application review</h2><Badge>{application.status}</Badge></div>
      {application.status === 'Draft' && !application.name
        ? <p className="mt-4 rounded-xl bg-ivory p-4 text-sm text-muted">No application has been drafted yet. Open <strong className="text-ink">Become an Organizer</strong> from the account menu to create one.</p>
        : <div className="mt-4 rounded-xl bg-ivory p-4 text-sm"><h3 className="font-display text-xl text-forest">{application.name || 'Unnamed studio'}</h3><p className="mt-1 text-muted">{application.type} · {application.city} · {application.category}</p><p className="mt-2 text-muted">{application.about}</p><p className="mt-2 text-xs text-muted">Contact: {application.contactName || '—'} ({application.email || '—'})</p></div>}
      <div className="mt-4 flex flex-wrap gap-2"><Button onClick={() => setApplication({ ...application, status: 'Approved' })} disabled={!application.name}>Approve & publish</Button><Button variant="outline" onClick={() => setApplication({ ...application, status: 'Suspended' })} disabled={!application.name}>Suspend</Button><Button variant="plain" onClick={() => setApplication({ ...application, status: 'Draft' })} disabled={!application.name}>Return to draft</Button></div>
      <p className="mt-3 text-xs text-muted">Approving publishes a sample listing (ID 99) into the directory. Suspending hides it from public results.</p>
    </section>

    <section className={panel}>
      <h2 className="font-display text-2xl text-forest">Directory moderation</h2>
      <div className="mt-3"><Input label="Find a listing" value={listingQuery} onChange={setListingQuery} placeholder="Name, city, or type"/></div>
      <ul className="mt-3 grid max-h-96 gap-2 overflow-y-auto pr-1">{shownListings.map(o => {
        const isHidden = hidden.includes(o.id) || (o.id === 99 && application.status === 'Suspended')
        return <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line p-3 text-sm"><div><strong className="text-forest">{o.name}</strong><span className="block text-xs text-muted">#{o.id} · {o.city} · {isHidden ? 'Hidden from public' : 'Visible in public'}</span></div><Button variant="outline" disabled={o.id === 99 && application.status === 'Suspended'} onClick={() => setHidden(current => current.includes(o.id) ? current.filter(id => id !== o.id) : [...current, o.id])}>{hidden.includes(o.id) ? 'Restore' : 'Hide listing'}</Button></li>
      })}</ul>
      <p className="mt-3 text-xs text-muted">Hiding a listing removes it from search results and disables its public profile while still viewable in studio previews.</p>
    </section>

    <section className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-2xl text-forest">Reports queue</h2><Badge>{reports.filter(r => r.status === 'Open').length} open</Badge></div>
      {!reports.length ? <p className="mt-4 rounded-xl bg-ivory p-4 text-sm text-muted">No reports submitted. Use “Report profile” on any organizer profile or “Report” in messages.</p> : <ul className="mt-4 grid gap-3">{reports.map(item => <li key={item.id} className="rounded-xl border border-line p-4 text-sm"><div className="flex flex-wrap items-center justify-between gap-2"><strong className="text-forest">{item.subject}</strong><Badge>{item.status}</Badge></div><p className="mt-2 text-muted">{item.reason}</p>{item.status === 'Open' && <div className="mt-3 flex flex-wrap gap-2"><Button variant="outline" onClick={() => setReports(current => current.map(r => r.id === item.id ? { ...r, status: 'Reviewed' } : r))}>Mark reviewed</Button><Button variant="plain" onClick={() => setReports(current => current.map(r => r.id === item.id ? { ...r, status: 'Dismissed' } : r))}>Dismiss</Button></div>}</li>)}</ul>}
      <div className="mt-5 border-t border-line pt-4"><label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold text-forest"><input type="checkbox" className="accent-forest" checked={reviewHidden} onChange={event => setReviewHidden(event.target.checked)}/> Hide reviews on public organizer profiles</label></div>
    </section>

    <section className={panel}>
      <h2 className="font-display text-2xl text-forest">Event categories</h2>
      <p className="mt-1 text-sm text-muted">Custom categories appear under “View all categories” on the marketplace home and in category filters.</p>
      <div className="mt-3 flex flex-wrap gap-1.5">{categories.map(item => <Badge key={item}>{item}</Badge>)}</div>
      <form onSubmit={addCategory} className="mt-4 flex flex-wrap items-end gap-2"><div className="min-w-52 flex-1"><Input label="New category name" value={categoryName} onChange={setCategoryName} placeholder="e.g. Cultural ceremonies"/></div><Button type="submit" disabled={!categoryName.trim()}>Add category</Button></form>
      {!!customCategories.length && <ul className="mt-3 flex flex-wrap gap-2">{customCategories.map(item => <li key={item} className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm"><span>{item}</span><button type="button" aria-label={`Remove ${item} category`} className="font-bold text-muted hover:text-forest" onClick={() => setCustomCategories(customCategories.filter(c => c !== item))}>×</button></li>)}</ul>}

      <div className="mt-6 border-t border-line pt-4"><h3 className="font-display text-xl text-forest">All sample booking requests ({bookings.length})</h3>{!bookings.length ? <p className="mt-2 text-sm text-muted">No booking requests in this tab yet.</p> : <ul className="mt-3 grid gap-2 text-sm">{bookings.map(b => <li key={b.ref} className="flex flex-wrap justify-between gap-2 rounded-lg bg-ivory px-3 py-2"><span>{b.ref} · {all.find(o => o.id === b.id)?.name}</span><strong className="text-forest">{b.status}</strong></li>)}</ul>}</div>
    </section>
  </div>
}
