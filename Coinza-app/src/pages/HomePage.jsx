import { HeroSection } from '../components/landing/HeroSection'
import { FeaturesSection } from '../components/landing/FeaturesSection'
import { HowItWorksSection } from '../components/landing/HowItWorksSection'
import { AppPreviewSection } from '../components/landing/AppPreviewSection'
import { DownloadSection } from '../components/landing/DownloadSection'
import { InstallInstructionsSection } from '../components/landing/InstallInstructionsSection'
import { FaqSection } from '../components/landing/FaqSection'

export function HomePage() {
  return (
    <div className="overflow-x-clip">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <AppPreviewSection />
      <DownloadSection />
      <InstallInstructionsSection />
      <FaqSection />
    </div>
  )
}
