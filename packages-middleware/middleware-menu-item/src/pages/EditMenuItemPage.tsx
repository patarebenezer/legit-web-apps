import { TemplateLayout } from '@middleware/components';
import { Button, Card, CardActions } from '@mui/material';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import BrandSection from 'src/components/BrandSection';
import EffectiveDateSection from 'src/components/EffectiveDateSection';
import MediaSection from 'src/components/MediaSection';
import MenuInformationSection from 'src/components/MenuInformationSection';
import ModalMenuESB from 'src/components/ModalMenuESB';
import PlatformSection from 'src/components/PlatformSection';
import PricingSection from 'src/components/PricingSection';
import ProcessingTimeSection from 'src/components/ProcessingTimeSection';
import VariantCategorySection from 'src/components/VariantCategorySection';
import { MenuItemForm } from './AddMenuItemPage';
import { defaultMenuItem, effectiveDateOption } from 'src/constant';
import { useRouter } from 'next/router';
import {
  BrandType,
  MENU_ITEM_DAY,
  MENU_ITEM_PERIOD,
  MenuItemType
} from '@middleware/types';
import { notification } from '@middleware/utils';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { MQ, middlewareImpl } from '@middleware/apis';
import { isEmpty } from 'lodash';

const EditMenuItemPage = () => {
  const router = useRouter();
  const { menuItemId } = router.query;
  // state
  const [listBrand, setListBrand] = useState<BrandType.BrandData[]>([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [detailMenuItem, setDetailMenuItem] =
    useState<MenuItemType.DetailMenuItemData>();

  const {
    watch,
    handleSubmit,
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

  const updateMenuItem: UseMutationOptions<MenuItemType.RegisterMenuItemResponseType> =
    {
      mutationFn: params => middlewareImpl.updateMenuItemApi(params as never),
      mutationKey: [MQ.UPDATE_MENU_ITEM_QUERY],
      onSuccess: () => handleSuccessUpdate(),
      onError: error => handleErrorApi(error)
    };

  useQuery<BrandType.InquireBrandResponseType>(getBrandQueryOpt);
  useQuery<MenuItemType.DetailMenuItemResponseType>(getDetailMenuOpt);
  const updateMt =
    useMutation<MenuItemType.RegisterMenuItemResponseType>(updateMenuItem);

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

  const handleSuccessUpdate = () => {
    notification({
      type: 'success',
      text: 'Success Update Menu Item'
    });
    router.push('/home/menu-master-management/menu-item');
  };

  const handleCopyMenuESB = useCallback(
    (data: MenuItemType.DetailMenuItemESBPayload) => {
      setValue('menuItemName', data.menuItemName);
      setValue('menuItemIdInternal', data.menuItemIdInternal);
      setValue('menuItemDesc', data.menuItemDesc);
      setValue('menuItemImage', data.menuItemImage);
      data.listVariantCategory.sort(
        (a, b) => a.variantCategorySequence - b.variantCategorySequence
      );
      replace(
        data.listVariantCategory.map(e => {
          e.listVariant.sort((a, b) => a.variantSequence - b.variantSequence);
          return {
            variantCategoryIdInternal: '',
            variantCategoryName: e.variantCategoryName,
            rulesSelectionMinQuantity: e.rulesSelectionMinQuantity.toString(),
            rulesSelectionMaxQuantity: e.rulesSelectionMaxQuantity.toString(),
            rulesSelectionMinQuantityInternal: '0',
            variantCategorySequence: e.variantCategorySequence.toString(),
            isMenuItemPackage: false,
            listVariant: e.listVariant
          };
        })
      );
    },
    [replace, setValue]
  );

  const toggleModal = useCallback(() => {
    setIsOpen(!isOpen);
  }, [isOpen]);

  const handleClickCancel = useCallback(() => {
    router.push('/home/menu-master-management/menu-item');
  }, [router]);

  const onSubmit = useCallback((data: MenuItemForm) => {
    const mapEffectiveDays = data.selectedSpecificDay.map(e => e);
    const mapEffectiveTimes = (key: MENU_ITEM_DAY) => {
      const filtered = data.selectedSpecificTime.filter(e => e.value === key);
      const mapped = filtered.map((e, i) => ({ ...e, seq: i }));
      return mapped;
    };
    const isSpecificDays =
      data.effectivePeriod?.value === MENU_ITEM_PERIOD.SPECIFIC_DAY;
    const isSpecificTimes =
      data.effectivePeriod?.value === MENU_ITEM_PERIOD.SPECIFIC_TIME;

    const schedule: MenuItemType.MenuItemSchedule = {
      isPermanentMenu: data.isPermanentMenu,
      effectiveStartDate: data.effectiveStartDate,
      effectiveEndDate: data.effectiveEndDate,
      effectivePeriod: data.effectivePeriod?.value || MENU_ITEM_PERIOD.ALL_DAYS,
      effectiveDays: isSpecificDays ? mapEffectiveDays : [],
      effectiveTimes: {
        mon: isSpecificTimes ? mapEffectiveTimes(MENU_ITEM_DAY.MON) : [],
        tue: isSpecificTimes ? mapEffectiveTimes(MENU_ITEM_DAY.TUE) : [],
        wed: isSpecificTimes ? mapEffectiveTimes(MENU_ITEM_DAY.WED) : [],
        thu: isSpecificTimes ? mapEffectiveTimes(MENU_ITEM_DAY.THU) : [],
        fri: isSpecificTimes ? mapEffectiveTimes(MENU_ITEM_DAY.FRI) : [],
        sat: isSpecificTimes ? mapEffectiveTimes(MENU_ITEM_DAY.SAT) : [],
        sun: isSpecificTimes ? mapEffectiveTimes(MENU_ITEM_DAY.SUN) : []
      }
    };

    const isVarCatConflict = data.listVariantCategory.some((varCat1, idx1) =>
      data.listVariantCategory.some(
        (varCat2, idx2) =>
          !isEmpty(varCat1.variantCategorySequence) &&
          !isEmpty(varCat2.variantCategorySequence) &&
          varCat1.variantCategorySequence !== '0' &&
          varCat2.variantCategorySequence !== '0' &&
          varCat1.variantCategorySequence === varCat2.variantCategorySequence &&
          idx1 !== idx2
      )
    );

    const mappedListVariantCategory: MenuItemType.VariantCategoryType[] =
      data.listVariantCategory.map(varCat => ({
        ...varCat,
        variantCategoryName: varCat.variantCategoryName || '',
        rulesSelectionMinQuantity: Number(varCat.rulesSelectionMinQuantity),
        rulesSelectionMaxQuantity: Number(varCat.rulesSelectionMaxQuantity),
        rulesSelectionMinQuantityInternal: Number(
          varCat.rulesSelectionMinQuantityInternal
        ),
        variantCategorySequence: Number(varCat.variantCategorySequence || 0),
        listVariant: varCat.listVariant.map((item, idx) => ({
          ...item,
          variantPrice: item.variantPrice || 0,
          variantSequence: idx
        }))
      }));

    const payload: MenuItemType.RegisterMenuItemParamsType = {
      menuItemId: data.menuItemId,
      brandId: data.brand?.brandId || 0,
      menuItemName: data.menuItemName,
      menuItemInternalName: data.menuItemInternalName,
      menuItemIdInternal: data.menuItemIdInternal,
      menuItemWeight: Number(data.menuItemWeight || 0),
      menuItemSequence: Number(data.menuItemSequence || 0),
      menuItemDesc: data.menuItemDesc,
      menuItemImage: data.menuItemImage,
      menuItemPrice: data.menuItemPrice || 0,
      cookingGroupId: Number(data.cookingGroupId || 0),
      avgProcessingTime1: Number(data.avgProcessingTime1 || 0),
      avgProcessingTime2: Number(data.avgProcessingTime2 || 0),
      avgProcessingTime3: Number(data.avgProcessingTime3 || 0),
      isshownGojek: data.isshownGojek,
      isshownGrab: data.isshownGrab,
      isshownKds: data.isshownKds,
      schedule,
      listVariantCategory: mappedListVariantCategory
    };

    if (isVarCatConflict) {
      notification({
        type: 'error',
        text: 'Seq Num Variant Category already exist'
      });
    } else {
      updateMt.mutate(payload as never);
    }
  }, []);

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
        label: 'Edit Menu Item',
        key: '3'
      }
    ],
    []
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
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
          />

          {/* Media Section */}
          <MediaSection
            register={register}
            errors={errors}
            watchValue={watchValue}
            setValue={setValue}
          />

          {/* Pricing Section */}
          <PricingSection
            watchValue={watchValue}
            setValue={setValue}
            errors={errors}
            register={register}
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
          />

          {/* Platform Section */}
          <PlatformSection watchValue={watchValue} setValue={setValue} />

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
              <Button onClick={handleClickCancel}>Cancel</Button>
              <Button variant="contained" type="submit">
                Save
              </Button>
            </CardActions>
          </Card>
          <ModalMenuESB
            isOpen={isOpen}
            onClose={toggleModal}
            handleErrorApi={handleErrorApi}
            onCopyMenuESB={handleCopyMenuESB}
          />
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
      handleCopyMenuESB,
      handleSubmit,
      isOpen,
      listBrand,
      listVariantCategory,
      onSubmit,
      register,
      setError,
      setValue,
      toggleModal,
      watchValue
    ]
  );

  return renderMain;
};

export default EditMenuItemPage;
