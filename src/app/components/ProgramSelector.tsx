"use client";
import { clsx } from 'clsx'
import Image from 'next/image'

export interface Program {
  id: string
  name: string
  logo: string
}

interface ProgramSelectorProps {
  programs: Program[]
  selected: string
  onChange: (programId: string) => void
}

export function ProgramSelector({ programs, selected, onChange }: ProgramSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {programs.map((program) => (
        <button
          key={program.id}
          type="button"
          onClick={() => onChange(program.id)}
          className={clsx(
            "relative border-2 rounded-xl p-6 transition-all hover:border-blue-400 hover:shadow-lg",
            "flex items-center justify-center min-h-[140px]",
            selected === program.id 
              ? "border-blue-500 bg-blue-50 shadow-md" 
              : "border-gray-200 bg-white"
          )}
        >
          <Image 
            src={program.logo} 
            alt={program.name}
            width={240}
            height={90}
            className="max-h-24 w-full object-contain px-2"
          />
          {selected === program.id && (
            <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-fadeIn">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </button>
      ))}
    </div>
  )
}
