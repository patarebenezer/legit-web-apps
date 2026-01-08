import { useRef, useState, useCallback, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'

import { LandingLogo, DownloadIcon, Arrow } from '@/configs/Images'
import Button from '@/components/Button'
import { NavItem, NavList } from '@/components/Layouts/Nav'
import { useClickOutside } from '@/hooks'
import Container from '../Container'
import { ONE_LINK_FOOMA } from '@/constants'
import { HOME_PATH } from '@/constants/pathnames'

import { useLandingPageContext } from '../LandingPageBase'

const NavbarLanding = () => {
  const dropdownRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const { scrollToBrands, scrollToContactUs } = useLandingPageContext()

  const [isOpen, setIsOpen] = useState(false)
  const [isRotated, setIsRotated] = useState(false)

  const rotateArrow = () => setIsRotated(prev => !prev)
  const toggleNavbar = () => setIsOpen(prev => !prev)

  const onClickOutside = useCallback(() => {
    if (isOpen) {
      setIsOpen(false)
      rotateArrow()
    }
  }, [isOpen])

  useClickOutside(dropdownRef, onClickOutside)

  const handleDownload = () => {
    if (typeof window !== 'undefined') {
      window.open(ONE_LINK_FOOMA, '_blank')
    }
  }

  useEffect(() => {
    setIsOpen(false)
    rotateArrow()
  }, [router.pathname])

  return (
    <nav className='border-b border-white-12 sticky top-0 z-50 shadow bg-scaffold-50' ref={dropdownRef}>
      <div className='bg-scaffold-20 backdrop-blur-2xl'>
        <div className='relative'>
          <Container className='flex py-5 justify-between'>
            <Link href={HOME_PATH()}>
              <Image src={LandingLogo} alt='Fooma Logo' />
            </Link>
            <NavList className='flex space-x-8'>
              <NavItem className='hidden sm:inline-flex' onClick={scrollToBrands}>
                Brands
              </NavItem>
              <NavItem className='hidden sm:inline-flex' onClick={scrollToContactUs}>
                Contact us
              </NavItem>
              {/* <NavItem className='hidden sm:inline-flex'>
              <Link href={BLOG_PATH()}>Blog</Link>
            </NavItem> */}
              <Button
                className='hidden sm:flex justify-center items-center space-x-2 px-3 bg-red-500 rounded-full'
                onClick={handleDownload}
              >
                <Image src={DownloadIcon} alt='Download Icon' /> <span>Download Fooma</span>
              </Button>

              <NavItem onClick={toggleNavbar} className='sm:hidden inline-flex'>
                <motion.div
                  animate={{
                    rotate: isRotated ? -180 : 0
                  }}
                  onClick={rotateArrow}
                >
                  <Image className='inline-block sm:hidden' src={Arrow} alt='arrow' />
                </motion.div>
              </NavItem>
            </NavList>
          </Container>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              key='dropdown'
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className='sm:hidden shadow w-full z-50'
            >
              <NavList className='flex flex-col w-full h-full justify-center items-center space-y-4 pb-4'>
                <NavItem className='font-extrabold text-xl' onClick={scrollToBrands}>
                  Brands
                </NavItem>
                <NavItem className='font-extrabold text-xl' onClick={scrollToContactUs}>
                  Contact us
                </NavItem>
                {/* <NavItem className='font-extrabold text-xl'>
                <Link href={BLOG_PATH()}>Blog</Link>
              </NavItem> */}
                <NavItem>
                  <Button
                    className='flex justify-center items-center space-x-2 px-3 py-1 bg-red-500 rounded-full'
                    onClick={handleDownload}
                  >
                    <Image src={DownloadIcon} alt='Download Icon' /> <span>Download Fooma</span>
                  </Button>
                </NavItem>
              </NavList>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

export default NavbarLanding
