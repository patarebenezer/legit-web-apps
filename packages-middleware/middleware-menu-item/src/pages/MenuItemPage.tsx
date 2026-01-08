import { TableWrapper, TemplateLayout } from '@middleware/components';
import { BrandType, MenuItemType, TablesType } from '@middleware/types';
import { middlewareImpl, MQ } from '@middleware/apis';
import { Add, Cached, Search } from '@mui/icons-material';
import {
  Autocomplete,
  Box,
  Button,
  InputAdornment,
  TextField
} from '@mui/material';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { MRT_ColumnDef } from 'material-react-table';
import React, { useCallback, useMemo, useState } from 'react';
import MenuItemColumn from 'src/columns/MenuItemColumn';
import { ACL_KEYS, acl, notification } from '@middleware/utils';
import { useRouter } from 'next/router';
import { debounce } from 'lodash';

const AllBrand: BrandType.BrandData = {
  brandId: -99,
  brandName: 'All Brands'
};

const MenuItemPage = () => {
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_MENU_ITEM);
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

  // query
  const payloadGetMenuItem: MenuItemType.ListMenuItemParamsType = {
    brandId: selectedBrand.brandId,
    search: valueSearch,
    ...pagination
  };

  const getBrandQueryOpt: UseQueryOptions<BrandType.InquireBrandResponseType> =
    {
      queryFn: () => middlewareImpl.getListBrandApi(),
      queryKey: [MQ.INQUIRE_BRAND_QUERY],
      onSuccess: data => handleSuccessGetBrand(data),
      onError: error => handleErrorApi(error)
    };

  const getMenuItemOpt: UseQueryOptions<MenuItemType.ListMenuItemResponseType> =
    {
      queryFn: () => middlewareImpl.getListMenuItemApi(payloadGetMenuItem),
      queryKey: [MQ.INQUIRE_MENU_ITEMS_QUERY, payloadGetMenuItem],
      onError: error => handleErrorApi(error)
    };

  const synchMenuIsmayaOpt: UseMutationOptions<MenuItemType.SynchMenuISMResponseType> =
    {
      mutationFn: () => middlewareImpl.synchMenuESBIsmayaApi(),
      mutationKey: [MQ.SYNCH_MENU_ESB_ISM_QUERY],
      onSuccess: () => synchMenuLegit.mutate(),
      onError: error => handleErrorApi(error)
    };

  const synchMenuLegitOpt: UseMutationOptions<MenuItemType.SynchMenuSKBResponseType> =
    {
      mutationFn: () => middlewareImpl.synchMenuESBLegitApi(),
      mutationKey: [MQ.SYNCH_MENU_ESB_ISM_QUERY],
      onError: error => handleErrorApi(error)
    };

  useQuery<BrandType.InquireBrandResponseType>(getBrandQueryOpt);
  const menuItems =
    useQuery<MenuItemType.ListMenuItemResponseType>(getMenuItemOpt);
  const synchMenuIsmaya =
    useMutation<MenuItemType.SynchMenuISMResponseType>(synchMenuIsmayaOpt);
  const synchMenuLegit =
    useMutation<MenuItemType.SynchMenuSKBResponseType>(synchMenuLegitOpt);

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

  const handleSuccessGetBrand = (data: BrandType.InquireBrandResponseType) => {
    setListBrand([AllBrand, ...data.payload.listBrand]);
  };

  const handleChangeSearch = debounce((value: string) => {
    setValueSearch(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, 500);

  const handleChangeBrand = (value: BrandType.BrandData) => {
    setSelectedBrand(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleSynchESB = useCallback(() => {
    synchMenuIsmaya.mutate();
  }, [synchMenuIsmaya]);

  const handleClickView = useCallback(
    (menuId: number) => {
      router.push(`/home/menu-master-management/menu-item/view/${menuId}`);
    },
    [router]
  );

  const handleClickEdit = useCallback(
    (menuId: number) => {
      router.push(`/home/menu-master-management/menu-item/edit/${menuId}`);
    },
    [router]
  );

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Menu Master Management',
        key: '1'
      },
      {
        label: 'Menu Items',
        key: '2'
      }
    ],
    []
  );

  const customHeader = useMemo(
    () => (
      <Box display="flex" gap={5} flex={1} flexWrap="wrap">
        <TextField
          label="Search by Menu Item"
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

  const rightComponent = useMemo(
    () =>
      canManage && (
        <Box display="flex" gap={5} flexWrap="wrap">
          <Button
            variant="outlined"
            startIcon={<Cached />}
            onClick={handleSynchESB}
            disabled={synchMenuIsmaya.isLoading || synchMenuLegit.isLoading}
            sx={{ height: 56 }}>
            Sync ESB Menu
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() =>
              router.push('/home/menu-master-management/menu-item/add')
            }
            sx={{ height: 56 }}>
            New Menu Item
          </Button>
        </Box>
      ),
    [
      canManage,
      handleSynchESB,
      router,
      synchMenuIsmaya.isLoading,
      synchMenuLegit.isLoading
    ]
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <TableWrapper
          column={
            MenuItemColumn(
              pagination.offset,
              canManage,
              handleClickView,
              handleClickEdit
            ) as MRT_ColumnDef<any>[]
          }
          data={menuItems.data?.payload?.listMenuItem || []}
          viewCustomHeader
          customHeader={customHeader}
          isLoading={menuItems.isLoading}
          enablePagination
          totalData={menuItems.data?.payload?.totalRecords || 0}
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={value => setPagination(value)}
          right
          rightComponent={rightComponent}
        />
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      canManage,
      customHeader,
      handleClickEdit,
      handleClickView,
      menuItems.data?.payload?.listMenuItem,
      menuItems.data?.payload?.totalRecords,
      menuItems.isLoading,
      pagination.limit,
      pagination.offset,
      rightComponent
    ]
  );

  return renderMain;
};

export default MenuItemPage;
