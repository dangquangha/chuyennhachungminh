import { SITE } from '../config/site'
import { trackEvent } from '../lib/tracking'
import { FacebookIcon, TikTokIcon } from './icons'
import Reveal from './Reveal'

export default function TikTokSection() {
  return (
    <Reveal className="mt-10">
      <section aria-labelledby="tiktok-title" className="rounded-[20px] border border-primary-strong/20 bg-surface bg-[radial-gradient(28rem_12rem_at_50%_0%,rgb(0_246_251/0.22),transparent)] px-5 py-8 text-center">
        <h2 id="tiktok-title" className="font-display text-[1.35rem] font-extrabold tracking-tight text-balance text-ink italic sm:text-2xl">
          Theo dõi <span className="text-primary-strong">{SITE.name}</span>
        </h2>
        <p className="mx-auto mt-2 max-w-md text-[0.95rem] leading-relaxed text-pretty text-muted">
          Kiến thức về cơ thể, tập luyện và những món đồ tập hữu ích được chia sẻ mỗi ngày trên TikTok và Facebook.
        </p>
        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={SITE.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent({ name: 'outbound_click', target: 'tiktok', placement: 'tiktok_section' })}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-bold text-on-primary shadow-glow transition duration-150 hover:bg-primary-hover active:scale-[0.97] sm:w-auto"
          >
            <TikTokIcon className="size-5" />
            Theo dõi trên TikTok
          </a>
          {SITE.facebookUrl && (
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent({ name: 'outbound_click', target: 'facebook', placement: 'tiktok_section' })}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-primary-strong/30 bg-surface px-6 text-base font-bold text-ink shadow-soft transition duration-150 hover:border-primary-strong hover:text-primary-strong active:scale-[0.97] sm:w-auto"
            >
              <FacebookIcon className="size-5" />
              Theo dõi trên Facebook
            </a>
          )}
        </div>
        <p className="mt-2 text-sm text-muted">{SITE.tiktokHandle}</p>
      </section>
    </Reveal>
  )
}
