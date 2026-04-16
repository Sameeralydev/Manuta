import { useEffect } from 'react'

function Seo({ title }) {
  useEffect(() => {
    document.title = title
  }, [title])

  return null
}

export default Seo
