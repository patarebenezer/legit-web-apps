import { MQ, middlewareImpl } from '@middleware/apis';
import {
  TableWrapper,
  TemplateLayout,
  ModalConfirmDelete
} from '@middleware/components';
import { RolesType, TablesType, UsersType } from '@middleware/types';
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
import column from 'src/column/column';

const UserPage = () => {
  const router = useRouter();
  const canManage = acl.hasRoleAccess(ACL_KEYS.MANAGE_USER);

  //state
  const [pagination, setPagination] = useState<TablesType.PaginationType>({
    limit: 10,
    offset: 0
  });
  const [valueSearch, setValueSearch] = useState<string>('');
  const [users, setUsers] = useState<UsersType.InquireListUserPayload>({
    data: [],
    totalRecords: 0,
    totalRecordsFiltered: 0
  });
  const [listRoles, setListRoles] = useState<RolesType.RoleData[]>([]);
  const [selectedRole, setSelectedRole] = useState<RolesType.RoleData | null>(
    null
  );
  const [showModal, setShowModal] = useState<boolean>(false);
  const [userId, setUserId] = useState<number>(0);

  //query
  const payloadListUser: UsersType.InquireListUserParamsType = {
    q: valueSearch,
    limit: pagination.limit,
    offset: pagination.offset,
    orderBy: 'createdDatetime:desc',
    roleId: selectedRole?.id || undefined
  };

  const payloadGetListRole: RolesType.InquireRolesParamsType = {
    q: '',
    limit: 500,
    offset: 0,
    orderBy: 'createdDatetime:desc'
  };

  const getListUserOpt: UseQueryOptions<UsersType.InquireListUserResponseType> =
    {
      queryFn: () => middlewareImpl.getListUserApi(payloadListUser),
      queryKey: [MQ.INQUIRE_USERS_QUERY, payloadListUser],
      onSuccess: data => handleSuccesGetListUser(data),
      onError: error => handleErrorApi(error)
    };

  const getListRoleQueryOpt: UseQueryOptions<RolesType.InquireRolesResponseType> =
    {
      queryFn: () => middlewareImpl.getListRoleApi(payloadGetListRole),
      queryKey: [MQ.INQUIRE_ROLES_QUERY, payloadGetListRole],
      onSuccess: data => handleSuccessGetListRole(data),
      onError: error => handleErrorApi(error)
    };

  const deleteUserOpt: UseMutationOptions<UsersType.DeleteUserResponseType> = {
    mutationFn: () => middlewareImpl.deleteUserApi({ id: userId }),
    mutationKey: [MQ.DELETE_USER_QUERY],
    onSuccess: () => handleSuccessDelete(),
    onError: error => handleErrorApi(error)
  };

  const getListUserQuery =
    useQuery<UsersType.InquireListUserResponseType>(getListUserOpt);

  useQuery<RolesType.InquireRolesResponseType>(getListRoleQueryOpt);

  const deleteUserMt =
    useMutation<UsersType.DeleteUserResponseType>(deleteUserOpt);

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

  const handleSuccesGetListUser = (
    data: UsersType.InquireListUserResponseType
  ) => {
    setUsers(data.payload);
  };

  const handleSuccessGetListRole = (
    data: RolesType.InquireRolesResponseType
  ) => {
    setListRoles(data.payload.data);
  };

  const handleSuccessDelete = () => {
    notification({
      type: 'success',
      text: 'SUCCESS'
    });
    setUserId(0);
    getListUserQuery.refetch();
  };

  const handleChangeRole = useCallback((value: RolesType.RoleData | null) => {
    setSelectedRole(value);
    setPagination(prev => ({ ...prev, offset: 0 }));
  }, []);

  const handleClickEdit = useCallback(
    (data: UsersType.UserBackofficeData) => {
      router.push(`/home/user-management/user/edit/${data.id}`);
    },
    [router]
  );

  const handleClikDelete = useCallback((data: UsersType.UserBackofficeData) => {
    setShowModal(true);
    setUserId(data.id);
  }, []);

  const handleDelete = useCallback(() => {
    if (userId) {
      deleteUserMt.mutate();
    }
    setShowModal(false);
  }, [deleteUserMt, userId]);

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
        label: 'Users',
        key: '2'
      }
    ],
    []
  );

  const customHeader = useMemo(() => {
    return (
      <Box display="flex" gap={5} flex={1} flexWrap="wrap">
        <TextField
          label="Search by username"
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
          sx={theme => ({
            [theme.breakpoints.up('md')]: { width: 240 },
            [theme.breakpoints.down('md')]: { minWidth: 240, flex: 1 }
          })}
        />
        <Autocomplete
          value={selectedRole}
          options={listRoles}
          onChange={(_, value) => handleChangeRole(value)}
          id="role"
          getOptionLabel={option => option.name}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          renderInput={params => <TextField {...params} label="Select Role" />}
          sx={theme => ({
            [theme.breakpoints.up('md')]: { width: 240 },
            [theme.breakpoints.down('md')]: { minWidth: 240, flex: 1 }
          })}
        />
      </Box>
    );
  }, [selectedRole, listRoles, handleChangeSearch, handleChangeRole]);

  const renderMain = useMemo(() => {
    return (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <TableWrapper
          data={users.data || []}
          column={
            column(
              pagination.offset,
              canManage,
              handleClickEdit,
              handleClikDelete
            ) as MRT_ColumnDef<any>[]
          }
          viewCustomHeader
          customHeader={customHeader}
          right={canManage}
          rightAction={{
            label: 'Add User',
            startIcon: <Add />,
            onClick: () => {
              router.push('/home/user-management/user/add');
            }
          }}
          enablePagination
          totalData={users.totalRecords}
          limit={pagination.limit}
          offset={pagination.offset}
          onChangePagination={data => setPagination(data)}
        />
        <ModalConfirmDelete
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onDelete={handleDelete}
          label="User"
        />
      </TemplateLayout>
    );
  }, [
    breadcrumbs,
    canManage,
    customHeader,
    handleClickEdit,
    handleClikDelete,
    handleDelete,
    pagination.limit,
    pagination.offset,
    router,
    showModal,
    users.data,
    users.totalRecords
  ]);

  return renderMain;
};

export default UserPage;
