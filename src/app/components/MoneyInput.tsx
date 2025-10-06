"use client";
import { useState, useEffect, useRef } from 'react'

interface MoneyInputProps {
  label?: string
  placeholder?: string
  value?: number
  onChange?: (valueNumber: number) => void
  required?: boolean
}

function maskBRLFromNumber(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2
  }).format(value)
}

function parseBRLToNumber(str: string): number {
  const cleaned = str.replace(/[^\d,]/g, '').replace(',', '.')
  return parseFloat(cleaned) || 0
}

export default function MoneyInput({ 
  label = 'Valor do milheiro (R$)', 
  placeholder = 'R$ 0,00', 
  value, 
  onChange, 
  required 
}: MoneyInputProps){
  const [display, setDisplay] = useState(value ? maskBRLFromNumber(value) : '')
  const lastNotified = useRef<number | null>(null)

  useEffect(() => {
    if (typeof value === 'number' && value !== lastNotified.current){
      setDisplay(maskBRLFromNumber(value))
      lastNotified.current = value
    }
  }, [value])

  function handleInput(e: React.ChangeEvent<HTMLInputElement>){
    const raw = e.target.value
    // Mantém a digitação livre e formata suavemente
    setDisplay(raw)
    const n = parseBRLToNumber(raw)
    onChange?.(n)
  }

  function handleBlur(){
    const n = parseBRLToNumber(display)
    setDisplay(n ? maskBRLFromNumber(n) : '')
  }

  return (
    <div>
      {label && <label className="label">{label}</label>}
      <input
        className="input"
        inputMode="decimal"
        placeholder={placeholder}
        value={display}
        required={required}
        onChange={handleInput}
        onBlur={handleBlur}
      />
      <p className="text-xs text-slate-500 mt-1">Digite o valor por 1.000 milhas (ex.: R$ 16,50).</p>
    </div>
  )
}
