import { useEffect, useState } from 'react'

function getRoute() {
  const hash = window.location.hash
  if (hash.startsWith('#/encomenda')) return 'encomenda'
  if (hash.startsWith('#/termos')) return 'termos'
  return 'home'
}

// Roteamento simples por hash: "#/encomenda" abre encomenda, "#/termos" abre os termos; demais hashes ficam na página inicial.
export function useRoute() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    function handleHashChange() {
      setRoute(getRoute())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return route
}
