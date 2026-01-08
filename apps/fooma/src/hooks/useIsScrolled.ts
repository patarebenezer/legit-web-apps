import { useState, useEffect } from 'react'

export const useIsScrolled = () => {
  const [scrollWidth, setscrollWidth] = useState(0)

  useEffect(() => {
    const updateScrollDirection = () => {
      setscrollWidth(window.pageYOffset)
    }

    window.addEventListener('scroll', updateScrollDirection) // add event listener

    return () => {
      window.removeEventListener('scroll', updateScrollDirection) // clean up
    }
  }, [scrollWidth])

  return scrollWidth
}
