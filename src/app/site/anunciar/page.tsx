"use client";
import { useState } from 'react'
import { Stepper, type Step } from '../../components/Stepper'
import { ProgramSelector, type Program } from '../../components/ProgramSelector'
import { ChevronDown, Lock } from 'lucide-react'
import { useOffer } from '../../contexts/OfferContext'
import { useRouter } from 'next/navigation'

const steps: Step[] = [
  {
    number: 1,
    title: 'Passo 1',
    description: 'Escolha o programa',
    status: 'active'
  },
  {
    number: 2,
    title: 'Passo 2',
    description: 'Oferte suas milhas',
    status: 'pending'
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

const programs: Program[] = [
  { id: 'tudoazul', name: 'TudoAzul', logo: '/tudoazul.png' },
  { id: 'smiles', name: 'Smiles', logo: '/smiles.png' },
  { id: 'latampass', name: 'LATAM Pass', logo: '/LatamPass.png' },
  { id: 'airportugal', name: 'TAP Air Portugal', logo: '/airportugal.png' }
]

export default function Page() {
  const router = useRouter()
  const { updateOfferData } = useOffer()
  const [selectedProgram, setSelectedProgram] = useState('')
  const [produto, setProduto] = useState('liminar')

  const handleProsseguir = () => {
    if (selectedProgram) {
      // Salva os dados do Passo 1
      updateOfferData({
        program: selectedProgram,
        product: produto
      })
      // Navega para o passo 2
      router.push('/site/anunciar/passo-2')
    }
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-8">
              <span className="text-blue-500">01.</span> Escolha o programa de fidelidade
            </h1>

            {/* Program Selector */}
            <div className="mb-8">
              <ProgramSelector
                programs={programs}
                selected={selectedProgram}
                onChange={setSelectedProgram}
              />
            </div>

            {/* Form Fields */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Produto Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Produto
                </label>
                <div className="relative">
                  <select
                    value={produto}
                    onChange={(e) => setProduto(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="liminar">Liminar</option>
                    <option value="milhas">Milhas</option>
                    <option value="pontos">Pontos</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-500 pointer-events-none" />
                </div>
              </div>

              {/* CPF's Disponíveis */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CPF&apos;s Disponíveis
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value="ilimitado"
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                  />
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="flex justify-end">
              <button
                onClick={handleProsseguir}
                disabled={!selectedProgram}
                className="px-8 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
              >
                Prosseguir
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </main>

          {/* Right Sidebar - Instructions */}
          <aside className="hidden lg:block">
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Selecione o programa
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Escolha de qual programa de fidelidade você quer vender suas milhas. Use apenas contas em seu nome.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
