import { MQ, middlewareImpl } from '@middleware/apis';
import { TableWrapper, TemplateLayout } from '@middleware/components';
import { RolesType, TablesType } from '@middleware/types';
import { ACL_KEYS, acl, notification } from '@middleware/utils';
import { Add, Search } from '@mui/icons-material';
import { Box, InputAdornment, TextField } from '@mui/material';
import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { debounce } from 'lodash';
import { MRT_ColumnDef } from 'material-react-table';
import { useRouter } from 'next/router';
import React, { useCallback, useMemo, useState } from 'react';
import column from 'src/column/column';

const RolePage = () => {
  const router = useRouter();
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_ROLE);

  // UseState
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [valueSearch, setValueSearch] = useState<string>('');
  const [roles, setRoles] = useState<RolesType.InquireRolesPayload>({
    data: [],
    totalRecords: 0,
    totalRecordsFiltered: 0
  });

  // Query
  const payloadGetListRole: RolesType.InquireRolesParamsType = {
    q: valueSearch,
    limit: pagination.limit,
    offset: pagination.offset,
    orderBy: 'createdDatetime:desc'
  };

  const getListRoleQueryOpt: UseQueryOptions<RolesType.InquireRolesResponseType> =
    {
      queryFn: () => middlewareImpl.getListRoleApi(payloadGetListRole),
      queryKey: [MQ.INQUIRE_ROLES_QUERY, payloadGetListRole],
      onSuccess: data => handleSuccessGetListRole(data),
      onError: error => handleErrorApi(error)
    };

  const getListRoleQuery =
    useQuery<RolesType.InquireRolesResponseType>(getListRoleQueryOpt);

  // Handle
  const handleErrorApi = (error: any) => {
    notification({
      type: 'error',
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error_description ||
        error?.message
    });
  };

  const handleSuccessGetListRole = (
    data: RolesType.InquireRolesResponseType
  ) => {
    setRoles(data.payload);
  };

  const handleClickEdit = useCallback(
    (id: string) => {
      router.push(`/home/user-management/role/edit/${id}`);
    },
    [router]
  );

  const handleChangeSearch = debounce((value: string) => {
    setValueSearch(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, 500);

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'User Management',
        key: '1'
      },
      {
        label: 'Roles',
        key: '2'
      }
    ],
    []
  );

  const customHeader = useMemo(() => {
    return (
      <Box display="flex" gap={5} flex={1}>
        <TextField
          label="Search by role name"
          variant="outlined"
          id="search"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            )
          }}
          onChange={e => handleChangeSearch(e.target.value)}
          fullWidth
          sx={theme => ({
            [theme.breakpoints.up('md')]: { width: 480 },
            [theme.breakpoints.down('md')]: { minWidth: 240, flex: 1 }
          })}
        />
      </Box>
    );
  }, [handleChangeSearch]);

  const renderMain = useMemo(() => {
    return (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <TableWrapper
          data={roles.data}
          column={
            column(
              pagination.offset,
              canManage,
              handleClickEdit
            ) as MRT_ColumnDef<any>[]
          }
          viewCustomHeader
          customHeader={customHeader}
          right={canManage}
          rightAction={{
            label: 'New Role',
            startIcon: <Add />,
            onClick: () => {
              router.push('/home/user-management/role/add');
            }
          }}
          enablePagination
          totalData={roles.totalRecords}
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={value => setPagination(value)}
          isLoading={getListRoleQuery.isLoading}
        />
      </TemplateLayout>
    );
  }, [
    breadcrumbs,
    canManage,
    customHeader,
    getListRoleQuery.isLoading,
    handleClickEdit,
    pagination.limit,
    pagination.offset,
    roles.data,
    roles.totalRecords,
    router
  ]);

  return renderMain;
};

export default RolePage;
