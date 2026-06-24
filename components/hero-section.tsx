import { Separator } from '@/components/ui/separator'
import { STATS } from '@/data/cities'

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          한국에서 노마드로 살기 좋은 도시 찾기
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          인터넷·비용·코워킹을 한눈에 비교하세요
        </p>

        <div className="mt-10 flex items-center justify-center gap-6 sm:gap-10">
          <div className="text-center">
            <p className="text-3xl font-bold text-indigo-600">
              {STATS.totalReviews.toLocaleString()}건
            </p>
            <p className="mt-1 text-sm text-muted-foreground">리뷰</p>
          </div>

          <Separator orientation="vertical" className="h-10" />

          <div className="text-center">
            <p className="text-3xl font-bold text-indigo-600">{STATS.totalCities}개</p>
            <p className="mt-1 text-sm text-muted-foreground">도시</p>
          </div>

          <Separator orientation="vertical" className="h-10" />

          <div className="text-center">
            <p className="text-3xl font-bold text-indigo-600">{STATS.totalMembers}명</p>
            <p className="mt-1 text-sm text-muted-foreground">가입</p>
          </div>
        </div>
      </div>
    </section>
  )
}
