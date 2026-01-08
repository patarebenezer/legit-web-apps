// ** Icon imports
import HomeOutline from 'mdi-material-ui/HomeOutline'
import GoogleCirclesExtended from 'mdi-material-ui/GoogleCirclesExtended'
import Assessment from '@mui/icons-material/Assessment'
import AddBusinessIcon from '@mui/icons-material/AddBusiness'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import StyleIcon from '@mui/icons-material/Style'
import AllInboxIcon from '@mui/icons-material/AllInbox'
import RateReviewIcon from '@mui/icons-material/RateReview'
import ArticleIcon from '@mui/icons-material/Article'
import SettingsIcon from '@mui/icons-material/Settings'
import QueryStatsIcon from '@mui/icons-material/QueryStats'
// ** Type import
import { VerticalNavItemsType } from '@core/layouts/types'

type DataMenu = {
  title?: string
  path?: string
  icon?: any
  children?: any
}

interface ListMenu {
  menu_id: number
  menu_name: string
  menu_url: string
  menu_icon: string
  menu_order: string
  is_visible: boolean
  parent_menu_id: string | null
  parent_menu: string | null
  sub_menu: ListMenu[]
}

const navigation = (props: ListMenu[]): VerticalNavItemsType => {
  let dataNav: any = []
  props?.forEach((parent: ListMenu) => {
    let dataChild: DataMenu[] = []
    parent?.sub_menu.forEach((child: ListMenu) => {
      if (child.is_visible) {
        dataChild.push({
          title: child.menu_name,
          path: child.menu_url
        })
      }
    })
    const iconParent =
      parent.menu_icon === 'HomeOutline'
        ? HomeOutline
        : parent.menu_icon === 'GoogleCirclesExtended'
        ? GoogleCirclesExtended
        : parent.menu_icon === 'Assessment'
        ? Assessment
        : parent.menu_icon === 'AddBusinessIcon'
        ? AddBusinessIcon
        : parent.menu_icon === 'ShoppingBagIcon'
        ? ShoppingBagIcon
        : parent.menu_icon === 'StyleIcon'
        ? StyleIcon
        : parent.menu_icon === 'AllInboxIcon'
        ? AllInboxIcon
        : parent.menu_icon === 'ArticleIcon'
        ? ArticleIcon
        : parent.menu_icon === 'RateReviewIcon'
        ? RateReviewIcon
        : parent.menu_icon === 'SettingsIcon'
        ? SettingsIcon
        : parent.menu_icon === 'QueryStatsIcon'
        ? QueryStatsIcon
        : AdminPanelSettingsIcon
    let dataParent: DataMenu = {
      title: parent.menu_name,
      icon: iconParent
    }
    if (dataChild.length === 0) dataParent.path = parent.menu_url
    if (dataChild.length > 0) dataParent.children = dataChild
    if (parent.is_visible) dataNav.push(dataParent)
  })

  return dataNav
}

export default navigation
