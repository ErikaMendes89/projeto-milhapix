"use client";
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function OffersTable(){
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    (async () => {
      try{
        const res = await fetch('/api/offers', { cache: 'no-store' })
        if(!res.ok) throw new Error('Erro ao carregar ofertas')
        const json = await res.json()
        const list = Array.isArray(json) ? json : json?.data ?? []
        setData(list)
      }catch(e: any){ 
        setError(e?.message ?? 'Falha ao buscar ofertas') 
      }
      finally{ setLoading(false) }
    })()
  }, [])

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Minhas Ofertas</h2>
        <Link className="btn btn-primary" href="/site/anunciar">Nova Oferta</Link>
      </div>

      {loading && <p>Carregando…</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <div className="overflow-auto">
          <table className="table min-w-[640px]">
            <thead>
              <tr>
                <th>ID</th>
                <th>Programa</th>
                <th>Preço</th>
                <th>Status</th>
                <th>Criado em</th>
              </tr>
            </thead>
            <tbody>
              {data.map((o, i) => (
                <tr key={String(o.id ?? i)}>
                  <td>{o.id ?? i+1}</td>
                  <td>{o.program ?? '-'}</td>
                  <td>{o.price ?? '-'}</td>
                  <td>{o.status ?? '—'}</td>
                  <td>{o.created_at ? new Date(o.created_at).toLocaleString('pt-BR') : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
