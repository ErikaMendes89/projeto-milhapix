"use client";
import { useState } from 'react'
import { Stepper, type Step } from '../../../components/Stepper'
import { Eye, EyeOff, Check, ArrowLeft, ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { clsx } from 'clsx'
import Image from 'next/image'
import { useOffer } from '../../../contexts/OfferContext'
import { useToast } from '../../../components/Toast'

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
    status: 'active'
  },
  {
    number: 4,
    title: 'Passo 4',
    description: 'Pedido finalizado',
    status: 'pending'
  }
]

export default function Passo3Page() {
  const router = useRouter()
  const { updateOfferData, submitOffer } = useOffer()
  const { showToast } = useToast()
  const [cpf, setCpf] = useState('')
  const [login, setLogin] = useState('')
  const [senha, setSenha] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [telefone, setTelefone] = useState('')
  const [telefoneVerificado, setTelefoneVerificado] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleVoltar = () => {
    router.push('/site/anunciar/passo-2')
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!cpf || cpf.length < 14) {
      newErrors.cpf = 'CPF inválido'
    }
    if (!login) {
      newErrors.login = 'Login é obrigatório'
    }
    if (!senha || senha.length < 4) {
      newErrors.senha = 'Senha deve ter no mínimo 4 caracteres'
    }
    // Valida telefone: mínimo 10 dígitos (fixo) ou 11 dígitos (celular)
    const numerosTelefone = telefone.replace(/\D/g, '')
    if (!telefone || numerosTelefone.length < 10) {
      newErrors.telefone = 'Telefone inválido'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleConcluir = async () => {
    if (!validateForm()) {
      showToast('Preencha todos os campos corretamente', 'error')
      return
    }

    // Salva os dados do Passo 3
    updateOfferData({
      cpf,
      login,
      password: senha,
      phone: telefone
    })

    // Envia para a API
    setSubmitting(true)
    const success = await submitOffer()
    setSubmitting(false)

    if (success) {
      showToast('Oferta criada com sucesso!', 'success')
      router.push('/site/anunciar/passo-4')
    } else {
      showToast('Erro ao criar oferta. Tente novamente.', 'error')
    }
  }

  const formatarCPF = (valor: string) => {
    const numeros = valor.replace(/\D/g, '')
    return numeros
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})/, '$1-$2')
      .replace(/(-\d{2})\d+?$/, '$1')
  }

  const formatarTelefone = (valor: string) => {
    // Remove tudo que não é número
    let numeros = valor.replace(/\D/g, '')
    
    // Se começar com 55 (código do Brasil), remove para evitar duplicação
    if (numeros.startsWith('55') && numeros.length > 2) {
      numeros = numeros.slice(2)
    }
    
    // Limita a 11 dígitos (DDD + número)
    numeros = numeros.slice(0, 11)
    
    // Aplica a máscara progressivamente conforme o usuário digita
    if (numeros.length === 0) return ''
    if (numeros.length <= 2) {
      // Apenas DDD: +55 (11
      return `+55 (${numeros}`
    }
    if (numeros.length <= 6) {
      // DDD + início: +55 (11) 9
      return `+55 (${numeros.slice(0, 2)}) ${numeros.slice(2)}`
    }
    if (numeros.length <= 10) {
      // Telefone fixo: +55 (11) 3456-7890
      return `+55 (${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`
    }
    // Celular: +55 (11) 99999-8888
    return `+55 (${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7, 11)}`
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
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-2xl font-semibold text-gray-900">
                <span className="text-blue-500">03.</span> Insira os dados do programa de fidelidade
              </h1>
              <Image 
                src="/tudoazul.png" 
                alt="TudoAzul" 
                width={100}
                height={30}
                className="h-8 w-auto"
              />
            </div>

            {/* Form Fields */}
            <div className="space-y-6 mb-8">
              {/* CPF do Titular e Login de acesso */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* CPF do Titular */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CPF do Titular <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={cpf}
                    onChange={(e) => {
                      setCpf(formatarCPF(e.target.value))
                      if (errors.cpf) setErrors({ ...errors, cpf: '' })
                    }}
                    placeholder="000.000.000-00"
                    maxLength={14}
                    className={clsx(
                      "w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all",
                      errors.cpf 
                        ? "border-red-300 focus:ring-red-500" 
                        : "border-gray-300 focus:ring-blue-500 focus:border-transparent"
                    )}
                  />
                  {errors.cpf && (
                    <p className="text-red-500 text-xs mt-1 animate-fadeIn">{errors.cpf}</p>
                  )}
                </div>

                {/* Login de acesso */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Login de acesso <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={login}
                    onChange={(e) => {
                      setLogin(e.target.value)
                      if (errors.login) setErrors({ ...errors, login: '' })
                    }}
                    placeholder="Seu login"
                    className={clsx(
                      "w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all",
                      errors.login 
                        ? "border-red-300 focus:ring-red-500" 
                        : "border-gray-300 focus:ring-blue-500 focus:border-transparent"
                    )}
                  />
                  {errors.login && (
                    <p className="text-red-500 text-xs mt-1 animate-fadeIn">{errors.login}</p>
                  )}
                </div>
              </div>

              {/* Senha de acesso e Telefone para autenticação */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Senha de acesso */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Senha de acesso <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={senha}
                      onChange={(e) => {
                        setSenha(e.target.value)
                        if (errors.senha) setErrors({ ...errors, senha: '' })
                      }}
                      placeholder="••••"
                      className={clsx(
                        "w-full px-4 py-3 pr-12 border rounded-lg focus:outline-none focus:ring-2 transition-all",
                        errors.senha 
                          ? "border-red-300 focus:ring-red-500" 
                          : "border-gray-300 focus:ring-blue-500 focus:border-transparent"
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded transition-colors"
                      aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5 text-blue-500" />
                      ) : (
                        <Eye className="w-5 h-5 text-blue-500" />
                      )}
                    </button>
                  </div>
                  {errors.senha && (
                    <p className="text-red-500 text-xs mt-1 animate-fadeIn">{errors.senha}</p>
                  )}
                </div>

                {/* Telefone para autenticação */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone para autenticação <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={telefone}
                      onChange={(e) => {
                        const valorFormatado = formatarTelefone(e.target.value)
                        setTelefone(valorFormatado)
                        if (errors.telefone) setErrors({ ...errors, telefone: '' })
                        // Verifica se o telefone está completo (10 ou 11 dígitos)
                        const numeros = valorFormatado.replace(/\D/g, '')
                        if (numeros.length >= 10) {
                          setTimeout(() => setTelefoneVerificado(true), 800)
                        } else {
                          setTelefoneVerificado(false)
                        }
                      }}
                      placeholder="+55 (00) 00000-0000"
                      className={clsx(
                        "w-full px-4 py-3 pr-20 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent transition-all",
                        errors.telefone 
                          ? "border-red-300 focus:ring-red-500"
                          : telefoneVerificado 
                            ? "border-green-300 focus:ring-green-500" 
                            : "border-gray-300 focus:ring-blue-500"
                      )}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                      {telefoneVerificado && (
                        <div className="bg-green-500 rounded-full p-0.5 animate-fadeIn">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                      <svg className="w-5 h-5 text-green-500" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                    </div>
                  </div>
                  {errors.telefone && (
                    <p className="text-red-500 text-xs mt-1 animate-fadeIn">{errors.telefone}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
              <button
                onClick={handleVoltar}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                Voltar
              </button>
              
              <p className="text-sm text-gray-600">
                Ao prosseguir você concorda com os{' '}
                <a href="#" className="text-blue-500 hover:underline font-medium">
                  termos de uso
                </a>
              </p>

              <button
                onClick={handleConcluir}
                disabled={submitting}
                className="px-8 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {submitting ? 'Enviando...' : 'Concluir'}
                {!submitting && <ArrowRight className="w-5 h-5" />}
              </button>
            </div>
          </main>

          {/* Right Sidebar - Info Card */}
          <aside className="hidden lg:block">
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Dados da Conta
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Por favor, insira os dados da conta que deseja cadastrar e verifique se estão corretos.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

