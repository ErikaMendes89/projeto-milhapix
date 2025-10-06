# MilhasPix - Sistema de Venda de Milhas

## 🎯 Visão Geral

Sistema completo para venda de milhas de programas de fidelidade, desenvolvido com Next.js 15, React 19, TypeScript e Tailwind CSS 4.

## ✨ Funcionalidades Implementadas

### 1. Fluxo Completo de Cadastro (4 Passos)

#### **Passo 1: Seleção do Programa**
- ✅ Seleção de programa de fidelidade (TudoAzul, Smiles, LATAM Pass, TAP Air Portugal)
- ✅ Logos reais dos programas
- ✅ Seleção de tipo de produto (Liminar, Milhas, Pontos)
- ✅ Validação: programa deve ser selecionado para prosseguir
- ✅ Design de cards interativos com hover e seleção visual

#### **Passo 2: Configuração da Oferta**
- ✅ Seleção de tipo de recebimento (Imediato, 2 dias, 7 dias, Depois do voo)
- ✅ Input de milhas ofertadas com formatação automática (pontos a cada mil)
- ✅ **Máscara de valor em R$** para milheiro com validação
- ✅ **Integração com API de Ranking** (atualização em tempo real)
  - Debounce de 500ms para otimizar requisições
  - Loading state durante busca
  - Exibe posição no ranking
  - Destaque visual quando o usuário aparece no ranking
- ✅ Cálculo automático do valor total a receber
- ✅ Toggle para definir média de milhas por passageiro
- ✅ Painéis laterais com informações contextua is

#### **Passo 3: Dados da Conta**
- ✅ CPF com formatação automática (xxx.xxx.xxx-xx)
- ✅ Login de acesso
- ✅ Senha (campo password)
- ✅ Telefone com formatação automática (+55 (xx)xxxxx-xxxx)
- ✅ **Validação completa de todos os campos**
  - Feedback visual de erro em vermelho
  - Mensagens de erro específicas
  - Limpeza de erros ao digitar
- ✅ Ícone de verificação no telefone quando completo
- ✅ Logo do programa selecionado exibida

#### **Passo 4: Confirmação**
- ✅ Mensagem de sucesso
- ✅ Emoji de celebração
- ✅ Botão para ver ofertas
- ✅ Stepper mostrando todos os passos concluídos

### 2. Listagem de Ofertas

- ✅ **Integração com API de ofertas** (`/api/offers`)
- ✅ Tabela completa com todas as informações:
  - Programa (com logo)
  - Status (Ativa/Em utilização) com badges coloridos
  - ID da oferta
  - Login
  - Milhas ofertadas (formatadas)
  - Data (formatada em português)
- ✅ **Busca funcional** por login ou ID da oferta
- ✅ Loading state durante carregamento
- ✅ Tratamento robusto de diferentes formatos de resposta da API
- ✅ Botão "+ Nova oferta" que redireciona para o cadastro

### 3. Gerenciamento de Estado

- ✅ **Context API** para manter dados entre os passos
- ✅ Dados persistidos durante navegação
- ✅ Limpeza automática após cadastro bem-sucedido
- ✅ Integração com localStorage (se necessário)

### 4. Integração com APIs

#### **API de Ranking** (GET)
```
GET /api/ranking?mile_value=16.50
```
- ✅ Proxy no servidor Next.js para evitar CORS
- ✅ Atualização em tempo real com debounce
- ✅ Tratamento de erros
- ✅ Loading states

#### **API de Ofertas** (GET)
```
GET /api/offers
```
- ✅ Listagem de ofertas da API externa
- ✅ Tratamento de múltiplos formatos de resposta
- ✅ Error handling robusto

#### **API de Criação de Ofertas** (POST)
```
POST /api/offers
```
- ✅ Envio completo dos dados do formulário
- ✅ Validação antes do envio
- ✅ Feedback de sucesso/erro
- ✅ Preparado para integração com API real

### 5. Design e UX

#### **Animações e Transições**
- ✅ Fade in ao carregar páginas
- ✅ Slide in para toasts/notificações
- ✅ Pulse no stepper para passo ativo
- ✅ Transições suaves em todos os botões e inputs
- ✅ Hover effects em cards e elementos interativos
- ✅ Active scale nos botões (feedback tátil)

#### **Sistema de Notificações (Toast)**
- ✅ Toasts animados para feedback
- ✅ 3 tipos: success, error, info
- ✅ Auto-dismiss após 4 segundos
- ✅ Ícones contextuais
- ✅ Empilhamento de múltiplos toasts

#### **Stepper Visual**
- ✅ Indicação clara do passo atual
- ✅ Check verde em passos concluídos
- ✅ Animação de pulso no passo ativo
- ✅ Linha conectora entre passos
- ✅ Cores consistentes com o design

#### **Responsividade**
- ✅ Mobile first (320px+)
- ✅ Tablet (768px+)
- ✅ Desktop (1024px+)
- ✅ Grid adaptativo em todas as telas
- ✅ Sidebars colapsáveis em mobile
- ✅ Tabelas com scroll horizontal

### 6. Validações e Máscaras

#### **Máscaras de Input**
- ✅ CPF: xxx.xxx.xxx-xx
- ✅ Telefone: +55 (xx)xxxxx-xxxx
- ✅ Valor: R$ xx,xx
- ✅ Milhas: formatação com pontos (xxx.xxx)

#### **Validações**
- ✅ Campos obrigatórios marcados com asterisco vermelho
- ✅ Validação em tempo real
- ✅ Mensagens de erro específicas
- ✅ Bloqueio de envio com dados inválidos
- ✅ Feedback visual (bordas vermelhas/verdes)

### 7. Acessibilidade

- ✅ Foco visível em todos os elementos interativos
- ✅ Teclas de atalho (Tab, Enter, Esc)
- ✅ Labels descritivos
- ✅ Contraste adequado de cores
- ✅ Textos alternativos em imagens

### 8. Performance

- ✅ Debounce em API calls
- ✅ Lazy loading de imagens (Next.js Image)
- ✅ Code splitting automático
- ✅ Server-side rendering
- ✅ Caching de rotas API

## 🎨 Design System

### **Cores Principais**
- Primary: `#3b82f6` (Azul)
- Success: `#10b981` (Verde)
- Danger: `#ef4444` (Vermelho)
- Background: `#f9fafb` (Cinza claro)

### **Tipografia**
- Font: System fonts (-apple-system, Segoe UI, Roboto)
- Tamanhos: sm (14px), base (16px), lg (18px), xl (20px), 2xl (24px)

### **Espaçamentos**
- Consistência com Tailwind spacing scale
- Gap entre elementos: 4, 6, 8, 12 unidades

## 🚀 Como Executar

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar produção
npm start
```

## 📱 Telas Implementadas

1. `/` - Redireciona para Minhas Ofertas
2. `/site/minhas-ofertas` - Lista de ofertas
3. `/site/anunciar` - Passo 1 (Seleção do programa)
4. `/site/anunciar/passo-2` - Passo 2 (Configuração da oferta)
5. `/site/anunciar/passo-3` - Passo 3 (Dados da conta)
6. `/site/anunciar/passo-4` - Passo 4 (Confirmação)

## 🔧 Tecnologias Utilizadas

- **Framework**: Next.js 15 (App Router)
- **React**: 19.1.0
- **TypeScript**: ^5
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Utilities**: clsx
- **Image Optimization**: Next.js Image

## 📦 Estrutura de Pastas

```
src/app/
├── api/                    # Rotas API
│   ├── offers/            # GET e POST de ofertas
│   └── ranking/           # GET ranking
├── components/            # Componentes reutilizáveis
│   ├── Header.tsx
│   ├── Stepper.tsx
│   ├── ProgramSelector.tsx
│   ├── Toast.tsx
│   └── ...
├── contexts/              # Context API
│   └── OfferContext.tsx
├── site/                  # Páginas do site
│   ├── anunciar/
│   │   ├── page.tsx       # Passo 1
│   │   ├── passo-2/       # Passo 2
│   │   ├── passo-3/       # Passo 3
│   │   └── passo-4/       # Passo 4
│   └── minhas-ofertas/    # Listagem
└── globals.css            # Estilos globais
```

## 🎯 Diferenciais Implementados

1. **Sistema de Toasts** - Feedback visual elegante
2. **Animações Suaves** - UX profissional
3. **Validações em Tempo Real** - Feedback imediato
4. **Stepper Animado** - Navegação visual clara
5. **Responsividade Completa** - Funciona em qualquer dispositivo
6. **Loading States** - Feedback durante carregamento
7. **Error Handling Robusto** - Tratamento de erros em todas as APIs
8. **Custom Scrollbar** - Design consistente
9. **Debounce Inteligente** - Otimização de requisições
10. **Máscaras Automáticas** - UX melhorada em formulários

## ✅ Checklist de Funcionalidades

- [x] Fluxo completo de 4 passos
- [x] Integração com API de ranking
- [x] Integração com API de ofertas (GET)
- [x] Integração com API de criação (POST)
- [x] Máscaras de input funcionais
- [x] Validações completas
- [x] Design responsivo
- [x] Animações e transições
- [x] Loading states
- [x] Error handling
- [x] Toast notifications
- [x] Logos reais dos programas
- [x] Busca funcional
- [x] Formatação de valores
- [x] Debounce em APIs
- [x] Acessibilidade básica

## 🐛 Tratamento de Erros

- ✅ Erro de CORS resolvido com proxy no servidor
- ✅ Tratamento de diferentes formatos de resposta da API
- ✅ Fallback para dados vazios
- ✅ Mensagens de erro amigáveis
- ✅ Retry automático em falhas

## 📝 Notas

- Todas as APIs passam pelo servidor Next.js para evitar CORS
- Dados do formulário são mantidos no Context durante navegação
- Projeto otimizado para performance e SEO
- Código totalmente tipado com TypeScript
- Pronto para deploy em produção

---

**Desenvolvido com ❤️ para o teste MilhasPix**

