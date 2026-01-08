import { MQ, middlewareImpl } from '@middleware/apis';
import {
  TableWrapper,
  TemplateLayout,
  ModalDetailOrder
} from '@middleware/components';
import {
  BrandType,
  CompanyType,
  OutletType,
  TablesType,
  ORDER_STATUS_TRANSACTION,
  ORDER_SALES_MODE,
  ReportsType,
  OrdersType
} from '@middleware/types';
import { ACL_KEYS, acl, helpers, notification } from '@middleware/utils';
import { FileDownload } from '@mui/icons-material';
import {
  Autocomplete,
  Box,
  Button,
  Grid,
  TextField,
  Typography
} from '@mui/material';
import {
  DateRange,
  DateRangePicker,
  LocalizationProvider
} from '@mui/x-date-pickers-pro';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import dayjs, { Dayjs } from 'dayjs';
import { isEmpty } from 'lodash';
import { MRT_ColumnDef } from 'material-react-table';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import column from 'src/columns/column';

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

const listStatus = Object.values(ORDER_STATUS_TRANSACTION);

const listSalesMode = Object.values(ORDER_SALES_MODE);

const ReportTransactionPage = () => {
  const router = useRouter();
  const { company, brand, outlet, statuses } = router.query;
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_REPORT_TRANSACTION);
  // state
  const today = useMemo(() => dayjs(), []);
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [valueDate, setValueDate] = useState<DateRange<Dayjs | null>>([
    today,
    today
  ]);
  const [listCompany, setListCompany] = useState<CompanyType.CompanyData[]>([]);
  const [selectedCompany, setSelectedCompany] =
    useState<CompanyType.CompanyData | null>(null);
  const [listBrand, setListBrand] = useState<BrandType.BrandCompanyData[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<
    BrandType.BrandCompanyData[]
  >([]);
  const [listOutlet, setListOutlet] = useState<
    OutletType.InquireListOutletByCompanyBrandPayload[]
  >([]);
  const [selectedOutlet, setSelectedOutlet] = useState<
    OutletType.InquireListOutletByCompanyBrandPayload[]
  >([]);
  const [selectedStatus, setSelectedStatus] = useState<
    ORDER_STATUS_TRANSACTION[]
  >([]);
  const [selectedSalesMode, setSelectedSalesMode] = useState<
    ORDER_SALES_MODE[]
  >([]);
  const [reportTransaction, setReportTransaction] =
    useState<ReportsType.ReportTransactionResponseType>({
      totalRecords: 0,
      totalRecordsFiltered: 0,
      totalTransaction: 0
    });
  const [selectedOrderId, setSelectedOrderId] = useState<string>('');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [orderDetailData, setOrderDetailData] =
    useState<OrdersType.OrderDetailData | null>(null);
  const [firstMount, setFirstMount] = useState<boolean>(true);

  // query
  const brandIds = useMemo(() => {
    if (selectedBrand.some(e => e.brandCode === 'ALL')) {
      return listBrand
        .filter(e => e.brandCode !== 'ALL')
        .map(e => e.brandId)
        .join(',');
    } else if (!isEmpty(selectedBrand)) {
      return selectedBrand.map(e => e.brandId).join(',');
    }
  }, [listBrand, selectedBrand]);

  const outletCodes = useMemo(() => {
    if (selectedOutlet.some(e => e.code === 'ALL')) {
      return listOutlet
        .filter(e => e.code !== 'ALL')
        .map(e => e.code)
        .join(',');
    } else if (!isEmpty(selectedOutlet)) {
      return selectedOutlet.map(e => e.code).join(',');
    }
  }, [listOutlet, selectedOutlet]);

  const status = useMemo(() => {
    if (selectedStatus.some(e => e === ORDER_STATUS_TRANSACTION.ALL_STATUS)) {
      return listStatus
        .filter(e => e !== ORDER_STATUS_TRANSACTION.ALL_STATUS)
        .join(',');
    } else if (!isEmpty(selectedStatus)) {
      return selectedStatus.join(',');
    }
  }, [selectedStatus]);

  const salesModes = useMemo(() => {
    if (selectedSalesMode.some(e => e === ORDER_SALES_MODE.ALL_SALES_MODE)) {
      return listSalesMode
        .filter(e => e !== ORDER_SALES_MODE.ALL_SALES_MODE)
        .join(',');
    } else if (!isEmpty(selectedSalesMode)) {
      return selectedSalesMode.join(',');
    }
  }, [selectedSalesMode]);

  const startDate = useMemo(() => {
    if (valueDate[0] && valueDate[0].format('YYYY-MM-DD') !== 'Invalid Date') {
      return valueDate[0].format('YYYY-MM-DD');
    }
    return '';
  }, [valueDate]);

  const endDate = useMemo(() => {
    if (valueDate[1] && valueDate[1].format('YYYY-MM-DD') !== 'Invalid Date') {
      return valueDate[1].format('YYYY-MM-DD');
    }
    return '';
  }, [valueDate]);

  const payloadBrandQuery: BrandType.InquireBrandCompanyParamsType = {
    companyCode: selectedCompany?.companyCode || ''
  };

  const payloadOutletQuery: OutletType.InquireListOutletByCompanyBrandParamsType =
    {
      companyCode: selectedCompany?.companyCode,
      brandIds
    };

  const payloadReportTransaction = useMemo(
    (): ReportsType.ReportTransactionParamsType => ({
      companyCode: selectedCompany?.companyCode || '',
      brandIds,
      outletCodes,
      status,
      salesModes,
      startDate,
      startTime: '00:00:00',
      endDate,
      endTime: '23:59:59',
      limit: pagination.limit,
      offset: pagination.offset
    }),
    [
      brandIds,
      endDate,
      outletCodes,
      pagination.limit,
      pagination.offset,
      salesModes,
      selectedCompany?.companyCode,
      startDate,
      status
    ]
  );

  const payloadOrderDetailQuery: OrdersType.InquireOrderDetailParamsType = {
    orderId: selectedOrderId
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
      enabled: !isEmpty(payloadBrandQuery.companyCode)
    };

  const getOutletQueryOpt: UseQueryOptions<OutletType.InquireListOutletByCompanyBrandResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getListOutletByCompanyBrandApi(payloadOutletQuery),
      queryKey: [MQ.INQUIRE_OUTLET_BY_COMPANY_BRAND_QUERY, payloadOutletQuery],
      onSuccess: data => handleSuccessGetOutlet(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(selectedCompany?.companyCode)
    };

  const getReportQueryOpt: UseQueryOptions<ReportsType.ReportTransactionResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getReportTransactionApi(payloadReportTransaction),
      queryKey: [MQ.INQUIRE_REPORT_TRANSACTION_QUERY, payloadReportTransaction],
      onSuccess: data => setReportTransaction(data),
      onError: error => handleErrorApi(error),
      enabled:
        !isEmpty(payloadReportTransaction.companyCode) &&
        !isEmpty(payloadReportTransaction.startDate) &&
        !isEmpty(payloadReportTransaction.endDate) &&
        payloadReportTransaction.startDate <= payloadReportTransaction.endDate
    };

  const getOrderDetailQueryOpt: UseQueryOptions<OrdersType.InquireOrderDetailResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getOrderDetailByIdApi(payloadOrderDetailQuery),
      queryKey: [MQ.INQUIRE_ORDER_DETAIL_QUERY, payloadOrderDetailQuery],
      onSuccess: data => handleSuccessGetOrderDetail(data),
      enabled: !isEmpty(selectedOrderId),
      onError: error => handleErrorApi(error)
    };

  const downloadReportTransactionOpt: UseMutationOptions<Blob> = {
    mutationFn: () =>
      middlewareImpl.downloadReportTransactionApi(payloadReportTransaction),
    mutationKey: [
      MQ.DOWNLOAD_REPORT_TRANSACTION_QUERY,
      payloadReportTransaction
    ],
    onSuccess: data => handleDownloadFile(data),
    onError: error => handleErrorApi(error)
  };

  useQuery<CompanyType.InquireCompanyResponseType>(getCompanyQueryOpt);
  useQuery<BrandType.InquireBrandCompanyResponseType>(getBrandQueryOpt);
  useQuery<OutletType.InquireListOutletByCompanyBrandResponseType>(
    getOutletQueryOpt
  );
  useQuery<ReportsType.ReportTransactionResponseType>(getReportQueryOpt);
  useQuery<OrdersType.InquireOrderDetailResponseType>(getOrderDetailQueryOpt);
  const reportTransactionMt = useMutation<Blob>(downloadReportTransactionOpt);

  // effect
  useEffect(() => {
    const isValid =
      company &&
      brand &&
      outlet &&
      statuses &&
      firstMount &&
      !isEmpty(listCompany) &&
      !isEmpty(listBrand) &&
      !isEmpty(listOutlet) &&
      listStatus;

    if (isValid) {
      setSelectedCompany(
        listCompany.find(e => e.companyCode === company) || null
      );
      setSelectedBrand([allBrand]);
      setSelectedOutlet([allOutlet]);
      setSelectedStatus(
        listStatus.filter(e => (statuses as string[]).some(item => item === e))
      );
      setFirstMount(false);
    }
  }, [
    brand,
    company,
    firstMount,
    listBrand,
    listCompany,
    listOutlet,
    outlet,
    statuses
  ]);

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

  const handleDownloadFile = useCallback(
    (data: Blob) => {
      const filename = `Report_Transaction_${selectedCompany?.companyName}.xlsx`;
      const blob = new Blob([data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      const link = document.createElement('a');
      link.setAttribute('download', filename);
      link.href = window.URL.createObjectURL(blob);
      link.click();
      link.remove();
    },
    [selectedCompany?.companyName]
  );

  const handleSuccessGetCompany = (
    data: CompanyType.InquireCompanyResponseType
  ) => {
    setListCompany(data.payload);
    setSelectedCompany(
      data.payload.find(e => e.companyCode === 'ISM') || data.payload[0]
    );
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
    const filtered = selectedOutlet.filter(e =>
      [allOutlet, ...data.payload].some(i => i.code === e.code)
    );
    setSelectedOutlet(filtered);
  };

  const handleSuccessGetOrderDetail = (
    data: OrdersType.InquireOrderDetailResponseType
  ) => {
    setOrderDetailData(data.payload);
  };

  const handleChangeDate = (value: DateRange<dayjs.Dayjs | null>) => {
    setValueDate(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleChangeCompany = useCallback(
    (value: CompanyType.CompanyData | null) => {
      setSelectedCompany(value);
      setPagination(prev => ({ ...prev, offset: 0 }));
      setSelectedBrand([]);
      setSelectedOutlet([]);
    },
    []
  );

  const handleChangeBrand = useCallback(
    (value: BrandType.BrandCompanyData[]) => {
      if (value.some(e => e.brandCode === 'ALL')) {
        setSelectedBrand([allBrand]);
      } else {
        setSelectedBrand(value);
      }
      setPagination(prev => ({ ...prev, offset: 0 }));
    },
    []
  );

  const handleChangeOutlet = useCallback(
    (value: OutletType.InquireListOutletByCompanyBrandPayload[]) => {
      if (value.some(e => e.code === 'ALL')) {
        setSelectedOutlet([allOutlet]);
      } else {
        setSelectedOutlet(value);
      }
      setPagination(prev => ({ ...prev, offset: 0 }));
    },
    []
  );

  const handleChangeStatus = (value: ORDER_STATUS_TRANSACTION[]) => {
    if (value.some(e => e === ORDER_STATUS_TRANSACTION.ALL_STATUS)) {
      setSelectedStatus([ORDER_STATUS_TRANSACTION.ALL_STATUS]);
    } else {
      setSelectedStatus(value);
    }
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleChangeSalesMode = (value: ORDER_SALES_MODE[]) => {
    if (value.some(e => e === ORDER_SALES_MODE.ALL_SALES_MODE)) {
      setSelectedSalesMode([ORDER_SALES_MODE.ALL_SALES_MODE]);
    } else {
      setSelectedSalesMode(value);
    }
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleClickView = (orderId: string) => {
    setSelectedOrderId(orderId);
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
    setSelectedOrderId('');
    setOrderDetailData(null);
  };

  const onClickDownload = useCallback(() => {
    if (
      !isEmpty(payloadReportTransaction.companyCode) &&
      !isEmpty(payloadReportTransaction.startDate) &&
      !isEmpty(payloadReportTransaction.endDate) &&
      payloadReportTransaction.startDate <= payloadReportTransaction.endDate
    ) {
      reportTransactionMt.mutate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payloadReportTransaction]);

  const dataSummary = useMemo(
    () => [
      {
        title: 'Total Order (Bill)',
        value: helpers.formatCurrency(reportTransaction.successNumber || 0),
        subtitle: '',
        subtitleValue: ''
      },
      {
        title: 'Gross Sales (Rp)',
        value: helpers.formatCurrency(
          reportTransaction.successOriginal || 0,
          'Rp'
        ),
        subtitle: '',
        subtitleValue: ''
      },
      {
        title: 'Net Sales (Rp)',
        value: helpers.formatCurrency(reportTransaction.successNet || 0, 'Rp'),
        subtitle: '',
        subtitleValue: ''
      },
      {
        title: 'Total Cancelled Order (Bill)',
        value: helpers.formatCurrency(reportTransaction.lossNumber || 0),
        subtitle: 'Potensial loss',
        subtitleValue: helpers.formatCurrency(
          reportTransaction.lossNet || 0,
          'Rp'
        )
      }
    ],
    [
      reportTransaction.lossNet,
      reportTransaction.lossNumber,
      reportTransaction.successNet,
      reportTransaction.successNumber,
      reportTransaction.successOriginal
    ]
  );

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Report',
        key: '1'
      },
      {
        label: 'Transaction',
        key: '2'
      }
    ],
    []
  );

  const renderRight = useMemo(() => {
    return (
      <Box
        sx={{
          display: 'inline-flex',
          gap: 4,
          flexWrap: 'wrap-reverse',
          justifyContent: 'flex-end',
          alignItems: 'end'
        }}>
        {canManage && (
          <Button
            variant="outlined"
            startIcon={<FileDownload />}
            sx={{ backgroundColor: '#FFF' }}
            onClick={onClickDownload}>
            Download Report
          </Button>
        )}
        <Box>
          <LocalizationProvider
            dateAdapter={AdapterDayjs}
            localeText={{ start: 'Start Date', end: 'End Date' }}>
            <DateRangePicker
              disableMaskedInput
              value={valueDate}
              inputFormat="DD MMM YYYY"
              onChange={handleChangeDate}
              maxDate={today}
              renderInput={(startProps: any, endProps: any) => (
                <>
                  <TextField
                    size="small"
                    sx={{
                      width: 140,
                      backgroundColor: '#FFF',
                      borderRadius: 1
                    }}
                    {...startProps}
                  />
                  <Box sx={{ mx: 1 }}>-</Box>
                  <TextField
                    size="small"
                    sx={{
                      width: 140,
                      backgroundColor: '#FFF',
                      borderRadius: 1
                    }}
                    {...endProps}
                  />
                </>
              )}
            />
          </LocalizationProvider>
        </Box>
      </Box>
    );
  }, [canManage, onClickDownload, today, valueDate]);

  const customHeader = useMemo(() => {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
        <Grid container columns={4} spacing={4}>
          {dataSummary.map(summary => (
            <Grid key={summary.title} item xs={4} sm={2} md={1}>
              <Box
                sx={theme => ({
                  border: 1,
                  borderColor: helpers.setColorOpacity(
                    theme.palette.secondary.light,
                    0.5
                  ),
                  borderRadius: 1,
                  p: 4,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%'
                })}>
                <Box>
                  <Typography fontSize={12}>{summary.title}</Typography>
                  <Typography fontSize={16} fontWeight="bold">
                    {summary.value}
                  </Typography>
                  <Box display="flex" gap={1}>
                    <Typography fontSize={12}>{summary.subtitle}</Typography>
                    <Typography fontSize={12} color={'red'}>
                      {summary.subtitleValue}
                    </Typography>
                  </Box>
                </Box>
                <Typography fontSize={12}>{`from ${valueDate[0]?.format(
                  'DD MMM YYYY'
                )} — ${valueDate[1]?.format('DD MMM YYYY')}`}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Box
          sx={{
            display: 'flex',
            gap: 4,
            flex: 1,
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
          <Typography>Filter by</Typography>
          <Autocomplete
            sx={{ minWidth: 200, flexGrow: 1 }}
            value={selectedCompany}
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
                error={selectedCompany === null}
              />
            )}
          />
          <Autocomplete
            sx={{ minWidth: 200, flexGrow: 1 }}
            multiple
            value={selectedBrand}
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
          />
          <Autocomplete
            sx={{ minWidth: 200, flexGrow: 1 }}
            multiple
            value={selectedOutlet}
            options={listOutlet}
            onChange={(_, value) => handleChangeOutlet(value)}
            id="outlet"
            getOptionLabel={option =>
              option.code === 'ALL'
                ? option.name
                : `${option.name} (${option.code})`
            }
            isOptionEqualToValue={(option, value) => option.code === value.code}
            renderInput={params => (
              <TextField {...params} label="Select Outlet" />
            )}
          />
          <Autocomplete
            sx={{ minWidth: 200, flexGrow: 1 }}
            multiple
            value={selectedStatus}
            options={listStatus}
            onChange={(_, value) => handleChangeStatus(value)}
            id="status"
            getOptionLabel={option =>
              helpers.capitalizeLetter(option.replace(/_/g, ' '))
            }
            isOptionEqualToValue={(option, value) => option === value}
            renderInput={params => (
              <TextField {...params} label="Select Status" />
            )}
          />
          <Autocomplete
            sx={{ minWidth: 200, flexGrow: 1 }}
            multiple
            value={selectedSalesMode}
            options={listSalesMode}
            onChange={(_, value) => handleChangeSalesMode(value)}
            id="salesMode"
            getOptionLabel={option =>
              helpers.capitalizeLetter(option.replace(/_/g, ' '))
            }
            isOptionEqualToValue={(option, value) => option === value}
            renderInput={params => (
              <TextField {...params} label="Select Sales Mode" />
            )}
          />
        </Box>
      </Box>
    );
  }, [
    dataSummary,
    handleChangeBrand,
    handleChangeCompany,
    handleChangeOutlet,
    listBrand,
    listCompany,
    listOutlet,
    selectedBrand,
    selectedCompany,
    selectedOutlet,
    selectedSalesMode,
    selectedStatus,
    valueDate
  ]);

  const renderEmptyData = useMemo(
    () => (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          p: 16
        }}>
        <Typography variant="h6">No transaction available</Typography>
        <Typography>
          Please try with different date range and/or filters
        </Typography>
      </Box>
    ),
    []
  );

  const renderMain = useMemo(() => {
    return (
      <TemplateLayout breadcrumbs={breadcrumbs} right={renderRight}>
        <TableWrapper
          data={reportTransaction.data || []}
          column={
            !isEmpty(reportTransaction.data)
              ? (column(
                  pagination.offset,
                  handleClickView
                ) as MRT_ColumnDef<any>[])
              : []
          }
          viewCustomHeader
          customHeader={customHeader}
          enablePagination={!isEmpty(reportTransaction.data)}
          totalData={reportTransaction.totalRecords}
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={value => setPagination(value)}
          renderEmptyData={renderEmptyData}
        />
        <ModalDetailOrder
          isOpen={isOpen}
          onClose={handleCloseModal}
          data={orderDetailData}
        />
      </TemplateLayout>
    );
  }, [
    breadcrumbs,
    customHeader,
    isOpen,
    orderDetailData,
    pagination.limit,
    pagination.offset,
    renderEmptyData,
    renderRight,
    reportTransaction.data,
    reportTransaction.totalRecords
  ]);

  return renderMain;
};

export default ReportTransactionPage;
