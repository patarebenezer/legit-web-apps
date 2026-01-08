import { MQ, middlewareImpl } from '@middleware/apis';
import { TemplateLayout } from '@middleware/components';
import { OutletType } from '@middleware/types';
import { Button, Card, CardActions } from '@mui/material';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import CompanyBrandSection from 'src/components/CompanyBrandSection';
import MerchantInformationSection from 'src/components/MerchantInformationSection';
import OperationalHoursSection from 'src/components/OperationalHoursSection';
import OutletInformationSection from 'src/components/OutletInformationSection';
import { OutletForm } from './AddOutletPage';
import { notification } from '@middleware/utils';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { isEmpty } from 'lodash';
import ModalConfirmation from 'src/components/ModalConfirmation';

const EditOutletPage = () => {
  const router = useRouter();

  const { outletId } = router.query;

  const [detailOutlet, setDetailOutlet] =
    useState<OutletType.RegisterOutletParamsType>();

  const [isModalConfirmation, setIsModalConfirmation] =
    useState<boolean>(false);

  const toggle = useCallback(() => {
    setIsModalConfirmation(!isModalConfirmation);
  }, [isModalConfirmation]);

  // hook-form
  const {
    handleSubmit,
    register,
    setValue,
    watch,
    setError,
    formState: { errors }
  } = useForm<OutletForm>({
    defaultValues: {
      companyCode: '',
      companyName: '',
      brandId: 0,
      brandName: '',
      outletName: '',
      outletCode: '',
      outletIdInternal: '',
      outletEmail: '',
      outletIdExternal: '',
      outletIdExternalGrab: '',
      merchantName: '',
      isshownGojek: false,
      isshownGrab: false,
      mondayFrom: '',
      mondayTo: '',
      tuesdayFrom: '',
      tuesdayTo: '',
      wednesdayFrom: '',
      wednesdayTo: '',
      thursdayFrom: '',
      thursdayTo: '',
      fridayFrom: '',
      fridayTo: '',
      saturdayFrom: '',
      saturdayTo: '',
      sundayFrom: '',
      sundayTo: ''
    }
  });

  const watchValue = watch();

  // query
  const getDetailOutletOpt: UseQueryOptions<OutletType.DetailOutletResponseType> =
    {
      queryFn: () => middlewareImpl.detailOutletApi(Number(outletId)),
      queryKey: [MQ.DETAIL_OUTLET_QUERY, Number(outletId)],
      onSuccess: data => setDetailOutlet(data.payload),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(outletId)
    };
  useQuery<OutletType.DetailOutletResponseType>(getDetailOutletOpt);

  const updateOpt: UseMutationOptions<OutletType.RegisterOutletResponseType> = {
    mutationFn: params => middlewareImpl.updateOutletApi(params as never),
    mutationKey: [MQ.UPDATE_OUTLET_QUERY],
    onSuccess: () => handleSuccessUpdate(),
    onError: error => handleErrorApi(error)
  };
  const updateMt =
    useMutation<OutletType.RegisterOutletResponseType>(updateOpt);

  // handle
  const handleErrorApi = useCallback((error: any) => {
    notification({
      type: 'error',
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error_description ||
        error?.message
    });
    if (error?.response?.data?.message?.includes('Outlet Id')) {
      setError('outletIdInternal', {
        message:
          'Outlet ID internal (ESB) is already registered, please try another'
      });
    } else if (error?.response?.data?.message?.includes('Gojek')) {
      setError('outletIdExternal', {
        message: 'Gojek merchant ID is already registered, please try another'
      });
    } else if (error?.response?.data?.message?.includes('Grab')) {
      setError('outletIdExternalGrab', {
        message: 'Grab merchant ID is already registered, please try another'
      });
    }
  }, []);

  const handleSuccessUpdate = () => {
    notification({
      type: 'success',
      text: 'Successfully update outlet'
    });
    router.push('/home/outlet-management');
  };

  const onSubmit = useCallback(
    (data: OutletForm) => {
      const payload: OutletType.RegisterOutletParamsType = {
        outletId: Number(outletId),
        companyCode: data.companyCode,
        brandId: data.brandId,
        outletName: data.outletName,
        outletCode: data.outletCode,
        outletIdInternal: data.outletIdInternal,
        outletEmail: data.outletEmail,
        outletIdExternal: data.outletIdExternal,
        outletIdExternalGrab: data.outletIdExternalGrab,
        merchantName: data.merchantName,
        isshownGojek: data.isshownGojek,
        isshownGrab: data.isshownGrab,
        mondayFrom: data.mondayFrom,
        mondayTo: data.mondayTo,
        tuesdayFrom: data.tuesdayFrom,
        tuesdayTo: data.tuesdayTo,
        wednesdayFrom: data.wednesdayFrom,
        wednesdayTo: data.wednesdayTo,
        thursdayFrom: data.thursdayFrom,
        thursdayTo: data.thursdayTo,
        fridayFrom: data.fridayFrom,
        fridayTo: data.fridayTo,
        saturdayFrom: data.saturdayFrom,
        saturdayTo: data.saturdayTo,
        sundayFrom: data.sundayFrom,
        sundayTo: data.sundayTo
      };

      updateMt.mutate(payload as never);
    },
    [updateMt]
  );

  const handleClickCancel = useCallback(() => {
    router.push('/home/outlet-management');
  }, [router]);

  // effect
  useEffect(() => {
    if (detailOutlet) {
      setValue('companyCode', detailOutlet.companyCode);
      setValue('brandId', detailOutlet.brandId);
      setValue('outletName', detailOutlet.outletName);
      setValue('outletCode', detailOutlet.outletCode);
      setValue('outletIdInternal', detailOutlet.outletIdInternal);
      setValue('outletIdExternal', detailOutlet.outletIdExternal);
      setValue('outletEmail', detailOutlet.outletEmail);
      setValue('outletIdExternalGrab', detailOutlet.outletIdExternalGrab);
      setValue('merchantName', detailOutlet.merchantName);
      setValue('isshownGojek', detailOutlet.isshownGojek);
      setValue('isshownGrab', detailOutlet.isshownGrab);
      setValue('mondayFrom', detailOutlet.mondayFrom);
      setValue('mondayTo', detailOutlet.mondayTo);
      setValue('tuesdayFrom', detailOutlet.tuesdayFrom);
      setValue('tuesdayTo', detailOutlet.tuesdayTo);
      setValue('wednesdayFrom', detailOutlet.wednesdayFrom);
      setValue('wednesdayTo', detailOutlet.wednesdayTo);
      setValue('thursdayFrom', detailOutlet.thursdayFrom);
      setValue('thursdayTo', detailOutlet.thursdayTo);
      setValue('fridayFrom', detailOutlet.fridayFrom);
      setValue('fridayTo', detailOutlet.fridayTo);
      setValue('saturdayFrom', detailOutlet.saturdayFrom);
      setValue('saturdayTo', detailOutlet.saturdayTo);
      setValue('sundayFrom', detailOutlet.sundayFrom);
      setValue('sundayTo', detailOutlet.sundayTo);
    }
  }, [detailOutlet, setValue]);

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Outlet Management',
        key: '1',
        href: '/home/outlet-management'
      },
      {
        label: 'Edit Outlet',
        key: '2'
      }
    ],
    []
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <ModalConfirmation
            openModal={isModalConfirmation}
            toggle={toggle}
            isLoading={updateMt.isLoading}
            onSubmit={handleSubmit(onSubmit)}
          />
          <CompanyBrandSection
            handleErrorApi={handleErrorApi}
            watchValue={watchValue}
            register={register}
            setValue={setValue}
            errors={errors}
            disabled
          />
          <OutletInformationSection
            watchValue={watchValue}
            register={register}
            errors={errors}
          />
          <MerchantInformationSection
            watchValue={watchValue}
            register={register}
            setValue={setValue}
            errors={errors}
          />
          <OperationalHoursSection
            watchValue={watchValue}
            register={register}
            errors={errors}
          />
          <Card>
            <CardActions
              sx={{
                display: 'display',
                justifyContent: 'flex-end',
                alignItems: 'center',
                gap: 4
              }}>
              <Button onClick={handleClickCancel} disabled={updateMt.isLoading}>
                Cancel
              </Button>
              <Button variant="contained" onClick={toggle}>
                Save Changes
              </Button>
            </CardActions>
          </Card>
        </form>
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      watchValue,
      handleErrorApi,
      register,
      setValue,
      handleSubmit,
      onSubmit,
      handleClickCancel,
      updateMt,
      errors
    ]
  );

  return renderMain;
};

export default EditOutletPage;
