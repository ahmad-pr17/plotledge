import { QrCode } from '@/components/shared/qr-code'
import { getMessages } from '@/i18n/server'
import { CRM_INSTALL_URL, trackedUrl } from '@/lib/site'

/** Small "get the app" code pinned to the corner of the screen on tablets and desktops. Phones cannot scan their own screen, so it is hidden there. */
export async function StickyQr() {
  const { finalCta: m } = await getMessages()
  return (
    <aside aria-label={m.qr.title} className="fixed bottom-4 start-4 z-30 hidden w-[148px] rounded-2xl border border-border bg-card/95 p-2.5 text-center shadow-[0_12px_32px_-12px_rgb(var(--shadow-color)/.35)] backdrop-blur md:block">
      <QrCode value={trackedUrl(CRM_INSTALL_URL, 'qr', 'app_install')} label={m.qr.label} size={128} className="mx-auto rounded-lg" />
      <p className="mt-1.5 font-display text-[13px] font-semibold leading-tight text-foreground">{m.qr.title}</p>
      <p className="mt-0.5 text-[11px] text-muted-foreground" dir="ltr">{CRM_INSTALL_URL.replace(/^https?:\/\//, '')}</p>
    </aside>
  )
}
