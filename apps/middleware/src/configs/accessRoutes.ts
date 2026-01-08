const accessRoutes: Record<string, Array<string>> = {
  VIEW_HOME: ['/home/dashboard'],

  VIEW_MENU_ITEM: [
    '/home/menu-master-management/menu-item',
    '/home/menu-master-management/menu-item/view/[menuItemId]'
  ],
  MANAGE_MENU_ITEM: [
    '/home/menu-master-management/menu-item',
    '/home/menu-master-management/menu-item/add',
    '/home/menu-master-management/menu-item/view/[menuItemId]',
    '/home/menu-master-management/menu-item/edit/[menuItemId]'
  ],

  VIEW_MENU_CATEGORY: ['/home/menu-master-management/menu-category'],
  MANAGE_MENU_CATEGORY: [
    '/home/menu-master-management/menu-category',
    '/home/menu-master-management/menu-category/add',
    '/home/menu-master-management/menu-category/edit/[menuCategoryId]'
  ],

  VIEW_MENU_TEMPLATE: ['/home/menu-master-management/menu-template'],
  MANAGE_MENU_TEMPLATE: [
    '/home/menu-master-management/menu-template',
    '/home/menu-master-management/menu-template/add',
    '/home/menu-master-management/menu-template/mapping/[menuTemplateId]',
    '/home/menu-master-management/menu-template/pricing/[menuTemplateId]'
  ],

  VIEW_LIST_ORDER: ['/home/list-order'],
  MANAGE_LIST_ORDER: ['/home/list-order'],

  VIEW_GOFOOD_PROMO: ['/home/promo/gojek', '/home/promo/gojek/view/[promoId]'],
  MANAGE_GOFOOD_PROMO: [
    '/home/promo/gojek',
    '/home/promo/gojek/add',
    '/home/promo/gojek/edit/[promoId]',
    '/home/promo/gojek/view/[promoId]'
  ],

  VIEW_GRAB_PROMO: ['/home/promo/grab', '/home/promo/grab/view/[promoId]'],
  MANAGE_GRAB_PROMO: [
    '/home/promo/grab',
    '/home/promo/grab/add',
    '/home/promo/grab/edit/[promoId]',
    '/home/promo/grab/view/[promoId]'
  ],

  VIEW_OOS_MANAGEMENT: ['/home/oos-management', '/home/oos-management/[id]'],
  MANAGE_OOS_MANAGEMENT: ['/home/oos-management', '/home/oos-management/[id]'],

  VIEW_OUTLET_MANAGEMENT: [
    '/home/outlet-management',
    '/home/outlet-management/view/[outletId]'
  ],
  MANAGE_OUTLET_MANAGEMENT: [
    '/home/outlet-management',
    '/home/outlet-management/add',
    '/home/outlet-management/edit/[outletId]',
    '/home/outlet-management/view/[outletId]'
  ],

  VIEW_ROLE: ['/home/user-management/role'],
  MANAGE_ROLE: [
    '/home/user-management/role',
    '/home/user-management/role/add',
    '/home/user-management/role/edit/[id]'
  ],

  VIEW_USER: ['/home/user-management/user'],
  MANAGE_USER: [
    '/home/user-management/user',
    '/home/user-management/user/add',
    '/home/user-management/user/edit/[id]'
  ],

  VIEW_REPORT_OOS: ['/home/report/oos'],
  MANAGE_REPORT_OOS: ['/home/report/oos'],

  VIEW_REPORT_TRANSACTION: ['/home/report/transaction'],
  MANAGE_REPORT_TRANSACTION: ['/home/report/transaction'],

  VIEW_REPORT_RATING: ['/home/report/brand-outlet-rating'],
  MANAGE_REPORT_RATING: ['/home/report/brand-outlet-rating'],

  VIEW_QDS: ['/home/settings/qds', '/home/settings/qds/view/[id]'],
  MANAGE_QDS: [
    '/home/settings/qds',
    '/home/settings/qds/add',
    '/home/settings/qds/edit/[id]',
    '/home/settings/qds/view/[id]'
  ],
  VIEW_GOFOOD_RATING: [
    '/home/performance-insights/GJK',
    '/home/performance-insights/GJK/[companyCode]/[brandCode]',
    '/home/performance-insights/GJK/[companyCode]/[brandCode]/[outletCode]'
  ],
  MANAGE_GOFOOD_RATING: [
    '/home/performance-insights/GJK',
    '/home/performance-insights/GJK/[companyCode]/[brandCode]',
    '/home/performance-insights/GJK/[companyCode]/[brandCode]/[outletCode]'
  ],
  VIEW_GRAB_RATING: [
    '/home/performance-insights/GRB',
    '/home/performance-insights/GRB/[companyCode]/[brandCode]',
    '/home/performance-insights/GRB/[companyCode]/[brandCode]/[outletCode]'
  ],
  MANAGE_GRAB_RATING: [
    '/home/performance-insights/GRB',
    '/home/performance-insights/GRB/[companyCode]/[brandCode]',
    '/home/performance-insights/GRB/[companyCode]/[brandCode]/[outletCode]'
  ],
  VIEW_SHOPEEFOOD_RATING: [
    '/home/performance-insights/SHP',
    '/home/performance-insights/SHP/[companyCode]/[brandCode]',
    '/home/performance-insights/SHP/[companyCode]/[brandCode]/[outletCode]'
  ],
  MANAGE_SHOPEEFOOD_RATING: [
    '/home/performance-insights/SHP',
    '/home/performance-insights/SHP/[companyCode]/[brandCode]',
    '/home/performance-insights/SHP/[companyCode]/[brandCode]/[outletCode]'
  ]
};

export default accessRoutes;
