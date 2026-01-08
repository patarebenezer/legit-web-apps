import { MQ, middlewareImpl } from '@middleware/apis';
import {
  ModalConfirmAction,
  TableWrapper,
  TemplateLayout
} from '@middleware/components';
import { ModalsType, QDSSettingType, TablesType } from '@middleware/types';
import { ACL_KEYS, acl, notification } from '@middleware/utils';
import { Add, Search } from '@mui/icons-material';
import { Box, InputAdornment, TextField } from '@mui/material';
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
import QDSColumn from 'src/columns/QDSColumn';
import ModalMultipleOutlet from 'src/modals/ModalMultipleOutlet';

const QDSPage = () => {
  const router = useRouter();
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_QDS);

  // state
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [valueSearch, setValueSearch] = useState<string>('');
  const [openModalOutlets, setOpenModalOutlets] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<string>('');
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false);

  // query
  const payloadBannerQDS: QDSSettingType.GetListBannerQDSParamsType = {
    bannerName: valueSearch,
    ...pagination
  };
  const bannerQDSQuery: UseQueryOptions<QDSSettingType.GetListBannerQDSResponseType> =
    {
      queryFn: () => middlewareImpl.getListBannerQDSApi(payloadBannerQDS),
      queryKey: [MQ.INQUIRE_BANNER_QDS_QUERY, payloadBannerQDS],
      onError: error => handleErrorApi(error)
    };

  const deleteBannerQueryOpt: UseMutationOptions<QDSSettingType.DeleteBannerQDSResponseType> =
    {
      mutationFn: params => middlewareImpl.deleteBannerQDSApi(params as never),
      mutationKey: [MQ.DELETE_BANNER_QDS_QUERY],
      onSuccess: () => handleSuccessDelete(),
      onError: error => handleErrorApi(error)
    };

  const bannerQDS =
    useQuery<QDSSettingType.GetListBannerQDSResponseType>(bannerQDSQuery);
  const deleteBannerMt =
    useMutation<QDSSettingType.DeleteBannerQDSResponseType>(
      deleteBannerQueryOpt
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

  const handleSuccessDelete = () => {
    notification({
      type: 'success',
      text: 'Successfully deleted the banner'
    });
    setSelectedId('');
    bannerQDS.refetch();
  };

  const handleChangeSearch = debounce((value: string) => {
    setValueSearch(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, 500);

  const handleClickAdd = useCallback(() => {
    router.push('/home/settings/qds/add');
  }, [router]);

  const handleClickView = useCallback(
    (id: string) => {
      router.push(`/home/settings/qds/view/${id}`);
    },
    [router]
  );

  const handleClickEdit = useCallback(
    (id: string) => {
      router.push(`/home/settings/qds/edit/${id}`);
    },
    [router]
  );

  const handleClickDelete = useCallback((id: string) => {
    setOpenModalDelete(true);
    setSelectedId(id);
  }, []);

  const handleClickMultipleOutlet = useCallback((id: string) => {
    setOpenModalOutlets(true);
    setSelectedId(id);
  }, []);

  const handleDeleteData = useCallback(() => {
    if (selectedId) {
      deleteBannerMt.mutate({ id: selectedId } as never);
      setOpenModalDelete(false);
    }
  }, [selectedId, deleteBannerMt]);

  // render
  const breadcrumbs = useMemo(
    () => [
      {
        label: 'Settings',
        key: '1'
      },
      {
        label: 'Queue Display Settings',
        key: '2'
      }
    ],
    []
  );

  const customHeader = useMemo(
    () => (
      <Box display="flex" gap={5} flex={1} flexWrap="wrap">
        <TextField
          label="Search by Banner Name"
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
            [theme.breakpoints.up('md')]: { width: 480 },
            [theme.breakpoints.down('md')]: { minWidth: 240, flex: 1 }
          })}
        />
      </Box>
    ),
    [handleChangeSearch]
  );

  const modals: ModalsType.ModalCustomProps = useMemo(
    () => ({
      title: 'Delete banner?',
      textInfo:
        'This will delete the banner, and it will not be shown from the selected start date',
      negativeText: 'Cancel',
      negativeColor: 'primary',
      negativeVariant: 'text',
      negativeAction: () => {
        setOpenModalDelete(false);
        setSelectedId('');
      },
      positiveText: 'Delete',
      positiveColor: 'error',
      positiveVariant: 'contained',
      positiveAction: () => handleDeleteData()
    }),
    [handleDeleteData]
  );

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <TableWrapper
          data={bannerQDS.data?.payload?.data || []}
          column={
            QDSColumn(
              pagination.offset,
              canManage,
              handleClickView,
              handleClickEdit,
              handleClickDelete,
              handleClickMultipleOutlet
            ) as MRT_ColumnDef<any>[]
          }
          enablePagination
          totalData={bannerQDS.data?.payload.totalRecords || 0}
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={setPagination}
          viewCustomHeader
          customHeader={customHeader}
          right={canManage}
          rightAction={{
            label: 'Add Banner',
            startIcon: <Add />,
            variant: 'contained',
            onClick: handleClickAdd
          }}
        />
        {openModalOutlets && (
          <ModalMultipleOutlet
            isOpen={openModalOutlets}
            onClose={() => {
              setOpenModalOutlets(false);
              setSelectedId('');
            }}
            id={selectedId}
          />
        )}
        {openModalDelete && (
          <ModalConfirmAction
            isOpen={openModalDelete}
            onClose={() => {
              setOpenModalDelete(false);
              setSelectedId('');
            }}
            {...modals}
          />
        )}
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      canManage,
      customHeader,
      handleClickAdd,
      handleClickView,
      handleClickEdit,
      handleClickDelete,
      handleClickMultipleOutlet,
      pagination.limit,
      pagination.offset,
      bannerQDS.data?.payload?.data,
      bannerQDS.data?.payload.totalRecords,
      openModalOutlets,
      selectedId,
      openModalDelete,
      modals
    ]
  );

  return renderMain;
};

export default QDSPage;
