"use client";
import { useEffect, useState } from 'react'

async function fetchRanking(value: number){
  // usa rota interna para evitar CORS
  const res = await fetch(`/api/ranking?mile_value=${value.toFixed(2)}`, { cache: 'no-store' })
  if(!res.ok) throw new Error('Erro ao buscar ranking')
  return res.json()
}

export default function RankingPanel({ mileValue }: { mileValue: number }){
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if(!mileValue || mileValue <= 0) { setItems([]); return }
    const ctrl = new AbortController()
    const t = setTimeout(async () => {
      try{
        setLoading(true)
        setError(null)
        const data = await fetchRanking(mileValue)
        setItems(Array.isArray(data) ? data : data?.data ?? [])
      }catch(e: any){
        setError(e?.message ?? 'Falha ao carregar ranking')
      }finally{ setLoading(false) }
    }, 400) // debounce 400ms

    return () => { clearTimeout(t); ctrl.abort() }
  }, [mileValue])

  return (
    <aside className="card h-full">
      <h3 className="text-base font-semibold mb-3">Ranking (atualiza a cada digitação)</h3>
      {loading && <p className="text-sm">Carregando…</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {!loading && !error && items?.length === 0 && (
        <p className="text-sm text-slate-500">Digite um valor de milheiro para ver o ranking.</p>
      )}
      <ul className="space-y-2 max-h-[480px] overflow-auto pr-1">
        {items?.map((it, idx) => (
          <li key={idx} className="flex items-start justify-between border rounded-xl p-3">
            <div>
              <p className="text-sm font-medium">{it?.program || it?.name || `#${idx+1}`}</p>
              {it?.notes && <p className="text-xs text-slate-500">{it.notes}</p>}
            </div>
            <div className="text-right">
              {it?.score != null && <p className="text-sm font-semibold">{it.score}</p>}
              {it?.price && <p className="text-xs text-slate-500">{it.price}</p>}
            </div>
          </li>
        ))}
      </ul>
    </aside>
  )
}
