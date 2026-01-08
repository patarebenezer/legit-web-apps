import React, { useCallback, useMemo, useState } from 'react';
import { TableWrapper, TemplateLayout } from '@middleware/components';
import {
  Autocomplete,
  Box,
  Card,
  Grid,
  InputAdornment,
  TextField,
  Tooltip,
  TooltipProps,
  Typography,
  styled,
  tooltipClasses,
  useTheme
} from '@mui/material';
import column from 'src/column/column';
import { MRT_ColumnDef } from 'material-react-table';
import {
  TablesType,
  CompanyType,
  BrandType,
  ReportsType
} from '@middleware/types';
import {
  AutoGraph,
  Fastfood,
  Info,
  Money,
  NoFood,
  RemoveShoppingCart,
  Restaurant,
  Search,
  ShoppingCart
} from '@mui/icons-material';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { MQ, middlewareImpl } from '@middleware/apis';
import { ACL_KEYS, acl, helpers, notification } from '@middleware/utils';
import { debounce, isEmpty } from 'lodash';
import { useRouter } from 'next/router';

enum SORT {
  MENU_ASC = 'oosMenu-asc',
  MENU_DESC = 'oosMenu-desc',
  VARIANT_ASC = 'oosVariant-asc',
  VARIANT_DESC = 'oosVariant-desc',
  GJK_RECEIVED_ASC = 'received-orders-gojek-asc',
  GJK_RECEIVED_DESC = 'received-orders-gojek-desc',
  GRB_RECEIVED_ASC = 'received-orders-grab-asc',
  GRB_RECEIVED_DESC = 'received-orders-grab-desc',
  GJK_CANCELLED_ASC = 'canceled-orders-gojek-asc',
  GJK_CANCELLED_DESC = 'canceled-orders-gojek-desc',
  GRB_CANCELLED_ASC = 'canceled-orders-grab-asc',
  GRB_CANCELLED_DESC = 'canceled-orders-grab-desc',
  GJK_FAILED_ASC = 'failed-orders-gojek-asc',
  GJK_FAILED_DESC = 'failed-orders-gojek-desc',
  GRB_FAILED_ASC = 'failed-orders-grab-asc',
  GRB_FAILED_DESC = 'failed-orders-grab-desc',
  AVG_TIME_ASC = 'processing-asc',
  AVG_TIME_DESC = 'processing-desc'
}

interface SortingMap {
  [key: string]: SORT[];
}

const successStatus = [
  'FINISHED',
  'COMPLETED',
  'FAILED',
  'IN_DELIVERY',
  'FOOD_READY',
  'PROCESSED_BY_KITCHEN',
  'CREATED'
];

const cancelStatus = ['CANCELLED', 'EARLY_CANCELLED'];

const HomePage = () => {
  const theme = useTheme();
  const router = useRouter();
  //useState
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [valueSearch, setValueSearch] = useState<string>('');
  const [listCompany, setListCompany] = useState<CompanyType.CompanyData[]>([]);
  const [listBrand, setListBrand] = useState<BrandType.BrandCompanyData[]>([]);
  const [selectedCompany, setSelectedCompany] =
    useState<CompanyType.CompanyData | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<
    BrandType.BrandCompanyData[]
  >([]);
  const [reportOutlet, setReportOutlet] =
    useState<ReportsType.ReportOutletActivityPayload>({
      data: [],
      totalRecords: 0,
      totalRecordsFiltered: 0
    });
  const [reportSummary, setReportSummary] =
    useState<ReportsType.ReportOutletSummaryData>({
      totalGrossSales: 0,
      totalOrder: 0,
      totalOosMenu: 0,
      totalOosVariant: 0,
      totalCancelledOrder: 0,
      totalFailedOrder: 0,
      totalNetSales: 0
    });
  const [valueSort, setValueSort] = useState<SORT>(SORT.MENU_DESC);

  //query
  const payloadBrandQuery: BrandType.InquireBrandCompanyParamsType = {
    companyCode: selectedCompany?.companyCode || ''
  };

  const payloadReportQuery: ReportsType.ReportOutletActivityParamsType = {
    companyCode: selectedCompany?.companyCode || '',
    brandIds: selectedBrand.map(e => e.brandId),
    search: valueSearch,
    sort: valueSort,
    isAccesible: true,
    limit: pagination.limit,
    offset: pagination.offset
  };

  const payloadReportSummary: ReportsType.ReportOutletSummaryParamsType = {
    companyCode: selectedCompany?.companyCode || '',
    brandIds: selectedBrand.map(e => e.brandId),
    outletName: valueSearch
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

  const getReportQueryOpt: UseQueryOptions<ReportsType.ReportOutletActivityResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getReportOutletByActivityApi(payloadReportQuery),
      queryKey: [
        MQ.INQUIRE_REPORT_OUTLET_BY_ACTIVITY_QUERY,
        payloadReportQuery
      ],
      onSuccess: data => handleSuccessGetReport(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(payloadReportQuery.companyCode)
    };

  const getReportSummaryQueryOpt: UseQueryOptions<ReportsType.ReportOutletSummaryResponseType> =
    {
      queryFn: () =>
        middlewareImpl.getReportOutletSummaryApi(payloadReportSummary),
      queryKey: [MQ.INQUIRE_REPORT_OUTLET_SUMMARY_QUERY, payloadReportSummary],
      onSuccess: data => handleSuccessGetReportSummary(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(payloadReportSummary.companyCode)
    };

  useQuery<CompanyType.InquireCompanyResponseType>(getCompanyQueryOpt);

  useQuery<BrandType.InquireBrandCompanyResponseType>(getBrandQueryOpt);

  const getReportQuery =
    useQuery<ReportsType.ReportOutletActivityResponseType>(getReportQueryOpt);

  useQuery<ReportsType.ReportOutletSummaryResponseType>(
    getReportSummaryQueryOpt
  );

  //handle
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
    setSelectedCompany(
      data.payload.find(e => e.companyCode === 'ISM') || data.payload[0]
    );
  };

  const handleSuccessGetBrand = (
    data: BrandType.InquireBrandCompanyResponseType
  ) => {
    setListBrand(data.payload);
  };

  const handleSuccessGetReport = (
    data: ReportsType.ReportOutletActivityResponseType
  ) => {
    setReportOutlet(data.payload);
  };

  const handleSuccessGetReportSummary = (
    data: ReportsType.ReportOutletSummaryResponseType
  ) => {
    setReportSummary(data.payload);
  };

  const handleChangeSearch = debounce((value: string) => {
    setValueSearch(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, 500);

  const handleChangeCompany = useCallback(
    (value: CompanyType.CompanyData | null) => {
      setSelectedCompany(value);
      setPagination(prev => ({ ...prev, offset: 0 }));
      setSelectedBrand([]);
    },
    []
  );

  const handleChangeBrand = (value: BrandType.BrandCompanyData[]) => {
    setSelectedBrand(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleChangeSorting = (data: TablesType.SortingState[]) => {
    const sortingMap: SortingMap = {
      menuOos: [SORT.MENU_ASC, SORT.MENU_DESC],
      variantOos: [SORT.VARIANT_ASC, SORT.VARIANT_DESC],
      gojekReceivedOrder: [SORT.GJK_RECEIVED_ASC, SORT.GJK_RECEIVED_DESC],
      grabReceivedOrder: [SORT.GRB_RECEIVED_ASC, SORT.GRB_RECEIVED_DESC],
      gojekCancelledOrder: [SORT.GJK_CANCELLED_ASC, SORT.GJK_CANCELLED_DESC],
      grabCancelledOrder: [SORT.GRB_CANCELLED_ASC, SORT.GRB_CANCELLED_DESC],
      gojekFailedOrder: [SORT.GJK_FAILED_ASC, SORT.GJK_FAILED_DESC],
      grabFailedOrder: [SORT.GRB_FAILED_ASC, SORT.GRB_FAILED_DESC],
      avgProcessing: [SORT.AVG_TIME_ASC, SORT.AVG_TIME_DESC]
    };

    const sortingKey = data[0].id;
    const descending = data[0].desc;

    const [ascendingSort, descendingSort] = sortingMap[sortingKey] || [
      SORT.MENU_ASC,
      SORT.MENU_DESC
    ];
    const selectedSort = descending ? descendingSort : ascendingSort;

    setValueSort(selectedSort);
  };

  const customHeader = useMemo(
    () => (
      <Box display="flex" flexWrap="wrap" gap={5} flex={1}>
        <TextField
          label="Search by Outlet Name"
          variant="outlined"
          id="search"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            onChange: e => handleChangeSearch(e.target.value)
          }}
          sx={{ minWidth: 200, flexGrow: 2 }}
        />
        <Autocomplete
          value={selectedCompany}
          sx={{ minWidth: 200, flexGrow: 1 }}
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
              label="Select Company"
              error={isEmpty(selectedCompany)}
            />
          )}
        />
        <Autocomplete
          multiple
          value={selectedBrand}
          sx={{ minWidth: 200, flexGrow: 1 }}
          options={listBrand}
          onChange={(_, value) => handleChangeBrand(value)}
          id="brand"
          getOptionLabel={option => option.brandName}
          isOptionEqualToValue={(option, value) =>
            option.brandId === value.brandId
          }
          renderInput={params => <TextField {...params} label="Select Brand" />}
        />
      </Box>
    ),
    [
      handleChangeCompany,
      listBrand,
      listCompany,
      selectedBrand,
      selectedCompany,
      handleChangeSearch
    ]
  );

  const defaultSorting: TablesType.SortingState[] = useMemo(
    () => [
      {
        id: 'menuOos',
        desc: true
      }
    ],
    []
  );

  //list of breadcrumbs
  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Home',
        key: '1'
      }
    ],
    []
  );

  const StyledTooltip = styled(({ className, ...props }: TooltipProps) => (
    <Tooltip {...props} classes={{ popper: className }} />
  ))(() => ({
    [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: helpers.setColorOpacity('#616161', 0.9),
      fontSize: 12,
      textAlign: 'center'
    }
  }));

  const redirectSuccessTransaction = useCallback(() => {
    router.push({
      pathname: '/home/report/transaction',
      query: {
        company: selectedCompany?.companyCode,
        brand: 'ALL',
        outlet: 'ALL',
        statuses: successStatus
      }
    });
  }, [router, selectedCompany?.companyCode]);

  const redirectCancelTransaction = useCallback(() => {
    router.push({
      pathname: '/home/report/transaction',
      query: {
        company: selectedCompany?.companyCode,
        brand: 'ALL',
        outlet: 'ALL',
        statuses: cancelStatus
      }
    });
  }, [router, selectedCompany?.companyCode]);

  const redirectFailedOrder = useCallback(() => {
    router.push({
      pathname: '/home/list-order',
      query: {
        company: selectedCompany?.companyCode,
        status: 'FAILED'
      }
    });
  }, [router, selectedCompany?.companyCode]);

  const renderReportSummary = useMemo(() => {
    //untuk warna perlu mengambil dari config theme color
    const reportSummaryData = [
      {
        Icon: <AutoGraph color="primary" sx={{ height: 24, width: 24 }} />,
        bgColorIcon: helpers.setColorOpacity(theme.palette.primary.main, 0.15),
        value: helpers.formatCurrency(reportSummary.totalGrossSales || 0, 'Rp'),
        caption: 'Total Gross Sales',
        tooltip:
          'Total Sales before discount, exclude cancelled & early cancelled',
        canAcccess: acl.hasRoleAccess(ACL_KEYS.VIEW_REPORT_TRANSACTION),
        onClick: redirectSuccessTransaction
      },
      {
        Icon: <ShoppingCart color="primary" sx={{ height: 24, width: 24 }} />,
        bgColorIcon: helpers.setColorOpacity(theme.palette.primary.main, 0.15),
        value: helpers.formatCurrency(reportSummary.totalOrder || 0),
        caption: 'Total Order',
        tooltip: 'Total All Order, exclude cancelled & early cancelled',
        canAcccess: acl.hasRoleAccess(ACL_KEYS.VIEW_REPORT_TRANSACTION),
        onClick: redirectSuccessTransaction
      },
      {
        Icon: <Money color="primary" sx={{ height: 24, width: 24 }} />,
        bgColorIcon: helpers.setColorOpacity(theme.palette.primary.main, 0.15),
        value: helpers.formatCurrency(reportSummary.totalNetSales || 0, 'Rp'),
        caption: 'Total Net Sales',
        tooltip:
          'Total Sales after discount, exclude cancelled & early cancelled',
        canAcccess: acl.hasRoleAccess(ACL_KEYS.VIEW_REPORT_TRANSACTION),
        onClick: redirectSuccessTransaction
      },
      {
        Icon: <NoFood color="error" sx={{ height: 24, width: 24 }} />,
        bgColorIcon: helpers.setColorOpacity(theme.palette.error.main, 0.15),
        value: helpers.formatCurrency(reportSummary.totalFailedOrder || 0),
        caption: 'Total Failed Order',
        tooltip: 'Total failed order on outlets',
        canAcccess: acl.hasRoleAccess(ACL_KEYS.VIEW_LIST_ORDER),
        onClick: redirectFailedOrder
      },
      {
        Icon: (
          <RemoveShoppingCart color="error" sx={{ height: 24, width: 24 }} />
        ),
        bgColorIcon: helpers.setColorOpacity(theme.palette.error.main, 0.15),
        value: helpers.formatCurrency(reportSummary.totalCancelledOrder || 0),
        caption: 'Total Cancelled Order',
        tooltip: 'Total cancelled & early cancelled order on outlets',
        canAcccess: acl.hasRoleAccess(ACL_KEYS.VIEW_REPORT_TRANSACTION),
        onClick: redirectCancelTransaction
      },
      {
        Icon: <Fastfood color="error" sx={{ height: 24, width: 24 }} />,
        bgColorIcon: helpers.setColorOpacity(theme.palette.error.main, 0.15),
        value: helpers.formatCurrency(reportSummary.totalOosMenu || 0),
        caption: 'Out of Stock Menu',
        tooltip: 'Total unavailable menu on outlets',
        canAcccess: acl.hasRoleAccess(ACL_KEYS.VIEW_OOS_MANAGEMENT),
        onClick: () => router.push('/home/oos-management')
      },
      {
        Icon: <Restaurant color="error" sx={{ height: 24, width: 24 }} />,
        bgColorIcon: helpers.setColorOpacity(theme.palette.error.main, 0.15),
        value: helpers.formatCurrency(reportSummary.totalOosVariant || 0),
        caption: 'Out of Stock Variant',
        tooltip: 'Total unavailable variant on outlets',
        canAcccess: acl.hasRoleAccess(ACL_KEYS.VIEW_OOS_MANAGEMENT),
        onClick: () => router.push('/home/oos-management')
      }
    ];

    return (
      <Grid container spacing={6} mb={6}>
        {reportSummaryData.map(e => (
          <Grid key={e.caption} item xs={12} sm={6} md={4} lg={3}>
            <Card
              sx={{
                px: 5,
                py: 3,
                gap: 4,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '100%',
                '&:hover': { cursor: e.canAcccess ? 'pointer' : 'default' }
              }}
              onClick={() => e.canAcccess && e.onClick()}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Box
                  sx={{
                    height: 40,
                    width: 40,
                    minWidth: 40,
                    bgcolor: e.bgColorIcon,
                    borderRadius: 1,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                  {e.Icon}
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                  }}>
                  <Typography variant="h6">{e.value}</Typography>
                  <Typography variant="caption">{e.caption}</Typography>
                </Box>
              </Box>
              <StyledTooltip title={e.tooltip}>
                <Info
                  sx={{
                    width: 18,
                    height: 18,
                    color: helpers.setColorOpacity('#4C4E64', 0.5)
                  }}
                />
              </StyledTooltip>
            </Card>
          </Grid>
        ))}
      </Grid>
    );
  }, [
    StyledTooltip,
    redirectCancelTransaction,
    redirectFailedOrder,
    redirectSuccessTransaction,
    reportSummary.totalCancelledOrder,
    reportSummary.totalFailedOrder,
    reportSummary.totalGrossSales,
    reportSummary.totalNetSales,
    reportSummary.totalOosMenu,
    reportSummary.totalOosVariant,
    reportSummary.totalOrder,
    router,
    theme.palette.error.main,
    theme.palette.primary.main
  ]);

  const renderHeaderTooltip = useCallback(
    (label: React.ReactNode, title: React.ReactNode) => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        {label}
        <StyledTooltip title={title}>
          <Info
            sx={{
              width: 18,
              height: 18,
              color: helpers.setColorOpacity('#4C4E64', 0.5)
            }}
          />
        </StyledTooltip>
      </Box>
    ),
    [StyledTooltip]
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        {renderReportSummary}
        <TableWrapper
          column={
            column(
              pagination.offset,
              renderHeaderTooltip
            ) as MRT_ColumnDef<any>[]
          }
          data={reportOutlet.data}
          viewCustomHeader
          customHeader={customHeader}
          enableSorting
          defaultSorting={defaultSorting}
          onChangeSorting={data => handleChangeSorting(data)}
          enablePagination
          totalData={reportOutlet.totalRecords}
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={data => setPagination(data)}
          isLoading={getReportQuery.isLoading}
          enablePinning
          pinningKey={['outletId', 'outletName']}
        />
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      customHeader,
      defaultSorting,
      getReportQuery.isLoading,
      pagination.limit,
      pagination.offset,
      renderHeaderTooltip,
      renderReportSummary,
      reportOutlet.data,
      reportOutlet.totalRecords
    ]
  );

  return renderMain;
};

export default HomePage;
