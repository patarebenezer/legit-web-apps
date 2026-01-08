// ** React Imports
import { ReactNode, useContext } from 'react'

// ** Component Imports
import { AbilityContext } from '@layouts/components/acl/Can'
import { hasAccess } from '@configs/acl'

// ** Types
import { NavLink } from '@core/layouts/types'

interface Props {
  navLink?: NavLink
  children: ReactNode
}

const CanViewNavLink = (props: Props) => {
  // ** Props
  const { children, navLink } = props

  // ** Hook
  const ability = useContext(AbilityContext)
  const pathname = navLink?.path as string

  const granted =
    ability && (ability.can('MANAGE', pathname) || ability.can('VIEW', pathname) || hasAccess(ability?.rules, pathname))

  return granted ? <>{children}</> : null
}

export default CanViewNavLink
