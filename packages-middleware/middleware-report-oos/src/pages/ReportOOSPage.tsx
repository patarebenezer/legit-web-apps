import { MQ, middlewareImpl } from '@middleware/apis';
import { TemplateLayout } from '@middleware/components';
import {
  OutletType,
  ReportsType,
  BrandType,
  CompanyType
} from '@middleware/types';
import { ACL_KEYS, acl, notification } from '@middleware/utils';
import { InsertDriveFile } from '@mui/icons-material';
import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  TextField,
  Typography
} from '@mui/material';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { isEmpty } from 'lodash';
import React, { useCallback, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import TableReportOOS from 'src/components/TableReportOOS';
import TableReportOOSDetail from 'src/components/TableReportOOSDetail';

type OOSReportForm = {
  selectedCompany: CompanyType.CompanyData | null;
  stringCompany: string;
  selectedBrand: BrandType.BrandCompanyData[];
  selectedOutlet: OutletType.InquireListOutletByCompanyBrandPayload[];
  startDate: string;
  endDate: string;
};

const allBrand: BrandType.BrandCompanyData = {
  brandId: -99,
  brandCode: 'ALL',
  brandName: 'All Brand',
  companyCode: ''
};

const allOutlet: OutletType.InquireListOutletByCompanyBrandPayload = {
  code: 'ALL',
  name: 'All Outlet'
};

const ReportOOSPage = () => {
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_REPORT_OOS);
  const today = useMemo(() => dayjs().format('YYYY-MM-DD'), []);
  const [listCompany, setListCompany] = useState<CompanyType.CompanyData[]>([]);
  const [listBrand, setListBrand] = useState<BrandType.BrandCompanyData[]>([]);
  const [listOutlet, setListOutlet] = useState<
    OutletType.InquireListOutletByCompanyBrandPayload[]
  >([]);
  const [validation, setValidation] = useState({
    isNoSearch: true,
    isReportDetail: false
  });
  const [payloadReportOOS, setPayloadReportOOS] =
    useState<ReportsType.ReportOOSParamsType>({
      companyCode: '',
      brandIds: [],
      outletCodes: [],
      startDate: '',
      endDate: '',
      limit: 10,
      offset: 0
    });
  const [payloadReportOOSDetail, setPayloadReportOOSDetail] =
    useState<ReportsType.ReportOOSDetailParamsType>({
      companyCode: '',
      brandIds: '',
      outletCodes: '',
      startDate: '',
      endDate: '',
      limit: 10,
      offset: 0
    });

  const {
    getValues,
    setValue,
    register,
    watch,
    handleSubmit,
    formState: { errors }
  } = useForm<OOSReportForm>({
    defaultValues: {
      selectedCompany: null,
      stringCompany: '',
      selectedBrand: [],
      selectedOutlet: [],
      startDate: '',
      endDate: ''
    }
  });

  const watchValue = watch();

  //query
  const payloadBrandQuery: BrandType.InquireBrandCompanyParamsType = {
    companyCode: watchValue.selectedCompany?.companyCode || ''
  };

  const payloadOutletQuery: OutletType.InquireListOutletByCompanyBrandParamsType =
    {
      companyCode: watchValue.selectedCompany?.companyCode,
      brandIds:
        watchValue.selectedBrand.some(e => e.brandCode === 'ALL') ||
        isEmpty(watchValue.selectedBrand)
          ? undefined
          : watchValue.selectedBrand.map(e => e.brandId).join(',')
    };

  const getCompanyQueryOpt: UseQueryOptions<CompanyType.InquireCompanyResponseType> =
    {
      queryFn: () => middlewareImpl.getCompanyByUserApi(),
      queryKey: [MQ.INQUIRE_COMPANY_BY_USER_QUERY],
      onSuccess: data => handleSuccessGetCompany(data),
      onError: error => handleErrorApi(error)
    };

  const getBrandQueryOpt: UseQueryOptions<BrandType.InquireBrandCompanyResponseType> =
    {
      queryFn: () => middlewareImpl.getBrandByCompanyApi(payloadBrandQuery),
      queryKey: [MQ.INQUIRE_BRAND_BY_COMPANY_QUERY, payloadBrandQuery],
      onSuccess: data => handleSuccessGetBrand(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(watchValue.selectedCompany?.companyCode)
    };

  const getOutletQueryOpt: UseQueryOptions<OutletType.InquireListOutletByCompanyBrandResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getListOutletByCompanyBrandApi(payloadOutletQuery),
      queryKey: [MQ.INQUIRE_OUTLET_BY_COMPANY_BRAND_QUERY, payloadOutletQuery],
      onSuccess: data => handleSuccessGetOutlet(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(watchValue.selectedCompany?.companyCode)
    };

  useQuery<CompanyType.InquireCompanyResponseType>(getCompanyQueryOpt);
  useQuery<BrandType.InquireBrandCompanyResponseType>(getBrandQueryOpt);
  useQuery<OutletType.InquireListOutletByCompanyBrandResponseType>(
    getOutletQueryOpt
  );

  //handle
  const handleErrorApi = (error: any) => {
    notification({
      type: 'error',
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error_description ||
        error?.message
    });
  };

  const handleSuccessGetCompany = (
    data: CompanyType.InquireCompanyResponseType
  ) => {
    setListCompany(data.payload);
  };

  const handleSuccessGetBrand = (
    data: BrandType.InquireBrandCompanyResponseType
  ) => {
    setListBrand([allBrand, ...data.payload]);
  };

  const handleSuccessGetOutlet = (
    data: OutletType.InquireListOutletByCompanyBrandResponseType
  ) => {
    setListOutlet([allOutlet, ...data.payload]);
    const filtered = getValues('selectedOutlet').filter(e =>
      [allOutlet, ...data.payload].some(i => i.code === e.code)
    );
    setValue('selectedOutlet', filtered);
  };

  const handleChangeCompany = useCallback(
    (value: CompanyType.CompanyData | null) => {
      setValue('selectedCompany', value);
      setValue('selectedBrand', []);
      setValue('selectedOutlet', []);
    },
    [setValue]
  );

  const handleChangeBrand = useCallback(
    (value: BrandType.BrandCompanyData[]) => {
      if (value.some(e => e.brandCode === 'ALL')) {
        setValue('selectedBrand', [allBrand]);
      } else {
        setValue('selectedBrand', value);
      }
    },
    [setValue]
  );

  const handleChangeOutlet = useCallback(
    (value: OutletType.InquireListOutletByCompanyBrandPayload[]) => {
      if (value.some(e => e.code === 'ALL')) {
        setValue('selectedOutlet', [allOutlet]);
      } else {
        setValue('selectedOutlet', value);
      }
    },
    [setValue]
  );

  const onSubmit = useCallback(
    (data: OOSReportForm) => {
      setValidation(prev => ({ ...prev, isNoSearch: false }));
      const allBrands = listBrand.filter(e => e.brandCode !== 'ALL');
      const allOutlets = listOutlet.filter(e => e.code !== 'ALL');

      const brandIds =
        data.selectedBrand.some(e => e.brandCode === 'ALL') ||
        isEmpty(data.selectedBrand)
          ? allBrands.map(e => e.brandId)
          : data.selectedBrand.map(e => e.brandId);

      const outletCodes =
        data.selectedOutlet.some(e => e.code === 'ALL') ||
        isEmpty(data.selectedOutlet)
          ? allOutlets.map(e => e.code)
          : data.selectedOutlet.map(e => e.code);

      if (validation.isReportDetail) {
        setPayloadReportOOSDetail({
          companyCode: data.selectedCompany?.companyCode || '',
          brandIds: brandIds.join(','),
          outletCodes: outletCodes.join(','),
          startDate: data.startDate,
          endDate: data.endDate,
          limit: 10,
          offset: 0
        });
      } else {
        setPayloadReportOOS({
          companyCode: data.selectedCompany?.companyCode || '',
          brandIds,
          outletCodes,
          startDate: data.startDate,
          endDate: data.endDate,
          limit: 10,
          offset: 0
        });
      }
    },
    [listBrand, listOutlet, validation.isReportDetail]
  );

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Report',
        key: '1'
      },
      {
        label: 'OOS',
        key: '2'
      }
    ],
    []
  );

  const renderNoSearch = useMemo(() => {
    return (
      <CardContent
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
        <InsertDriveFile
          sx={theme => ({
            color: theme.palette.secondary.light,
            height: 64,
            width: 64
          })}
        />
        <Typography variant="h6">Report hasn’t been generated</Typography>
        <Typography>
          Please fill required filter above to show report
        </Typography>
      </CardContent>
    );
  }, []);

  const renderData = useMemo(() => {
    if (validation.isNoSearch) {
      return renderNoSearch;
    } else if (validation.isReportDetail) {
      return (
        <TableReportOOSDetail
          payloadReportOOSDetail={payloadReportOOSDetail}
          setPayloadReportOOSDetail={setPayloadReportOOSDetail}
          companyName={watchValue.stringCompany}
          handleErrorApi={handleErrorApi}
          canManage={canManage}
        />
      );
    }

    return (
      <TableReportOOS
        payloadReportOOS={payloadReportOOS}
        setPayloadReportOOS={setPayloadReportOOS}
        companyName={watchValue.stringCompany}
        handleErrorApi={handleErrorApi}
        canManage={canManage}
      />
    );
  }, [
    canManage,
    payloadReportOOS,
    payloadReportOOSDetail,
    renderNoSearch,
    validation.isNoSearch,
    validation.isReportDetail,
    watchValue.stringCompany
  ]);

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Card>
              <CardContent>
                <Grid container columns={2} spacing={5}>
                  <Grid item xs={2} sm={1}>
                    <Autocomplete
                      value={watchValue.selectedCompany}
                      options={listCompany}
                      onChange={(_, value) => handleChangeCompany(value)}
                      id="company"
                      getOptionLabel={option => option.companyName}
                      isOptionEqualToValue={(option, value) =>
                        option.companyCode === value.companyCode
                      }
                      renderInput={params => (
                        <TextField
                          {...params}
                          label="Select Company *"
                          {...register('stringCompany', {
                            required: 'This is required'
                          })}
                          error={
                            !isEmpty(errors.stringCompany?.message) &&
                            isEmpty(watchValue.selectedCompany)
                          }
                          helperText={
                            errors.stringCompany?.message &&
                            isEmpty(watchValue.selectedCompany)
                              ? errors.stringCompany?.message
                              : ''
                          }
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={2} sm={1}>
                    <Autocomplete
                      multiple
                      value={watchValue.selectedBrand}
                      options={listBrand}
                      onChange={(_, value) => handleChangeBrand(value)}
                      id="brand"
                      getOptionLabel={option => option.brandName}
                      isOptionEqualToValue={(option, value) =>
                        option.brandId === value.brandId
                      }
                      renderInput={params => (
                        <TextField {...params} label="Select Brand" />
                      )}
                      disabled={isEmpty(watchValue.selectedCompany)}
                    />
                  </Grid>
                  <Grid item xs={2} sm={2}>
                    <Autocomplete
                      multiple
                      value={watchValue.selectedOutlet}
                      options={listOutlet}
                      onChange={(_, value) => handleChangeOutlet(value)}
                      id="outlet"
                      getOptionLabel={option =>
                        option.code === 'ALL'
                          ? option.name
                          : `${option.name} (${option.code})`
                      }
                      isOptionEqualToValue={(option, value) =>
                        option.code === value.code
                      }
                      renderInput={params => (
                        <TextField {...params} label="Select Outlet" />
                      )}
                      disabled={isEmpty(watchValue.selectedCompany)}
                    />
                  </Grid>
                  <Grid item xs={2} sm={1}>
                    <TextField
                      id="startDate"
                      label="Start Date *"
                      type="date"
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      {...register('startDate', {
                        required: 'This is required'
                      })}
                      error={!isEmpty(errors.startDate?.type)}
                      helperText={errors.startDate?.message}
                      inputProps={{
                        min:
                          watchValue.endDate &&
                          dayjs(watchValue.endDate)
                            .subtract(30, 'd')
                            .format('YYYY-MM-DD'),
                        max: watchValue.endDate || today
                      }}
                    />
                  </Grid>
                  <Grid item xs={2} sm={1}>
                    <TextField
                      id="endDate"
                      label="End Date *"
                      type="date"
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      {...register('endDate', {
                        required: 'This is required'
                      })}
                      error={!isEmpty(errors.endDate?.type)}
                      helperText={errors.endDate?.message}
                      inputProps={{
                        min: watchValue.startDate,
                        max:
                          !isEmpty(watchValue.startDate) &&
                          dayjs(watchValue.startDate)
                            .add(30, 'd')
                            .format('YYYY-MM-DD') < today
                            ? dayjs(watchValue.startDate)
                                .add(30, 'd')
                                .format('YYYY-MM-DD')
                            : today
                      }}
                    />
                  </Grid>
                </Grid>
              </CardContent>
              <CardActions>
                <Box
                  sx={{
                    display: 'flex',
                    flex: 1,
                    gap: 4,
                    justifyContent: 'flex-end',
                    alignItems: 'center'
                  }}>
                  <Button
                    variant="contained"
                    type="submit"
                    onClick={() =>
                      setValidation(prev => ({
                        ...prev,
                        isReportDetail: false
                      }))
                    }>
                    Show Report
                  </Button>
                  <Button
                    variant="contained"
                    type="submit"
                    onClick={() =>
                      setValidation(prev => ({ ...prev, isReportDetail: true }))
                    }>
                    Show Report Detail
                  </Button>
                </Box>
              </CardActions>
            </Card>
            <Card>{renderData}</Card>
          </Box>
        </form>
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      handleSubmit,
      onSubmit,
      watchValue.selectedCompany,
      watchValue.selectedBrand,
      watchValue.selectedOutlet,
      watchValue.endDate,
      watchValue.startDate,
      listCompany,
      listBrand,
      listOutlet,
      register,
      errors.startDate?.type,
      errors.startDate?.message,
      errors.endDate?.type,
      errors.endDate?.message,
      errors.stringCompany?.message,
      today,
      renderData,
      handleChangeCompany,
      handleChangeBrand,
      handleChangeOutlet
    ]
  );

  return renderMain;
};

export default ReportOOSPage;
