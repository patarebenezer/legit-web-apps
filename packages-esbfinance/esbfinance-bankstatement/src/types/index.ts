export interface IPropsListBrand {
  group: string;
  status: string;
  search: string;
  limit: number;
  page: number;
}

export type IListBankStatement = {
  id: number;
  filename: any;
  uploaded_by: UploadedBy;
  upload_date: string;
  edited_by?: string;
  edit_date?: string;
  status?: boolean;
};

export type IListBankStatementDetail = {
  id: number;
  tgl_transaksi: string;
  tgl_transaksi_aggregator: string;
  remarks: string;
  aggregator_name: string;
  amount: string;
};

export type UploadedBy = {
  username: string,
  userfullname: string,
  useremail: string,
  dept_code: string
};

export type IApiResponse = {
  data: Array<IListBankStatement>;
  // meta: {
  //   totalRowCount: number;
  // };
  totalRows: number;
};

export type IApiResponseDetail = {
  data: Array<IListBankStatementDetail>;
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
