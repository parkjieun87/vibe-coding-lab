'use client'

import { useState } from 'react'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ChevronDown, Map } from 'lucide-react'

export function FilterBar() {
  const [sort, setSort] = useState('score')
  const [budget, setBudget] = useState('all')
  const [cityType, setCityType] = useState('all')
  const [coworkingOnly, setCoworkingOnly] = useState(false)
  const [mapView, setMapView] = useState(false)

  const sortLabels: Record<string, string> = {
    score: '노마드스코어',
    cost: '비용 낮은순',
    internet: '인터넷 빠른순',
  }

  const budgetLabels: Record<string, string> = {
    all: '예산 제한없음',
    '100': '100만원 이하',
    '150': '150만원 이하',
    '200': '200만원 이하',
  }

  const typeLabels: Record<string, string> = {
    all: '전체 유형',
    대도시: '대도시',
    중소도시: '중소도시',
    해안도시: '해안도시',
    역사도시: '역사도시',
  }

  const triggerCls = cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'gap-1.5')

  return (
    <div className="sticky top-16 z-40 border-b bg-background/90 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger className={triggerCls}>
              {sortLabels[sort]}
              <ChevronDown className="h-3.5 w-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-44">
              <DropdownMenuLabel>정렬 기준</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={sort} onValueChange={(v) => setSort(v)}>
                <DropdownMenuRadioItem value="score">노마드스코어</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="cost">비용 낮은순</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="internet">인터넷 빠른순</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className={triggerCls}>
              {budgetLabels[budget]}
              <ChevronDown className="h-3.5 w-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-44">
              <DropdownMenuLabel>월 예산</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={budget} onValueChange={(v) => setBudget(v)}>
                <DropdownMenuRadioItem value="100">100만원 이하</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="150">150만원 이하</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="200">200만원 이하</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="all">제한없음</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className={triggerCls}>
              {typeLabels[cityType]}
              <ChevronDown className="h-3.5 w-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-36">
              <DropdownMenuLabel>도시 유형</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={cityType} onValueChange={(v) => setCityType(v)}>
                <DropdownMenuRadioItem value="all">전체</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="대도시">대도시</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="중소도시">중소도시</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="해안도시">해안도시</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="역사도시">역사도시</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex items-center gap-2 px-1">
            <Switch
              id="coworking"
              checked={coworkingOnly}
              onCheckedChange={setCoworkingOnly}
            />
            <Label htmlFor="coworking" className="text-sm cursor-pointer">
              코워킹
            </Label>
          </div>

          <div className="ml-auto">
            <button
              className={cn(
                buttonVariants({ variant: mapView ? 'default' : 'outline', size: 'sm' }),
                'gap-1.5'
              )}
              onClick={() => setMapView(!mapView)}
            >
              <Map className="h-3.5 w-3.5" />
              지도 뷰
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
