import { MQ, middlewareImpl } from '@middleware/apis';
import { TemplateLayout } from '@middleware/components';
import {
  BrandType,
  MenuItemType,
  MENU_ITEM_DAY,
  MENU_ITEM_DAY_LABEL,
  MENU_ITEM_PERIOD
} from '@middleware/types';
import { notification } from '@middleware/utils';
import { Button, Card, CardActions } from '@mui/material';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import React, { useCallback, useMemo, useState } from 'react';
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
import { defaultMenuItem } from 'src/constant';

export type MenuItemForm = {
  menuItemId?: number;
  brand: BrandType.BrandData | null;
  brandName: string;
  menuItemName: string;
  menuItemInternalName: string;
  menuItemIdInternal: string;
  menuItemWeight: string;
  menuItemDesc: string;
  menuItemImage: string;
  menuItemSequence: string;
  cookingGroupId: string;
  menuItemPrice?: number;
  isPermanentMenu: boolean;
  effectiveStartDate: string;
  effectiveEndDate: string;
  effectivePeriod: { name: string; value: MENU_ITEM_PERIOD } | null;
  effectivePeriodStr: string;
  selectedSpecificDay: MENU_ITEM_DAY[];
  tempSelectedDay: { value: MENU_ITEM_DAY; label: MENU_ITEM_DAY_LABEL }[];
  tempStartTime: string;
  tempEndTime: string;
  selectedSpecificTime: MenuItemType.MenuItemSpecificTime[];
  avgProcessingTime1: string;
  avgProcessingTime2: string;
  avgProcessingTime3: string;
  isshownGojek: boolean;
  isshownGrab: boolean;
  isshownKds: boolean;
  listVariantCategory: VariantCategoryForm[];
};

export type VariantCategoryForm = {
  variantCategoryId?: string;
  variantCategoryInternalName?: string;
  variantCategoryIdInternal: string;
  variantCategoryName?: string;
  rulesSelectionMinQuantity: string;
  rulesSelectionMaxQuantity: string;
  rulesSelectionMinQuantityInternal: string;
  variantCategorySequence: string;
  isMenuItemPackage: boolean;
  listVariant: VariantItemForm[];
};

export type VariantItemForm = {
  variantId?: number;
  variantName: string;
  variantPrice?: number;
  variantIdInternal: string;
  variantSequence: number;
};

const AddMenuItemPage = () => {
  const router = useRouter();
  // state
  const [listBrand, setListBrand] = useState<BrandType.BrandData[]>([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);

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
  const getBrandQueryOpt: UseQueryOptions<BrandType.InquireBrandResponseType> =
    {
      queryFn: () => middlewareImpl.getListBrandApi(),
      queryKey: [MQ.INQUIRE_BRAND_QUERY],
      onSuccess: data => handleSuccessGetBrand(data),
      onError: error => handleErrorApi(error)
    };

  const registerMenuItem: UseMutationOptions<MenuItemType.RegisterMenuItemResponseType> =
    {
      mutationFn: params => middlewareImpl.registerMenuItemApi(params as never),
      mutationKey: [MQ.REGISTER_MENU_ITEM_QUERY],
      onSuccess: () => handleSuccessRegister(),
      onError: error => handleErrorApi(error)
    };

  useQuery<BrandType.InquireBrandResponseType>(getBrandQueryOpt);
  const registerMt =
    useMutation<MenuItemType.RegisterMenuItemResponseType>(registerMenuItem);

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

  const handleSuccessRegister = () => {
    notification({
      type: 'success',
      text: 'Success Add Menu Item'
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

  const onSubmit = useCallback(
    (data: MenuItemForm) => {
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
        effectivePeriod:
          data.effectivePeriod?.value || MENU_ITEM_PERIOD.ALL_DAYS,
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
            varCat1.variantCategorySequence ===
              varCat2.variantCategorySequence &&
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
        registerMt.mutate(payload as never);
      }
    },
    [registerMt]
  );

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
        label: 'Add Menu Item',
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
      handleSubmit,
      onSubmit,
      register,
      watchValue,
      setValue,
      errors,
      listBrand,
      toggleModal,
      setError,
      clearErrors,
      getValues,
      listVariantCategory,
      control,
      handleClickCancel,
      isOpen,
      handleCopyMenuESB
    ]
  );

  return renderMain;
};

export default AddMenuItemPage;
