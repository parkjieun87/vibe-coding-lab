import { Button } from '@/components/ui/button'

export function CTASection() {
  return (
    <section className="bg-indigo-900 py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          경험한 도시를 평가하고 기여하세요
        </h2>
        <p className="mt-4 text-lg text-indigo-200">
          별점을 남기고 노마드 커뮤니티를 함께 만들어가요
        </p>
        <div className="mt-8">
          <Button size="lg" variant="secondary" className="gap-2 text-base px-8">
            이메일로 시작하기 →
          </Button>
        </div>
      </div>
    </section>
  )
}
