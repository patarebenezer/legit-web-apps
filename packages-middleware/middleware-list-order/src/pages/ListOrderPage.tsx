import {
  TemplateLayout,
  TableWrapper,
  ModalDetailOrder
} from '@middleware/components';
import {
  CompanyType,
  OrdersType,
  OutletType,
  TablesType,
  ORDER_STATUS
} from '@middleware/types';
import {
  Autocomplete,
  Box,
  Button,
  InputAdornment,
  TextField
} from '@mui/material';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { MQ, middlewareImpl } from '@middleware/apis';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import column from 'src/column/column';
import { MRT_ColumnDef } from 'material-react-table';
import { Refresh, Search } from '@mui/icons-material';
import {
  DateRange,
  DateRangePicker,
  LocalizationProvider
} from '@mui/x-date-pickers-pro';
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import { ACL_KEYS, acl, notification } from '@middleware/utils';
import { debounce, isEmpty } from 'lodash';
import { useRouter } from 'next/router';

interface CommonSelectProps {
  value: string;
  label: string;
}

const listAggregator: CommonSelectProps[] = [
  {
    value: 'GRB',
    label: 'GRAB'
  },
  {
    value: 'GJK',
    label: 'GOJEK'
  },
  {
    value: 'SHP',
    label: 'SHOPEE'
  },
  {
    value: 'CTR',
    label: 'CATERING'
  },
  {
    value: 'FD',
    label: 'FOOMA DELIVERY'
  },
  {
    value: 'FT',
    label: 'FOOMA TAKEAWAY'
  }
];

const ListOrderPage = () => {
  const router = useRouter();
  const { outletId, channel, status, company } = router.query;
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_LIST_ORDER);

  //useState
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [listCompany, setListCompany] = useState<CompanyType.CompanyData[]>([]);
  const [listOutlet, setListOutlet] = useState<OutletType.OutletData[]>([]);
  const [listOrder, setListOrder] =
    useState<OrdersType.InquireListOrderPayload>({
      listOrder: [],
      totalRecords: 0,
      totalRecordsFiltered: 0
    });
  const [selectedCompany, setSelectedCompany] =
    useState<CompanyType.CompanyData | null>(null);
  const [selectedOutlet, setSelectedOutlet] =
    useState<OutletType.OutletData | null>(null);
  const [valueSearch, setValueSearch] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [selectedAggregator, setSelectedAggregator] =
    useState<CommonSelectProps | null>(null);
  const [valueDate, setValueDate] = useState<DateRange<Dayjs | null>>([
    dayjs(),
    dayjs()
  ]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string>('');
  const [orderDetailData, setOrderDetailData] =
    useState<OrdersType.OrderDetailData | null>(null);
  const [isFirstMount, setIsFirstMount] = useState<boolean>(true);
  const [selectedPushOrder, setSelectedPushOrder] = useState<string>('');

  //query
  const enableGetListOrder =
    !isEmpty(valueDate[0]) &&
    !isEmpty(valueDate[1]) &&
    valueDate[0]?.format('YYYY-MM-DD [00:00:00]') !== 'Invalid Date' &&
    valueDate[1]?.format('YYYY-MM-DD [23:59:59]') !== 'Invalid Date' &&
    valueDate[0] <= valueDate[1];

  const payloadListOutletQuery: OutletType.InquireListOutletParamsType = {
    companyCodes: selectedCompany?.companyCode
      ? [selectedCompany?.companyCode]
      : [],
    limit: 1000,
    offset: 0
  };

  const payloadListOrderQuery: OrdersType.InquireListOrderParamsType = {
    startDate: valueDate[0]?.format('YYYY-MM-DD [00:00:00]') || '',
    endDate: valueDate[1]?.format('YYYY-MM-DD [23:59:59]') || '',
    status: selectedStatus || '',
    companyCode: selectedCompany?.companyCode || '',
    outletId: selectedOutlet?.outletId || -99,
    agregator: selectedAggregator?.value || '',
    search: valueSearch,
    limit: pagination.limit,
    offset: pagination.offset
  };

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

  const getListOutletQueryOpt: UseQueryOptions<OutletType.InquireListOutletResponseType> =
    {
      queryFn: () => middlewareImpl.getListOutletApi(payloadListOutletQuery),
      queryKey: [MQ.INQUIRE_OUTLET_QUERY, payloadListOutletQuery],
      onSuccess: data => handleSuccessGetListOutlet(data),
      onError: error => handleErrorApi(error)
    };

  const getListOrderOpt: UseQueryOptions<OrdersType.InquireListOrderResponseType> =
    {
      queryFn: () => middlewareImpl.getListOrderApi(payloadListOrderQuery),
      queryKey: [MQ.INQUIRE_ORDER_QUERY, payloadListOrderQuery],
      onSuccess: data => handleSuccessGetListOrder(data),
      onError: error => handleErrorApi(error),
      enabled: enableGetListOrder,
      refetchInterval: 120000,
      refetchIntervalInBackground: true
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

  const pushOrderMutationOpt: UseMutationOptions<OrdersType.RegisterOrderResponseType> =
    {
      mutationFn: params => middlewareImpl.registerOrderApi(params as never),
      mutationKey: [MQ.REGISTER_ORDER_QUERY],
      onSuccess: data => handleSuccessPushOrder(data),
      onError: error => {
        setSelectedPushOrder('');
        handleErrorApi(error);
      }
    };

  useQuery<CompanyType.InquireCompanyResponseType>(getCompanyQueryOpt);

  useQuery<OutletType.InquireListOutletResponseType>(getListOutletQueryOpt);

  const getListOrderQuery =
    useQuery<OrdersType.InquireListOrderResponseType>(getListOrderOpt);

  useQuery<OrdersType.InquireOrderDetailResponseType>(getOrderDetailQueryOpt);

  const pushOrderMutation =
    useMutation<OrdersType.RegisterOrderResponseType>(pushOrderMutationOpt);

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

  const handleSuccessGetListOutlet = (
    data: OutletType.InquireListOutletResponseType
  ) => {
    setListOutlet(data.payload.listOutlet);
  };

  const handleSuccessGetListOrder = (
    data: OrdersType.InquireListOrderResponseType
  ) => {
    setListOrder(data.payload);
  };

  const handleSuccessGetOrderDetail = (
    data: OrdersType.InquireOrderDetailResponseType
  ) => {
    setOrderDetailData(data.payload);
  };

  const handleSuccessPushOrder = (
    data: OrdersType.RegisterOrderResponseType
  ) => {
    notification({
      type: 'success',
      text: data.message
    });
    getListOrderQuery.refetch();
    setSelectedPushOrder('');
  };

  const handleChangeDate = (value: DateRange<dayjs.Dayjs | null>) => {
    setValueDate(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleChangeSearch = debounce((value: string) => {
    setValueSearch(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, 500);

  const handleChangeStatus = (value: string | null) => {
    setSelectedStatus(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleChangeCompany = useCallback(
    (value: CompanyType.CompanyData | null) => {
      setSelectedCompany(value);
      setPagination(prev => ({ ...prev, offset: 0 }));
      if (selectedOutlet?.outletId) {
        setSelectedOutlet(null);
      }
    },
    [selectedOutlet?.outletId]
  );

  const handleChangeoutlet = (value: OutletType.OutletData | null) => {
    setSelectedOutlet(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleChangeAggregator = (value: CommonSelectProps | null) => {
    setSelectedAggregator(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleClickShowDetail = (orderId: string) => {
    setSelectedOrderId(orderId);
    setIsOpen(true);
  };

  const handlePushOrder = useCallback(
    (orderId: string) => {
      pushOrderMutation.mutate({ orderId } as never);
      setSelectedPushOrder(orderId);
    },
    [pushOrderMutation]
  );

  const handleCloseModal = () => {
    setIsOpen(false);
    setSelectedOrderId('');
    setOrderDetailData(null);
  };

  const listStatus = Object.values(ORDER_STATUS);

  useEffect(() => {
    if (
      outletId &&
      channel &&
      status &&
      isFirstMount &&
      !isEmpty(listOutlet) &&
      !isEmpty(listStatus)
    ) {
      setSelectedStatus(listStatus.find(e => e === status) || null);
      setSelectedOutlet(
        listOutlet.find(e => e.outletId === Number(outletId)) || null
      );
      setSelectedAggregator(
        listAggregator.find(e => e.value === channel) || null
      );
      setIsFirstMount(false);
    } else if (
      status &&
      company &&
      isFirstMount &&
      !isEmpty(listCompany) &&
      !isEmpty(listStatus)
    ) {
      setSelectedCompany(
        listCompany.find(e => e.companyCode === company) || null
      );
      setSelectedStatus(listStatus.find(e => e === status) || null);
      setIsFirstMount(false);
    }
  }, [
    channel,
    company,
    isFirstMount,
    listCompany,
    listOutlet,
    listStatus,
    outletId,
    status
  ]);

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'List Order',
        key: '1'
      }
    ],
    []
  );

  const customHeader = useMemo(
    () => (
      <Box
        display="flex"
        flexDirection="column"
        gap={5}
        flex={1}
        flexWrap="wrap">
        <Box display="flex" gap={5} flex={1} flexWrap="wrap">
          <Button
            variant="contained"
            onClick={() => getListOrderQuery.refetch()}>
            <Refresh />
          </Button>
          <Box sx={{ flex: 2 }}>
            <LocalizationProvider
              dateAdapter={AdapterDayjs}
              localeText={{ start: 'Start Date', end: 'End Date' }}>
              <DateRangePicker
                value={valueDate}
                inputFormat="DD/MM/YYYY"
                onChange={handleChangeDate}
                renderInput={(startProps: any, endProps: any) => (
                  <Box
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 5,
                      alignItems: 'center'
                    }}>
                    <TextField
                      sx={{ minWidth: 200, flex: 1 }}
                      {...startProps}
                    />
                    <Box sx={{ mx: 2 }}> to </Box>
                    <TextField sx={{ minWidth: 200, flex: 1 }} {...endProps} />
                  </Box>
                )}
              />
            </LocalizationProvider>
          </Box>
          <TextField
            label="Search by Order ID"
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
            sx={{ minWidth: 240, flex: 2 }}
          />
        </Box>
        <Box display="flex" gap={5} flex={1} flexWrap="wrap">
          <Autocomplete
            value={selectedStatus}
            sx={{ minWidth: 240, flex: 1 }}
            options={listStatus}
            onChange={(_, value) => handleChangeStatus(value)}
            id="status"
            getOptionLabel={option => option.replace(/_/g, ' ')}
            isOptionEqualToValue={(option, value) => option === value}
            renderInput={params => (
              <TextField {...params} label="Select Status" />
            )}
          />
          <Autocomplete
            value={selectedCompany}
            sx={{ minWidth: 240, flex: 1 }}
            options={listCompany}
            onChange={(_, value) => handleChangeCompany(value)}
            id="company"
            getOptionLabel={option => option.companyName}
            isOptionEqualToValue={(option, value) =>
              option.companyCode === value.companyCode
            }
            renderInput={params => (
              <TextField {...params} label="Select Company" />
            )}
          />
          <Autocomplete
            value={selectedOutlet}
            sx={{ minWidth: 240, flex: 1 }}
            options={listOutlet}
            onChange={(_, value) => handleChangeoutlet(value)}
            id="outlet"
            getOptionLabel={option =>
              `${option.outletName} - ${option.brandName}`
            }
            isOptionEqualToValue={(option, value) =>
              option.outletId === value.outletId
            }
            renderInput={params => (
              <TextField {...params} label="Select Outlet" />
            )}
          />
          <Autocomplete
            value={selectedAggregator}
            sx={{ minWidth: 240, flex: 1 }}
            options={listAggregator}
            onChange={(_, value) => handleChangeAggregator(value)}
            id="aggregator"
            getOptionLabel={option => option.label}
            isOptionEqualToValue={(option, value) =>
              option.value === value.value
            }
            renderInput={params => (
              <TextField {...params} label="Select Sales Mode" />
            )}
          />
        </Box>
      </Box>
    ),
    [
      getListOrderQuery,
      handleChangeCompany,
      handleChangeSearch,
      listCompany,
      listOutlet,
      listStatus,
      selectedAggregator,
      selectedCompany,
      selectedOutlet,
      selectedStatus,
      valueDate
    ]
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <TableWrapper
          column={
            column(
              pagination.offset,
              canManage,
              handleClickShowDetail,
              handlePushOrder,
              selectedPushOrder
            ) as MRT_ColumnDef<any>[]
          }
          data={listOrder.listOrder}
          viewCustomHeader
          customHeader={customHeader}
          enablePagination
          totalData={listOrder.totalRecords}
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={data => setPagination(data)}
          isLoading={getListOrderQuery.isLoading}
          enablePinning
          pinningKey={['orderId', 'outletName']}
        />
        <ModalDetailOrder
          isOpen={isOpen}
          onClose={handleCloseModal}
          data={orderDetailData}
        />
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      canManage,
      customHeader,
      getListOrderQuery.isLoading,
      handlePushOrder,
      isOpen,
      listOrder.listOrder,
      listOrder.totalRecords,
      orderDetailData,
      pagination.limit,
      pagination.offset,
      selectedPushOrder
    ]
  );

  return renderMain;
};

export default ListOrderPage;
