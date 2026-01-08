export interface IPropsListBrand {
  group: string;
  status: string;
  search: string;
  limit: number;
  page: number;
}

export type IListBankStatementDetail = {
  id: number;
  tgl_transaksi: any;
  remarks: string;
  aggregator_name: string;
  amount: string;
};

export type IApiResponseDetail = {
  data: Array<IListBankStatementDetail>;
  // meta: {
  //   totalRowCount: number;
  // };
  totalRows: number;
};

export type IListAggregatorSattlement = {
  summary_id: number;
  statement_id: number;
  store_id?: string;
  branch?: string;
  brand?: string;
  mdr_amount?: string;
  promotion_amount?: string;
  store_name: string;
  transaction_date: string;
  aggregator_name?: string;
  tollerance_value?: string | number;
  net_sales_amount?: string | number;
  bank_amount?: string;
  difference_value?: string | null;
  mapping_status?: number;
  mapping_status_name?: number;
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
  // meta: {
  //   totalRowCount: number;
  // };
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

export interface IPropsAutoMatching {
  username: string,
  userfullname: string,
  useremail: string,
  dept_code: string,
  trans_dateFrom: string,
  trans_dateTo: string,
  toleranceValue: number
}

export interface ManualLists {
  mappingId: number,
  summaryId: number,
  bankStatentId: number,
}

export interface IPropsManualMatching {
  username: string,
  userfullname: string,
  useremail: string,
  dept_code: string,
  toleranceValue: number,
  manualLists: Array<ManualLists>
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
