import { useEffect } from 'react'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Sun Power EPC` : 'Sun Power EPC Pvt. Ltd. | Solar Solutions in Kutch, Gujarat'
  }, [title])
}
