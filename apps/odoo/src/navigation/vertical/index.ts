// ** Type import
import { VerticalNavItemsType } from '@core/layouts/types'
import { FileDocumentOutline, GoogleCirclesExtended } from 'mdi-material-ui'
import { AddBusiness, ShoppingBag, Dashboard, Sync, ReportOutlined, LocalAtm } from '@mui/icons-material'

const navigation = (): VerticalNavItemsType => {
  return [
    {
      title: 'Dashboard',
      path: '/dashboard',
      icon: Dashboard
    },
    {
      title: 'Master Data',
      icon: GoogleCirclesExtended,
      children: [
        {
          title: 'Company',
          path: '/master-data/company'
        },
        {
          title: 'Partner',
          path: '/master-data/partner'
        },
        {
          title: 'Product Category',
          path: '/master-data/product-category'
        },
        {
          title: 'Product',
          path: '/master-data/product'
        },
        {
          title: 'Analytic Account',
          path: '/master-data/analytic-account'
        },
        {
          title: 'Analytic Plan',
          path: '/master-data/analytic-plan'
        },
        {
          title: 'Journal',
          path: '/master-data/journal'
        },
        {
          title: 'Account',
          path: '/master-data/account'
        },
        {
          title: 'Warehouse',
          path: '/master-data/warehouse'
        },
        {
          title: 'Tax',
          path: '/master-data/tax'
        },
        {
          title: 'Payment Terms',
          path: '/master-data/payment-terms'
        },
        {
          title: 'UOM',
          path: '/master-data/uom'
        },
        {
          title: 'Reason',
          path: '/master-data/reason'
        }
      ]
    },
    {
      title: 'Journal',
      path: '/journal',
      icon: FileDocumentOutline,
      children: [
        {
          title: 'Petty Cash',
          path: '/journal/petty-cash'
        },
        {
          title: 'Journal Entries',
          path: '/journal/journal-entries'
        },
        {
          title: 'Journal HR',
          path: '/journal/journal-hr'
        },
        {
          title: 'Memorial Journal',
          path: '/journal/memorial-journal'
        },
        {
          title: 'Invoice/Bills',
          path: '/journal/invoice-bills'
        }
      ]
    },
    {
      title: 'Purchase Order',
      icon: ShoppingBag,
      children: [
        {
          title: 'PO Receive',
          path: '/purchase-order/receive'
        },
        {
          title: 'PO Return',
          path: '/purchase-order/return'
        },
        {
          title: 'PO Closed',
          path: '/purchase-order/closed'
        }
      ]
    },
    {
      title: 'Sales Order',
      icon: AddBusiness,
      children: [
        {
          title: 'SO Delivery',
          path: '/sales-order/delivery'
        },
        {
          title: 'SO Return',
          path: '/sales-order/return'
        }
      ]
    },
    {
      title: 'Sync Scheduler',
      path: '/sync-scheduler',
      icon: Sync
    },
    {
      title: 'Report',
      icon: ReportOutlined,
      children: [
        {
          title: 'Trial Balance',
          path: '/report/trial-balance'
        },
        {
          title: 'General Ledger',
          path: '/report/general-ledger'
        },
        {
          title: 'Balance Sheet',
          path: '/report/balance-sheet'
        },
        {
          title: 'Profit and Loss',
          path: '/report/profit-and-loss'
        },
        {
          title: 'Journal Report',
          path: '/report/journal-report'
        }
      ]
    },
    {
      title: 'AP Outstanding',
      icon: LocalAtm,
      children: [
        {
          title: 'Bill',
          path: '/ap-outstanding/bill'
        },
        {
          title: 'Payment',
          path: '/ap-outstanding/payment'
        }
      ]
    }
  ]
}

export default navigation
