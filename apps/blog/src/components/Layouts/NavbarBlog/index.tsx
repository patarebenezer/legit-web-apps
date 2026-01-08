import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import cx from 'classnames'

import { BlogLogo, HamburgerIcon, CloseIcon } from '@/configs/Images'
import { NavList, NavItem, DropdownNavItem, DropdownNavItemChild } from '@/components/Layouts/Nav'
import { SearchIcon } from '@/configs/Images'
import SearchField from '@/components/SearchField'
import { useGetCategories } from '@/services/'
import { BLOG_PATH, CATEGORY_PATH, HOME_PATH } from '@/constants/pathnames'
import Container from '../Container'
import { upperCase } from 'lodash'

const NavbarBlog = () => {
  const { data } = useGetCategories()
  const router = useRouter()

  const [isOpen, setIsOpen] = useState(false)

  const toggleNavbar = () => setIsOpen(prev => !prev)

  useEffect(() => {
    setIsOpen(false)
  }, [router.asPath])

  // if (loading || error) return null

  const renderCategories = (className: string = '') => {
    if (!data) return null
    const currentCategory = router.query?.category
    return data?.categories?.nodes?.map((category: any) => (
      <NavItem
        key={category?.id}
        className={cx(className, {
          '!text-dandelion-500': currentCategory === `${category.slug}`
        })}
      >
        {category?.children?.edges?.length > 0 ? (
          <DropdownNavItem label={upperCase(category?.name)}>
            {category?.children?.edges?.map((child: any) => (
              <DropdownNavItemChild key={child?.node?.id}>
                <Link href={CATEGORY_PATH(child?.node?.slug)}>{child?.node?.name}</Link>
              </DropdownNavItemChild>
            ))}
          </DropdownNavItem>
        ) : (
          <Link className='uppercase' href={CATEGORY_PATH(category.slug)}>
            {category?.name}
          </Link>
        )}
      </NavItem>
    ))
  }

  return (
    <nav className='border-b-none sm:border-b sm:border-white-12 sticky top-0 z-50 shadow bg-scaffold-100'>
      <div className='relative'>
        <Container className='flex flex-row sm:flex-col pt-5 pb-3 sm:space-y-6 space-y-0 justify-between'>
          <Link href={HOME_PATH()}>
            <Image src={BlogLogo} alt='Fooma Logo' className='w-[165px] sm:w-[257px]' priority />
          </Link>
          <NavList className='hidden sm:flex justify-between items-center'>
            <div className='flex space-x-8 items-center'>
              <NavItem className={cx({ '!text-dandelion-500': router.asPath === BLOG_PATH() })}>
                <Link className='uppercase' href={BLOG_PATH()}>
                  HOME
                </Link>
              </NavItem>
              {renderCategories()}
            </div>

            <NavItem>
              <Image className='inline-block' src={SearchIcon} alt='Search' />
            </NavItem>
          </NavList>

          <Image
            onClick={toggleNavbar}
            className='inline-flex sm:hidden'
            src={isOpen ? CloseIcon : HamburgerIcon}
            alt='Hamburger'
          />
        </Container>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key='dropdown'
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className='sm:hidden absolute bg-scaffold-80 backdrop-blur-2xl w-full z-50'
            >
              <NavList className='flex flex-col w-full my-6 space-y-4 h-screen'>
                <NavItem
                  className={cx('justify-between px-6', { 'text-dandelion-500': router.asPath === BLOG_PATH() })}
                >
                  <Link href={BLOG_PATH()}>HOME</Link>
                </NavItem>
                {renderCategories('px-6')}
              </NavList>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Container className='sm:hidden block pb-4'>
        <SearchField
          onSearch={q => {
            console.log(q)
          }}
          placeholder='Search article and topik'
        />
      </Container>
    </nav>
  )
}

export default NavbarBlog
