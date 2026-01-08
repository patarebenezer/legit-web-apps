// ** Icon imports
import HomeOutline from 'mdi-material-ui/HomeOutline'
import { Groups } from '@mui/icons-material'

// ** Type import
import { VerticalNavItemsType } from '@core/layouts/types'
import {
  ArchiveOutline,
  CreditCardOutline,
  VectorArrangeBelow,
  WidgetsOutline,
  GoogleCirclesExtended,
  BellOutline,
  AccountOutline,
  Store,
  ViewDashboard
} from 'mdi-material-ui'

const navigation = (): VerticalNavItemsType => {
  return [
    {
      title: 'Home',
      icon: HomeOutline,
      path: '/home'
    },
    {
      title: 'Transaction',
      icon: VectorArrangeBelow,
      path: '/transaction'
    },
    {
      title: 'Customer',
      icon: CreditCardOutline,
      children: [
        {
          title: 'Customer List',
          path: '/customer-list'
        },
        {
          title: 'Customer Group',
          path: '/customer-group'
        },
        {
          title: 'Partnership',
          path: '/partnership'
        },
        {
          title: 'Hospitality Intelligence',
          path: '/hospitality-intelligence'
        }
      ]
    },
    {
      title: 'Lifestyle CRM',
      icon: Groups,
      children: [
        {
          title: 'Reservation',
          path: '/reservation'
        }
      ]
    },
    {
      title: 'Product',
      icon: ArchiveOutline,
      children: [
        {
          title: 'Menu',
          path: '/menu-v2'
        },
        {
          title: 'Menu Category',
          path: '/menu-category-v2'
        },
        {
          title: 'Menu Template',
          path: '/menu-template'
        },
        {
          title: 'Menu Tag',
          path: '/menu-tag-v2'
        },
        {
          title: 'Special Price',
          path: '/special-price-v2'
        },
        {
          title: 'Printer & Kitchen Display',
          path: '/printer-kitchen-display-v2'
        },
        {
          title: 'Product',
          path: '/products'
        },
        {
          title: 'Payment Method',
          path: '/payment-method-v2'
        },
        {
          title: 'Variant v2',
          path: '/variants-v2'
        },
        {
          title: 'Variant',
          path: '/variants'
        },
        {
          title: 'Variant Category',
          path: '/variant-category-v2'
        },
        {
          title: 'Category',
          path: '/category'
        },
        {
          title: 'Sales Mode',
          path: '/sales-mode-v2'
        },
        {
          title: 'Preferences',
          path: '/preferences'
        },
        {
          title: 'Token',
          path: '/token'
        }
      ]
    },
    {
      title: 'Brand & Outlet',
      icon: Store,
      children: [
        {
          title: 'Brands',
          path: '/brands'
        },
        {
          title: 'Outlet',
          path: '/outlets'
        },
        {
          title: 'Outlet - POS Lite',
          path: '/v2-outlets'
        },
        {
          title: 'Brand - POS Lite',
          path: '/brand-v2'
        },
        {
          title: 'Event Area',
          path: '/event'
        }
      ]
    },
    {
      title: 'Report',
      icon: ViewDashboard,
      children: [
        {
          title: 'Sales Recap',
          path: '/salesrecap'
        },
        {
          title: 'Dashboards Sales',
          path: '/dashboard-sales'
        }
      ]
    },
    {
      title: 'CMS',
      icon: WidgetsOutline,
      children: [
        {
          title: 'Widget',
          path: '/widget'
        },
        {
          title: 'Content',
          path: '/content'
        },
        {
          title: 'External Ads',
          path: '/campaign'
        },
        {
          title: 'Staff Pintar',
          path: '/staff-pintar'
        },
        {
          title: 'Task For Outlet',
          path: '/task-for-outlet'
        },
        {
          title: 'Short Video',
          path: '/short-video'
        },
        {
          title: 'Survey',
          path: '/nps'
        },
        {
          title: 'AR Characters',
          path: '/characters-ar'
        },
        {
          title: 'AR Activity',
          path: '/ar-activity'
        },
        {
          title: 'Pop Up PWA',
          path: '/pop-up-pwa'
        }
      ]
    },
    {
      title: 'Event',
      icon: WidgetsOutline,
      path: '/ticket'
    },
    {
      title: 'Loyalty Program',
      icon: GoogleCirclesExtended,
      children: [
        {
          title: 'Coins Management',
          path: '/coins-management'
        },
        {
          title: 'Coins Adjustment',
          path: '/coins-adjustment'
        },
        {
          title: 'Master Membership',
          path: '/master-membership'
        },
        {
          title: 'Voucher',
          path: '/voucher'
        },
        {
          title: 'POS Voucher',
          path: '/pos-voucher'
        },
        {
          title: 'Voucher Bundle',
          path: '/bundle-voucher'
        },
        {
          title: 'Mission',
          path: '/mission'
        },
        {
          title: 'Raffles',
          path: '/raffles'
        },
        {
          title: 'Reward Items',
          path: '/reedem-item'
        }
      ]
    },
    {
      title: 'Notification',
      icon: BellOutline,
      children: [
        {
          title: 'Push Campaign',
          path: '/notification'
        },
        {
          title: 'Fooma Notification',
          path: '/fooma-notification'
        },
        {
          title: 'POS Notification',
          path: '/pos-notification'
        }
      ]
    },
    {
      title: 'User Management',
      icon: AccountOutline,
      children: [
        // { title: 'Access', path: '/access' },
        { title: 'Roles', path: '/roles' },
        { title: 'User', path: '/users' },
        {
          title: 'POS User',
          path: '/pos-user-v2'
        },
        {
          title: 'POS User Role',
          path: '/pos-user-role-v2'
        }
      ]
    }
  ]
}

export default navigation
