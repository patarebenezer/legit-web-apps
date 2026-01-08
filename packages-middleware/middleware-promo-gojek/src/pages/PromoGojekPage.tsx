import { MQ, middlewareImpl } from '@middleware/apis';
import {
  ModalConfirmDelete,
  TableWrapper,
  TemplateLayout
} from '@middleware/components';
import { BrandType, GojekType, TablesType } from '@middleware/types';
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
import PromoGojekColumn from 'src/columns/PromoGojekColumn';

const AllBrand: BrandType.BrandData = {
  brandId: -99,
  brandName: 'All Brands'
};

const PromoGojekPage = () => {
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_GOFOOD_PROMO);
  const router = useRouter();

  // state
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [deletedPromoId, setDeletedPromoId] = useState<string>();
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [valueSearch, setValueSearch] = useState<string>('');
  const [selectedBrand, setSelectedBrand] =
    useState<BrandType.BrandData>(AllBrand);
  const [listBrand, setListBrand] = useState<BrandType.BrandData[]>([]);
  const [promoData, setPromoData] = useState<GojekType.ListPromoGojekPayload>({
    listPromo: [],
    totalRecords: 0,
    totalRecordsFiltered: 0
  });

  // query
  const payloadPromoGojek: GojekType.GetListPromoGojekParamsType = {
    brandId: selectedBrand.brandId,
    search: valueSearch,
    ...pagination
  };

  const getBrandQueryOpt: UseQueryOptions<BrandType.InquireBrandResponseType> =
    {
      queryFn: () => middlewareImpl.getListBrandApi(),
      queryKey: [MQ.INQUIRE_BRAND_QUERY],
      onSuccess: data => setListBrand([AllBrand, ...data.payload.listBrand]),
      onError: error => handleErrorApi(error)
    };

  const getPromoQueryOpt: UseQueryOptions<GojekType.GetListPromoGojekResponseType> =
    {
      queryFn: () => middlewareImpl.getListPromoGojekApi(payloadPromoGojek),
      queryKey: [MQ.INQUIRE_PROMO_GOJEK_QUERY, payloadPromoGojek],
      onSuccess: data => setPromoData(data.payload),
      onError: error => handleErrorApi(error)
    };

  const deletePromoOpt: UseMutationOptions<void> = {
    mutationFn: params => middlewareImpl.deletePromoGojekApi(params as never),
    mutationKey: [MQ.DELETE_PROMO_GOJEK_QUERY],
    onSuccess: () => handleSuccessDelete(),
    onError: error => handleErrorApi(error)
  };

  useQuery<BrandType.InquireBrandResponseType>(getBrandQueryOpt);
  const { refetch } =
    useQuery<GojekType.GetListPromoGojekResponseType>(getPromoQueryOpt);
  const deletePromoMt = useMutation<void>(deletePromoOpt);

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
      text: 'Successfully delete promo'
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
    (promoId: string) => {
      router.push(`/home/promo/gojek/view/${promoId}`);
    },
    [router]
  );

  const handleClickEdit = useCallback(
    (promoId: string) => {
      router.push(`/home/promo/gojek/edit/${promoId}`);
    },
    [router]
  );

  const handleClickDelete = useCallback((promoId: string) => {
    setDeletedPromoId(promoId);
    setOpenModal(true);
  }, []);

  const handleClickAdd = useCallback(() => {
    router.push('/home/promo/gojek/add');
  }, [router]);

  const handleCloseModal = useCallback(() => {
    setOpenModal(false);
  }, []);

  const handleDeletePromo = useCallback(() => {
    setOpenModal(false);
    const payload: GojekType.DeletePromoGojekParamsType = {
      promoId: deletedPromoId || ''
    };
    deletePromoMt.mutate(payload as never);
  }, [deletedPromoId, deletePromoMt]);

  // render
  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Promo',
        key: '1'
      },
      {
        label: 'GoFood',
        key: '2'
      }
    ],
    []
  );

  const customHeader = useMemo(
    () => (
      <Box display="flex" gap={5} flex={1} flexWrap="wrap">
        <TextField
          label="Search by Promo Name"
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
    [handleChangeSearch, listBrand, selectedBrand]
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <TableWrapper
          column={
            PromoGojekColumn(
              pagination.offset,
              canManage,
              handleClickView,
              handleClickEdit,
              handleClickDelete
            ) as MRT_ColumnDef<any>[]
          }
          data={promoData.listPromo}
          totalData={promoData.totalRecords}
          enablePagination
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={setPagination}
          viewCustomHeader
          customHeader={customHeader}
          right={canManage}
          rightAction={{
            label: 'Add Promo',
            startIcon: <Add />,
            variant: 'contained',
            onClick: handleClickAdd
          }}
        />
        <ModalConfirmDelete
          isOpen={openModal}
          onClose={handleCloseModal}
          onDelete={handleDeletePromo}
          label="Promo"
        />
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      pagination.offset,
      pagination.limit,
      canManage,
      handleClickView,
      handleClickEdit,
      handleClickDelete,
      promoData.listPromo,
      promoData.totalRecords,
      customHeader,
      handleClickAdd,
      openModal,
      handleCloseModal,
      handleDeletePromo
    ]
  );

  return renderMain;
};

export default PromoGojekPage;
