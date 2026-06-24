import { Progress } from '@/components/ui/progress'

interface ScoreBarProps {
  value: number
  max?: number
  label: string
  displayValue: string
  icon: string
}

export function ScoreBar({ value, max = 10, label, displayValue, icon }: ScoreBarProps) {
  const percentage = (value / max) * 100

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <span>{icon}</span>
          <span>{label}</span>
        </span>
        <span className="font-semibold text-foreground">{displayValue}</span>
      </div>
      <Progress value={percentage} className="h-2" />
    </div>
  )
}
