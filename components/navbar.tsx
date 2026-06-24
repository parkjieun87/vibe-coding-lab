import Link from 'next/link'
import { Input } from '@/components/ui/input'
import { buttonVariants } from '@/components/ui/button'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/server'
import { LogoutButton } from '@/components/logout-button'

export async function Navbar() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-xl">🇰🇷</span>
          <span className="font-bold text-lg tracking-tight">NOMAD KOREA</span>
        </Link>

        <div className="relative flex-1 max-w-sm mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="도시명 검색..."
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0 ml-auto">
          {user ? (
            <>
              <span className="text-sm text-muted-foreground hidden sm:block truncate max-w-[160px]">
                {user.email}
              </span>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}
              >
                로그인
              </Link>
              <Link
                href="/register"
                className={cn(buttonVariants({ size: 'sm' }))}
              >
                가입하기
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
