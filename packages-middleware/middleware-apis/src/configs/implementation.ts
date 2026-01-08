import {
  UsersType,
  CompanyType,
  BrandType,
  ReportsType,
  OutletType,
  OrdersType,
  OOSType,
  RolesType,
  MenuItemType,
  MenuCategoryType,
  MenuTemplateType,
  GojekType,
  GrabType,
  QDSSettingType,
  PerformanceInsightType
} from '@middleware/types';
import { ENDPOINT } from '../endpoints/index';
import { httpClient } from '../configs/index';
import sha256 from 'crypto-js/sha256';

export const getLoginApi = async (
  payload: UsersType.LoginParamsType
): Promise<UsersType.LoginResponseType> => {
  const signature = JSON.stringify(payload);
  httpClient.defaults.headers.common = {
    Signature: sha256(signature).toString()
  };

  return await httpClient.post(ENDPOINT.MIDDLEWARE_ENPOINT_LOGIN, payload);
};

export const getRefreshTokenApi = async (
  payload: UsersType.RefreshTokenParamsType
): Promise<UsersType.RefreshTokenResponseType> => {
  return await httpClient.post(
    ENDPOINT.MIDDLEWARE_ENPOINT_REFRESH_TOKEN,
    payload
  );
};

export const getCompanyByUserApi =
  async (): Promise<CompanyType.InquireCompanyResponseType> => {
    return await httpClient.post(ENDPOINT.INQUIRE_COMPANY_BY_USER);
  };

export const getBrandByCompanyApi = async (
  payload: BrandType.InquireBrandCompanyParamsType
): Promise<BrandType.InquireBrandCompanyResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_BRAND_BY_COMPANY, payload);
};

export const getReportOutletByActivityApi = async (
  payload: ReportsType.ReportOutletActivityParamsType
): Promise<ReportsType.ReportOutletActivityResponseType> => {
  return await httpClient.post(
    ENDPOINT.INQUIRE_REPORT_OUTLET_BY_ACTIVITY,
    payload
  );
};

export const getReportOutletSummaryApi = async (
  payload: ReportsType.ReportOutletSummaryParamsType
): Promise<ReportsType.ReportOutletSummaryResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_REPORT_OUTLET_SUMMARY, payload);
};

export const getListOutletApi = async (
  payload: OutletType.InquireListOutletParamsType
): Promise<OutletType.InquireListOutletResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_OUTLET, payload);
};

export const getListOrderApi = async (
  payload: OrdersType.InquireListOrderParamsType
): Promise<OrdersType.InquireListOrderResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_ORDER, payload);
};

export const getOrderDetailByIdApi = async (
  payload: OrdersType.InquireOrderDetailParamsType
): Promise<OrdersType.InquireOrderDetailResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_ORDER_DETAIL, payload);
};

export const registerOrderApi = async (
  payload: OrdersType.RegisterOrderParamsType
): Promise<OrdersType.RegisterOrderResponseType> => {
  return await httpClient.post(ENDPOINT.REGISTER_ORDER, payload);
};

export const getListBrandApi =
  async (): Promise<BrandType.InquireBrandResponseType> => {
    return await httpClient.post(ENDPOINT.INQUIRE_BRAND, {});
  };

export const getDetailOOSApi = async (
  payload: OOSType.InquireOOSOutletParamsType
): Promise<OOSType.InquireOOSOutletResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_OOS_BY_OUTLET, payload);
};

export const updateOOSApi = async (
  payload: OOSType.UpdateOOSOutletParamsType
): Promise<OOSType.UpdateOOSOutletResponseType> => {
  return await httpClient.post(ENDPOINT.UPDATE_OOS, payload);
};

export const getListRoleApi = async (
  params: RolesType.InquireRolesParamsType
): Promise<RolesType.InquireRolesResponseType> => {
  return await httpClient.get(ENDPOINT.INQUIRE_ROLES, { params });
};

export const getListRoleAccessApi = async (
  params: RolesType.InquireListRoleAccessParamsType
): Promise<RolesType.InquireListRoleAccessResponseType> => {
  return await httpClient.get(ENDPOINT.INQUIRE_ROLE_ACCESS, { params });
};

export const registerRoleApi = async (
  payload: RolesType.RegisterRoleParamsType
): Promise<RolesType.RegisterRoleResponseType> => {
  return await httpClient.post(ENDPOINT.REGISTER_ROLE, payload);
};

export const getRoleDetailApi = async (
  params: RolesType.InquireRoleDetailParamsType
): Promise<RolesType.InquireRoleDetailResponseType> => {
  return await httpClient.get(`${ENDPOINT.INQUIRE_ROLE_DETAIL}/${params.id}`);
};

export const updateRoleApi = async (
  payload: RolesType.UpdateRoleParamsType
): Promise<RolesType.UpdateRoleResponseType> => {
  return await httpClient.put(`${ENDPOINT.UPDATE_ROLE}/${payload.id}`, payload);
};

export const getListUserApi = async (
  params: UsersType.InquireListUserParamsType
): Promise<UsersType.InquireListUserResponseType> => {
  return await httpClient.get(ENDPOINT.INQUIRE_USERS, { params });
};

export const registerUserApi = async (
  payload: UsersType.RegisterUserParamsType
): Promise<UsersType.RegisterUserResponseType> => {
  return await httpClient.post(ENDPOINT.REGISTER_USER, payload);
};

export const getListOutletByUserIdApi = async (
  payload: OutletType.InquireListOutletByUserIdParamsType
): Promise<OutletType.InquireListOutletByUserIdResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_OUTLET_BY_USER, payload);
};

export const getUserDetailApi = async (
  params: UsersType.InquireUserDetailParamsType
): Promise<UsersType.InquireUserDetailResponseType> => {
  return await httpClient.get(`${ENDPOINT.INQUIRE_USER_DETAIL}/${params.id}`);
};

export const updateUserApi = async (
  payload: UsersType.UpdateUserParamsType
): Promise<UsersType.UpdateUserResponseType> => {
  return await httpClient.put(`${ENDPOINT.UPDATE_USER}/${payload.id}`, payload);
};

export const deleteUserApi = async (
  params: UsersType.DeleteUserParamsType
): Promise<UsersType.DeleteUserResponseType> => {
  return await httpClient.delete(`${ENDPOINT.DELETE_USER}/${params.id}`);
};

export const getListOutletByCompanyBrandApi = async (
  params: OutletType.InquireListOutletByCompanyBrandParamsType
): Promise<OutletType.InquireListOutletByCompanyBrandResponseType> => {
  return await httpClient.get(ENDPOINT.INQUIRE_OUTLET_BY_COMPANY_BRAND, {
    params
  });
};

export const getReportOOSApi = async (
  payload: ReportsType.ReportOOSParamsType
): Promise<ReportsType.ReportOOSResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_REPORT_OOS, payload);
};

export const getReportOOSDetailApi = async (
  params: ReportsType.ReportOOSDetailParamsType
): Promise<ReportsType.ReportOOSDetailResponseType> => {
  return await httpClient.get(ENDPOINT.INQUIRE_REPORT_OOS_DETAIL, { params });
};

export const downloadReportOOSApi = async (
  payload: ReportsType.ReportOOSParamsType
): Promise<Blob> => {
  return await httpClient.post(ENDPOINT.DOWNLOAD_REPORT_OOS, payload, {
    headers: {
      Accept: 'application/octet-stream',
      'Content-Type': 'application/json'
    },
    responseType: 'arraybuffer'
  });
};

export const downloadReportOOSDetailApi = async (
  params: ReportsType.ReportOOSDetailParamsType
): Promise<Blob> => {
  return await httpClient.get(ENDPOINT.DOWNLOAD_REPORT_OOS_DETAIL, {
    params,
    headers: {
      Accept: 'application/octet-stream',
      'Content-Type': 'blob'
    },
    responseType: 'arraybuffer'
  });
};

export const getReportTransactionApi = async (
  params: ReportsType.ReportTransactionParamsType
): Promise<ReportsType.ReportTransactionResponseType> => {
  return await httpClient.get(ENDPOINT.INQUIRE_REPORT_TRANSACTION, { params });
};

export const downloadReportTransactionApi = async (
  params: ReportsType.ReportTransactionParamsType
): Promise<Blob> => {
  return await httpClient.get(ENDPOINT.DOWNLOAD_REPORT_TRANSACTION, {
    params,
    headers: {
      Accept: 'application/octet-stream',
      'Content-Type': 'blob'
    },
    responseType: 'arraybuffer'
  });
};

export const getReportRatingApi = async (
  payload: ReportsType.ReportRatingParamsType
): Promise<ReportsType.ReportRatingResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_REPORT_RATING, payload);
};

export const downloadReportRatingApi = async (
  payload: ReportsType.ReportRatingParamsType
): Promise<Blob> => {
  return await httpClient.post(ENDPOINT.DOWNLOAD_REPORT_RATING, payload, {
    headers: {
      Accept: 'application/octet-stream',
      'Content-Type': 'application/json'
    },
    responseType: 'arraybuffer'
  });
};

export const getListMenuItemApi = async (
  payload: MenuItemType.ListMenuItemParamsType
): Promise<MenuItemType.ListMenuItemResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_MENU_ITEMS, payload);
};

export const registerMenuItemApi = async (
  payload: MenuItemType.RegisterMenuItemParamsType
): Promise<MenuItemType.RegisterMenuItemResponseType> => {
  return await httpClient.post(ENDPOINT.REGISTER_MENU_ITEM, payload);
};

export const getListMenuItemESBApi = async (
  payload: MenuItemType.ListMenuItemESBParamsType
): Promise<MenuItemType.ListMenuItemESBResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_MENU_ITEMS_ESB, payload);
};

export const getDetailMenuItemESBApi = async (
  payload: MenuItemType.DetailMenuItemESBParamsType
): Promise<MenuItemType.DetailMenuItemESBResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_DETAIL_MENU_ITEM_ESB, payload);
};

export const synchMenuESBIsmayaApi =
  async (): Promise<MenuItemType.SynchMenuISMResponseType> => {
    return await httpClient.post(
      ENDPOINT.SYNCH_MENU_ESB_ISM,
      {},
      { timeout: 60000 }
    );
  };

export const synchMenuESBLegitApi =
  async (): Promise<MenuItemType.SynchMenuSKBResponseType> => {
    return await httpClient.post(
      ENDPOINT.SYNCH_MENU_ESB_SKB,
      {},
      { timeout: 60000 }
    );
  };

export const getDetailMenuItemAPi = async (
  payload: MenuItemType.DetailMenuItemParamsType
): Promise<MenuItemType.DetailMenuItemResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_DETAIL_MENU_ITEM, payload);
};

export const updateMenuItemApi = async (
  payload: MenuItemType.RegisterMenuItemParamsType
): Promise<MenuItemType.RegisterMenuItemResponseType> => {
  return await httpClient.post(ENDPOINT.UPDATE_MENU_ITEM, payload);
};

export const getListMenuCategoryApi = async (
  params: MenuCategoryType.GetListMenuCategoryParamsType
): Promise<MenuCategoryType.GetListMenuCategoryResponseType> => {
  return await httpClient.get(ENDPOINT.INQUIRE_MENU_CATEGORIES, { params });
};

export const registerMenuCategoryApi = async (
  payload: MenuCategoryType.RegisterMenuCategoryParamsType
): Promise<MenuCategoryType.RegisterMenuCategoryResponseType> => {
  return await httpClient.post(ENDPOINT.REGISTER_MENU_CATEGORY, payload);
};

export const getDetailMenuCategoryApi = async (
  params: MenuCategoryType.GetDetailMenuCategoryParamsType
): Promise<MenuCategoryType.GetDetailMenuCategoryResponseType> => {
  return await httpClient.get(
    `${ENDPOINT.INQUIRE_DETAIL_MENU_CATEGORY}/${params.menuCategoryId}`
  );
};

export const updateMenuCategoryApi = async (
  payload: MenuCategoryType.UpdateMenuCategoryParamsType
): Promise<MenuCategoryType.UpdateMenuCategoryResponseType> => {
  return await httpClient.put(
    `${ENDPOINT.UPDATE_MENU_CATEGORY}/${payload.id}`,
    payload
  );
};

export const getListMenuTemplateApi = async (
  payload: MenuTemplateType.GetListMenuTemplateParamsType
): Promise<MenuTemplateType.GetListMenuTemplateResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_MENU_TEMPLATES, payload);
};

export const getListOutletByBrandApi = async (
  payload: OutletType.InquireListOutletByBrandParamsType
): Promise<OutletType.InquireListOutletByBrandResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_OUTLETS_BY_BRAND, payload);
};

export const registerMenuTemplateApi = async (
  payload: MenuTemplateType.RegisterMenuTemplateParamsType
): Promise<MenuTemplateType.RegisterMenuTemplateResponseType> => {
  return await httpClient.post(ENDPOINT.REGISTER_MENU_TEMPLATE, payload);
};

export const getMappingMenuTemplateApi = async (
  payload: MenuTemplateType.GetMappingMenuTemplateParamsType
): Promise<MenuTemplateType.GetMappingMenuTemplateResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_MAPPING_MENU_TEMPLATE, payload);
};

export const updateMappingMenuTemplateApi = async (
  payload: MenuTemplateType.RegisterMenuTemplateParamsType
): Promise<MenuTemplateType.RegisterMenuTemplateResponseType> => {
  return await httpClient.post(ENDPOINT.UPDATE_MAPPING_MENU_TEMPLATE, payload);
};

export const getPricingMenuTemplateApi = async (
  payload: MenuTemplateType.GetPricingMenuTemplateParamsType
): Promise<MenuTemplateType.GetPricingMenuTemplateResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_PRICING_MENU_TEMPLATE, payload);
};

export const updatePricingMenuTemplateApi = async (
  payload: MenuTemplateType.UpdatePricingMenuTemplateParamsType
): Promise<MenuTemplateType.UpdatePricingMenuTemplateResponseType> => {
  return await httpClient.post(ENDPOINT.UPDATE_PRICING_MENU_TEMPLATE, payload);
};

export const getListPromoGojekApi = async (
  payload: GojekType.GetListPromoGojekParamsType
): Promise<GojekType.GetListPromoGojekResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_PROMO_GOJEK, payload);
};

export const deletePromoGojekApi = async (
  payload: GojekType.DeletePromoGojekParamsType
): Promise<void> => {
  return await httpClient.post(ENDPOINT.DELETE_PROMO_GOJEK, payload);
};

export const getListPromoGrabApi = async (
  payload: GrabType.GetListPromoGrabParamsType
): Promise<GrabType.GetListPromoGrabResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_PROMO_GRAB, payload);
};

export const deletePromoGrabApi = async (
  payload: GrabType.DeletePromoGrabParamsType
): Promise<void> => {
  return await httpClient.post(ENDPOINT.DELETE_PROMO_GRAB, payload);
};

export const deleteOutletApi = async (
  payload: OutletType.DeleteOutletParamsType
): Promise<void> => {
  return await httpClient.delete(
    `${ENDPOINT.DELETE_OUTLET}/${payload.outletId}`
  );
};

export const getListBannerQDSApi = async (
  payload: QDSSettingType.GetListBannerQDSParamsType
): Promise<QDSSettingType.GetListBannerQDSResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_BANNER_QDS, payload);
};

export const getListOutletCodesApi = async (
  payload: OutletType.InquireListOutletByOutletCodeParamsType
): Promise<OutletType.InquireListOutletByOutletCodeResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_OUTLET_CODES, payload);
};

export const registerBannerQDSApi = async (
  payload: QDSSettingType.RegisterBannerQDSParamsType
): Promise<QDSSettingType.RegisterBannerQDSResponseType> => {
  return await httpClient.post(ENDPOINT.REGISTER_BANNER_QDS, payload);
};

export const getDetailBannerQDSApi = async (
  payload: QDSSettingType.GetDetailBannerQDDSParamsType
): Promise<QDSSettingType.GetDetailBannerQDSResponseType> => {
  return await httpClient.post(ENDPOINT.DETAIL_BANNER_QDS, payload);
};

export const updateBannerQDSApi = async (
  payload: QDSSettingType.UpdateBannerQDSParamsType
): Promise<QDSSettingType.UpdateBannerQDSResponseType> => {
  return await httpClient.post(ENDPOINT.UPDATE_BANNER_QDS, payload);
};

export const getListOutletByQDSApi = async (
  payload: OutletType.InquireListOutletByQDSParamsType
): Promise<OutletType.InquireListOutletByQDSResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_OUTLET_BY_QDS, payload);
};

export const deleteBannerQDSApi = async (
  payload: QDSSettingType.DeleteBannerQDSParamsType
): Promise<QDSSettingType.DeleteBannerQDSResponseType> => {
  return await httpClient.post(ENDPOINT.DELETE_BANNER_QDS, payload);
};

export const getListBrandRatingApi = async (
  params: PerformanceInsightType.GetListBrandRatingParamsType
): Promise<PerformanceInsightType.GetListBrandRatingResponseType> => {
  return await httpClient.get(ENDPOINT.INQUIRE_LIST_BRAND_RATING, { params });
};

export const getSchedulePlatformRatingApi =
  async (): Promise<PerformanceInsightType.GetSchedulePlatformRatingResponseType> => {
    return await httpClient.post(ENDPOINT.INQUIRE_SCHEDULE_PLATFORM_RATING, {});
  };

export const getBrandPieChartApi = async (
  payload: PerformanceInsightType.GetBrandPieChartParamsType
): Promise<PerformanceInsightType.GetBrandPieChartResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_BRAND_PIE_CHART, payload);
};

export const getListOutletRatingApi = async (
  params: PerformanceInsightType.GetListOutletRatingParamsType
): Promise<PerformanceInsightType.GetListOutletRatingResponseType> => {
  return await httpClient.get(
    `${ENDPOINT.INQUIRE_LIST_OUTLET_RATING}/${params.brandCode}/outlet`,
    { params }
  );
};

export const downloadCommentDataApi = async (
  payload: PerformanceInsightType.DownloadCommentDataParamsType
): Promise<Blob> => {
  return await httpClient.post(ENDPOINT.DOWNLOAD_COMMENT_DATA, payload, {
    headers: {
      Accept: 'application/octet-stream',
      'Content-Type': 'application/json'
    },
    responseType: 'arraybuffer'
  });
};

export const getHeaderDataApi = async (
  payload: PerformanceInsightType.GetHeaderDataParamsType
): Promise<PerformanceInsightType.GetHeaderDataResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_HEADER_DATA, payload);
};

export const getCommentDataApi = async (
  payload: PerformanceInsightType.GetCommentDataParamsType
): Promise<PerformanceInsightType.GetCommentDataResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_COMMENT_DATA, payload);
};

export const getLinePlotDataApi = async (
  payload: PerformanceInsightType.GetLinePlotDataParamsType
): Promise<PerformanceInsightType.GetLinePlotDataResponseType> => {
  return await httpClient.post(ENDPOINT.INQUIRE_LINEPLOT_DATA, payload);
};

export const registerOutletApi = async (
  payload: OutletType.RegisterOutletParamsType
): Promise<OutletType.RegisterOutletResponseType> => {
  return await httpClient.post(ENDPOINT.REGISTER_OUTLET, payload);
};

export const updateOutletApi = async (
  payload: OutletType.RegisterOutletParamsType
): Promise<OutletType.RegisterOutletResponseType> => {
  return await httpClient.post(ENDPOINT.UPDATE_OUTLET, payload);
};

export const detailOutletApi = async (
  outletId: number
): Promise<OutletType.DetailOutletResponseType> => {
  return await httpClient.post(ENDPOINT.DETAIL_OUTLET, { outletId });
};

export const detailMenuBranchApi = async (
  outletId: number
): Promise<OutletType.DetailMenuBranchResponseType> => {
  return await httpClient.post(ENDPOINT.DETAIL_MENU_BRANCH, { outletId });
};
