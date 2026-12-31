import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from '@/lib/api'
import { toast } from '@/lib/toast'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Zap, Trash2 } from 'lucide-react'

interface CacheStats {
  enabled: boolean
  ttlSeconds: number
  maxEntries: number
  maxTemperature: number
  hits: number
  misses: number
  entries: number
  savedTokens: number
}

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}

/**
 * Free-Quota Saver: live response cache toggle, token/request savings, and clear control.
 */
export function CacheQuotaSection() {
  const queryClient = useQueryClient()

  const { data } = useQuery<CacheStats>({
    queryKey: ['cache-stats'],
    queryFn: () => apiFetch<CacheStats>('/api/cache/stats'),
    refetchInterval: 15_000,
  })

  const toggle = useMutation({
    mutationFn: (enabled: boolean) =>
      apiFetch<{ enabled: boolean }>('/api/cache/config', {
        method: 'PUT',
        body: JSON.stringify({ enabled }),
      }),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['cache-stats'] })
      toast.success(res.enabled ? 'Response cache enabled — saving free quota' : 'Response cache paused')
    },
  })

  const clear = useMutation({
    mutationFn: () => apiFetch<{ cleared: number }>('/api/cache', { method: 'DELETE' }),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['cache-stats'] })
      toast.success(`Cleared ${res.cleared} cached response${res.cleared === 1 ? '' : 's'}`)
    },
  })

  const { data: footerSetting } = useQuery<{ enabled: boolean }>({
    queryKey: ['usage-footer-setting'],
    queryFn: () => apiFetch<{ enabled: boolean }>('/api/settings/usage-footer'),
  })

  const toggleFooter = useMutation({
    mutationFn: (enabled: boolean) =>
      apiFetch<{ enabled: boolean }>('/api/settings/usage-footer', {
        method: 'PUT',
        body: JSON.stringify({ enabled }),
      }),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['usage-footer-setting'] })
      toast.success(res.enabled ? 'Claude token usage footer enabled' : 'Claude token usage footer hidden')
    },
  })

  const footerEnabled = footerSetting?.enabled ?? true

  const enabled = data?.enabled ?? true
  const hits = data?.hits ?? 0
  const totalLookups = hits + (data?.misses ?? 0)
  const hitRate = totalLookups > 0 ? Math.round((hits / totalLookups) * 100) : 0

  return (
    <section className="rounded-3xl border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-medium flex items-center gap-2">
            <Zap className="size-3.5 text-primary" />
            Free-Quota Saver (Response Cache)
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Serves identical prompts from local memory so your provider free quota is never spent twice.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{enabled ? 'Active' : 'Off'}</span>
            <Switch
              checked={enabled}
              disabled={toggle.isPending}
              onCheckedChange={(checked) => toggle.mutate(checked)}
              aria-label="Toggle response cache"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={clear.isPending || (data?.entries ?? 0) === 0}
            onClick={() => clear.mutate()}
          >
            <Trash2 className="size-3.5" />
            Clear ({data?.entries ?? 0})
          </Button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border bg-background/40 px-3.5 py-2.5">
          <div className="text-[11px] text-muted-foreground">Cache Hits</div>
          <div className="mt-0.5 text-base font-semibold tabular-nums">{formatNumber(hits)}</div>
        </div>
        <div className="rounded-2xl border bg-background/40 px-3.5 py-2.5">
          <div className="text-[11px] text-muted-foreground">Hit Rate</div>
          <div className="mt-0.5 text-base font-semibold tabular-nums text-primary">{hitRate}%</div>
        </div>
        <div className="rounded-2xl border bg-background/40 px-3.5 py-2.5">
          <div className="text-[11px] text-muted-foreground">Tokens Saved</div>
          <div className="mt-0.5 text-base font-semibold tabular-nums">{formatNumber(data?.savedTokens ?? 0)}</div>
        </div>
        <div className="rounded-2xl border bg-background/40 px-3.5 py-2.5">
          <div className="text-[11px] text-muted-foreground">TTL / Max Entries</div>
          <div className="mt-0.5 text-sm font-medium tabular-nums">
            {data ? `${Math.round(data.ttlSeconds / 60)}m · ${data.maxEntries}` : '—'}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 border-t pt-3.5">
        <div>
          <div className="text-xs font-medium">Claude Token Usage Footer</div>
          <div className="text-[11px] text-muted-foreground">
            Appends routed model, input/output tokens, and latency at the end of Claude replies.
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-muted-foreground">{footerEnabled ? 'On' : 'Off'}</span>
          <Switch
            checked={footerEnabled}
            disabled={toggleFooter.isPending}
            onCheckedChange={(checked) => toggleFooter.mutate(checked)}
            aria-label="Toggle Claude token usage footer"
          />
        </div>
      </div>
    </section>
  )
}
