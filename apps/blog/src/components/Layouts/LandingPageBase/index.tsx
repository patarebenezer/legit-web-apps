import { createContext, useContext, useRef } from 'react'

import NavbarLanding from '../NavbarLanding'
import Footer from '../Footer'

type Iprops = {
  children: React.ReactNode
}

type LandingPageContextType = {
  scrollToBrands: () => void
  scrollToContactUs: () => void
  brandRef: React.RefObject<any>
  contactUsRef: React.RefObject<any>
}

const LandingPageContext = createContext<LandingPageContextType>({
  scrollToBrands: () => {},
  scrollToContactUs: () => {},
  brandRef: { current: null },
  contactUsRef: { current: null }
})

function LandingPageBase(props: Iprops) {
  const brandRef = useRef<HTMLElement>(null)
  const contactUsRef = useRef<HTMLElement>(null)

  const scrollToBrands = () => {
    if (brandRef.current) {
      brandRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToContactUs = () => {
    if (contactUsRef.current) {
      contactUsRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <LandingPageContext.Provider value={{ scrollToBrands, scrollToContactUs, brandRef, contactUsRef }}>
      <NavbarLanding />
      {props.children}
      <Footer />
    </LandingPageContext.Provider>
  )
}

export default LandingPageBase

function useLandingPageContext() {
  const context = useContext(LandingPageContext)
  if (!context) {
    throw new Error('useLandingPageContext must be used within a LandingPageContext Provider')
  }
  return context
}

export { useLandingPageContext }
