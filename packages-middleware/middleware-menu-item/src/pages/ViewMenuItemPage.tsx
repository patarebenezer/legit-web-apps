import { TemplateLayout } from '@middleware/components';
import { Button, Card, CardActions } from '@mui/material';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import BrandSection from 'src/components/BrandSection';
import EffectiveDateSection from 'src/components/EffectiveDateSection';
import MediaSection from 'src/components/MediaSection';
import MenuInformationSection from 'src/components/MenuInformationSection';
import PlatformSection from 'src/components/PlatformSection';
import PricingSection from 'src/components/PricingSection';
import ProcessingTimeSection from 'src/components/ProcessingTimeSection';
import VariantCategorySection from 'src/components/VariantCategorySection';
import { MenuItemForm } from './AddMenuItemPage';
import { defaultMenuItem, effectiveDateOption } from 'src/constant';
import { useRouter } from 'next/router';
import { BrandType, MenuItemType } from '@middleware/types';
import { notification } from '@middleware/utils';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { MQ, middlewareImpl } from '@middleware/apis';
import { isEmpty } from 'lodash';

const ViewMenuItemPage = () => {
  const router = useRouter();
  const { menuItemId } = router.query;
  // state
  const [listBrand, setListBrand] = useState<BrandType.BrandData[]>([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [detailMenuItem, setDetailMenuItem] =
    useState<MenuItemType.DetailMenuItemData>();

  const {
    watch,
    setValue,
    register,
    formState: { errors },
    setError,
    clearErrors,
    getValues,
    control
  } = useForm<MenuItemForm>({
    defaultValues: defaultMenuItem
  });

  const { fields, replace } = useFieldArray({
    control,
    name: 'listVariantCategory'
  });

  const watchListVariantCategory = watch('listVariantCategory');

  const listVariantCategory = fields.map((field, index) => {
    return {
      ...field,
      ...watchListVariantCategory[index]
    };
  });

  const watchValue = watch();

  // query
  const payloadDetailMenuItem: MenuItemType.DetailMenuItemParamsType = {
    menuItemId: typeof menuItemId === 'string' ? menuItemId : ''
  };

  const getBrandQueryOpt: UseQueryOptions<BrandType.InquireBrandResponseType> =
    {
      queryFn: () => middlewareImpl.getListBrandApi(),
      queryKey: [MQ.INQUIRE_BRAND_QUERY],
      onSuccess: data => handleSuccessGetBrand(data),
      onError: error => handleErrorApi(error)
    };

  const getDetailMenuOpt: UseQueryOptions<MenuItemType.DetailMenuItemResponseType> =
    {
      queryFn: () => middlewareImpl.getDetailMenuItemAPi(payloadDetailMenuItem),
      queryKey: [MQ.INQUIRE_DETAIL_MENU_ITEM_QUERY, payloadDetailMenuItem],
      onSuccess: data => setDetailMenuItem(data.payload[0]),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(payloadDetailMenuItem.menuItemId)
    };

  useQuery<BrandType.InquireBrandResponseType>(getBrandQueryOpt);
  useQuery<MenuItemType.DetailMenuItemResponseType>(getDetailMenuOpt);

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
    setListBrand(data.payload.listBrand);
  };

  const toggleModal = useCallback(() => {
    setIsOpen(!isOpen);
  }, [isOpen]);

  const handleClickCancel = useCallback(() => {
    router.push('/home/menu-master-management/menu-item');
  }, [router]);

  // effect
  useEffect(() => {
    if (detailMenuItem) {
      setValue('menuItemId', detailMenuItem.menuItemId);
      setValue('brand', {
        brandId: detailMenuItem.brandId,
        brandName: detailMenuItem.brandName
      });
      setValue('brandName', detailMenuItem.brandName);
      setValue('menuItemName', detailMenuItem.menuItemName);
      setValue('menuItemInternalName', detailMenuItem.menuItemInternalName);
      setValue('menuItemIdInternal', detailMenuItem.menuItemIdInternal);
      setValue('menuItemWeight', detailMenuItem.menuItemWeight.toString());
      setValue(
        'menuItemSequence',
        detailMenuItem.menuItemSequence?.toString() || ''
      );
      setValue('menuItemDesc', detailMenuItem.menuItemDesc);
      setValue('menuItemImage', detailMenuItem.menuItemImage);
      setValue('menuItemPrice', detailMenuItem.menuItemPrice);
      setValue('isPermanentMenu', detailMenuItem.schedule.isPermanentMenu);
      setValue(
        'effectiveStartDate',
        detailMenuItem.schedule.effectiveStartDate.slice(0, 10)
      );
      setValue(
        'effectiveEndDate',
        detailMenuItem.schedule.effectiveEndDate?.slice(0, 10) || ''
      );
      setValue(
        'effectivePeriod',
        effectiveDateOption.find(
          e => e.value === detailMenuItem.schedule.effectivePeriod
        ) || null
      );
      setValue('effectivePeriodStr', detailMenuItem.schedule.effectivePeriod);
      setValue('selectedSpecificDay', detailMenuItem.schedule.effectiveDays);
      const time = detailMenuItem.schedule.effectiveTimes;
      setValue('selectedSpecificTime', [
        ...time.mon,
        ...time.tue,
        ...time.wed,
        ...time.thu,
        ...time.fri,
        ...time.sat,
        ...time.sun
      ]);
      setValue('cookingGroupId', detailMenuItem.cookingGroupId);
      setValue(
        'avgProcessingTime1',
        detailMenuItem.avgProcessingTime1.toString()
      );
      setValue(
        'avgProcessingTime2',
        detailMenuItem.avgProcessingTime2.toString()
      );
      setValue(
        'avgProcessingTime3',
        detailMenuItem.avgProcessingTime3.toString()
      );
      setValue('isshownGojek', detailMenuItem.isshownGojek);
      setValue('isshownGrab', detailMenuItem.isshownGrab);
      setValue('isshownKds', detailMenuItem.isshownKds);
      detailMenuItem.listVariantCategory.sort(
        (a, b) =>
          (a.variantCategorySequence || 0) - (b.variantCategorySequence || 0)
      );
      replace(
        detailMenuItem.listVariantCategory.map(e => {
          e.listVariant.sort((a, b) => a.variantSequence - b.variantSequence);
          return {
            variantCategoryId: e.variantCategoryId,
            variantCategoryInternalName: e.variantCategoryInternalName,
            variantCategoryIdInternal: e.variantCategoryIdInternal,
            variantCategoryName: e.variantCategoryName,
            rulesSelectionMinQuantity: e.rulesSelectionMinQuantity.toString(),
            rulesSelectionMaxQuantity: e.rulesSelectionMaxQuantity.toString(),
            rulesSelectionMinQuantityInternal:
              e.rulesSelectionMinQuantityInternal.toString(),
            variantCategorySequence:
              e.variantCategorySequence?.toString() || '',
            isMenuItemPackage: e.isMenuItemPackage,
            listVariant: e.listVariant
          };
        })
      );
    }
  }, [detailMenuItem, replace, setValue]);

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Menu Master Management',
        key: '1'
      },
      {
        label: 'Menu Items',
        key: '2',
        href: '/home/menu-master-management/menu-item'
      },
      {
        label: 'View Menu Item',
        key: '3'
      }
    ],
    []
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <form autoComplete="off">
          {/* Brand Section */}
          <BrandSection
            register={register}
            watchValue={watchValue}
            setValue={setValue}
            errors={errors}
            listBrand={listBrand}
            disabled
          />

          {/* Menu Information Section */}
          <MenuInformationSection
            watchValue={watchValue}
            register={register}
            errors={errors}
            toggleModal={toggleModal}
            disabled
          />

          {/* Media Section */}
          <MediaSection
            register={register}
            errors={errors}
            watchValue={watchValue}
            setValue={setValue}
            disabled
          />

          {/* Pricing Section */}
          <PricingSection
            watchValue={watchValue}
            setValue={setValue}
            errors={errors}
            register={register}
            disabled
          />

          {/* Effective Date Section */}
          <EffectiveDateSection
            watchValue={watchValue}
            setValue={setValue}
            register={register}
            errors={errors}
            getValues={getValues}
            setError={setError}
            clearErrors={clearErrors}
          />

          {/* Processing Time Section */}
          <ProcessingTimeSection
            watchValue={watchValue}
            register={register}
            errors={errors}
            disabled
          />

          {/* Platform Section */}
          <PlatformSection
            watchValue={watchValue}
            setValue={setValue}
            disabled
          />

          {/* Variant Category Section */}
          <VariantCategorySection
            watchValue={watchValue}
            register={register}
            errors={errors}
            setValue={setValue}
            getValues={getValues}
            setError={setError}
            clearErrors={clearErrors}
            listVariantCategory={listVariantCategory}
            control={control}
            disabled
          />

          {/* Form Action */}
          <Card>
            <CardActions
              sx={{
                display: 'display',
                justifyContent: 'flex-end',
                alignItems: 'center',
                gap: 4
              }}>
              <Button onClick={handleClickCancel}>Back</Button>
            </CardActions>
          </Card>
        </form>
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      clearErrors,
      control,
      errors,
      getValues,
      handleClickCancel,
      listBrand,
      listVariantCategory,
      register,
      setError,
      setValue,
      toggleModal,
      watchValue
    ]
  );

  return renderMain;
};

export default ViewMenuItemPage;
