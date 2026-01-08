// ** React Imports
import { ReactNode, useContext } from 'react'

// ** Component Imports
import { AbilityContext } from '@layouts/components/acl/Can'
import { hasAccess } from '@configs/acl'

// ** Types
import { NavGroup, NavLink } from '@core/layouts/types'

interface Props {
  navGroup?: NavGroup
  children: ReactNode
}

const CanViewNavGroup = (props: Props) => {
  // ** Props
  const { children, navGroup } = props

  // ** Hook
  const ability = useContext(AbilityContext)

  const checkForVisibleChild = (arr: NavLink[] | NavGroup[]): boolean => {
    // @ts-ignore
    return arr.some((i: NavGroup) => {
      if (i.children) {
        // @ts-ignore
        return checkForVisibleChild(i.children)
      } else {
        return (
          ability?.can('MANAGE', i.path) || ability?.can('VIEW', i.path) || hasAccess(ability?.rules, i?.path as string)
        )
      }
    })
  }

  const canViewMenuGroup = (item: NavGroup) => {
    // @ts-ignore
    const hasAnyVisibleChild =
      item.children &&
      // @ts-ignore
      checkForVisibleChild(item.children)

    if (!(item.action && item.path)) {
      return hasAnyVisibleChild
    }

    return (
      (hasAccess(ability?.rules, item?.path) ||
        (ability && (ability.can('MANAGE', item.path) || ability.can('VIEW', item.path)))) &&
      hasAnyVisibleChild
    )
  }
  return navGroup && canViewMenuGroup(navGroup) ? <>{children}</> : null
}

export default CanViewNavGroup
