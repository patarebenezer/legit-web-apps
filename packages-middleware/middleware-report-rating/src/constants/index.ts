import { BrandType, OutletType } from '@middleware/types';

export const listPlatform = [
  {
    id: 'ALL',
    name: 'All Platform'
  },
  {
    id: 'GJK',
    name: 'GoFood'
  },
  {
    id: 'GRB',
    name: 'GrabFood'
  },
  {
    id: 'SHP',
    name: 'ShopeeFood'
  }
];

export const allBrand: BrandType.BrandCompanyData = {
  brandId: -99,
  brandCode: 'ALL',
  brandName: 'All Brand',
  companyCode: ''
};

export const allOutlet: OutletType.InquireListOutletByCompanyBrandPayload = {
  code: 'ALL',
  name: 'All Outlet'
};