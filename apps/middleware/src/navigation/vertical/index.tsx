import { Home, Fastfood, Inventory, People, BarChart, ShoppingBasket, Store, ConfirmationNumber, Settings, StackedLineChart } from '@mui/icons-material';
import { SvgIconTypeMap } from '@mui/material';
import { OverridableComponent } from '@mui/material/OverridableComponent';
import { NavLink } from '@src/core/layouts/types';

export type NavigationItem = {
  title: string;
  path: string;
  access: string[]
};

export type VerticalNavigationType = NavLink & {
  icon: OverridableComponent<SvgIconTypeMap> & { muiName: string };
  children?: NavigationItem[];
  title: string;
  path?: string;
  access: string[];
};

const navigation: VerticalNavigationType[] = [
  {
    icon: Home,
    title: 'Home',
    path: '/home/dashboard',
    access: ['VIEW_HOME']
  },
  {
    icon: Fastfood,
    title: 'Menu Master Management',
    path: '/home/menu-master-management',
    access: ['VIEW_MENU_TEMPLATE', 'VIEW_MENU_CATEGORY','VIEW_MENU_ITEM'],
    children: [
      {
        title: 'Menu Template',
        path: '/home/menu-master-management/menu-template',
        access: ['VIEW_MENU_TEMPLATE']
      },
      {
        title: 'Menu Category',
        path: '/home/menu-master-management/menu-category',
        access: ['VIEW_MENU_CATEGORY']
      },
      {
        title: 'Menu Items',
        path: '/home/menu-master-management/menu-item',
        access: ['VIEW_MENU_ITEM']
      }
    ]
  },
  {
    icon: ShoppingBasket,
    title: 'List Order',
    path: '/home/list-order',
    access: ['VIEW_LIST_ORDER']
  },
  {
    icon: ConfirmationNumber,
    title: 'Promo',
    path: '/home/promo',
    access: ['VIEW_GOFOOD_PROMO', 'VIEW_GRAB_PROMO'],
    children: [
      {
        title: 'GoFood',
        path: '/home/promo/gojek',
        access: ['VIEW_GOFOOD_PROMO']
      },
      {
        title: 'GrabFood',
        path: '/home/promo/grab',
        access: ['VIEW_GRAB_PROMO']
      }
    ]
  },
  {
    icon: Inventory,
    title: 'OOS Management',
    path: '/home/oos-management',
    access: ['VIEW_OOS_MANAGEMENT']
  },
  {
    icon: Store,
    title: 'Outlet Management',
    path: '/home/outlet-management',
    access: ['VIEW_OUTLET_MANAGEMENT']
  },
  {
    icon: People,
    title: 'User Management',
    path: '/home/user-management',
    access: ['VIEW_USER', 'VIEW_ROLE'],
    children: [
      {
        title: 'Users',
        path: '/home/user-management/user',
        access: ['VIEW_USER']
      },
      {
        title: 'Roles',
        path: '/home/user-management/role',
        access: ['VIEW_ROLE']
      }
    ]
  },
  {
    icon: BarChart,
    title: 'Report',
    path: '/home/report',
    access: ['VIEW_REPORT_OOS', 'VIEW_REPORT_TRANSACTION', 'VIEW_REPORT_RATING'],
    children: [
      {
        title: 'OOS',
        path: '/home/report/oos',
        access: ['VIEW_REPORT_OOS']
      },
      {
        title: 'Transaction',
        path: '/home/report/transaction',
        access: ['VIEW_REPORT_TRANSACTION']
      },
      {
        title: 'Brand & Outlet Rating',
        path: '/home/report/brand-outlet-rating',
        access: ['VIEW_REPORT_RATING']
      }
    ]
  },
  {
    icon: Settings,
    title: 'Settings',
    path: '/home/settings',
    access: ['VIEW_QDS', 'VIEW_EMPLOYEE_SCHEDULE', 'VIEW_EMPLOYEE_REGISTER'],
    children: [
      {
        title: 'Queue Display Setting',
        path: '/home/settings/qds',
        access: ['VIEW_QDS']
      }
    ]
  },
  {
    icon: StackedLineChart,
    title: 'Performance Insights',
    path: '/home/performance-insights',
    access: ['VIEW_GOFOOD_RATING', 'VIEW_GRAB_RATING', 'VIEW_SHOPEEFOOD_RATING'],
    children: [
      {
        title: 'GoFood Rating',
        path: '/home/performance-insights/GJK',
        access: ['VIEW_GOFOOD_RATING']
      },{
        title: 'GrabFood Rating',
        path: '/home/performance-insights/GRB',
        access: ['VIEW_GRAB_RATING']
      },
      {
        title: 'ShopeeFood Rating',
        path: '/home/performance-insights/SHP',
        access: ['VIEW_SHOPEEFOOD_RATING']
      }
    ]
  }
];

export default navigation;
