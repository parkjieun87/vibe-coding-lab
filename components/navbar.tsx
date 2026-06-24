import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center gap-4 px-4">
        <a href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-xl">🇰🇷</span>
          <span className="font-bold text-lg tracking-tight">NOMAD KOREA</span>
        </a>

        <div className="relative flex-1 max-w-sm mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="도시명 검색..."
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0 ml-auto">
          <Button variant="ghost" size="sm">로그인</Button>
          <Button size="sm">가입하기</Button>
        </div>
      </div>
    </header>
  )
}
