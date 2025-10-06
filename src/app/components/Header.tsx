"use client";
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { User, Settings, LogOut, ChevronDown, Info } from 'lucide-react'
import { clsx } from 'clsx'
import { useOffer } from '../contexts/OfferContext'

export function Header(){
  const pathname = usePathname()
  const { getEstimatedValue } = useOffer()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  
  // Define se mostra menu de usuário ou valor simulado
  const isOfertasPage = pathname?.includes('minhas-ofertas')
  
  // Calcula o valor estimado
  const estimatedValue = getEstimatedValue()
  const displayValue = estimatedValue > 0 
    ? `R$ ${estimatedValue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : 'R$ 0,00'
  
  // Fechar dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowUserMenu(false)
      }
    }
    
    if (showUserMenu) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showUserMenu])

  return (
    <header className="bg-blue-500 text-white sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4 flex items-center justify-between py-4">
        <Link href="/site/minhas-ofertas" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <Image 
            src="/logo.png" 
            alt="MilhasPix" 
            width={120} 
            height={30}
            className="h-8 w-auto"
          />
        </Link>
        
        <div className="flex items-center gap-3">
          {/* Valor Simulado com Tooltip - Apenas nas páginas de Anunciar */}
          {!isOfertasPage && (
            <div className="relative">
              <div 
                className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg cursor-help"
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                <span className="font-semibold">{displayValue}</span>
                <Info className="w-4 h-4 opacity-70" />
              </div>
              
              {/* Tooltip */}
              {showTooltip && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-gray-900 text-white text-sm p-3 rounded-lg shadow-xl animate-fadeIn z-50">
                  <p className="leading-relaxed">
                    {estimatedValue > 0 
                      ? 'Este é o valor total estimado baseado nas milhas e valor por milheiro que você definiu no simulador.'
                      : 'Preencha os dados do simulador para ver o valor estimado aqui.'}
                  </p>
                  <div className="absolute -top-2 right-4 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-gray-900"></div>
                </div>
              )}
            </div>
          )}

          {/* Menu de Usuário - Sempre visível */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/30 transition-all"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
                <span className="font-medium hidden sm:inline">Meu perfil</span>
              </div>
              <ChevronDown className={clsx(
                "w-4 h-4 transition-transform",
                showUserMenu && "rotate-180"
              )} />
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden animate-fadeIn z-50">
                <div className="p-2">
                  <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors text-left">
                    <User className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">Minha conta</span>
                  </button>
                  
                  <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors text-left">
                    <Settings className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">Configurações</span>
                  </button>
                  
                  <div className="border-t border-gray-200 my-2"></div>
                  
                  <button className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-left">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Sair</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
