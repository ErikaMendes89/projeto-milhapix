"use client";
import { useEffect, useState } from 'react'
import { Stepper, type Step } from '../../../components/Stepper'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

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
    status: 'completed'
  },
  {
    number: 3,
    title: 'Passo 3',
    description: 'Insira os dados do programa',
    status: 'completed'
  },
  {
    number: 4,
    title: 'Passo 4',
    description: 'Pedido finalizado',
    status: 'active'
  }
]

interface Confetti {
  id: number
  left: number
  backgroundColor: string
  animationDuration: number
  animationDelay: number
}

export default function Passo4Page() {
  const [confetti, setConfetti] = useState<Confetti[]>([])

  useEffect(() => {
    // Cores vibrantes do confete
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', 
      '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
      '#F8B739', '#52D273', '#FF85A2', '#7B68EE'
    ]

    // Cria 80 confetes com posições e animações aleatórias
    const newConfetti: Confetti[] = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100, // Posição horizontal aleatória (0-100%)
      backgroundColor: colors[Math.floor(Math.random() * colors.length)],
      animationDuration: 3 + Math.random() * 4, // 3-7 segundos
      animationDelay: Math.random() * 2 // 0-2 segundos de delay
    }))

    setConfetti(newConfetti)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-8 relative overflow-hidden">
      {/* Confetti Animation */}
      {confetti.map((conf) => (
        <div
          key={conf.id}
          className="confetti"
          style={{
            left: `${conf.left}%`,
            backgroundColor: conf.backgroundColor,
            animationDuration: `${conf.animationDuration}s`,
            animationDelay: `${conf.animationDelay}s`,
          }}
        />
      ))}

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Left Sidebar - Stepper */}
          <aside className="hidden lg:block">
            <Stepper steps={steps} />
          </aside>

          {/* Main Content - Success Message */}
          <main className="bg-white rounded-2xl shadow-sm p-8 lg:p-16">
            <div className="max-w-2xl mx-auto text-center">
              {/* Success Icon/Image */}
              <div className="mb-8 flex justify-center">
                <div className="w-32 h-32 relative">
                  {/* Emoji de celebração */}
                  <div className="text-8xl animate-bounce">🎉</div>
                </div>
              </div>

              {/* Success Title */}
              <h1 className="text-3xl font-bold text-blue-500 mb-6 animate-fadeIn">
                Ordem de venda criada com sucesso!
              </h1>

              {/* Description */}
              <p className="text-lg text-gray-700 mb-10 leading-relaxed animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                Agora é só aguardar — assim que suas milhas forem vendidas, o valor será transferido direto para sua conta via Pix.
              </p>

              {/* Action Button */}
              <Link
                href="/site/minhas-ofertas"
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 hover:scale-105 transition-all text-lg shadow-lg hover:shadow-xl animate-fadeIn"
                style={{ animationDelay: '0.4s' }}
              >
                Ver minhas ofertas
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

