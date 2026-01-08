// ** Icon imports
import HomeOutline from 'mdi-material-ui/HomeOutline'
import {
  AssignmentLateOutlined,
  UploadOutlined,
  DownloadOutlined,
  TimelineOutlined,
  RepeatOutlined,
  CurrencyExchangeOutlined,
  ManageHistoryOutlined,
  ReportOutlined,
  AttachMoneyOutlined,
  Insights,
  NotificationImportantOutlined,
  Inventory2Outlined,
  AccountBalanceWallet
} from '@mui/icons-material'

// ** Type import
import { VerticalNavItemsType } from '@core/layouts/types'
import { WidgetsOutline, AccountOutline, } from 'mdi-material-ui'

const navigation = (): VerticalNavItemsType => {
  return [
    {
      title: 'Home',
      icon: HomeOutline,
      path: '/home'
    },
    {
      title: 'User Management',
      icon: AccountOutline,
      children: [
        // { title: 'Access', path: '/access' },
        { title: 'Roles', path: '/roles' },
        { title: 'User', path: '/users' }
      ]
    },
    {
      title: 'Demand Planner',
      icon: Insights,
      path: '/wms/demand-planner'
    },
    {
      title: 'Sabre',
      icon: AccountBalanceWallet,
      externalLink: true,
      openInNewTab: true,
      path: 'https://prpo.labstech.asia/en/login'
    },
    {
      title: 'IoT Alert Sensing',
      icon: NotificationImportantOutlined,
      path: '/wms/iot-alert-sensing'
    },
    {
      title: 'Storage Movement',
      icon: Inventory2Outlined,
      path: '/wms/storage-movement'
    },
    {
      title: 'Master',
      icon: WidgetsOutline,
      children: [
        {
          title: 'GRIP User',
          path: '/wms/grip-user'
        },
        {
          title: 'GRIP User Role',
          path: '/wms/role-grip'
        },
        {
          title: 'Product Code',
          path: '/wms/product-code'
        },
        {
          title: 'Item',
          path: '/wms/items'
        },
        {
          title: 'Non-Inventory Item',
          path: '/wms/non-inventory-item'
        },
        {
          title: 'Warehouse',
          path: '/wms/warehouse'
        },
        {
          title: 'Item Warehouse',
          path: '/wms/item-warehouse'
        },
        {
          title: 'Stock Location',
          path: '/wms/stock-location'
        },
        {
          title: 'UOM',
          path: '/wms/uom'
        },
        {
          title: 'Recipe',
          path: '/wms/recipe'
        },
        {
          title: 'Customer',
          path: '/wms/customer'
        },
        {
          title: 'Item Pricing',
          path: '/wms/item-pricing'
        },
        {
          title: 'Sites',
          path: '/wms/sites'
        },
        {
          title: 'Management Center',
          path: '/wms/management-center'
        },
        {
          title: 'Brand',
          path: '/wms/brand'
        },
        {
          title: 'Warehouse Type',
          path: '/wms/warehouse-type'
        },
        {
          title: 'Reason',
          path: '/wms/reason'
        },
        {
          title: 'Storage Management',
          path: '/wms/rack-management'
        },
        {
          title: 'Questionnaire Management',
          path: '/wms/questionnaire-management'
        },
        {
          title: 'Departement Category Management',
          path: '/wms/departement-category-management'
        },
        {
          title: 'Organization',
          path: '/wms/organization'
        }
      ]
    },
    {
      title: 'Order Request',
      icon: AssignmentLateOutlined,
      children: [
        {
          title: 'Transfer Request',
          path: '/wms/transfer-request'
        }
      ]
    },
    {
      title: 'Stock In',
      icon: DownloadOutlined,
      children: [
        {
          title: 'Goods Receive',
          path: '/wms/good-receive-multi'
        },
        {
          title: 'Goods Receive Return',
          path: '/wms/good-return'
        },
        {
          title: 'Transfer In',
          path: '/wms/transfer-in'
        },
        {
          title: 'Return In',
          path: '/wms/return-in'
        },
        {
          title: 'Transfer Investigate',
          path: '/wms/investigate-transfer'
        }
      ]
    },
    {
      title: 'Stock Out',
      icon: UploadOutlined,
      children: [
        {
          title: 'Transfer Picklist',
          path: '/wms/transfer-picklist'
        },
        {
          title: 'Transfer Out',
          path: '/wms/transfer-out'
        }
      ]
    },
    {
      title: 'Production',
      icon: TimelineOutlined,
      children: [
        {
          title: 'Job Order',
          path: '/wms/job-order'
        },
        {
          title: 'Job Picklist',
          path: '/wms/job-pick-list'
        },
        {
          title: 'Job Scaling',
          path: '/wms/job-scaling'
        },
        {
          title: 'Job Result',
          path: '/wms/job-result'
        }
      ]
    },
    {
      title: 'In-House Transfer',
      icon: RepeatOutlined,
      children: [
        {
          title: 'In House Trf Request',
          path: '/wms/in-house-transfer-request'
        },
        {
          title: 'In House Trf Picklist',
          path: '/wms/inhouse-transfer-picklist'
        }
      ]
    },
    {
      title: 'Sales',
      icon: CurrencyExchangeOutlined,
      children: [
        {
          title: 'Sales Order',
          path: '/wms/sales-order-request'
        },
        {
          title: 'Sales Order Picklist',
          path: '/wms/sales-order-picklist'
        },
        {
          title: 'Sales Order Out',
          path: '/wms/sales-order-out'
        },
        {
          title: 'Sales Order Return',
          path: '/wms/sales-order-return'
        }
      ]
    },
    {
      title: 'Inventory Adjustment',
      icon: ManageHistoryOutlined,
      children: [
        {
          title: 'Monthly Stock Adjustment',
          path: '/wms/stock-adjustment'
        },
        {
          title: 'Daily Stock Adjustment',
          path: '/wms/daily-stock-adjustment'
        },
        {
          title: 'Stock Variance',
          path: '/wms/stock-variance'
        }
      ]
    },
    {
      title: 'Misc Issue',
      icon: UploadOutlined,
      children: [
        {
          title: 'Misc In',
          path: '/wms/misc-in'
        },
        {
          title: 'Misc Out',
          path: '/wms/misc-out'
        }
      ]
    },
    {
      title: 'Petty Cash Fund',
      icon: AttachMoneyOutlined,
      path: '/wms/petty-cash'
    },
    {
      title: 'Dashboards WMS',
      icon: HomeOutline,
      path: '/wms/dashboard'
    },
    {
      title: 'WMS Report',
      icon: ReportOutlined,
      children: [
        {
          title: 'Missing Item',
          path: '/wms/missing-item'
        },
        {
          title: 'Material Transaction',
          path: '/wms/material-transaction'
        },
        {
          title: 'PO Recap Report',
          path: '/wms/po-recap-report'
        },
        {
          title: 'Transfer Recap Report',
          path: '/wms/transfer-recap-report'
        },
        {
          title: 'Transit Recap Report',
          path: '/wms/transit-recap-report'
        },
        {
          title: 'Job Usage Report',
          path: '/wms/job-usage'
        },
        {
          title: 'Inventory Aging Report',
          path: '/wms/inventory-aging'
        },
        {
          title: 'Inventory Movement',
          path: '/wms/inventory-movement'
        },
        {
          title: 'Sales Order Report',
          path: '/wms/sales-order-report'
        },
        {
          title: 'Inventory Balance Report',
          path: '/wms/inventory-balance'
        },
        {
          title: 'Job Recap Report',
          path: '/wms/job-recapitulation'
        }
      ]
    }
  ]
}

export default navigation
