import { MQ, middlewareImpl } from '@middleware/apis';
import { TemplateLayout } from '@middleware/components';
import {
  Autocomplete,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Grid,
  TextField
} from '@mui/material';
import React, { useCallback, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { MenuCategoryForm } from './AddMenuCategoryPage';
import { isEmpty } from 'lodash';
import { BrandType, MenuCategoryType, MenuItemType } from '@middleware/types';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { notification } from '@middleware/utils';
import { useRouter } from 'next/router';

const EditMenuCategoryPage = () => {
  const router = useRouter();
  const { menuCategoryId } = router.query;

  // state
  const [listBrand, setListBrand] = useState<BrandType.BrandData[]>([]);
  const [listMenuItem, setListMenuItem] = useState<MenuItemType.MenuItemData[]>(
    []
  );
  const [detailMenuCategory, setDetailMenuCategory] =
    useState<MenuCategoryType.DetailMenuCategoryPayload>();

  // hook-form
  const {
    watch,
    register,
    setValue,
    formState: { errors },
    handleSubmit
  } = useForm<MenuCategoryForm>({
    defaultValues: {
      name: '',
      code: '',
      brand: null,
      brandStr: '',
      position: '',
      menuItems: [],
      menuItemStr: ''
    }
  });

  const watchValue = watch();

  // query
  const payloadGetMenuItem: MenuItemType.ListMenuItemParamsType = {
    brandId: watchValue.brand?.brandId ?? 0,
    search: '',
    limit: 1000,
    offset: 0,
    order: 'seqnum'
  };

  const payloadGetDetail: MenuCategoryType.GetDetailMenuCategoryParamsType = {
    menuCategoryId: typeof menuCategoryId === 'string' ? menuCategoryId : ''
  };

  const getBrandQueryOpt: UseQueryOptions<BrandType.InquireBrandResponseType> =
    {
      queryFn: () => middlewareImpl.getListBrandApi(),
      queryKey: [MQ.INQUIRE_BRAND_QUERY],
      onSuccess: data => handleSuccessGetListBrand(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(detailMenuCategory)
    };

  const getMenuItemOpt: UseQueryOptions<MenuItemType.ListMenuItemResponseType> =
    {
      queryFn: () => middlewareImpl.getListMenuItemApi(payloadGetMenuItem),
      queryKey: [MQ.INQUIRE_MENU_ITEMS_QUERY, payloadGetMenuItem],
      onSuccess: data => handleSuccessGetListMenu(data),
      onError: error => handleErrorApi(error),
      enabled: payloadGetMenuItem.brandId > 0
    };

  const getDetailOpt: UseQueryOptions<MenuCategoryType.GetDetailMenuCategoryResponseType> =
    {
      queryFn: () => middlewareImpl.getDetailMenuCategoryApi(payloadGetDetail),
      queryKey: [MQ.INQUIRE_DETAIL_MENU_CATEGORY_QUERY, payloadGetDetail],
      onSuccess: data => handleSuccessGetDetail(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(payloadGetDetail.menuCategoryId)
    };

  const updateOpt: UseMutationOptions<MenuCategoryType.UpdateMenuCategoryResponseType> =
    {
      mutationFn: params =>
        middlewareImpl.updateMenuCategoryApi(params as never),
      mutationKey: [MQ.UPDATE_MENU_CATEGORY_QUERY],
      onSuccess: () => handleSuccessUpdate(),
      onError: error => handleErrorApi(error)
    };

  useQuery<BrandType.InquireBrandResponseType>(getBrandQueryOpt);
  useQuery<MenuItemType.ListMenuItemResponseType>(getMenuItemOpt);
  useQuery<MenuCategoryType.GetDetailMenuCategoryResponseType>(getDetailOpt);
  const updateMenuCategoryMt =
    useMutation<MenuCategoryType.UpdateMenuCategoryResponseType>(updateOpt);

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

  const handleSuccessGetDetail = (
    data: MenuCategoryType.GetDetailMenuCategoryResponseType
  ) => {
    setDetailMenuCategory(data.payload);
    setValue('id', data.payload.id);
    setValue('name', data.payload.name);
    setValue('code', data.payload.code);
    setValue('position', data.payload.position.toString());
  };

  const handleSuccessGetListBrand = (
    data: BrandType.InquireBrandResponseType
  ) => {
    setListBrand(data.payload.listBrand);
    setValue(
      'brand',
      data.payload.listBrand.find(
        e => e.brandId === detailMenuCategory?.brandId
      ) || null
    );
    setValue(
      'brandStr',
      data.payload.listBrand.find(
        e => e.brandId === detailMenuCategory?.brandId
      )?.brandName || ''
    );
  };

  const handleSuccessGetListMenu = (
    data: MenuItemType.ListMenuItemResponseType
  ) => {
    setListMenuItem(data.payload.listMenuItem);
    setValue(
      'menuItems',
      data.payload.listMenuItem.filter(
        e => detailMenuCategory?.menuItemIds.some(id => e.menuItemId === id)
      )
    );
  };

  const handleSuccessUpdate = () => {
    notification({
      type: 'success',
      text: 'Successfully updated menu category'
    });
    router.push('/home/menu-master-management/menu-category');
  };

  const handleChangeBrand = useCallback(
    (data: BrandType.BrandData | null) => {
      setValue('brand', data);
      setValue('menuItems', []);
      setValue('menuItemStr', '');
      setListMenuItem([]);
    },
    [setValue]
  );

  const sortMenuItem = useCallback((list: MenuItemType.MenuItemData[]) => {
    return list.sort((a, b) => (a.seqNum ?? 0) - (b.seqNum ?? 0));
  }, []);

  const handleClickCancel = useCallback(() => {
    router.push('/home/menu-master-management/menu-category');
  }, [router]);

  const onSubmit = useCallback(
    (data: MenuCategoryForm) => {
      const payload: MenuCategoryType.UpdateMenuCategoryParamsType = {
        id: data.id || 0,
        name: data.name,
        code: data.code,
        brandId: data.brand?.brandId || 0,
        position: Number(data.position || 0),
        menuItemIds: data.menuItems.map(e => e.menuItemId)
      };

      updateMenuCategoryMt.mutate(payload as never);
    },
    [updateMenuCategoryMt]
  );

  // render
  const renderMenuItemOpt = useCallback(
    (
      props: React.HTMLAttributes<HTMLLIElement>,
      option: MenuItemType.MenuItemData
    ) => {
      return (
        <li {...props} key={option.menuItemId}>
          {option.menuItemName}
        </li>
      );
    },
    []
  );

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Menu Master Management',
        key: '1'
      },
      {
        label: 'Menu Category',
        key: '2',
        href: '/home/menu-master-management/menu-category'
      },
      {
        label: 'Edit Menu Category',
        key: '3'
      }
    ],
    []
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <form autoComplete="off" onSubmit={handleSubmit(onSubmit)}>
          <Card>
            <CardHeader title="Item Information" />
            <CardContent>
              <Grid container spacing={6} columns={2}>
                <Grid item xs={2} md={1}>
                  <TextField
                    id="name"
                    label="Menu Category Name *"
                    fullWidth
                    {...register('name', {
                      required: 'This is required'
                    })}
                    value={watchValue.name}
                    error={!isEmpty(errors.name?.message)}
                    helperText={errors.name?.message}
                  />
                </Grid>
                <Grid item xs={2} md={1}>
                  <TextField
                    id="code"
                    label="Menu Category Code *"
                    fullWidth
                    {...register('code', {
                      required: 'This is required'
                    })}
                    value={watchValue.code}
                    error={!isEmpty(errors.code?.message)}
                    helperText={errors.code?.message}
                  />
                </Grid>
                <Grid item xs={2} md={1}>
                  <Autocomplete
                    disabled
                    id="brand"
                    fullWidth
                    value={watchValue.brand}
                    options={listBrand}
                    onChange={(_, value) => handleChangeBrand(value)}
                    getOptionLabel={option => option.brandName}
                    isOptionEqualToValue={(option, value) =>
                      option.brandId === value.brandId
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        label="Brand *"
                        {...register('brandStr', {
                          required: 'This is required'
                        })}
                        error={
                          !isEmpty(errors.brandStr?.message) &&
                          isEmpty(watchValue.brand)
                        }
                        helperText={
                          isEmpty(watchValue.brand) && errors.brandStr?.message
                        }
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={2} md={1}>
                  <TextField
                    id="position"
                    type="number"
                    label="Sequence number *"
                    fullWidth
                    inputProps={{ min: 0, stepper: 1 }}
                    {...register('position', {
                      required: 'This is required'
                    })}
                    value={watchValue.position}
                    error={!isEmpty(errors.position?.message)}
                    helperText={errors.position?.message}
                  />
                </Grid>
              </Grid>
            </CardContent>
            <CardHeader title="Item Mapping" />
            <CardContent>
              <Autocomplete
                id="menuItems"
                multiple
                fullWidth
                value={watchValue.menuItems}
                options={listMenuItem}
                onChange={(_, value) =>
                  setValue('menuItems', sortMenuItem(value))
                }
                getOptionLabel={option => option.menuItemName}
                renderOption={renderMenuItemOpt}
                isOptionEqualToValue={(option, value) =>
                  option.menuItemId === value.menuItemId
                }
                renderInput={params => (
                  <TextField
                    {...params}
                    label="Select Menu Item *"
                    {...register('menuItemStr', {
                      validate: () => !isEmpty(watchValue.menuItems)
                    })}
                    error={
                      !isEmpty(errors.menuItemStr?.type) &&
                      isEmpty(watchValue.menuItems)
                    }
                    helperText={
                      isEmpty(watchValue.menuItems) &&
                      errors.menuItemStr?.type === 'validate'
                        ? 'This is required'
                        : ''
                    }
                  />
                )}
              />
            </CardContent>
            <CardActions
              sx={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
              <Button onClick={handleClickCancel}>Cancel</Button>
              <Button variant="contained" type="submit">
                Submit
              </Button>
            </CardActions>
          </Card>
        </form>
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      handleSubmit,
      onSubmit,
      register,
      setValue,
      watchValue.name,
      errors.name?.message,
      watchValue.code,
      errors.code?.message,
      watchValue.brand,
      listBrand,
      handleChangeBrand,
      errors.brandStr?.message,
      watchValue.position,
      errors.position?.message,
      watchValue.menuItems,
      listMenuItem,
      errors.menuItemStr?.type,
      sortMenuItem,
      renderMenuItemOpt,
      handleClickCancel
    ]
  );

  return renderMain;
};

export default EditMenuCategoryPage;
