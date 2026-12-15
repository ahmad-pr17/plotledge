import { QrCode } from '@/components/shared/qr-code'
import { getMessages } from '@/i18n/server'
import { CRM_INSTALL_URL, trackedUrl } from '@/lib/site'

/**
 * "Get the app" code pinned to the bottom corner on tablets and desktops. Phones cannot scan their own screen, so it is hidden there.
 * On wide screens it shows in full; on narrower ones it is a small tile that opens to full size on hover or focus, so it never sits over the page's buttons.
 */
export async function StickyQr() {
  const { finalCta: m } = await getMessages()
  return (
    <aside aria-label={m.qr.title} tabIndex={0} className="group fixed bottom-4 start-4 z-30 hidden rounded-2xl border border-border bg-card/95 p-2 text-center shadow-[0_12px_32px_-12px_rgb(var(--shadow-color)/.35)] backdrop-blur md:block 2xl:p-2.5">
      <div className="mx-auto w-[64px] transition-[width] duration-300 group-hover:w-[128px] group-focus:w-[128px] 2xl:w-[128px]">
        <QrCode value={trackedUrl(CRM_INSTALL_URL, 'qr', 'app_install')} label={m.qr.label} size={128} className="size-full rounded-lg" />
      </div>
      <div className="hidden w-[128px] group-hover:block group-focus:block 2xl:block">
        <p className="mt-1.5 font-display text-[13px] font-semibold leading-tight text-foreground">{m.qr.title}</p>
        <p className="mt-0.5 text-[11px] text-muted-foreground" dir="ltr">{CRM_INSTALL_URL.replace(/^https?:\/\//, '')}</p>
      </div>
    </aside>
  )
}
