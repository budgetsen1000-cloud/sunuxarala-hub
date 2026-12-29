import { AppCard } from './components/AppCard'
import { TikTokIcon, WhatsAppIcon, YouTubeIcon } from './components/Icons'
import { apps, BRAND, buildWhatsAppUrl, socials } from './config'

export default function App() {
  const generalWhatsAppUrl = buildWhatsAppUrl()

  return (
    <div className="relative min-h-screen overflow-x-clip bg-gradient-to-b from-[#0B132B] via-[#070D21] to-slate-950 text-slate-100">
      {/* Halo lumineux ambiant discret pour la profondeur du glassmorphism */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-[#00F5D4]/12 blur-[120px] sm:h-[26rem] sm:w-[26rem]" />
        <div className="absolute top-1/2 -right-32 h-80 w-80 rounded-full bg-[#FF6B35]/10 blur-[130px] sm:h-[26rem] sm:w-[26rem]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-4xl flex-col px-4 pt-10 pb-24 sm:px-6 sm:pt-14 md:pb-14">
        {/* En-tête (Hero compact) */}
        <header className="animate-fade-up mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-xs font-medium tracking-wide text-[#00F5D4] backdrop-blur-md">
            {BRAND.handle}
          </div>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {BRAND.name}
          </h1>

          <p className="mt-3 text-base font-medium text-slate-200 sm:text-lg">
            {BRAND.slogan}
          </p>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {BRAND.tagline}
          </p>
        </header>

        <main className="mt-10 flex-1 space-y-10 sm:mt-12 sm:space-y-12">
          {/* Section 1 — Applis Gratuites */}
          <section aria-labelledby="section-free-apps" className="animate-fade-up">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 px-1">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full bg-[#00F5D4]"
                />
                <h2
                  id="section-free-apps"
                  className="text-lg font-bold tracking-tight text-white sm:text-xl"
                >
                  Applis Gratuites
                </h2>
              </div>
              <span className="text-xs font-medium text-slate-400 sm:text-sm">
                Étudiants &amp; Quotidien
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
              {apps.free.map((app) => (
                <AppCard
                  key={app.id}
                  app={app}
                  href={app.url}
                  variant="free"
                />
              ))}
            </div>
          </section>

          {/* Section 2 — Applis Pro */}
          <section aria-labelledby="section-pro-apps" className="animate-fade-up">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 px-1">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full bg-[#FF6B35]"
                />
                <h2
                  id="section-pro-apps"
                  className="text-lg font-bold tracking-tight text-white sm:text-xl"
                >
                  Applis Pro
                </h2>
              </div>
              <span className="text-xs font-medium text-slate-400 sm:text-sm">
                Commerçants &amp; Artisans
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
              {apps.pro.map((app) => (
                <AppCard
                  key={app.id}
                  app={app}
                  href={buildWhatsAppUrl(app.whatsappMessage)}
                  variant="pro"
                />
              ))}
            </div>
          </section>

          {/* CTA WhatsApp principal */}
          <section aria-label="Contact WhatsApp" className="animate-fade-up pt-2">
            <div className="glass-card flex flex-col items-center justify-between gap-5 rounded-3xl border border-white/20 bg-white/10 p-6 text-center backdrop-blur-xl sm:flex-row sm:px-8 sm:py-6 sm:text-left">
              <div>
                <h2 className="text-lg font-bold tracking-tight text-white">
                  Une question ou besoin d&apos;un outil sur mesure ?
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  Écris-nous directement sur WhatsApp, réponse rapide depuis Dakar.
                </p>
              </div>

              <a
                id="whatsapp-cta-main"
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-[#25D366]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2ee071] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B132B] active:translate-y-0 sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Discuter sur WhatsApp</span>
              </a>
            </div>
          </section>
        </main>

        {/* Pied de page minimaliste */}
        <footer className="mt-12 border-t border-white/10 pt-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {socials.map((social) => (
              <a
                key={social.id}
                id={`social-link-${social.id}`}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-medium text-slate-200 backdrop-blur-md transition-colors duration-200 hover:border-white/30 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5D4]"
              >
                {social.id === 'tiktok' ? (
                  <TikTokIcon className="h-4 w-4 text-white" />
                ) : (
                  <YouTubeIcon className="h-4 w-4 text-[#FF4D4F]" />
                )}
                <span>{social.name}</span>
                <span className="text-slate-400">{social.handle}</span>
              </a>
            ))}
          </div>

          <p className="mt-5 text-xs text-slate-400">{BRAND.copyright}</p>
        </footer>
      </div>

      {/* Bouton WhatsApp flottant discret sur mobile */}
      <a
        id="whatsapp-floating-mobile"
        href={generalWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Discuter sur WhatsApp"
        title="Discuter sur WhatsApp"
        className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0B132B]/85 px-4 py-3 text-xs font-semibold text-white shadow-xl shadow-black/50 backdrop-blur-xl transition-transform duration-200 active:scale-95 md:hidden"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-slate-950">
          <WhatsAppIcon className="h-3.5 w-3.5" />
        </span>
        <span>WhatsApp</span>
      </a>
    </div>
  )
}
