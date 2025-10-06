"use client";
import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

interface OfferData {
  // Passo 1
  program?: string
  product?: string
  
  // Passo 2
  receiveType?: string
  milesOffered?: string
  valuePerThousand?: string
  defineAverage?: boolean
  
  // Passo 3
  cpf?: string
  login?: string
  password?: string
  phone?: string
}

interface OfferContextType {
  offerData: OfferData
  updateOfferData: (data: Partial<OfferData>) => void
  clearOfferData: () => void
  submitOffer: () => Promise<boolean>
  getEstimatedValue: () => number
}

const OfferContext = createContext<OfferContextType | undefined>(undefined)

export function OfferProvider({ children }: { children: ReactNode }) {
  const [offerData, setOfferData] = useState<OfferData>({})

  const updateOfferData = useCallback((data: Partial<OfferData>) => {
    setOfferData(prev => ({ ...prev, ...data }))
  }, [])

  const clearOfferData = useCallback(() => {
    setOfferData({})
  }, [])

  const submitOffer = useCallback(async (): Promise<boolean> => {
    try {
      const response = await fetch('/api/offers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(offerData),
      })

      if (response.ok) {
        setOfferData({})
        return true
      }
      return false
    } catch (error) {
      console.error('Erro ao enviar oferta:', error)
      return false
    }
  }, [offerData])

  const getEstimatedValue = useCallback((): number => {
    const miles = parseFloat(offerData.milesOffered?.replace(/\D/g, '') || '0')
    const valuePerThousand = parseFloat(offerData.valuePerThousand?.replace(',', '.') || '0')
    
    if (miles > 0 && valuePerThousand > 0) {
      return (miles / 1000) * valuePerThousand
    }
    
    return 0
  }, [offerData.milesOffered, offerData.valuePerThousand])

  return (
    <OfferContext.Provider value={{ offerData, updateOfferData, clearOfferData, submitOffer, getEstimatedValue }}>
      {children}
    </OfferContext.Provider>
  )
}

export function useOffer() {
  const context = useContext(OfferContext)
  if (context === undefined) {
    throw new Error('useOffer must be used within an OfferProvider')
  }
  return context
}

