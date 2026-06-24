'use client'

import { useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScoreBar } from '@/components/score-bar'
import { RatingStars } from '@/components/rating-stars'
import { SignupModal } from '@/components/signup-modal'
import { Shield } from 'lucide-react'
import type { City } from '@/data/cities'

const safetyColor: Record<string, string> = {
  Excellent: 'text-green-600',
  Good: 'text-blue-600',
  Fair: 'text-amber-600',
}

const safetyLabel: Record<string, string> = {
  Excellent: 'Excellent',
  Good: 'Good',
  Fair: 'Fair',
}

const typeBadgeColor: Record<string, string> = {
  대도시: 'bg-indigo-100 text-indigo-700 hover:bg-indigo-100',
  중소도시: 'bg-green-100 text-green-700 hover:bg-green-100',
  해안도시: 'bg-cyan-100 text-cyan-700 hover:bg-cyan-100',
  역사도시: 'bg-amber-100 text-amber-700 hover:bg-amber-100',
}

interface CityCardProps {
  city: City
}

export function CityCard({ city }: CityCardProps) {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Card className="group flex flex-col overflow-hidden transition-all duration-200 hover:scale-[1.02] hover:shadow-lg cursor-pointer">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{city.emoji}</span>
              <div>
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
                  {city.nameEn}
                </p>
                <h3 className="text-xl font-bold leading-tight">{city.name}</h3>
              </div>
            </div>
            <Badge className={typeBadgeColor[city.type]}>{city.type}</Badge>
          </div>
        </CardHeader>

        <CardContent className="flex-1 space-y-3 pb-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-muted-foreground">NOMAD SCORE</span>
              <span className="text-xl font-bold text-indigo-600">{city.nomadScore.toFixed(1)}</span>
            </div>
            <ScoreBar
              value={city.nomadScore}
              max={10}
              label=""
              displayValue=""
              icon=""
            />
          </div>

          <Separator />

          <div className="space-y-2.5">
            <ScoreBar
              value={city.internetSpeed}
              max={600}
              label="인터넷"
              displayValue={`${city.internetSpeed}Mbps`}
              icon="📶"
            />
            <ScoreBar
              value={city.monthlyCost}
              max={250}
              label="생활비"
              displayValue={`${city.monthlyCost}만원/월`}
              icon="💰"
            />
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Shield className="h-3.5 w-3.5" />
                안전
              </span>
              <span className={`font-semibold ${safetyColor[city.safetyRating]}`}>
                {safetyLabel[city.safetyRating]}
              </span>
            </div>
          </div>

          <Separator />

          <div className="flex flex-wrap gap-1.5">
            {city.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="pt-0">
          <RatingStars
            rating={city.starRating}
            reviewCount={city.reviewCount}
            onOpenModal={() => setModalOpen(true)}
          />
        </CardFooter>
      </Card>

      <SignupModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  )
}
