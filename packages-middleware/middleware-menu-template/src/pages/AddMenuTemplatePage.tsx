import { MQ, middlewareImpl } from '@middleware/apis';
import { TemplateLayout } from '@middleware/components';
import {
  BrandType,
  MenuCategoryType,
  MenuTemplateType,
  OutletType
} from '@middleware/types';
import { notification } from '@middleware/utils';
import {
  Autocomplete,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  TextField
} from '@mui/material';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import React, { useCallback, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';

export type MenuTemplateForm = {
  menuTemplateId?: string;
  menuTemplateName: string;
  brand: BrandType.BrandData | null;
  brandStr: string;
  outlet: OutletType.ListOutletByBrandData[];
  outletStr: '';
  menuCategory: MenuCategoryType.MenuCategoryData[];
  menuCategoryStr: '';
};

export const AllOutlet: OutletType.ListOutletByBrandData = {
  brandName: '',
  brandId: 0,
  outletName: 'Select All',
  outletId: -99,
  outletIdExternal: 'ALL'
};

export const AllMenuCategory: MenuCategoryType.MenuCategoryData = {
  id: -99,
  name: 'Select All',
  code: '',
  brandName: '',
  totalItem: 0
};

const AddMenuTemplatePage = () => {
  const router = useRouter();
  // state
  const [listBrand, setListBrand] = useState<BrandType.BrandData[]>([]);
  const [listOutlet, setListOutlet] = useState<
    OutletType.ListOutletByBrandData[]
  >([]);
  const [listMenuCategory, setListMenuCategory] = useState<
    MenuCategoryType.MenuCategoryData[]
  >([]);

  // hook-form
  const {
    watch,
    setValue,
    register,
    formState: { errors },
    handleSubmit
  } = useForm<MenuTemplateForm>({
    defaultValues: {
      menuTemplateName: '',
      brand: null,
      brandStr: '',
      outlet: [],
      outletStr: '',
      menuCategory: [],
      menuCategoryStr: ''
    }
  });

  const watchValue = watch();

  // query
  const payloadListOutlet: OutletType.InquireListOutletByBrandParamsType = {
    limit: 1000,
    offset: 0,
    outletName: '',
    brandId: watchValue.brand?.brandId || 0,
    listExcludeOutletId: [],
    isAccesible: false
  };

  const payloadGetMenuCategories: MenuCategoryType.GetListMenuCategoryParamsType =
    {
      q: '',
      orderBy: 'createdDatetime:desc',
      brandIds: watchValue.brand?.brandId.toString() || '',
      limit: 1000,
      offset: 0
    };

  const getBrandQueryOpt: UseQueryOptions<BrandType.InquireBrandResponseType> =
    {
      queryFn: () => middlewareImpl.getListBrandApi(),
      queryKey: [MQ.INQUIRE_BRAND_QUERY],
      onSuccess: data => setListBrand(data.payload.listBrand),
      onError: error => handleErrorApi(error)
    };

  const getOutletQueryOpt: UseQueryOptions<OutletType.InquireListOutletByBrandResponseType> =
    {
      queryFn: () => middlewareImpl.getListOutletByBrandApi(payloadListOutlet),
      queryKey: [MQ.INQUIRE_OUTLETS_BY_BRAND_QUERY, payloadListOutlet],
      onSuccess: data => setListOutlet([AllOutlet, ...data.payload.data]),
      onError: error => handleErrorApi(error),
      enabled: payloadListOutlet.brandId > 0
    };

  const getMenuCategoriesOpt: UseQueryOptions<MenuCategoryType.GetListMenuCategoryResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getListMenuCategoryApi(payloadGetMenuCategories),
      queryKey: [MQ.INQUIRE_MENU_CATEGORIES_QUERY, payloadGetMenuCategories],
      onSuccess: data =>
        setListMenuCategory(
          data.payload.data ? [AllMenuCategory, ...data.payload.data] : []
        ),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(payloadGetMenuCategories.brandIds)
    };

  const registerMenuTemplateOpt: UseMutationOptions<MenuTemplateType.RegisterMenuTemplateResponseType> =
    {
      mutationFn: params =>
        middlewareImpl.registerMenuTemplateApi(params as never),
      mutationKey: [MQ.REGISTER_MENU_TEMPLATE_QUERY],
      onSuccess: () => handleSuccessRegister(),
      onError: error => handleErrorApi(error)
    };

  useQuery<BrandType.InquireBrandResponseType>(getBrandQueryOpt);
  useQuery<OutletType.InquireListOutletByBrandResponseType>(getOutletQueryOpt);
  useQuery<MenuCategoryType.GetListMenuCategoryResponseType>(
    getMenuCategoriesOpt
  );
  const registerMenuTemplateMt =
    useMutation<MenuTemplateType.RegisterMenuTemplateResponseType>(
      registerMenuTemplateOpt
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

  const handleSuccessRegister = () => {
    notification({
      type: 'success',
      text: 'Successfully created a new menu template'
    });
    router.push('/home/menu-master-management/menu-template');
  };

  const handleChangeBrand = useCallback(
    (value: BrandType.BrandData | null) => {
      setValue('brand', value);
      setValue('outlet', []);
      setValue('menuCategory', []);
    },
    [setValue]
  );

  const handleChangeOutlet = useCallback(
    (value: OutletType.ListOutletByBrandData[]) => {
      if (value.some(e => e.outletId === -99)) {
        setValue(
          'outlet',
          listOutlet.filter(e => e.outletId !== -99)
        );
      } else {
        setValue('outlet', value);
      }
    },
    [setValue, listOutlet]
  );

  const handleChangeMenuCategory = useCallback(
    (value: MenuCategoryType.MenuCategoryData[]) => {
      if (value.some(e => e.id === -99)) {
        setValue(
          'menuCategory',
          listMenuCategory.filter(e => e.id !== -99)
        );
      } else {
        setValue('menuCategory', value);
      }
    },
    [setValue, listMenuCategory]
  );

  const handleClickCancel = useCallback(() => {
    router.push('/home/menu-master-management/menu-template');
  }, [router]);

  const onSubmit = useCallback(
    (data: MenuTemplateForm) => {
      const payload: MenuTemplateType.RegisterMenuTemplateParamsType = {
        menuTemplateName: data.menuTemplateName,
        brandId: data.brand?.brandId || 0,
        outletIds: data.outlet.map(e => e.outletId),
        listMenuId: data.menuCategory.map(e => e.id)
      };

      registerMenuTemplateMt.mutate(payload as never);
    },
    [registerMenuTemplateMt]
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
        key: '2',
        href: '/home/menu-master-management/menu-template'
      },
      {
        label: 'Add Menu Template',
        key: '3'
      }
    ],
    []
  );

  const renderMenuCategoryOpt = useCallback(
    (
      props: React.HTMLAttributes<HTMLLIElement>,
      option: MenuCategoryType.MenuCategoryData
    ) => {
      return (
        <li {...props} key={option.id}>
          {option.code ? `${option.name} (${option.code})` : option.name}
        </li>
      );
    },
    []
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <form autoComplete="off" onSubmit={handleSubmit(onSubmit)}>
          <Card>
            <CardHeader title="Item Information" />
            <CardContent>
              <Grid container spacing={6} columns={2} mb={6}>
                <Grid item xs={2} md={1}>
                  <TextField
                    id="menuTemplateName"
                    label="Menu template name *"
                    fullWidth
                    {...register('menuTemplateName', {
                      required: 'This is required'
                    })}
                    value={watchValue.menuTemplateName}
                    error={!isEmpty(errors.menuTemplateName?.message)}
                    helperText={errors.menuTemplateName?.message}
                  />
                </Grid>
              </Grid>
              <Grid container spacing={6} columns={2}>
                <Grid item xs={2} md={1}>
                  <Autocomplete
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
                        {...register('brandStr', {
                          required: 'This is required'
                        })}
                        label="Select Brand"
                        error={
                          isEmpty(watchValue.brand) &&
                          !isEmpty(errors.brandStr?.message)
                        }
                        helperText={
                          isEmpty(watchValue.brand) && errors.brandStr?.message
                        }
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </CardContent>
            <Divider />
            <CardContent>
              <Autocomplete
                disabled={isEmpty(watchValue.brand)}
                id="outlet"
                multiple
                fullWidth
                value={watchValue.outlet}
                options={listOutlet}
                onChange={(_, value) => handleChangeOutlet(value)}
                getOptionLabel={option => option.outletName}
                isOptionEqualToValue={(option, value) =>
                  option.outletId === value.outletId
                }
                renderInput={params => (
                  <TextField
                    {...params}
                    label="Select outlet *"
                    {...register('outletStr', {
                      validate: () => !isEmpty(watchValue.outlet)
                    })}
                    error={
                      !isEmpty(errors.outletStr?.type) &&
                      isEmpty(watchValue.outlet)
                    }
                    helperText={
                      errors.outletStr?.type === 'validate' &&
                      isEmpty(watchValue.outlet)
                        ? 'This is required'
                        : ''
                    }
                  />
                )}
                sx={{ mb: 6 }}
              />
              <Autocomplete
                disabled={isEmpty(watchValue.brand)}
                id="menuCategory"
                multiple
                fullWidth
                value={watchValue.menuCategory}
                options={listMenuCategory}
                onChange={(_, value) => handleChangeMenuCategory(value)}
                getOptionLabel={option =>
                  option.code ? `${option.name} (${option.code})` : option.name
                }
                renderOption={renderMenuCategoryOpt}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                renderInput={params => (
                  <TextField
                    {...params}
                    label="Select menu category *"
                    {...register('menuCategoryStr', {
                      validate: () => !isEmpty(watchValue.menuCategory)
                    })}
                    error={
                      !isEmpty(errors.menuCategoryStr?.type) &&
                      isEmpty(watchValue.menuCategory)
                    }
                    helperText={
                      errors.menuCategoryStr?.type === 'validate' &&
                      isEmpty(watchValue.menuCategory)
                        ? 'This is required'
                        : ''
                    }
                  />
                )}
              />
            </CardContent>
            <Divider />
            <CardActions
              sx={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
              <Button onClick={handleClickCancel}>Cancel</Button>
              <Button
                variant="contained"
                type="submit"
                disabled={registerMenuTemplateMt.isLoading}>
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
      watchValue.menuTemplateName,
      errors.menuTemplateName?.message,
      watchValue.brand,
      listBrand,
      handleChangeBrand,
      errors.brandStr?.message,
      watchValue.outlet,
      listOutlet,
      handleChangeOutlet,
      errors.outletStr?.type,
      watchValue.menuCategory,
      listMenuCategory,
      handleChangeMenuCategory,
      renderMenuCategoryOpt,
      errors.menuCategoryStr?.type,
      registerMenuTemplateMt.isLoading,
      handleClickCancel
    ]
  );

  return renderMain;
};

export default AddMenuTemplatePage;
