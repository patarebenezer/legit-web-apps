export interface IPropsListBrand {
  group: string;
  status: string;
  search: string;
  limit: number;
  page: number;
}

export type IListAggregatorSattlement = {
  brandId: number;
  brandIdInternal?: string;
  brandGroup: string;
  brandName: string;
  brandLogo?: string;
  uploaded_by?: UploadedBy;
  inactiveDatetime?: string | null;
  isActive?: boolean;
  createdAt?: string | null;
  upload_date?: string | null;
  filename?: string | null;
};

export type UploadedBy = {
  username: string,
  userfullname: string,
  useremail: string,
  dept_code: string
};

export type IListAggregatorSattlementDetail = {
  brandId: number;
  store_name: string,
  trans_date: string,
  aggregator_name: string,
  net_amount: number,
  gross_amount: number,
  tax_pb1: number,
  mdr_amount: string,
  discount_amount: number,
  promotion_amount: string,
  wht_amount: string,
};

export type IApiResponse = {
  data: Array<IListAggregatorSattlement>;
  meta: {
    totalRowCount: number;
  };
  totalRows: number;
};

export type IApiResponseDetail = {
  data: Array<IListAggregatorSattlementDetail>;
  meta: {
    totalRowCount: number;
  };
  totalRows: number;
};

export interface IPropsAddBrand {
  username: string;
  userfullname: string;
  useremail: string;
  dept_code: string;
  file: string;
  aggregatortype: string;
}

export type IData = {
  brandId: number;
  externalId: string;
  brandGroup: string;
  brandName: string;
  brandLogo: string;
  inactiveDatetime?: any;
  isActive: boolean;
  createdAt: Date;
  updatedAt?: any;
  isDeleted: boolean;
  deletedAt?: any;
};

export type IProsUpdateBrand = {
  brandId: number;
  group: string;
  brandName?: string;
  brandLogo?: string;
  status?: boolean;
};
