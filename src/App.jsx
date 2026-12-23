import { useEffect, useRef } from 'react'
import { BoloShowcase } from '@/components/BoloShowcase'
import { useRoute } from '@/hooks/useRoute'
import { PedidoPage } from '@/pages/Pedido'
import { TermosPage } from '@/pages/Termos'

export default function App() {
  const route = useRoute()
  const previousRouteRef = useRef(route)

  // Ao trocar de página, volta para o topo (sem interferir em âncoras como #avaliacoes)
  useEffect(() => {
    if (previousRouteRef.current !== route) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      previousRouteRef.current = route
    }
  }, [route])

  return (
    <main>
      {route === 'encomenda' ? (
        <PedidoPage />
      ) : route === 'termos' ? (
        <TermosPage />
      ) : (
        <BoloShowcase />
      )}
    </main>
  )
}
