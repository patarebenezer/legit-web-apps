import { MQ, middlewareImpl } from '@middleware/apis';
import { TableWrapper, TemplateLayout } from '@middleware/components';
import { BrandType, MenuTemplateType, TablesType } from '@middleware/types';
import { ACL_KEYS, acl, notification } from '@middleware/utils';
import { Add, Search } from '@mui/icons-material';
import { Autocomplete, Box, InputAdornment, TextField } from '@mui/material';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { debounce } from 'lodash';
import { MRT_ColumnDef } from 'material-react-table';
import { useRouter } from 'next/router';
import React, { useCallback, useMemo, useState } from 'react';
import MenuTemplateColumn from 'src/columns/MenuTemplateColumn';

const AllBrand: BrandType.BrandData = {
  brandId: -99,
  brandName: 'All Brands'
};

const MenuTemplatePage = () => {
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_MENU_TEMPLATE);
  const router = useRouter();

  // state
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [valueSearch, setValueSearch] = useState<string>('');
  const [selectedBrand, setSelectedBrand] =
    useState<BrandType.BrandData>(AllBrand);
  const [listBrand, setListBrand] = useState<BrandType.BrandData[]>([]);
  const [menuTemplates, setMenuTemplates] =
    useState<MenuTemplateType.ListMenuTemplatePayload>({
      listMenuTemplate: [],
      totalRecords: 0,
      totalRecordsFiltered: 0
    });

  // query
  const payloadListMenuTemplate: MenuTemplateType.GetListMenuTemplateParamsType =
    {
      brandId: selectedBrand.brandId,
      search: valueSearch,
      ...pagination
    };

  const getBrandQueryOpt: UseQueryOptions<BrandType.InquireBrandResponseType> =
    {
      queryFn: () => middlewareImpl.getListBrandApi(),
      queryKey: [MQ.INQUIRE_BRAND_QUERY],
      onSuccess: data => setListBrand([AllBrand, ...data.payload.listBrand]),
      onError: error => handleErrorApi(error)
    };

  const getMenuTemplateOpt: UseQueryOptions<MenuTemplateType.GetListMenuTemplateResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getListMenuTemplateApi(payloadListMenuTemplate),
      queryKey: [MQ.INQUIRE_MENU_TEMPLATES_QUERY, payloadListMenuTemplate],
      onSuccess: data => setMenuTemplates(data.payload),
      onError: error => handleErrorApi(error)
    };

  useQuery<BrandType.InquireBrandResponseType>(getBrandQueryOpt);
  useQuery<MenuTemplateType.GetListMenuTemplateResponseType>(
    getMenuTemplateOpt
  );

  // handle
  const handleErrorApi = (error: any) => {
    notification({
      type: 'error',
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error_description ||
        error?.message
    });
  };

  const handleChangeSearch = debounce((value: string) => {
    setValueSearch(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, 500);

  const handleChangeBrand = (value: BrandType.BrandData) => {
    setSelectedBrand(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleClickAdd = useCallback(() => {
    router.push('/home/menu-master-management/menu-template/add');
  }, [router]);

  const handleClickMapping = useCallback(
    (menuTemplatedId: string) => {
      router.push(
        `/home/menu-master-management/menu-template/mapping/${menuTemplatedId}`
      );
    },
    [router]
  );

  const handleClickPricing = useCallback(
    (menuTemplatedId: string) => {
      router.push(
        `/home/menu-master-management/menu-template/pricing/${menuTemplatedId}`
      );
    },
    [router]
  );

  // render
  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Menu Master Management',
        key: '1'
      },
      {
        label: 'Menu Template',
        key: '2'
      }
    ],
    []
  );

  const customHeader = useMemo(
    () => (
      <Box display="flex" gap={5} flex={1} flexWrap="wrap">
        <TextField
          label="Search by Menu Template"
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
            [theme.breakpoints.up('md')]: { width: 240 },
            [theme.breakpoints.down('md')]: { minWidth: 240, flex: 1 }
          })}
        />
        <Autocomplete
          disableClearable
          value={selectedBrand}
          sx={theme => ({
            [theme.breakpoints.up('md')]: { width: 240 },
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
          data={menuTemplates.listMenuTemplate}
          column={
            MenuTemplateColumn(
              pagination.offset,
              canManage,
              handleClickMapping,
              handleClickPricing
            ) as MRT_ColumnDef<any>[]
          }
          totalData={menuTemplates.totalRecords}
          enablePagination
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={setPagination}
          viewCustomHeader
          customHeader={customHeader}
          right={canManage}
          rightAction={{
            label: 'Add Menu Template',
            startIcon: <Add />,
            variant: 'contained',
            onClick: handleClickAdd
          }}
        />
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      menuTemplates.listMenuTemplate,
      menuTemplates.totalRecords,
      pagination.limit,
      pagination.offset,
      canManage,
      handleClickMapping,
      handleClickPricing,
      customHeader,
      handleClickAdd
    ]
  );

  return renderMain;
};

export default MenuTemplatePage;
