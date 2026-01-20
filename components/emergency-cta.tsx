import { Phone } from "lucide-react"

const PHONE_NUMBER = "tel:+21692342843"

export function EmergencyCTA() {
  return (
    <section className="bg-plumber-red py-10 md:py-14">
      <div className="container mx-auto px-4 text-center">
        <p className="text-xl font-bold text-white md:text-2xl lg:text-3xl" dir="rtl">
          دارك تغرق؟ ما تستناش!
        </p>
        <a
          href={PHONE_NUMBER}
          className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 text-lg font-bold text-plumber-red shadow-lg transition-all hover:bg-gray-100 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/50 md:px-10 md:py-5 md:text-xl"
        >
          <Phone className="h-6 w-6 md:h-7 md:w-7" aria-hidden="true" />
          <span>Appeler Maintenant</span>
        </a>
      </div>
    </section>
  )
}
