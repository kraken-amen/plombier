import { Phone } from "lucide-react"

const PHONE_NUMBER = "tel:+21692342843"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <span className="text-xl font-bold text-plumber-blue md:text-2xl">
          MR PLOMBIER
        </span>
        <a
          href={PHONE_NUMBER}
          className="inline-flex items-center gap-2 rounded-lg bg-plumber-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-plumber-red focus:ring-offset-2 md:px-6 md:py-3 md:text-base"
        >
          <Phone className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
          <span>+216 92 342 843</span>
        </a>
      </div>
      {/* Mobile full-width CTA */}
      <div className="md:hidden bg-plumber-red px-4 py-3">
        <a
          href={PHONE_NUMBER}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-base font-bold text-plumber-red transition-colors hover:bg-gray-100"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          <span>Appeler Maintenant</span>
        </a>
      </div>
    </header>
  )
}
