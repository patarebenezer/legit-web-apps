import { MQ, middlewareImpl } from '@middleware/apis';
import { TableWrapper, TemplateLayout } from '@middleware/components';
import {
  BrandType,
  CompanyType,
  OutletType,
  ReportsType
} from '@middleware/types';
import { ACL_KEYS, acl, notification } from '@middleware/utils';
import { FileDownload, InsertDriveFile } from '@mui/icons-material';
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
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import dayjs from 'dayjs';
import { isEmpty } from 'lodash';
import { MRT_ColumnDef } from 'material-react-table';
import React, { useCallback, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import column from 'src/columns/columns';
import { allBrand, allOutlet, listPlatform } from 'src/constants';

type RatingReportForm = {
  selectedCompany: CompanyType.CompanyData | null;
  stringCompany: string;
  selectedPlatform: { id: string; name: string }[];
  selectedBrand: BrandType.BrandCompanyData[];
  selectedOutlet: OutletType.InquireListOutletByCompanyBrandPayload[];
  startDate: string;
  endDate: string;
};

const ReportRatingPage = () => {
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_REPORT_RATING);
  const today = useMemo(() => dayjs().format('YYYY-MM-DD'), []);
  const [listCompany, setListCompany] = useState<CompanyType.CompanyData[]>([]);
  const [listBrand, setListBrand] = useState<BrandType.BrandCompanyData[]>([]);
  const [listOutlet, setListOutlet] = useState<
    OutletType.InquireListOutletByCompanyBrandPayload[]
  >([]);
  const [isNoSearch, setisNoSearch] = useState<boolean>(true);
  const [pagination, setPagination] = useState({
    limit: 10,
    offset: 0
  });
  const [reportRating, setReportRating] = useState<
    ReportsType.ReportRatingData[]
  >([]);
  const [payloadReportRating, setPayloadReportRating] =
    useState<ReportsType.ReportRatingParamsType>({
      company_code: '',
      platform_code: [],
      brand_code: [],
      outlet_code: [],
      start_date: '',
      end_date: ''
    });

  const {
    getValues,
    setValue,
    register,
    watch,
    handleSubmit,
    formState: { errors }
  } = useForm<RatingReportForm>({
    defaultValues: {
      selectedCompany: null,
      stringCompany: '',
      selectedPlatform: [],
      selectedBrand: [],
      selectedOutlet: [],
      startDate: '',
      endDate: ''
    }
  });

  const watchValue = watch();

  // query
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

  const getReportRatingOpt: UseQueryOptions<ReportsType.ReportRatingResponseType> =
    {
      queryFn: () => middlewareImpl.getReportRatingApi(payloadReportRating),
      queryKey: [MQ.INQUIRE_REPORT_RATING_QUERY, payloadReportRating],
      onSuccess: data => setReportRating(data.payload.report_data),
      onError: error => handleErrorApi(error),
      enabled:
        !isEmpty(payloadReportRating.company_code) &&
        !isEmpty(payloadReportRating.start_date) &&
        !isEmpty(payloadReportRating.end_date)
    };

  const downloadReportRatingOpt: UseMutationOptions<Blob> = {
    mutationFn: () =>
      middlewareImpl.downloadReportRatingApi(payloadReportRating),
    mutationKey: [MQ.DOWNLOAD_REPORT_RATING_QUERY, payloadReportRating],
    onSuccess: data => handleDownloadFile(data),
    onError: error => handleErrorApi(error)
  };

  useQuery<CompanyType.InquireCompanyResponseType>(getCompanyQueryOpt);
  useQuery<BrandType.InquireBrandCompanyResponseType>(getBrandQueryOpt);
  useQuery<OutletType.InquireListOutletByCompanyBrandResponseType>(
    getOutletQueryOpt
  );
  useQuery<ReportsType.ReportRatingResponseType>(getReportRatingOpt);
  const downloadReportRatingMt = useMutation<Blob>(downloadReportRatingOpt);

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

  const handleDownloadFile = useCallback(
    (data: Blob) => {
      const filename = `Report_Brand_&_Outlet_Rating_${watchValue.stringCompany}.xlsx`;
      const blob = new Blob([data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      const link = document.createElement('a');
      link.setAttribute('download', filename);
      link.href = window.URL.createObjectURL(blob);
      link.click();
      link.remove();
    },
    [watchValue.stringCompany]
  );

  const handleChangeCompany = useCallback(
    (value: CompanyType.CompanyData | null) => {
      setValue('selectedCompany', value);
      setValue('selectedBrand', []);
      setValue('selectedOutlet', []);
    },
    [setValue]
  );

  const handleChangePlatform = useCallback(
    (value: { id: string; name: string }[]) => {
      if (value.some(e => e.id === 'ALL')) {
        setValue('selectedPlatform', [listPlatform[0]]);
      } else {
        setValue('selectedPlatform', value);
      }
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
    (data: RatingReportForm) => {
      setisNoSearch(false);
      const allPlatform = listPlatform.filter(e => e.id !== 'ALL');
      const allBrands = listBrand.filter(e => e.brandCode !== 'ALL');
      const allOutlets = listOutlet.filter(e => e.code !== 'ALL');

      const platform_code =
        data.selectedPlatform.some(e => e.id === 'ALL') ||
        isEmpty(data.selectedPlatform)
          ? allPlatform.map(e => e.id)
          : data.selectedPlatform.map(e => e.id);

      const brand_code =
        data.selectedBrand.some(e => e.brandCode === 'ALL') ||
        isEmpty(data.selectedBrand)
          ? allBrands.map(e => e.brandCode)
          : data.selectedBrand.map(e => e.brandCode);

      const outlet_code =
        data.selectedOutlet.some(e => e.code === 'ALL') ||
        isEmpty(data.selectedOutlet)
          ? allOutlets.map(e => e.code)
          : data.selectedOutlet.map(e => e.code);

      setPayloadReportRating({
        company_code: data.selectedCompany?.companyCode || '',
        platform_code,
        brand_code,
        outlet_code,
        start_date: data.startDate,
        end_date: data.endDate
      });
      setPagination({ limit: 10, offset: 0 });
    },
    [listBrand, listOutlet]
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

  const customHeaderReport = useMemo(() => {
    return (
      <Box sx={{ display: 'flex', flex: 1 }}>
        <Typography variant="h6">Brand & Outlet Rating Report</Typography>
      </Box>
    );
  }, []);

  const renderTable = useMemo(() => {
    return (
      <TableWrapper
        data={reportRating.slice(
          pagination.offset,
          pagination.offset + pagination.limit
        )}
        column={column(pagination.offset) as MRT_ColumnDef<any>[]}
        enablePagination
        totalData={reportRating.length}
        limit={pagination.limit}
        offset={pagination.offset}
        onChangePagination={value => setPagination(value)}
        viewCustomHeader
        customHeader={customHeaderReport}
        right={canManage}
        rightAction={{
          label: 'Download Report',
          startIcon: <FileDownload />,
          onClick: () => {
            downloadReportRatingMt.mutate();
          },
          variant: 'outlined'
        }}
      />
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    canManage,
    customHeaderReport,
    pagination.limit,
    pagination.offset,
    reportRating
  ]);

  const renderData = useMemo(() => {
    if (isNoSearch) {
      return renderNoSearch;
    }
    return renderTable;
  }, [isNoSearch, renderNoSearch, renderTable]);

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Report',
        key: '1'
      },
      {
        label: 'Brand & Outlet Rating',
        key: '2'
      }
    ],
    []
  );

  const renderMain = useMemo(() => {
    return (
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
                      value={watchValue.selectedPlatform}
                      options={listPlatform}
                      onChange={(_, value) => handleChangePlatform(value)}
                      id="platform"
                      getOptionLabel={option => option.name}
                      isOptionEqualToValue={(option, value) =>
                        option.id === value.id
                      }
                      renderInput={params => (
                        <TextField {...params} label="Select Platform" />
                      )}
                      disabled={isEmpty(watchValue.selectedCompany)}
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
                  <Grid item xs={2} sm={1}>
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
                        max: today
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
                  <Button variant="contained" type="submit">
                    Show Report
                  </Button>
                </Box>
              </CardActions>
            </Card>
            <Card>{renderData}</Card>
          </Box>
        </form>
      </TemplateLayout>
    );
  }, [
    breadcrumbs,
    errors.endDate?.message,
    errors.endDate?.type,
    errors.startDate?.message,
    errors.startDate?.type,
    errors.stringCompany?.message,
    handleChangeBrand,
    handleChangeCompany,
    handleChangeOutlet,
    handleChangePlatform,
    handleSubmit,
    listBrand,
    listCompany,
    listOutlet,
    onSubmit,
    register,
    renderData,
    today,
    watchValue.endDate,
    watchValue.selectedBrand,
    watchValue.selectedCompany,
    watchValue.selectedOutlet,
    watchValue.selectedPlatform
  ]);

  return renderMain;
};

export default ReportRatingPage;
