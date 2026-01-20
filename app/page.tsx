import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { TrustSection } from "@/components/trust-section"
import { Services } from "@/components/services"
import { EmergencyCTA } from "@/components/emergency-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustSection />
      <Services />
      <EmergencyCTA />
      <Footer />
    </main>
  )
}
