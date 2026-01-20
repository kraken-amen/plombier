import { Droplets, CircleSlash2, Wrench, Clock } from "lucide-react"

const services = [
  {
    icon: Droplets,
    label: "Fuite d'eau",
  },
  {
    icon: CircleSlash2,
    label: "Débouchage WC / Évier",
  },
  {
    icon: Wrench,
    label: "Réparation rapide",
  },
  {
    icon: Clock,
    label: "Intervention urgente 24/7",
  },
]

export function Services() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="sr-only">Nos Services</h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {services.map((service) => (
            <div
              key={service.label}
              className="flex flex-col items-center gap-3 text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-plumber-blue/10 md:h-20 md:w-20">
                <service.icon className="h-8 w-8 text-plumber-blue md:h-10 md:w-10" aria-hidden="true" />
              </div>
              <span className="text-sm font-medium text-gray-800 md:text-base">
                {service.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
