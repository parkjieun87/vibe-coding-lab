import { CityCard } from '@/components/city-card'
import type { City } from '@/data/cities'

interface CityGridProps {
  cities: City[]
}

export function CityGrid({ cities }: CityGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cities.map((city) => (
        <CityCard key={city.id} city={city} />
      ))}
    </div>
  )
}
