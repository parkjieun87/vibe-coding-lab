'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'

interface RatingStarsProps {
  rating: number
  reviewCount: number
  onOpenModal: () => void
}

export function RatingStars({ rating, reviewCount, onOpenModal }: RatingStarsProps) {
  const [hovered, setHovered] = useState<number | null>(null)

  const displayRating = hovered ?? rating
  const fullStars = Math.floor(displayRating)
  const hasHalf = displayRating % 1 >= 0.5

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= fullStars || (star === fullStars + 1 && hasHalf)
          return (
            <button
              key={star}
              onClick={onOpenModal}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(null)}
              className="transition-transform hover:scale-110 focus:outline-none"
              aria-label={`별점 ${star}점`}
            >
              <Star
                className={`h-4 w-4 transition-colors ${
                  filled
                    ? 'fill-amber-400 text-amber-400'
                    : 'fill-muted text-muted-foreground'
                } ${hovered !== null && star <= hovered ? 'fill-amber-500 text-amber-500' : ''}`}
              />
            </button>
          )
        })}
      </div>
      <span className="text-sm font-semibold">{rating.toFixed(1)}</span>
      <span className="text-sm text-muted-foreground">({reviewCount}명)</span>
    </div>
  )
}
