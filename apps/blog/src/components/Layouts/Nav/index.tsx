import Image from 'next/image'
import { FC, ReactNode, useState, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import cx from 'classnames'

import { Arrow } from '@/configs/Images'
import { useClickOutside } from '@/hooks'

interface NavItemProps {
  children: ReactNode
  onClick?: () => void
  className?: string
}

export const NavItem: FC<NavItemProps> = ({ children, onClick, className }) => {
  // const hover = useMotionValue(0)
  // const opacity = useTransform(hover, [1, 0.5], [0.5, 1])

  return (
    <motion.li
      className={cx('cursor-pointer', className)}
      style={{
        color: '#fff',
        // opacity,
        transition: 'color 0.3s ease-in-out'
      }}
      // onMouseEnter={() => hover.set(1)}
      // onMouseLeave={() => hover.set(0)}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.li>
  )
}

interface DropdownNavItemProps {
  label: ReactNode
  children: ReactNode
  className?: string
}

export const DropdownNavItem: FC<DropdownNavItemProps> = ({ label, children, className }) => {
  // const hover = useMotionValue(1)
  // const opacity = useTransform(hover, [0, 0.5], [0.5, 1])

  const dropdownRef = useRef(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isRotated, setIsRotated] = useState(false)

  const rotateArrow = () => setIsRotated(prev => !prev)
  const toggleOpen = () => {
    setIsOpen(prev => !prev)
    rotateArrow()
  }

  const onClickOutside = useCallback(() => {
    if (isOpen) {
      setIsOpen(false)
      rotateArrow()
    }
  }, [isOpen])

  useClickOutside(dropdownRef, onClickOutside)

  return (
    <div className='relative' ref={dropdownRef} onClick={toggleOpen}>
      <motion.div
        className={cx('cursor-pointer flex items-center space-x-2 justify-between', className)}
        // onMouseEnter={() => hover.set(1)}
        // onMouseLeave={() => hover.set(0)}
        whileTap={{ scale: 0.95 }}
        // style={{ opacity }}
      >
        <span>{label}</span>
        <motion.div
          animate={{
            rotate: isRotated ? -180 : 0
          }}
        >
          <Image src={Arrow} alt='arrow' />
        </motion.div>
      </motion.div>
      {isOpen && (
        <motion.ul
          transition={{ duration: 0.1 }}
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          exit={{ height: 0 }}
          className='overflow-hidden block sm:absolute mt-2 bg-white-5 sm:bg-[#121937] backdrop-blur-2xl p-3 pl-8 sm:pl-3 rounded-none sm:rounded-2xl hover:bg-white-5 w-full min-w-[280px]'
        >
          {children}
        </motion.ul>
      )}
    </div>
  )
}

interface DropdownNavItemChildProps {
  children: ReactNode
  onClick?: () => void
}

export const DropdownNavItemChild: FC<DropdownNavItemChildProps> = ({ children, onClick }) => {
  // const hover = useMotionValue(0)
  // const opacity = useTransform(hover, [0, 0.5], [0.5, 1])

  return (
    <motion.li
      className='cursor-pointer p-1'
      // onMouseEnter={() => hover.set(1)}
      // onMouseLeave={() => hover.set(0)}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      // style={{ opacity }}
    >
      {children}
    </motion.li>
  )
}

interface NavListProps {
  children: ReactNode
  className?: string
}

export const NavList: FC<NavListProps> = ({ children, className }) => {
  return <ul className={cx(className)}>{children}</ul>
}
