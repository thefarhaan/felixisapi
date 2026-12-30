import { cn } from '@/lib/utils'

// The dashboard's one segmented-control idiom (pill bar with a solid active
// segment), shared by the Keys tabs and the Analytics range toggle. ModelsTabs
// renders the same visual with NavLinks for routed tabs. On a narrow screen
// the bar scrolls sideways instead of widening the page.
export interface SegmentOption<T extends string> {
  value: T
  label: string
}

export function SegmentedControl<T extends string>({
  value,
  onValueChange,
  options,
  ariaLabel,
  className,
}: {
  value: T
  onValueChange: (value: T) => void
  options: SegmentOption<T>[]
  ariaLabel?: string
  className?: string
}) {
  return (
    <div role="tablist" aria-label={ariaLabel} className={cn('inline-flex max-w-full flex-wrap gap-2 overflow-x-auto py-0.5 [&>button]:shrink-0', className)}>
      {options.map(o => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={value === o.value}
          onClick={() => onValueChange(o.value)}
          className={`inline-flex items-center gap-1.5 rounded-full border-2 border-border px-3.5 py-1.5 text-xs font-bold tracking-tight transition-all shadow-[2px_2px_0px_var(--brutal-ink)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none ${
            value === o.value
              ? 'bg-primary text-primary-foreground'
              : 'bg-card text-foreground hover:bg-[#bef264] hover:text-[#0f172a] dark:hover:bg-secondary dark:hover:text-foreground'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
