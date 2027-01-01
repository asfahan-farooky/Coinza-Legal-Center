import { useState } from 'react'
import { AlertCircle, Download, Loader2 } from 'lucide-react'
import { APK_DOWNLOAD_URL, APP_CONFIG } from '../config/appConfig'

const isExternalUrl = /^https?:\/\//i.test(APK_DOWNLOAD_URL)

export function ApkDownloadButton({
  label = 'Download COINZA APK',
  size = 'lg',
  variant = 'emerald', // 'emerald' | 'gold'
  className = '',
  showStatusBelow = true,
}) {
  const [status, setStatus] = useState('idle') // 'idle' | 'checking' | 'started' | 'unavailable'

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm rounded-xl gap-2',
    md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
    lg: 'px-7 py-3.5 text-base rounded-2xl gap-2.5',
  }

  const variantClasses = variant === 'gold' ? 'coinza-btn-gold' : 'coinza-btn-emerald'

  const triggerStartedNotice = () => {
    setStatus('started')
    setTimeout(() => setStatus('idle'), 4000)
  }

  const handleLocalDownload = async () => {
    if (status === 'checking') return
    setStatus('checking')

    try {
      const response = await fetch(APK_DOWNLOAD_URL, { method: 'HEAD', cache: 'no-store' })
      const contentType = (response.headers.get('content-type') || '').toLowerCase()
      const isHtmlFallback = contentType.includes('text/html')

      if (!response.ok || isHtmlFallback) {
        setStatus('unavailable')
        return
      }

      const link = document.createElement('a')
      link.href = APK_DOWNLOAD_URL
      link.setAttribute('download', `${APP_CONFIG.appName.toLowerCase()}.apk`)
      link.rel = 'noopener noreferrer'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      triggerStartedNotice()
    } catch {
      setStatus('unavailable')
    }
  }

  const buttonClasses = `${variantClasses} inline-flex w-full items-center justify-center font-bold tracking-tight sm:w-auto disabled:opacity-80 ${sizeClasses[size] || sizeClasses.lg}`

  return (
    <div className={className}>
      {isExternalUrl ? (
        <a
          href={APK_DOWNLOAD_URL}
          download
          rel="noopener noreferrer"
          onClick={triggerStartedNotice}
          className={buttonClasses}
        >
          <Download className="h-5 w-5 shrink-0" />
          <span>{label}</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={handleLocalDownload}
          disabled={status === 'checking'}
          className={buttonClasses}
        >
          {status === 'checking' ? (
            <>
              <Loader2 className="h-5 w-5 shrink-0 animate-spin" />
              <span>Checking APK…</span>
            </>
          ) : (
            <>
              <Download className="h-5 w-5 shrink-0" />
              <span>{label}</span>
            </>
          )}
        </button>
      )}

      {showStatusBelow && status === 'started' && (
        <p
          className={`mt-2.5 text-xs font-semibold ${
            variant === 'gold' ? 'text-[#F7E199]' : 'text-[#0D5C46]'
          }`}
        >
          Download started in your browser. Check your Downloads folder.
        </p>
      )}

      {showStatusBelow && status === 'unavailable' && (
        <div
          role="alert"
          className={`mt-3 inline-flex max-w-md items-start gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs leading-relaxed ${
            variant === 'gold'
              ? 'border-[#D4AF37]/45 bg-black/25 text-[#F7E199]'
              : 'border-[#D4AF37]/50 bg-[#FDF9EC] text-[#072E25]'
          }`}
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
          <span>
            The APK file is not uploaded at <code className="coinza-code">{APK_DOWNLOAD_URL}</code>{' '}
            yet. Please check back shortly.
          </span>
        </div>
      )}
    </div>
  )
}
