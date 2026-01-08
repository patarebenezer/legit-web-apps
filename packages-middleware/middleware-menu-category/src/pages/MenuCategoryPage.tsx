import { MQ, middlewareImpl } from '@middleware/apis';
import { TableWrapper, TemplateLayout } from '@middleware/components';
import { BrandType, MenuCategoryType, TablesType } from '@middleware/types';
import { ACL_KEYS, acl, notification } from '@middleware/utils';
import { Add, Search } from '@mui/icons-material';
import { Autocomplete, Box, InputAdornment, TextField } from '@mui/material';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { debounce } from 'lodash';
import { MRT_ColumnDef } from 'material-react-table';
import { useRouter } from 'next/router';
import React, { useCallback, useMemo, useState } from 'react';
import ColumMenuCategory from 'src/columns/ColumnMenuCategory';

const AllBrand: BrandType.BrandData = {
  brandId: 0,
  brandName: 'All Brands'
};

const MenuCategoryPage = () => {
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_MENU_CATEGORY);
  const router = useRouter();

  // state
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [menuCategories, setMenuCategories] =
    useState<MenuCategoryType.ListMenuCategoryPayload>({
      data: [],
      totalRecords: 0,
      totalRecordsFiltered: 0
    });
  const [valueSearch, setValueSearch] = useState<string>('');
  const [selectedBrand, setSelectedBrand] =
    useState<BrandType.BrandData>(AllBrand);
  const [listBrand, setListBrand] = useState<BrandType.BrandData[]>([]);

  // query
  const payloadGetMenuCategories: MenuCategoryType.GetListMenuCategoryParamsType =
    {
      q: valueSearch,
      orderBy: 'createdDatetime:desc',
      brandIds: selectedBrand.brandId ? selectedBrand.brandId.toString() : '',
      ...pagination
    };

  const getMenuCategoriesOpt: UseQueryOptions<MenuCategoryType.GetListMenuCategoryResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getListMenuCategoryApi(payloadGetMenuCategories),
      queryKey: [MQ.INQUIRE_MENU_CATEGORIES_QUERY, payloadGetMenuCategories],
      onSuccess: data => handleSuccessGetMenuCategories(data),
      onError: error => handleErrorApi(error)
    };

  const getBrandQueryOpt: UseQueryOptions<BrandType.InquireBrandResponseType> =
    {
      queryFn: () => middlewareImpl.getListBrandApi(),
      queryKey: [MQ.INQUIRE_BRAND_QUERY],
      onSuccess: data => handleSuccessGetBrand(data),
      onError: error => handleErrorApi(error)
    };

  useQuery<MenuCategoryType.GetListMenuCategoryResponseType>(
    getMenuCategoriesOpt
  );
  useQuery<BrandType.InquireBrandResponseType>(getBrandQueryOpt);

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

  const handleSuccessGetMenuCategories = (
    data: MenuCategoryType.GetListMenuCategoryResponseType
  ) => {
    setMenuCategories(data.payload);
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

  const handleClickEdit = useCallback(
    (menuCategoryId: number) => {
      router.push(
        `/home/menu-master-management/menu-category/edit/${menuCategoryId}`
      );
    },
    [router]
  );

  const handleClickAdd = useCallback(() => {
    router.push('/home/menu-master-management/menu-category/add');
  }, [router]);

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Menu Master Management',
        key: '1'
      },
      {
        label: 'Menu Category',
        key: '2'
      }
    ],
    []
  );

  const customHeader = useMemo(
    () => (
      <Box display="flex" gap={5} flex={1} flexWrap="wrap">
        <TextField
          label="Search by Menu Category"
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
          column={
            ColumMenuCategory(
              pagination.offset,
              canManage,
              handleClickEdit
            ) as MRT_ColumnDef<any>[]
          }
          data={menuCategories.data ?? []}
          totalData={menuCategories.totalRecords}
          enablePagination
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={setPagination}
          viewCustomHeader
          customHeader={customHeader}
          right={canManage}
          rightAction={{
            label: 'Add Menu Category',
            startIcon: <Add />,
            variant: 'contained',
            onClick: handleClickAdd
          }}
        />
      </TemplateLayout>
    ),

    [
      breadcrumbs,
      pagination.offset,
      canManage,
      handleClickEdit,
      menuCategories.data,
      menuCategories.totalRecords,
      pagination.limit,
      customHeader,
      handleClickAdd
    ]
  );

  return renderMain;
};

export default MenuCategoryPage;
