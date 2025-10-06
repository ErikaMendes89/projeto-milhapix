import { NextResponse } from 'next/server'

// GET - Listar ofertas
export async function GET(){
  const url = 'https://api.milhaspix.com/simulate-offers-list'
  const res = await fetch(url, { next: { revalidate: 0 } })
  const data = await res.json().catch(()=>([]))
  return NextResponse.json(data, { status: res.status })
}

// POST - Criar nova oferta
export async function POST(req: Request){
  try {
    const body = await req.json()
    
    // Aqui você faria o POST real para a API externa se existisse
    // const url = 'https://api.milhaspix.com/create-offer'
    // const res = await fetch(url, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(body)
    // })
    
    // Por enquanto, simula sucesso
    console.log('Nova oferta criada:', body)
    
    return NextResponse.json({ 
      success: true, 
      message: 'Oferta criada com sucesso',
      data: body 
    }, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar oferta:', error)
    return NextResponse.json({ 
      success: false, 
      message: 'Erro ao criar oferta' 
    }, { status: 500 })
  }
}
