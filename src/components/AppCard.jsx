import { AppIcon, WhatsAppIcon } from './Icons'

export function AppCard({ app, href, variant = 'free' }) {
  const isPro = variant === 'pro'

  const badgeClasses = isPro
    ? 'bg-[#FF6B35]/15 text-[#FF9B6A] border border-[#FF6B35]/35'
    : 'bg-[#00F5D4]/15 text-[#00F5D4] border border-[#00F5D4]/35'

  const iconWrapClasses = isPro
    ? 'bg-[#FF6B35]/15 text-[#FF6B35] border border-[#FF6B35]/25'
    : 'bg-[#00F5D4]/15 text-[#00F5D4] border border-[#00F5D4]/25'

  const ctaClasses = isPro
    ? 'bg-[#FF6B35] text-slate-950 group-hover:bg-[#ff7d4d]'
    : 'bg-[#00F5D4] text-slate-950 group-hover:bg-[#2efae0]'

  const focusClasses = isPro
    ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B132B]'
    : 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B132B]'

  return (
    <a
      id={`app-card-${app.id}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`glass-card group relative flex h-full flex-col justify-between rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/30 active:translate-y-0 ${focusClasses}`}
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${iconWrapClasses}`}
          >
            <AppIcon name={app.icon} className="h-6 w-6" />
          </div>

          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${badgeClasses}`}
          >
            {app.badge}
          </span>
        </div>

        <h3 className="text-xl font-bold tracking-tight text-white">
          {app.name}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
          {app.description}
        </p>
      </div>

      <div className="mt-6">
        <span
          className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${ctaClasses}`}
        >
          {isPro && <WhatsAppIcon className="h-4 w-4 shrink-0" />}
          <span>{app.ctaLabel}</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </a>
  )
}
