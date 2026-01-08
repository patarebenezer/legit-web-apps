import { TemplateLayout } from '@middleware/components';
import { OutletType, QDSSettingType } from '@middleware/types';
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
import { useRouter } from 'next/router';
import React, { useCallback, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { BannerQDSForm, allOutlet } from './AddQDSPage';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { MQ, middlewareImpl } from '@middleware/apis';
import { isEmpty } from 'lodash';
import { notification } from '@middleware/utils';

const ViewQDSPage = () => {
  const router = useRouter();
  const { id } = router.query;

  // state
  const [detailBanner, setDetailBanner] =
    useState<QDSSettingType.DetailBannerQDSPayload>();
  const [listOutlet, setListOutlet] = useState<
    OutletType.OutletByOutletCodeData[]
  >([]);

  // hook-form
  const { watch, setValue } = useForm<BannerQDSForm>({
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

  useQuery<QDSSettingType.GetDetailBannerQDSResponseType>(getDetailQueryOpt);
  useQuery<OutletType.InquireListOutletByOutletCodeResponseType>(
    getListOutletQueryOpt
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

  const handleClickCancel = useCallback(() => {
    router.push('/home/settings/qds');
  }, [router]);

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
        label: 'View Banner for Queue Display Settings',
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
                value={watchValue.bannerName}
                disabled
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
                value={watchValue.startDate}
                disabled
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={4} md={1}>
              <TextField
                id="endDate"
                type="date"
                label="End date *"
                fullWidth
                value={watchValue.endDate}
                disabled
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    ),
    [watchValue.bannerName, watchValue.startDate, watchValue.endDate]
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
            value={watchValue.videoUrl}
            disabled
          />
        </CardContent>
      </Card>
    ),
    [watchValue.videoUrl]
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
              />
            )}
            disabled
          />
        </CardContent>
      </Card>
    ),
    [listOutlet, watchValue.outlets]
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        {renderBannerInformation}
        {renderBannerMedia}
        {renderOutletList}
        <Card>
          <CardActions
            sx={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
            <Button onClick={handleClickCancel}>Back</Button>
          </CardActions>
        </Card>
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      renderBannerInformation,
      renderBannerMedia,
      renderOutletList,
      handleClickCancel
    ]
  );

  return renderMain;
};

export default ViewQDSPage;
