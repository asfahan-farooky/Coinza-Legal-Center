import { useEffect, useState } from 'react'
import { FileArchive, HardDrive, Layers, Smartphone, Tag } from 'lucide-react'
import { ApkDownloadButton } from '../ApkDownloadButton'
import { CoinBadge } from '../CoinBadge'
import { APK_DOWNLOAD_URL, APP_CONFIG } from '../../config/appConfig'

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return null
  const mb = bytes / (1024 * 1024)
  if (mb >= 1) return `${mb.toFixed(1)} MB`
  const kb = bytes / 1024
  return `${Math.round(kb)} KB`
}

export function DownloadSection() {
  const [detectedSize, setDetectedSize] = useState(null)

  useEffect(() => {
    if (APP_CONFIG.fileSize || /^https?:\/\//i.test(APK_DOWNLOAD_URL)) return

    let cancelled = false
    fetch(APK_DOWNLOAD_URL, { method: 'HEAD', cache: 'no-store' })
      .then((res) => {
        if (cancelled) return
        const contentType = (res.headers.get('content-type') || '').toLowerCase()
        if (!res.ok || contentType.includes('text/html')) return
        const len = Number(res.headers.get('content-length'))
        const formatted = formatBytes(len)
        if (formatted) setDetectedSize(formatted)
      })
      .catch(() => {
        // Silent fallback when APK isn't uploaded yet
      })

    return () => {
      cancelled = true
    }
  }, [])

  const displayFileSize = APP_CONFIG.fileSize || detectedSize || 'Pending upload'
  const displayVersion = APP_CONFIG.version || 'Latest release'

  const metadata = [
    { label: 'App Name', value: APP_CONFIG.appName, icon: Layers },
    { label: 'Platform', value: APP_CONFIG.platform, icon: Smartphone },
    { label: 'File Format', value: APP_CONFIG.fileFormat, icon: FileArchive },
    { label: 'File Size', value: displayFileSize, icon: HardDrive },
    { label: 'Version', value: displayVersion, icon: Tag },
  ]

  return (
    <section id="download" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="coinza-hero relative overflow-hidden rounded-3xl px-6 py-10 text-center sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full border border-[#D4AF37]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl"
          />

          <div className="relative flex flex-col items-center">
            <CoinBadge size="lg" />

            <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Experience <span className="coinza-text-gold">{APP_CONFIG.appName}</span>?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
              Download the {APP_CONFIG.appName} Android application and explore exciting gaming
              and reward opportunities.
            </p>

            <div className="mt-8 w-full max-w-xs sm:w-auto sm:max-w-none">
              <ApkDownloadButton label="DOWNLOAD APK" size="lg" variant="gold" />
            </div>

            <div className="mt-10 grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {metadata.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[#D4AF37]/30 bg-black/20 px-4 py-3.5 text-center backdrop-blur-sm"
                  >
                    <Icon className="mx-auto h-4 w-4 text-[#F7E199]" />
                    <p className="mt-2 text-[11px] font-medium uppercase tracking-wider text-emerald-100/70">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white">{item.value}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
