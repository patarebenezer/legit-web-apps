import { MQ, middlewareImpl } from '@middleware/apis';
import { TemplateLayout } from '@middleware/components';
import { OutletType } from '@middleware/types';
import { notification } from '@middleware/utils';
import { Button, Card, CardActions } from '@mui/material';
import { UseMutationOptions, useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import React, { useCallback, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import CompanyBrandSection from 'src/components/CompanyBrandSection';
import MerchantInformationSection from 'src/components/MerchantInformationSection';
import OperationalHoursSection from 'src/components/OperationalHoursSection';
import OutletInformationSection from 'src/components/OutletInformationSection';

export type OutletForm = {
  outletId?: number;
  companyCode: string;
  companyName: string;
  brandId: number;
  brandName: string;
  outletName: string;
  outletCode: string;
  outletIdInternal: string;
  outletEmail: string;
  outletIdExternal: string;
  outletIdExternalGrab: string;
  merchantName: string;
  isshownGojek: boolean;
  isshownGrab: boolean;
  mondayFrom: string;
  mondayTo: string;
  tuesdayFrom: string;
  tuesdayTo: string;
  wednesdayFrom: string;
  wednesdayTo: string;
  thursdayFrom: string;
  thursdayTo: string;
  fridayFrom: string;
  fridayTo: string;
  saturdayFrom: string;
  saturdayTo: string;
  sundayFrom: string;
  sundayTo: string;
};

const AddOutletPage = () => {
  const router = useRouter();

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
  const registerOpt: UseMutationOptions<OutletType.RegisterOutletResponseType> =
    {
      mutationFn: params => middlewareImpl.registerOutletApi(params as never),
      mutationKey: [MQ.REGISTER_OUTLET_QUERY],
      onSuccess: () => handleSuccessRegister(),
      onError: error => handleErrorApi(error)
    };
  const registerMt =
    useMutation<OutletType.RegisterOutletResponseType>(registerOpt);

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

  const handleSuccessRegister = () => {
    notification({
      type: 'success',
      text: 'Successfully create outlet'
    });
    router.push('/home/outlet-management');
  };

  const onSubmit = useCallback(
    (data: OutletForm) => {
      const payload: OutletType.RegisterOutletParamsType = {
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

      registerMt.mutate(payload as never);
    },
    [registerMt]
  );

  const handleClickCancel = useCallback(() => {
    router.push('/home/outlet-management');
  }, [router]);

  // render
  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Outlet Management',
        key: '1',
        href: '/home/outlet-management'
      },
      {
        label: 'Add Outlet',
        key: '2'
      }
    ],
    []
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CompanyBrandSection
            handleErrorApi={handleErrorApi}
            watchValue={watchValue}
            register={register}
            setValue={setValue}
            errors={errors}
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
              <Button
                onClick={handleClickCancel}
                disabled={registerMt.isLoading}>
                Cancel
              </Button>
              <Button
                variant="contained"
                type="submit"
                disabled={registerMt.isLoading}>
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
      handleErrorApi,
      watchValue,
      register,
      setValue,
      errors,
      handleClickCancel,
      registerMt.isLoading
    ]
  );

  return renderMain;
};

export default AddOutletPage;
