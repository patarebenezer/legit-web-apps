import { TemplateLayout } from '@middleware/components';
import { ROLE_ACCESS_CODE, RolesType } from '@middleware/types';
import { notification } from '@middleware/utils';
import { ExpandMore } from '@mui/icons-material';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Card,
  Checkbox,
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
import { isEmpty } from 'lodash';
import React, { useCallback, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { MQ, middlewareImpl } from '@middleware/apis';
import { useRouter } from 'next/router';

type RoleForm = {
  roleName: string;
  roleId: string;
  selectedRole: { id: string; view: boolean; manage?: boolean }[];
  listRoleAccess: (RolesType.RoleAccessData | RolesType.RoleAccessDataGroup)[];
};

const EditRolePage = () => {
  const router = useRouter();
  const { id } = router.query;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    getValues,
    setError,
    clearErrors,
    formState: { errors },
    reset
  } = useForm<RoleForm>({
    defaultValues: {
      roleName: '',
      roleId: '',
      selectedRole: [],
      listRoleAccess: []
    }
  });

  const watchValue = watch();

  // query
  const payloadListRoleAccess: RolesType.InquireListRoleAccessParamsType = {
    q: '',
    limit: 100,
    offset: 0,
    orderBy: 'orderNumber:asc'
  };

  const payloadRoleDetail: RolesType.InquireRoleDetailParamsType = {
    id: id as string
  };

  const getListRoleAccessOpt: UseQueryOptions<RolesType.InquireListRoleAccessResponseType> =
    {
      queryFn: () => middlewareImpl.getListRoleAccessApi(payloadListRoleAccess),
      queryKey: [MQ.INQUIRE_ROLE_ACCESS_QUERY],
      onSuccess: data => handleSuccessGetListRoleAccess(data),
      onError: error => handleErrorApi(error)
    };

  const getRoleDetailOpt: UseQueryOptions<RolesType.InquireRoleDetailResponseType> =
    {
      queryFn: () => middlewareImpl.getRoleDetailApi(payloadRoleDetail),
      queryKey: [MQ.INQUIRE_ROLE_DETAIL_QUERY, payloadRoleDetail],
      onSuccess: data => handleSuccessGetRoleDetail(data),
      onError: error => handleErrorApi(error),
      enabled: !isEmpty(id) && !isEmpty(watchValue.listRoleAccess)
    };

  const updateRoleOpt: UseMutationOptions<RolesType.UpdateRoleResponseType> = {
    mutationFn: params => middlewareImpl.updateRoleApi(params as never),
    mutationKey: [MQ.UPDATE_ROLE_QUERY],
    onSuccess: () => handleSuccessUpdateRole(),
    onError: error => handleErrorApi(error)
  };

  useQuery<RolesType.InquireListRoleAccessResponseType>(getListRoleAccessOpt);

  useQuery<RolesType.InquireRoleDetailResponseType>(getRoleDetailOpt);

  const updateRoleMt =
    useMutation<RolesType.UpdateRoleResponseType>(updateRoleOpt);

  // handle
  const handleErrorApi = (error: any) => {
    if (
      error?.response?.data?.message ===
      `role with name \'${watchValue.roleName}\' already used`
    ) {
      setError('roleName', {
        type: 'duplicate',
        message: 'This role name already exists, please enter a different name.'
      });
    } else {
      notification({
        type: 'error',
        text:
          error?.response?.data?.message ||
          error?.response?.data?.error_description ||
          error?.message
      });
    }
  };

  const handleSuccessGetListRoleAccess = (
    data: RolesType.InquireListRoleAccessResponseType
  ) => {
    const list: { id: string; view: boolean; manage?: boolean }[] = [];
    data.payload.data.forEach(e => {
      if ('moduleAccesses' in e) {
        e.moduleAccesses.forEach(item => {
          list.push({
            id: item.id,
            view: false,
            manage: item.manageable ? false : undefined
          });
        });
      } else {
        list.push({
          id: e.id,
          view: e.code === ROLE_ACCESS_CODE.HOME,
          manage: e.manageable ? false : undefined
        });
      }
    });
    reset({
      ...getValues(),
      listRoleAccess: data.payload.data,
      selectedRole: list
    });
  };

  const handleSuccessGetRoleDetail = (
    data: RolesType.InquireRoleDetailResponseType
  ) => {
    reset({
      ...getValues(),
      roleId: data.payload.id,
      roleName: data.payload.name,
      selectedRole: data.payload.accessModules.map(e => ({
        id: e.id,
        view: e.view,
        manage: typeof e.manage === 'boolean' ? e.manage : undefined
      }))
    });
  };

  const handleSuccessUpdateRole = () => {
    notification({
      type: 'success',
      text: 'SUCCESS'
    });
    router.push('/home/user-management/role');
  };

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'User Management',
        key: '1'
      },
      {
        label: 'Roles',
        key: '2',
        href: '/home/user-management/role'
      },
      {
        label: 'Edit Role',
        key: '3'
      }
    ],
    []
  );

  const handleCheck = useCallback(
    (value: boolean, idRole: string, access: 'view' | 'manage') => {
      const existing = getValues().selectedRole;
      const findIndex = existing.findIndex(e => e.id === idRole);
      if (findIndex !== -1) {
        existing[findIndex][access] = value;
        if (
          !value &&
          access === 'view' &&
          typeof existing[findIndex].manage === 'boolean'
        ) {
          existing[findIndex].manage = value;
        }
      }
      setValue('selectedRole', existing);
    },
    [getValues, setValue]
  );

  const onSubmit = useCallback((data: RoleForm) => {
    const payload: RolesType.UpdateRoleParamsType = {
      id: data.roleId,
      name: data.roleName,
      accessModules: data.selectedRole
    };
    clearErrors('roleName');
    updateRoleMt.mutate(payload as never);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderList = useMemo(() => {
    return (
      <Box pt={4} mb={4}>
        <Grid
          pl={5}
          container
          spacing={4}
          sx={{
            borderBottom: 1,
            borderBottomColor: '#D6D6DB',
            bgcolor: '#F7F7F9'
          }}
          alignItems="center">
          <Grid item xs={8} fontWeight="bold" fontSize={14} py={4}>
            MODULE ACCESS
          </Grid>
          <Grid item xs={2} fontWeight="bold" fontSize={14} py={4}>
            VIEW
          </Grid>
          <Grid item xs={2} fontWeight="bold" fontSize={14} py={4}>
            MANAGE
          </Grid>
        </Grid>
        {watchValue.listRoleAccess.map(dataRole => {
          if ('moduleAccesses' in dataRole) {
            return (
              <Accordion key={dataRole.name} sx={{ boxShadow: 'none' }}>
                <AccordionSummary
                  expandIcon={<ExpandMore />}
                  sx={{ borderBottom: 1, borderBottomColor: '#D6D6DB' }}>
                  <Typography fontWeight="bold">{dataRole.name}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ boxShadow: 'none' }}>
                  {dataRole.moduleAccesses?.map(subDataRole => {
                    return (
                      <Grid
                        key={subDataRole.name}
                        container
                        spacing={4}
                        columns={36}
                        sx={{ borderBottom: 1, borderBottomColor: '#D6D6DB' }}
                        alignItems="center">
                        <Grid item xs={1} />
                        <Grid item xs={23}>
                          <Typography py={4}>{subDataRole.name}</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          {subDataRole.viewable && (
                            <Checkbox
                              checked={
                                watchValue.selectedRole.find(
                                  e => e.id === subDataRole.id
                                )?.view === true
                              }
                              onChange={e =>
                                handleCheck(
                                  e.target.checked,
                                  subDataRole.id,
                                  'view'
                                )
                              }
                            />
                          )}
                        </Grid>
                        <Grid item xs={6}>
                          {subDataRole.manageable && (
                            <Checkbox
                              checked={
                                watchValue.selectedRole.find(
                                  e => e.id === subDataRole.id
                                )?.manage === true
                              }
                              onChange={e =>
                                handleCheck(
                                  e.target.checked,
                                  subDataRole.id,
                                  'manage'
                                )
                              }
                              disabled={
                                !watchValue.selectedRole.find(
                                  e => e.id === subDataRole.id
                                )?.view
                              }
                            />
                          )}
                        </Grid>
                      </Grid>
                    );
                  })}
                </AccordionDetails>
              </Accordion>
            );
          }
          return (
            <Box key={dataRole.name} pl={5}>
              <Grid
                container
                spacing={4}
                sx={{ borderBottom: 1, borderBottomColor: '#D6D6DB' }}
                alignItems="center">
                <Grid item xs={8}>
                  <Typography fontWeight="bold" py={4}>
                    {dataRole.name}
                  </Typography>
                </Grid>
                <Grid item xs={2}>
                  {dataRole.viewable && (
                    <Checkbox
                      checked={
                        watchValue.selectedRole.find(e => e.id === dataRole.id)
                          ?.view === true
                      }
                      onChange={e =>
                        handleCheck(e.target.checked, dataRole.id, 'view')
                      }
                      disabled={dataRole.code === ROLE_ACCESS_CODE.HOME}
                    />
                  )}
                </Grid>
                <Grid item xs={2}>
                  {dataRole.manageable && (
                    <Checkbox
                      checked={
                        watchValue.selectedRole.find(e => e.id === dataRole.id)
                          ?.manage === true
                      }
                      onChange={e =>
                        handleCheck(e.target.checked, dataRole.id, 'manage')
                      }
                      disabled={
                        !watchValue.selectedRole.find(e => e.id === dataRole.id)
                          ?.view
                      }
                    />
                  )}
                </Grid>
              </Grid>
            </Box>
          );
        })}
      </Box>
    );
  }, [handleCheck, watchValue.listRoleAccess, watchValue.selectedRole]);

  const renderMain = useMemo(
    () => (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box display="flex" justifyContent="center">
            <Card sx={{ maxWidth: 720, flex: 1 }}>
              <Box sx={{ p: 5 }}>
                <TextField
                  label="Role name"
                  variant="outlined"
                  id="roleName"
                  fullWidth
                  {...register('roleName', {
                    required: 'Please insert role name'
                  })}
                  error={!isEmpty(errors.roleName?.message)}
                  helperText={errors.roleName?.message}
                  InputLabelProps={{ shrink: !isEmpty(watchValue.roleName) }}
                />
              </Box>
              {renderList}
              <Box display="flex" justifyContent="flex-end" p={3} gap={3}>
                <Button
                  onClick={() => router.push('/home/user-management/role')}>
                  Cancel
                </Button>
                <Button type="submit" variant="contained">
                  Submit
                </Button>
              </Box>
            </Card>
          </Box>
        </form>
      </TemplateLayout>
    ),
    [
      breadcrumbs,
      errors.roleName?.message,
      handleSubmit,
      onSubmit,
      register,
      renderList,
      router,
      watchValue.roleName
    ]
  );

  return renderMain;
};

export default EditRolePage;
