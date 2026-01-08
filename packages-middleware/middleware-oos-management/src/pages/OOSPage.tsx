import React, { useCallback, useMemo, useState } from 'react';
import { TemplateLayout, TableWrapper } from '@middleware/components';
import { Autocomplete, Box, InputAdornment, TextField } from '@mui/material';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { BrandType, OutletType, TablesType } from '@middleware/types';
import { MQ, middlewareImpl } from '@middleware/apis';
import { notification } from '@middleware/utils';
import column from 'src/column/columns';
import { MRT_ColumnDef } from 'material-react-table';
import { Search } from '@mui/icons-material';
import { useRouter } from 'next/router';
import { debounce } from 'lodash';

const OOSListOutlet = () => {
  const router = useRouter();

  //useState
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [listBrand, setListBrand] = useState<BrandType.BrandData[]>([]);
  const [listOutlet, setListOutlet] =
    useState<OutletType.InquireListOutletPayload>({
      listOutlet: [],
      totalRecords: 0,
      totalRecordsFiltered: 0
    });
  const [selectedBrand, setSelectedBrand] =
    useState<BrandType.BrandData | null>(null);
  const [valueSearch, setValueSearch] = useState<string>('');

  //query
  const payloadGetListOutletQuery: OutletType.InquireListOutletParamsType = {
    brandId: selectedBrand?.brandId || -99,
    outletName: valueSearch,
    limit: pagination.limit,
    offset: pagination.offset
  };

  const getBrandQueryOpt: UseQueryOptions<BrandType.InquireBrandResponseType> =
    {
      queryFn: () => middlewareImpl.getListBrandApi(),
      queryKey: [MQ.INQUIRE_BRAND_QUERY],
      onSuccess: data => handleSuccessGetBrand(data),
      onError: error => handleErrorApi(error)
    };

  const getListOutletQueryOpt: UseQueryOptions<OutletType.InquireListOutletResponseType> =
    {
      queryFn: () => middlewareImpl.getListOutletApi(payloadGetListOutletQuery),
      queryKey: [MQ.INQUIRE_BRAND_QUERY, payloadGetListOutletQuery],
      onSuccess: data => handleSuccessGetListOutlet(data),
      onError: error => handleErrorApi(error)
    };

  useQuery<BrandType.InquireBrandResponseType>(getBrandQueryOpt);

  const getListOutletQuery = useQuery<OutletType.InquireListOutletResponseType>(
    getListOutletQueryOpt
  );

  //handle
  const handleErrorApi = (error: any) => {
    notification({
      type: 'error',
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error_description ||
        error?.message
    });
  };

  const handleSuccessGetBrand = (data: BrandType.InquireBrandResponseType) => {
    setListBrand(data.payload.listBrand);
  };

  const handleSuccessGetListOutlet = (
    data: OutletType.InquireListOutletResponseType
  ) => {
    setListOutlet(data.payload);
  };

  const handleChangeSearch = debounce((value: string) => {
    setValueSearch(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, 500);

  const handleChangeBrand = (value: BrandType.BrandData | null) => {
    setSelectedBrand(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleClickSetting = useCallback(
    (data: OutletType.OutletData) => {
      router.push({
        pathname: `/home/oos-management/${data.outletId}`,
        query: { brandName: data.brandName }
      });
    },
    [router]
  );

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'OOS Management',
        key: '1'
      }
    ],
    []
  );

  const customHeader = useMemo(
    () => (
      <Box display="flex" gap={5} flex={1} flexWrap="wrap">
        <TextField
          label="Search by Outlet Name"
          variant="outlined"
          id="search"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            onChange: e => handleChangeSearch(e.target.value)
          }}
          sx={theme => ({
            [theme.breakpoints.up('md')]: { flex: 1 },
            [theme.breakpoints.down('md')]: { minWidth: 240, flex: 1 }
          })}
        />
        <Autocomplete
          value={selectedBrand}
          sx={theme => ({
            [theme.breakpoints.up('md')]: { flex: 1 },
            [theme.breakpoints.down('md')]: { minWidth: 240, flex: 1 }
          })}
          options={listBrand}
          onChange={(_, value) => handleChangeBrand(value)}
          id="brand"
          getOptionLabel={option => option.brandName}
          isOptionEqualToValue={(option, value) =>
            option.brandId === value.brandId
          }
          renderInput={params => <TextField {...params} label="Select Brand" />}
        />
      </Box>
    ),
    [listBrand, selectedBrand, handleChangeSearch]
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <TableWrapper
          column={
            column(
              pagination.offset,
              handleClickSetting
            ) as MRT_ColumnDef<any>[]
          }
          data={listOutlet.listOutlet}
          viewCustomHeader
          customHeader={customHeader}
          enablePagination
          totalData={listOutlet.totalRecords}
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={data => setPagination(data)}
          isLoading={getListOutletQuery.isLoading}
        />
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      customHeader,
      getListOutletQuery.isLoading,
      handleClickSetting,
      listOutlet.listOutlet,
      listOutlet.totalRecords,
      pagination.limit,
      pagination.offset
    ]
  );

  return renderMain;
};

export default OOSListOutlet;
