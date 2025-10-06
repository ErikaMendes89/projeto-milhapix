"use client";
import { useState, useEffect, useCallback } from 'react'
import { Stepper, type Step } from '../../../components/Stepper'
import { RefreshCw, ChevronDown, ArrowLeft, ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { clsx } from 'clsx'
import { useOffer } from '../../../contexts/OfferContext'

interface RankingItem {
  mile_value: number
  description: string // "essa será sua posição" | "outro vendedor abaixo de você" | "outro vendedor acima de você"
  position: number
}

const steps: Step[] = [
  {
    number: 1,
    title: 'Passo 1',
    description: 'Escolha a companhia aérea',
    status: 'completed'
  },
  {
    number: 2,
    title: 'Passo 2',
    description: 'Oferte suas milhas',
    status: 'active'
  },
  {
    number: 3,
    title: 'Passo 3',
    description: 'Insira os dados do programa',
    status: 'pending'
  },
  {
    number: 4,
    title: 'Passo 4',
    description: 'Pedido finalizado',
    status: 'pending'
  }
]

const recebimentoOpcoes = ['Imediato', 'em 2 dias', 'em 7 dias', 'Depois do voo']

export default function Passo2Page() {
  const router = useRouter()
  const { updateOfferData, offerData } = useOffer()
  const [queroReceber, setQueroReceber] = useState('Imediato')
  const [milhasOfertadas, setMilhasOfertadas] = useState('10.000')
  const [valorPorMil, setValorPorMil] = useState('25,00')
  const [definirMedia, setDefinirMedia] = useState(false)
  const [recebimento, setRecebimento] = useState(24325.23)
  const [ranking, setRanking] = useState<RankingItem[]>([])
  const [loadingRanking, setLoadingRanking] = useState(false)

  // Carrega os dados do contexto ao montar o componente
  useEffect(() => {
    if (offerData.milesOffered) setMilhasOfertadas(offerData.milesOffered)
    if (offerData.valuePerThousand) setValorPorMil(offerData.valuePerThousand)
    if (offerData.receiveType) setQueroReceber(offerData.receiveType)
    if (offerData.defineAverage !== undefined) setDefinirMedia(offerData.defineAverage)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Função para buscar ranking da API através da rota Next.js (resolve CORS)
  const fetchRanking = useCallback(async (value: string) => {
    const numericValue = parseFloat(value.replace(',', '.'))
    if (isNaN(numericValue) || numericValue <= 0) {
      setRanking([])
      return
    }

    setLoadingRanking(true)
    try {
      const response = await fetch(
        `/api/ranking?mile_value=${numericValue.toFixed(2)}`,
        { cache: 'no-store' }
      )
      if (response.ok) {
        const data = await response.json()
        setRanking(data || [])
      } else {
        setRanking([])
      }
    } catch (error) {
      console.error('Erro ao buscar ranking:', error)
      setRanking([])
    } finally {
      setLoadingRanking(false)
    }
  }, [])

  // Debounce para não fazer muitas requisições
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRanking(valorPorMil)
    }, 500) // Aguarda 500ms após a última digitação

    return () => clearTimeout(timer)
  }, [valorPorMil, fetchRanking])

  // Calcula o valor de recebimento
  useEffect(() => {
    const milhas = parseFloat(milhasOfertadas.replace(/\./g, '').replace(',', '.')) || 0
    const valor = parseFloat(valorPorMil.replace(',', '.')) || 0
    const total = (milhas / 1000) * valor
    setRecebimento(total)
  }, [milhasOfertadas, valorPorMil])

  // Atualiza o contexto em tempo real para o Header acompanhar
  useEffect(() => {
    updateOfferData({
      milesOffered: milhasOfertadas,
      valuePerThousand: valorPorMil
    })
  }, [milhasOfertadas, valorPorMil, updateOfferData])

  const handleVoltar = () => {
    router.push('/site/anunciar')
  }

  const handleProsseguir = () => {
    // Salva os dados do Passo 2
    updateOfferData({
      receiveType: queroReceber,
      milesOffered: milhasOfertadas,
      valuePerThousand: valorPorMil,
      defineAverage: definirMedia
    })
    router.push('/site/anunciar/passo-3')
  }

  const formatarMilhas = (valor: string) => {
    const numeros = valor.replace(/\D/g, '')
    return numeros.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  }

  const handleMilhasChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valor = e.target.value
    setMilhasOfertadas(formatarMilhas(valor))
  }

  const handleValorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let valor = e.target.value
    // Remove tudo exceto números e vírgula
    valor = valor.replace(/[^\d,]/g, '')
    // Garante apenas uma vírgula
    const parts = valor.split(',')
    if (parts.length > 2) {
      valor = parts[0] + ',' + parts.slice(1).join('')
    }
    // Limita a 2 casas decimais após a vírgula
    if (parts[1] && parts[1].length > 2) {
      valor = parts[0] + ',' + parts[1].substring(0, 2)
    }
    setValorPorMil(valor)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-[280px_1fr_320px] gap-8">
          {/* Left Sidebar - Stepper */}
          <aside className="hidden lg:block">
            <Stepper steps={steps} />
          </aside>

          {/* Main Content */}
          <main className="bg-white rounded-2xl shadow-sm p-8">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-semibold text-gray-900">
                <span className="text-blue-500">02.</span> Oferte suas milhas
              </h1>
              <div className="bg-red-50 border border-red-200 px-4 py-2 rounded-lg">
                <p className="text-sm text-red-600 font-medium">
                  Escolha entre R$ 14,00 e R$ 16,56
                </p>
              </div>
            </div>

            {/* Quero receber */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Quero receber
              </label>
              <div className="flex flex-wrap gap-3">
                {recebimentoOpcoes.map((opcao) => (
                  <button
                    key={opcao}
                    type="button"
                    onClick={() => setQueroReceber(opcao)}
                    className={clsx(
                      "px-6 py-2.5 rounded-full font-medium transition-all",
                      queroReceber === opcao
                        ? "bg-blue-500 text-white"
                        : "bg-white border-2 border-gray-300 text-gray-700 hover:border-blue-300"
                    )}
                  >
                    {opcao}
                  </button>
                ))}
              </div>
            </div>

            {/* Milhas ofertadas e Valor */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Milhas ofertadas */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Milhas ofertadas
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={milhasOfertadas}
                    onChange={handleMilhasChange}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                  />
                  <RefreshCw className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-500" />
                </div>
              </div>

              {/* Valor a cada 1.000 milhas */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor a cada 1.000 milhas
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500 font-medium text-lg">
                    R$
                  </span>
                  <input
                    type="text"
                    value={valorPorMil}
                    onChange={handleValorChange}
                    placeholder="0,00"
                    className="w-full pl-12 pr-12 py-3 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-lg"
                  />
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />
                </div>
              </div>
            </div>

            {/* Toggle - Definir média */}
            <div className="mb-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDefinirMedia(!definirMedia)}
                className={clsx(
                  "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                  definirMedia ? "bg-blue-500" : "bg-gray-300"
                )}
              >
                <span
                  className={clsx(
                    "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                    definirMedia ? "translate-x-6" : "translate-x-1"
                  )}
                />
              </button>
              <span className="text-sm text-gray-600">
                Definir média de milhas por passageiro
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center">
              <button
                onClick={handleVoltar}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                Voltar
              </button>
              <button
                onClick={handleProsseguir}
                className="px-8 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                Prosseguir
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </main>

          {/* Right Sidebar - Info Cards */}
          <aside className="hidden lg:flex flex-col gap-6">
            {/* Média de milhas */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Média de milhas
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Ao vender mais de 20.000 milhas, ative as Opções Avançadas para definir a média de milhas por emissão.
              </p>
            </div>

            {/* Ranking das ofertas */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Ranking das ofertas
              </h3>
              {loadingRanking ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                </div>
              ) : ranking.length > 0 ? (
                <ul className="space-y-3">
                  {ranking.map((item, index) => {
                    const isUser = item.description === "essa será sua posição"
                    const isAbove = item.description.includes("acima de você")
                    const isBelow = item.description.includes("abaixo de você")
                    
                    return (
                      <li
                        key={index}
                        className={clsx(
                          "flex items-center justify-between py-2 px-3 rounded-lg transition-all",
                          isUser && "bg-teal-50 border-2 border-teal-200"
                        )}
                      >
                        <span className={clsx(
                          "text-sm font-medium",
                          isUser ? "text-teal-700" : "text-gray-600"
                        )}>
                          {item.position}º
                        </span>
                        <div className="flex items-center gap-2">
                          <span className={clsx(
                            "text-sm font-semibold",
                            isUser ? "text-teal-700" : "text-gray-900"
                          )}>
                            R$ {item.mile_value.toFixed(2).replace('.', ',')}
                          </span>
                          {isUser && (
                            <span className="bg-teal-500 text-white text-xs font-medium px-2 py-1 rounded animate-fadeIn">
                              Você
                            </span>
                          )}
                          {isAbove && (
                            <span className="text-xs text-red-500">↑</span>
                          )}
                          {isBelow && (
                            <span className="text-xs text-green-500">↓</span>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm text-gray-500 mb-2">
                    Digite um valor para ver o ranking
                  </p>
                  <p className="text-xs text-gray-400">
                    Veja onde sua oferta ficará posicionada
                  </p>
                </div>
              )}
            </div>

            {/* Receba até */}
            <div className="bg-teal-50 rounded-2xl p-6">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Receba até:
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-teal-600">R$</span>
                <span className="text-4xl font-bold text-teal-600">
                  {recebimento.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

