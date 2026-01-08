import { MQ, middlewareImpl } from '@middleware/apis';
import {
  ModalConfirmDelete,
  TableWrapper,
  TemplateLayout
} from '@middleware/components';
import { BrandType, OutletType, TablesType } from '@middleware/types';
import { ACL_KEYS, acl, notification } from '@middleware/utils';
import { Add, Search } from '@mui/icons-material';
import { Autocomplete, Box, InputAdornment, TextField } from '@mui/material';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { debounce } from 'lodash';
import { MRT_ColumnDef } from 'material-react-table';
import { useRouter } from 'next/router';
import React, { useCallback, useMemo, useState } from 'react';
import OutletColumn from 'src/columns/OutletColumn';

const AllBrand: BrandType.BrandData = {
  brandId: -99,
  brandName: 'All Brands'
};

const OutletPage = () => {
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_OUTLET_MANAGEMENT);
  const router = useRouter();

  // state
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [deletedOutletId, setDeletedOutletId] = useState<number>();
  const [valueSearch, setValueSearch] = useState<string>('');
  const [selectedBrand, setSelectedBrand] =
    useState<BrandType.BrandData>(AllBrand);
  const [listBrand, setListBrand] = useState<BrandType.BrandData[]>([]);
  const [outletData, setOutletData] =
    useState<OutletType.InquireListOutletPayload>({
      listOutlet: [],
      totalRecords: 0,
      totalRecordsFiltered: 0
    });
  const [openModal, setOpenModal] = useState<boolean>(false);

  // query
  const payloadGetOutlet: OutletType.InquireListOutletParamsType = {
    brandId: selectedBrand.brandId,
    outletName: valueSearch,
    ...pagination
  };

  const getBrandQueryOpt: UseQueryOptions<BrandType.InquireBrandResponseType> =
    {
      queryFn: () => middlewareImpl.getListBrandApi(),
      queryKey: [MQ.INQUIRE_BRAND_QUERY],
      onSuccess: data => setListBrand([AllBrand, ...data.payload.listBrand]),
      onError: error => handleErrorApi(error)
    };

  const getOutletQueryOpt: UseQueryOptions<OutletType.InquireListOutletResponseType> =
    {
      queryFn: () => middlewareImpl.getListOutletApi(payloadGetOutlet),
      queryKey: [MQ.INQUIRE_OUTLET_QUERY, payloadGetOutlet],
      onSuccess: data => setOutletData(data.payload),
      onError: error => handleErrorApi(error)
    };

  const deleteOutletQueryOpt: UseMutationOptions<void> = {
    mutationFn: params => middlewareImpl.deleteOutletApi(params as never),
    mutationKey: [MQ.DELETE_OUTLET_QUERY],
    onSuccess: () => handleSuccessDelete(),
    onError: error => handleErrorApi(error)
  };

  useQuery<BrandType.InquireBrandResponseType>(getBrandQueryOpt);
  const { refetch } =
    useQuery<OutletType.InquireListOutletResponseType>(getOutletQueryOpt);
  const deleteOutletMt = useMutation<void>(deleteOutletQueryOpt);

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

  const handleSuccessDelete = () => {
    notification({
      type: 'success',
      text: 'Successfully delete outlet'
    });
    refetch();
  };

  const handleChangeSearch = debounce((value: string) => {
    setValueSearch(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, 500);

  const handleChangeBrand = (value: BrandType.BrandData) => {
    setSelectedBrand(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  };

  const handleClickView = useCallback(
    (outletId: number) => {
      router.push(`/home/outlet-management/view/${outletId}`);
    },
    [router]
  );

  const handleClickEdit = useCallback(
    (outletId: number) => {
      router.push(`/home/outlet-management/edit/${outletId}`);
    },
    [router]
  );

  const handleClickDelete = useCallback((outletId: number) => {
    setDeletedOutletId(outletId);
    setOpenModal(true);
  }, []);

  const handleClickAdd = useCallback(() => {
    router.push('/home/outlet-management/add');
  }, [router]);

  const handleCloseModal = useCallback(() => {
    setOpenModal(false);
  }, []);

  const handleDeleteOutlet = useCallback(() => {
    setOpenModal(false);
    const payload: OutletType.DeleteOutletParamsType = {
      outletId: deletedOutletId || 0
    };
    deleteOutletMt.mutate(payload as never);
  }, [deletedOutletId, deleteOutletMt]);

  // render
  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Outlet Management',
        key: '1'
      }
    ],
    []
  );

  const customHeader = useMemo(
    () => (
      <Box display="flex" gap={5} flex={1} flexWrap="wrap">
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
          sx={theme => ({
            [theme.breakpoints.up('md')]: { width: 240 },
            [theme.breakpoints.down('md')]: { minWidth: 240, flex: 1 }
          })}
        />
        <Autocomplete
          disableClearable
          value={selectedBrand}
          sx={theme => ({
            [theme.breakpoints.up('md')]: { width: 240 },
            [theme.breakpoints.down('md')]: { minWidth: 240, flex: 1 }
          })}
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
    [listBrand, selectedBrand, handleChangeSearch]
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <TableWrapper
          column={
            OutletColumn(
              pagination.offset,
              canManage,
              handleClickView,
              handleClickEdit,
              handleClickDelete
            ) as MRT_ColumnDef<any>[]
          }
          data={outletData.listOutlet}
          totalData={outletData.totalRecords}
          enablePagination
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={setPagination}
          viewCustomHeader
          customHeader={customHeader}
          right={canManage}
          rightAction={{
            label: 'Add Outlet',
            startIcon: <Add />,
            variant: 'contained',
            onClick: handleClickAdd
          }}
        />
        <ModalConfirmDelete
          isOpen={openModal}
          onClose={handleCloseModal}
          onDelete={handleDeleteOutlet}
          label="Outlet"
        />
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      pagination.limit,
      pagination.offset,
      canManage,
      handleClickView,
      handleClickEdit,
      handleClickDelete,
      customHeader,
      handleClickAdd,
      outletData.listOutlet,
      outletData.totalRecords,
      openModal,
      handleCloseModal,
      handleDeleteOutlet
    ]
  );

  return renderMain;
};

export default OutletPage;
