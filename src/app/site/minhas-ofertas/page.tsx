"use client";
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Search, ChevronDown, Plus, Plane } from 'lucide-react'
import { clsx } from 'clsx'
import Image from 'next/image'

interface Oferta {
  offerId: string
  offerStatus: string // "Ativa", "Inativo", "Em Utilizacao"
  loyaltyProgram: string // "TudoAzul", "Smiles", etc
  offerType: string // "Comum", "Liminar"
  accountLogin: string
  createdAt: string
  availableQuantity: number
}

interface ApiResponse {
  totalQuantityOffers: number
  offers: Oferta[]
}

export default function MinhasOfertasPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [ofertas, setOfertas] = useState<Oferta[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [showPlane, setShowPlane] = useState(false)
  
  // Estados dos filtros
  const [filtroStatus, setFiltroStatus] = useState<string[]>([])
  const [filtroPrograma, setFiltroPrograma] = useState<string[]>([])
  const [filtroTipo, setFiltroTipo] = useState<string[]>([])
  
  // Ref para o dropdown
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowFilters(false)
      }
    }
    
    if (showFilters) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showFilters])

  // Buscar ofertas da API através da rota Next.js (resolve CORS)
  useEffect(() => {
    const fetchOfertas = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch('/api/offers', { cache: 'no-store' })
        if (response.ok) {
          const data: ApiResponse = await response.json()
          // A API retorna { totalQuantityOffers, offers }
          if (data && Array.isArray(data.offers)) {
            setOfertas(data.offers)
          } else {
            setOfertas([])
          }
        } else {
          setError('Erro ao carregar ofertas')
        }
      } catch (err) {
        console.error('Erro ao buscar ofertas:', err)
        setError('Erro ao carregar ofertas')
      } finally {
        setLoading(false)
      }
    }

    fetchOfertas()
  }, [])

  // Animação do avião passando periodicamente
  useEffect(() => {
    // Mostra o avião imediatamente ao carregar a página
    setShowPlane(true)
    setTimeout(() => {
      setShowPlane(false)
    }, 8000)

    // Depois continua passando periodicamente
    const planeInterval = setInterval(() => {
      setShowPlane(true)
      setTimeout(() => {
        setShowPlane(false)
      }, 8000) // Avião fica visível por 8 segundos (tempo da animação)
    }, 20000) // Passa a cada 20 segundos

    return () => clearInterval(planeInterval)
  }, [])

  // Função para toggle de filtros
  const toggleFiltro = (tipo: 'status' | 'programa' | 'tipo', valor: string) => {
    if (tipo === 'status') {
      setFiltroStatus(prev => 
        prev.includes(valor) ? prev.filter(v => v !== valor) : [...prev, valor]
      )
    } else if (tipo === 'programa') {
      setFiltroPrograma(prev => 
        prev.includes(valor) ? prev.filter(v => v !== valor) : [...prev, valor]
      )
    } else if (tipo === 'tipo') {
      setFiltroTipo(prev => 
        prev.includes(valor) ? prev.filter(v => v !== valor) : [...prev, valor]
      )
    }
  }

  // Função para limpar todos os filtros
  const limparFiltros = () => {
    setFiltroStatus([])
    setFiltroPrograma([])
    setFiltroTipo([])
  }

  // Filtragem completa
  const ofertasFiltradas = Array.isArray(ofertas) ? ofertas.filter((oferta) => {
    // Filtro de busca
    const matchSearch = 
      oferta.accountLogin?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      oferta.offerId?.toLowerCase().includes(searchTerm.toLowerCase())
    
    // Filtro de status
    const matchStatus = filtroStatus.length === 0 || 
      filtroStatus.some(s => oferta.offerStatus.toLowerCase().includes(s.toLowerCase()))
    
    // Filtro de programa
    const matchPrograma = filtroPrograma.length === 0 || 
      filtroPrograma.some(p => oferta.loyaltyProgram.toLowerCase().includes(p.toLowerCase()))
    
    // Filtro de tipo
    const matchTipo = filtroTipo.length === 0 || 
      filtroTipo.includes(oferta.offerType)
    
    return matchSearch && matchStatus && matchPrograma && matchTipo
  }) : []

  // Contador de filtros ativos
  const filtrosAtivos = filtroStatus.length + filtroPrograma.length + filtroTipo.length

  const getProgramLogo = (program: string) => {
    const programLower = program.toLowerCase()
    if (programLower.includes('smiles')) return '/smiles.png'
    if (programLower.includes('azul')) return '/tudoazul.png'
    if (programLower.includes('latam')) return '/LatamPass.png'
    if (programLower.includes('portugal') || programLower.includes('tap')) return '/airportugal.png'
    return '/logo.png'
  }

  const formatarData = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('pt-BR', { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric' 
      })
    } catch {
      return dateString
    }
  }

  const formatarMilhas = (milhas: number) => {
    return milhas.toLocaleString('pt-BR')
  }

  const getStatusInfo = (status: string) => {
    const statusLower = status.toLowerCase()
    if (statusLower === 'ativa') {
      return { label: 'Ativa', color: 'green' }
    } else if (statusLower === 'inativo') {
      return { label: 'Inativo', color: 'gray' }
    } else if (statusLower.includes('utilizacao')) {
      return { label: 'Em utilização', color: 'blue' }
    }
    return { label: status, color: 'gray' }
  }

return (
    <div className="min-h-screen bg-gray-50 py-8 relative overflow-hidden">
      {/* Avião voando */}
      {showPlane && (
        <div className="plane-container">
          <Plane className="plane-icon" size={40} />
        </div>
      )}

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-700">Minhas ofertas</h1>
          <Link
            href="/site/anunciar"
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Nova oferta
          </Link>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-sm">
          {/* Card Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <h2 className="text-lg font-semibold text-gray-900">Todas ofertas</h2>
              
              <div className="flex-1 flex gap-4">
                {/* Search Input */}
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Login de acesso, ID da oferta..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-4 pr-12 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-500" />
                </div>

                {/* Filtros Dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <button 
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors relative"
                  >
                    <span className="text-gray-700">Filtros</span>
                    {filtrosAtivos > 0 && (
                      <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                        {filtrosAtivos}
                      </span>
                    )}
                    <ChevronDown className={clsx(
                      "w-5 h-5 text-gray-500 transition-transform",
                      showFilters && "rotate-180"
                    )} />
                  </button>

                  {/* Dropdown Menu */}
                  {showFilters && (
                    <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 animate-fadeIn">
                      <div className="p-4">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-semibold text-gray-900">Filtros</h3>
                          <button 
                            onClick={limparFiltros}
                            className="text-sm text-blue-500 hover:text-blue-600 font-medium"
                          >
                            Limpar tudo
                          </button>
                        </div>

                        {/* Status Filter */}
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">Status</h4>
                          <div className="space-y-2">
                            {['Ativa', 'Inativo', 'Em Utilizacao'].map(status => (
                              <label key={status} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                                <input
                                  type="checkbox"
                                  checked={filtroStatus.includes(status)}
                                  onChange={() => toggleFiltro('status', status)}
                                  className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="text-sm text-gray-700">
                                  {status === 'Em Utilizacao' ? 'Em utilização' : status}
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>

                        {/* Programa Filter */}
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">Programa</h4>
                          <div className="space-y-2">
                            {['TudoAzul', 'Smiles', 'LATAM', 'TAP'].map(programa => (
                              <label key={programa} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                                <input
                                  type="checkbox"
                                  checked={filtroPrograma.includes(programa)}
                                  onChange={() => toggleFiltro('programa', programa)}
                                  className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="text-sm text-gray-700">{programa}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        {/* Tipo Filter */}
                        <div>
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">Tipo</h4>
                          <div className="space-y-2">
                            {['Comum', 'Liminar'].map(tipo => (
                              <label key={tipo} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                                <input
                                  type="checkbox"
                                  checked={filtroTipo.includes(tipo)}
                                  onChange={() => toggleFiltro('tipo', tipo)}
                                  className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="text-sm text-gray-700">{tipo}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              </div>
            ) : error ? (
              <div className="py-16 text-center">
                <p className="text-red-600">{error}</p>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Programa
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      ID da oferta
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Login
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Milhas disponíveis
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Data
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {ofertasFiltradas.map((oferta, index) => {
                    const statusInfo = getStatusInfo(oferta.offerStatus)
                    return (
                      <tr key={oferta.offerId || index} className="hover:bg-gray-50 transition-colors animate-fadeIn">
                        {/* Programa */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center p-2">
                              <Image 
                                src={getProgramLogo(oferta.loyaltyProgram)}
                                alt={oferta.loyaltyProgram}
                                width={48}
                                height={48}
                                className="max-w-full max-h-full object-contain"
                              />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">{oferta.loyaltyProgram}</div>
                              <div className="text-sm text-gray-500">{oferta.offerType}</div>
                            </div>
                          </div>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4">
                          {statusInfo.color === 'green' && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                              {statusInfo.label}
                            </span>
                          )}
                          {statusInfo.color === 'blue' && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                              {statusInfo.label}
                            </span>
                          )}
                          {statusInfo.color === 'gray' && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                              <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                              {statusInfo.label}
                            </span>
                          )}
                        </td>

                        {/* ID da oferta */}
                        <td className="px-6 py-4">
                          <span className="text-gray-900 font-mono text-sm">{oferta.offerId}</span>
                        </td>

                        {/* Login */}
                        <td className="px-6 py-4">
                          <span className="text-gray-700">{oferta.accountLogin}</span>
                        </td>

                        {/* Milhas disponíveis */}
                        <td className="px-6 py-4">
                          <span className="text-gray-900 font-medium">{formatarMilhas(oferta.availableQuantity)}</span>
                        </td>

                        {/* Data */}
                        <td className="px-6 py-4">
                          <span className="text-gray-700">{formatarData(oferta.createdAt)}</span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}
          </div>

          {/* Empty State */}
          {!loading && !error && ofertasFiltradas.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-gray-500">Nenhuma oferta encontrada.</p>
            </div>
          )}
        </div>
</div>
</div>
)
}
