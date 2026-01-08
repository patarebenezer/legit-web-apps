export type IListMappingBranch = {
  id: number,
  branch_from_esb: string,
  grab_name: string,
  gobiz_name: string,
  shopee_name: string,
  status: boolean
};

export type IParamsAddMappingBranch = {
  id: number;
  branch_from_esb: string;
  grab_name: string;
  gobiz_name: string;
  shopee_name: string;
};

export type IApiResponse = {
  data: Array<IListMappingBranch>;
  // meta: {
  //   totalRowCount: number;
  // };
  totalRows: number;
};
