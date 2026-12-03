import { useEffect } from 'react'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | SunPower EPC` : 'SunPower EPC Pvt. Ltd. | Solar Solutions in Kutch, Gujarat'
  }, [title])
}
