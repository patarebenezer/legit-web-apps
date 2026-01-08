import { ModalConfirmAction, TemplateLayout } from '@middleware/components';
import { ModalsType, OutletType, QDSSettingType } from '@middleware/types';
import dayjs from 'dayjs';
import { useRouter } from 'next/router';
import React, { useCallback, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { BannerQDSForm, allOutlet } from './AddQDSPage';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { MQ, middlewareImpl } from '@middleware/apis';
import { notification } from '@middleware/utils';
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
import { isEmpty } from 'lodash';

const EditQDSPage = () => {
  const today = useMemo(() => dayjs().format('YYYY-MM-DD'), []);
  const router = useRouter();
  const { id } = router.query;

  // state
  const [detailBanner, setDetailBanner] =
    useState<QDSSettingType.DetailBannerQDSPayload>();
  const [listOutlet, setListOutlet] = useState<
    OutletType.OutletByOutletCodeData[]
  >([]);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [payloadUpdate, setPayloadUpdate] =
    useState<QDSSettingType.UpdateBannerQDSParamsType>();

  // hook-form
  const {
    watch,
    register,
    setValue,
    formState: { errors },
    handleSubmit
  } = useForm<BannerQDSForm>({
    defaultValues: {
      bannerName: '',
      startDate: '',
      endDate: '',
      videoUrl: '',
      outlets: [],
      outlet: ''
    }
  });

  const watchValue = watch();

  // query
  const payloadDetailBanner: QDSSettingType.GetDetailBannerQDDSParamsType = {
    id: typeof id === 'string' ? id : ''
  };

  const payloadListOutlet: OutletType.InquireListOutletByOutletCodeParamsType =
    {
      limit: 1000,
      offset: 0,
      companyCodes: [],
      outletName: ''
    };

  const getDetailQueryOpt: UseQueryOptions<QDSSettingType.GetDetailBannerQDSResponseType> =
    {
      queryFn: () => middlewareImpl.getDetailBannerQDSApi(payloadDetailBanner),
      queryKey: [MQ.DETAIL_BANNER_QDS_QUERY, payloadDetailBanner],
      onSuccess: data => handleSuccessGetDetail(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(payloadDetailBanner.id)
    };

  const getListOutletQueryOpt: UseQueryOptions<OutletType.InquireListOutletByOutletCodeResponseType> =
    {
      queryFn: () => middlewareImpl.getListOutletCodesApi(payloadListOutlet),
      queryKey: [MQ.INQUIRE_OUTLET_CODES_QUERY, payloadListOutlet],
      onSuccess: data => handleSuccessGetListOutlet(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(detailBanner)
    };

  const updateBannerQueryOpt: UseMutationOptions<QDSSettingType.UpdateBannerQDSResponseType> =
    {
      mutationFn: params => middlewareImpl.updateBannerQDSApi(params as never),
      mutationKey: [MQ.UPDATE_BANNER_QDS_QUERY],
      onSuccess: () => handleSuccessUpdate(),
      onError: error => handleErrorApi(error)
    };

  useQuery<QDSSettingType.GetDetailBannerQDSResponseType>(getDetailQueryOpt);
  useQuery<OutletType.InquireListOutletByOutletCodeResponseType>(
    getListOutletQueryOpt
  );
  const updateMt =
    useMutation<QDSSettingType.UpdateBannerQDSResponseType>(
      updateBannerQueryOpt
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

  const handleSuccessGetDetail = (
    data: QDSSettingType.GetDetailBannerQDSResponseType
  ) => {
    setDetailBanner(data.payload);
    setValue('id', data.payload.id);
    setValue('bannerName', data.payload.bannerName);
    setValue('startDate', data.payload.startDate);
    setValue('endDate', data.payload.endDate);
    setValue('videoUrl', data.payload.videoUrl);
  };

  const handleSuccessGetListOutlet = (
    data: OutletType.InquireListOutletByOutletCodeResponseType
  ) => {
    setListOutlet([allOutlet, ...data.payload.data]);
    setValue(
      'outlets',
      data.payload.data.filter(
        e => detailBanner?.outletCode.some(code => code === e.outletCode)
      )
    );
  };

  const handleSuccessUpdate = () => {
    notification({
      type: 'success',
      text: "Successfully edit the banner's information"
    });
    router.push('/home/settings/qds');
  };

  const handleChangeOutlet = useCallback(
    (value: OutletType.OutletByOutletCodeData[]) => {
      if (value.some(e => e.outletCode === 'ALL')) {
        setValue('outlets', [allOutlet]);
      } else {
        setValue('outlets', value);
      }
    },
    [setValue]
  );

  const handleClickCancel = useCallback(() => {
    router.push('/home/settings/qds');
  }, [router]);

  const onSubmit = useCallback(
    (data: BannerQDSForm) => {
      const outletCode = data.outlets.some(e => e.outletCode === 'ALL')
        ? listOutlet.map(e => e.outletCode)
        : data.outlets.map(e => e.outletCode);

      setPayloadUpdate({
        id: data.id || '',
        bannerName: data.bannerName,
        startDate: data.startDate,
        endDate: data.endDate,
        videoUrl: data.videoUrl,
        outletCode
      });
      setOpenModal(true);
    },
    [listOutlet]
  );

  const handleSubmitData = useCallback(() => {
    if (payloadUpdate) {
      updateMt.mutate(payloadUpdate as never);
      setOpenModal(false);
    }
  }, [payloadUpdate, updateMt]);

  // render
  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Settings',
        key: '1'
      },
      {
        label: 'Queue Display Settings',
        key: '2',
        href: '/home/settings/qds'
      },
      {
        label: 'Edit Banner for Queue Display Settings',
        key: '3'
      }
    ],
    []
  );

  const renderBannerInformation = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Banner Information" />
        <CardContent>
          <Grid container spacing={6} columns={4} mb={6}>
            <Grid item xs={4} md={2}>
              <TextField
                id="bannerName"
                label="Banner name *"
                fullWidth
                {...register('bannerName', {
                  required: 'This is required'
                })}
                value={watchValue.bannerName}
                error={!isEmpty(errors.bannerName?.message)}
                helperText={errors.bannerName?.message}
              />
            </Grid>
          </Grid>
          <Grid container spacing={6} columns={4}>
            <Grid item xs={4} md={1}>
              <TextField
                id="startDate"
                type="date"
                label="Start date *"
                fullWidth
                {...register('startDate', {
                  required: 'This is required'
                })}
                value={watchValue.startDate}
                error={!isEmpty(errors.startDate?.message)}
                helperText={errors.startDate?.message}
                inputProps={{ min: today }}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={4} md={1}>
              <TextField
                id="endDate"
                type="date"
                label="End date *"
                fullWidth
                {...register('endDate', {
                  required: 'This is required'
                })}
                value={watchValue.endDate}
                error={!isEmpty(errors.endDate?.message)}
                helperText={errors.endDate?.message}
                inputProps={{ min: watchValue.startDate || today }}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    ),
    [
      register,
      watchValue.bannerName,
      errors.bannerName?.message,
      watchValue.startDate,
      errors.startDate?.message,
      today,
      watchValue.endDate,
      errors.endDate?.message
    ]
  );

  const renderBannerMedia = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Banner Media" />
        <CardContent>
          <TextField
            id="videoUrl"
            label="Youtube URL for banner media *"
            fullWidth
            {...register('videoUrl', {
              required: 'This is required',
              pattern: /^(https?:\/\/)?(www\.)?youtube\.com\/watch\?/
            })}
            value={watchValue.videoUrl}
            error={!isEmpty(errors.videoUrl?.type)}
            helperText={
              errors.videoUrl?.type === 'pattern'
                ? 'Please enter a valid YouTube video URL'
                : errors.videoUrl?.message
            }
          />
        </CardContent>
      </Card>
    ),
    [
      register,
      watchValue.videoUrl,
      errors.videoUrl?.type,
      errors.videoUrl?.message
    ]
  );

  const renderOutletList = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Outlet List" />
        <CardContent>
          <Autocomplete
            id="outlets"
            fullWidth
            multiple
            options={listOutlet}
            value={watchValue.outlets}
            onChange={(_, value) => handleChangeOutlet(value)}
            getOptionLabel={option =>
              option.outletCode === 'ALL'
                ? option.outletName
                : `${option.outletName} (${option.outletCode})`
            }
            isOptionEqualToValue={(option, value) =>
              option.outletCode === value.outletCode
            }
            renderInput={params => (
              <TextField
                {...params}
                label="Select outlets to show banner media *"
                {...register('outlet', {
                  validate: () => !isEmpty(watchValue.outlets)
                })}
                error={
                  !isEmpty(errors.outlet?.type) && isEmpty(watchValue.outlets)
                }
                helperText={
                  errors.outlet?.type === 'validate' &&
                  isEmpty(watchValue.outlets)
                    ? 'This is required'
                    : ''
                }
              />
            )}
          />
        </CardContent>
      </Card>
    ),
    [
      listOutlet,
      watchValue.outlets,
      handleChangeOutlet,
      register,
      errors.outlet?.type
    ]
  );

  const modals: ModalsType.ModalCustomProps = useMemo(
    () => ({
      title: 'Edit Changes?',
      textInfo:
        'This will affect the Queue Display System at the selected outlet',
      negativeText: 'Check Again',
      negativeColor: 'primary',
      negativeVariant: 'text',
      negativeAction: () => setOpenModal(false),
      positiveText: 'Save Changes',
      positiveColor: 'primary',
      positiveVariant: 'contained',
      positiveAction: () => handleSubmitData()
    }),
    [handleSubmitData]
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <form onSubmit={handleSubmit(onSubmit)}>
          {renderBannerInformation}
          {renderBannerMedia}
          {renderOutletList}
          <Card>
            <CardActions
              sx={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
              <Button onClick={handleClickCancel}>Cancel</Button>
              <Button
                type="submit"
                variant="contained"
                disabled={updateMt.isLoading}>
                Save Changes
              </Button>
            </CardActions>
          </Card>
          <ModalConfirmAction
            isOpen={openModal}
            onClose={() => setOpenModal(false)}
            {...modals}
          />
        </form>
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      renderBannerInformation,
      renderBannerMedia,
      renderOutletList,
      handleSubmit,
      onSubmit,
      openModal,
      modals,
      updateMt.isLoading,
      handleClickCancel
    ]
  );

  return renderMain;
};

export default EditQDSPage;
