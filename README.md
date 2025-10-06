# MilhasPix — Anunciar Ofertas ✈️

Plataforma para anunciar e gerenciar ofertas de milhas aéreas com integração de APIs em tempo real.

---

## 📋 Sobre o Projeto

Sistema completo de gestão de ofertas de milhas com:
- **Fluxo multi-etapas** para criação de ofertas (4 passos)
- **Integração com APIs** externas para ranking e listagem
- **Validações e máscaras** em inputs (CPF, telefone, valores)
- **Animações e efeitos visuais** (confetes, avião voando)
- **Design responsivo** seguindo especificações do Figma

### APIs Utilizadas
- **Ranking**: `https://api.milhaspix.com/simulate-ranking?mile_value=X`
- **Ofertas**: `https://api.milhaspix.com/simulate-offers-list`

---

## ✨ Funcionalidades

### 🎯 Criação de Ofertas (4 Passos)
1. **Passo 1**: Seleção do programa de fidelidade (TudoAzul, Smiles, LATAM, TAP)
2. **Passo 2**: Definição de milhas e valor por milheiro com **ranking em tempo real**
3. **Passo 3**: Dados da conta (CPF, login, senha, telefone)
4. **Passo 4**: Confirmação com **efeito de confetes** 🎉

### 📊 Gestão de Ofertas
- **Listagem completa** de ofertas com filtros
- **Busca** por ID ou login
- **Filtros múltiplos**: Status, Programa, Tipo
- **Animação de avião** atravessando a tela ✈️

### 🎨 Recursos Visuais
- **Máscaras de input**: CPF, telefone, valores monetários
- **Validações em tempo real** com feedback visual
- **Tooltips informativos**
- **Menu de usuário** no header
- **Valor do simulador** atualizado em tempo real no header
- **Animações**: fade in, confetes, avião, bounce
- **Toggle show/hide** para senhas

---

## 🛠️ Tecnologias

- **Next.js 14** (App Router)
- **React 18** (Hooks, Context API)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (ícones)
- **clsx** (classes condicionais)

---

## 🚀 Como Rodar Localmente

### Pré-requisitos
- **Node.js** 18+ instalado
- **npm** ou **yarn** ou **pnpm**

### Passo a Passo

#### 1️⃣ Clone o repositório
```bash
git clone <seu-repositorio>
cd milhaspix-anunciar
```

#### 2️⃣ Instale as dependências
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

#### 3️⃣ Execute o servidor de desenvolvimento
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

#### 4️⃣ Acesse no navegador
Abra [http://localhost:3000](http://localhost:3000)

A página principal será **Minhas Ofertas** (`/site/minhas-ofertas`)

---

## 📂 Estrutura do Projeto

```
milhaspix-anunciar/
├── src/
│   ├── app/
│   │   ├── api/                    # Rotas API (proxies para resolver CORS)
│   │   │   ├── offers/route.ts     # GET/POST ofertas
│   │   │   └── ranking/route.ts    # GET ranking
│   │   ├── components/             # Componentes reutilizáveis
│   │   │   ├── Header.tsx          # Cabeçalho com menu usuário
│   │   │   ├── Stepper.tsx         # Indicador de passos
│   │   │   ├── ProgramSelector.tsx # Seletor de programas
│   │   │   └── Toast.tsx           # Sistema de notificações
│   │   ├── contexts/               # Context API
│   │   │   └── OfferContext.tsx    # Estado global das ofertas
│   │   ├── site/
│   │   │   ├── anunciar/           # Fluxo de criação de oferta
│   │   │   │   ├── page.tsx        # Passo 1: Seleção programa
│   │   │   │   ├── passo-2/        # Passo 2: Milhas e valores
│   │   │   │   ├── passo-3/        # Passo 3: Dados da conta
│   │   │   │   └── passo-4/        # Passo 4: Sucesso (confetes!)
│   │   │   ├── minhas-ofertas/     # Listagem de ofertas
│   │   │   └── layout.tsx          # Layout com providers
│   │   ├── globals.css             # Estilos globais + animações
│   │   └── page.tsx                # Redirect inicial
│   └── public/                     # Assets estáticos
│       ├── logo.png                # Logo MilhasPix
│       ├── tudoazul.png            # Logo TudoAzul
│       ├── smiles.png              # Logo Smiles
│       ├── LatamPass.png           # Logo LATAM Pass
│       └── airportugal.png         # Logo TAP Air Portugal
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

---

## 🗺️ Rotas da Aplicação

### Páginas Principais
- **`/`** → Redireciona para `/site/minhas-ofertas`
- **`/site/minhas-ofertas`** → Listagem de ofertas com filtros
- **`/site/anunciar`** → Passo 1: Escolher programa
- **`/site/anunciar/passo-2`** → Passo 2: Definir milhas e valor
- **`/site/anunciar/passo-3`** → Passo 3: Dados da conta
- **`/site/anunciar/passo-4`** → Passo 4: Confirmação

### API Routes (Proxies)
- **`/api/offers`** → Proxy para `https://api.milhaspix.com/simulate-offers-list`
- **`/api/ranking?mile_value=X`** → Proxy para `https://api.milhaspix.com/simulate-ranking`

> **Nota**: Os proxies foram criados para resolver problemas de CORS ao chamar as APIs externas.

---

## 🎨 Funcionalidades Especiais

### Input com Máscaras
- **CPF**: `000.000.000-00`
- **Telefone**: `+55 (00) 00000-0000`
- **Valores**: `R$ 0.000,00`

### Integração de API em Tempo Real
- Ao digitar o **valor por milheiro** no Passo 2, o sistema:
  - Faz debounce de 500ms
  - Chama a API de ranking
  - Atualiza a lista em tempo real
  - Destaca sua posição no ranking

### Header Dinâmico
- **Minhas Ofertas**: Mostra menu do usuário
- **Anunciar**: Mostra valor calculado do simulador + menu

### Animações
- **Confetes**: Chovem na tela de sucesso (Passo 4)
- **Avião**: Atravessa a tela na página Minhas Ofertas
- **Fade In**: Elementos aparecem suavemente
- **Bounce**: Emoji de celebração pula

---

## 🧪 Como Testar

### Fluxo Completo
1. Acesse `http://localhost:3000`
2. Você será redirecionado para **Minhas Ofertas**
3. Clique em **"Nova oferta"**
4. **Passo 1**: Selecione um programa (ex: TudoAzul)
5. **Passo 2**: 
   - Digite milhas (ex: 25.000)
   - Digite valor por milheiro (ex: 16,50)
   - Veja o ranking atualizar em tempo real
   - Note o valor total no header
6. **Passo 3**:
   - Preencha CPF, login, senha, telefone
   - Clique no ícone do olho para mostrar/ocultar senha
7. **Passo 4**: Veja os confetes caírem! 🎉
8. Clique em **"Ver minhas ofertas"** para voltar

### Testando Filtros
1. Na página **Minhas Ofertas**
2. Clique em **"Filtros"**
3. Marque opções (ex: Status: Ativa, Programa: TudoAzul)
4. A tabela filtra automaticamente
5. Clique em **"Limpar tudo"** para resetar

---

## 📝 Notas Importantes

- As APIs de ofertas retornam dados **simulados** (3 ofertas fixas)
- O POST para criar ofertas é **simulado localmente** (console.log)
- As máscaras de input foram otimizadas para evitar loops infinitos
- O Context API gerencia o estado entre os passos
- Todas as animações são CSS puro (sem bibliotecas externas)

---

## 🐛 Problemas Comuns

### Erro de CORS
Se aparecer erro de CORS, certifique-se de que está usando as rotas `/api/` internas, não as URLs externas diretamente.

### Loop Infinito
Se encontrar "Maximum update depth exceeded", verifique se as funções do Context estão memoizadas com `useCallback`.

### Imagens não aparecem
Certifique-se de que as imagens estão na pasta `public/`:
- `logo.png`
- `tudoazul.png`
- `smiles.png`
- `LatamPass.png`
- `airportugal.png`

---

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais e de demonstração.

---

## 🎯 Próximos Passos

- [ ] Integrar com API real de criação de ofertas
- [ ] Adicionar autenticação de usuários
- [ ] Implementar paginação na listagem
- [ ] Adicionar gráficos de performance
- [ ] Dark mode

---

**Desenvolvido com ❤️ para a melhor experiência em gestão de milhas!** ✈️
