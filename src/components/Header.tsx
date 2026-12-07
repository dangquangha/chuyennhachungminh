import { SITE } from '../config/site'
import { trackEvent } from '../lib/tracking'
import { FacebookIcon, MailIcon, TikTokIcon } from './icons'

export default function Header() {
  // "WHY BODY?" → chữ đầu trắng, phần sau cyan như logo
  const [first, ...rest] = SITE.name.split(' ')

  return (
    <header className="flex flex-col items-center pt-8 pb-2 text-center sm:pt-12">
      <div className="rounded-full bg-black shadow-glow">
        <img
          src={SITE.avatar}
          alt={`Logo ${SITE.name}`}
          width={112}
          height={112}
          fetchPriority="high"
          className="size-28 rounded-full object-cover"
        />
      </div>

      <h1 className="mt-4 font-display text-[1.9rem] leading-tight font-black tracking-tight text-ink italic">
        {first} {rest.length > 0 && <span className="text-primary-strong">{rest.join(' ')}</span>}
      </h1>
      {/* <p className="mt-1 text-[0.95rem] text-balance text-muted">{SITE.tagline}</p> */}

      {false && (
        <div className="mt-3 flex justify-center gap-3">
          <a
            href={SITE.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent({ name: 'outbound_click', target: 'tiktok', placement: 'header' })}
            className="btn-icon"
            aria-label={`TikTok ${SITE.tiktokHandle} (mở tab mới)`}
            title={`TikTok ${SITE.tiktokHandle}`}
          >
            <TikTokIcon className="size-5" />
          </a>
          {SITE.facebookUrl && (
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent({ name: 'outbound_click', target: 'facebook', placement: 'header' })}
              className="btn-icon"
              aria-label="Facebook WHY BODY? (mở tab mới)"
              title="Facebook"
            >
              <FacebookIcon className="size-5" />
            </a>
          )}
          {SITE.contactEmail && (
            <a
              href={`mailto:${SITE.contactEmail}`}
              onClick={() => trackEvent({ name: 'outbound_click', target: 'email', placement: 'header' })}
              className="btn-icon"
              aria-label={`Gửi email liên hệ: ${SITE.contactEmail}`}
              title={SITE.contactEmail}
            >
              <MailIcon className="size-5" />
            </a>
          )}
        </div>
      )}
    </header>
  )
}
