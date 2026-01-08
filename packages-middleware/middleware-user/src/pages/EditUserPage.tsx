import { MQ, middlewareImpl } from '@middleware/apis';
import { TemplateLayout } from '@middleware/components';
import {
  CompanyType,
  OutletType,
  RolesType,
  UsersType
} from '@middleware/types';
import { notification } from '@middleware/utils';
import {
  Autocomplete,
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  TextField
} from '@mui/material';
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery
} from '@tanstack/react-query';
import { MD5 } from 'crypto-js';
import { isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';

type UserForm = {
  userBackofficeId: number;
  username: string;
  fullName: string;
  roleData: RolesType.RoleData | null;
  role: string;
  email: string;
  password: string;
  confirmPassword: string;
  companies: CompanyType.CompanyData[];
  outlets: OutletType.OutletData[];
  outlet: string;
};

const selectAll: OutletType.OutletData = {
  outletId: -99,
  outletCode: 'ALL',
  outletName: 'All Outlet',
  brandName: ''
};

const EditUserPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [listRoles, setListRoles] = useState<RolesType.RoleData[]>([]);
  const [listCompany, setListCompany] = useState<CompanyType.CompanyData[]>([]);
  const [listOutlet, setListOutlet] = useState<OutletType.OutletData[]>([]);
  const [onFirstMount, setOnFirstMount] = useState<boolean>(true);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    getValues,
    reset,
    formState: { errors }
  } = useForm<UserForm>({
    defaultValues: {
      userBackofficeId: -99,
      username: '',
      fullName: '',
      roleData: null,
      role: '',
      email: '',
      password: '',
      confirmPassword: '',
      companies: [],
      outlets: [],
      outlet: ''
    }
  });

  const watchValue = watch();

  //query
  const payloadGetListRole: RolesType.InquireRolesParamsType = {
    q: '',
    limit: 500,
    offset: 0,
    orderBy: 'createdDatetime:desc'
  };

  const payloadListOutletQuery: OutletType.InquireListOutletParamsType = {
    companyCodes: watchValue.companies.map(e => e.companyCode),
    limit: 1000,
    offset: 0
  };

  const payloadUserDetail: UsersType.InquireUserDetailParamsType = {
    id: Number(id)
  };

  const getListRoleQueryOpt: UseQueryOptions<RolesType.InquireRolesResponseType> =
    {
      queryFn: () => middlewareImpl.getListRoleApi(payloadGetListRole),
      queryKey: [MQ.INQUIRE_ROLES_QUERY, payloadGetListRole],
      onSuccess: data => handleSuccessGetListRole(data),
      onError: error => handleErrorApi(error)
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

  const getUserDetailOpt: UseQueryOptions<UsersType.InquireUserDetailResponseType> =
    {
      queryFn: () => middlewareImpl.getUserDetailApi(payloadUserDetail),
      queryKey: [MQ.INQUIRE_USER_DETAIL_QUERY, payloadUserDetail],
      onError: error => handleErrorApi(error),
      cacheTime: 0,
      enabled: !isEmpty(id)
    };

  const updateUserOpt: UseMutationOptions<UsersType.UpdateUserResponseType> = {
    mutationFn: param => middlewareImpl.updateUserApi(param as never),
    mutationKey: [MQ.UPDATE_USER_QUERY],
    onSuccess: () => handleSuccessUpdateUser(),
    onError: error => handleErrorApi(error)
  };

  useQuery<RolesType.InquireRolesResponseType>(getListRoleQueryOpt);

  useQuery<CompanyType.InquireCompanyResponseType>(getCompanyQueryOpt);

  useQuery<OutletType.InquireListOutletResponseType>(getListOutletQueryOpt);

  const userDetail =
    useQuery<UsersType.InquireUserDetailResponseType>(getUserDetailOpt);

  const updateUserMt =
    useMutation<UsersType.UpdateUserResponseType>(updateUserOpt);

  useEffect(() => {
    if (
      onFirstMount &&
      !isEmpty(userDetail?.data?.payload) &&
      !isEmpty(listCompany) &&
      !isEmpty(listOutlet) &&
      !isEmpty(listRoles)
    ) {
      const data = userDetail?.data?.payload;
      setOnFirstMount(false);
      reset({
        userBackofficeId: data?.id,
        username: data?.username,
        fullName: data?.userFullName,
        role: data?.roleId,
        roleData: listRoles.find(e => e.id === data?.roleId) || null,
        email: data?.email,
        password: '',
        confirmPassword: '',
        companies: listCompany.filter(
          e => data?.companyCodes.some(code => code === e.companyCode)
        ),
        outlets: listOutlet.filter(
          e => data?.outlets?.some(i => i.id === e.outletId)
        )
      });
    }
  }, [
    onFirstMount,
    userDetail?.data?.payload,
    listCompany,
    listOutlet,
    reset,
    listRoles
  ]);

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

  const handleSuccessGetListRole = (
    data: RolesType.InquireRolesResponseType
  ) => {
    setListRoles(data.payload.data);
  };

  const handleSuccessGetCompany = (
    data: CompanyType.InquireCompanyResponseType
  ) => {
    setListCompany(data.payload);
  };

  const handleSuccessGetListOutlet = (
    data: OutletType.InquireListOutletResponseType
  ) => {
    const newList = [selectAll, ...data.payload.listOutlet];
    setListOutlet(newList);

    if (!isEmpty(getValues('outlets'))) {
      const selected = getValues('outlets');
      const filtered = selected.filter(e =>
        newList.some(item => item.outletId === e.outletId)
      );
      setValue('outlets', filtered);
    }
  };

  const handleSuccessUpdateUser = () => {
    notification({
      type: 'success',
      text: 'SUCCESS'
    });
    router.push('/home/user-management/user');
  };

  const handleChangeOutlet = useCallback(
    (value: OutletType.OutletData[]) => {
      if (value.some(e => e.outletName === 'All Outlet')) {
        setValue('outlets', [selectAll]);
      } else {
        setValue('outlets', value);
      }
    },
    [setValue]
  );

  const onSubmit = useCallback(
    (data: UserForm) => {
      const originalList = listOutlet.filter(
        e => e.outletName !== 'All Outlet'
      );
      let listOutletId: number[] = [];
      if (data.outlets.some(e => e.outletName === 'All Outlet')) {
        listOutletId = originalList.map(e => e.outletId);
      } else {
        listOutletId = data.outlets.map(e => e.outletId);
      }

      const payload: UsersType.UpdateUserParamsType = {
        id: data.userBackofficeId,
        username: data.username,
        userFullName: data.fullName,
        backofficeRoleId: data.roleData?.id || '',
        email: data.email,
        listOutletId
      };

      if (data.password) {
        payload.password = MD5(data.password).toString();
      }

      updateUserMt.mutate(payload as never);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [listOutlet]
  );

  const breadcrumbs = useMemo(
    () => [
      {
        label: 'User Management',
        key: '1'
      },
      {
        label: 'Users',
        key: '2',
        href: '/home/user-management/user'
      },
      {
        label: 'Edit User',
        key: '3'
      }
    ],
    []
  );

  const renderMain = useMemo(() => {
    return (
      <TemplateLayout breadcrumbs={breadcrumbs}>
        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
          <Card>
            <CardContent>
              <Grid container spacing={5} columns={2}>
                <Grid item xs={2} sm={1}>
                  <TextField
                    label="Username *"
                    variant="outlined"
                    id="username"
                    fullWidth
                    {...register('username', {
                      required: 'Please insert username'
                    })}
                    value={watchValue.username}
                    error={!isEmpty(errors.username?.message)}
                    helperText={errors.username?.message}
                  />
                </Grid>
                <Grid item xs={2} sm={1}>
                  <TextField
                    label="Full Name *"
                    variant="outlined"
                    id="fullName"
                    fullWidth
                    {...register('fullName', {
                      required: 'Please insert full name'
                    })}
                    value={watchValue.fullName}
                    error={!isEmpty(errors.fullName?.message)}
                    helperText={errors.fullName?.message}
                  />
                </Grid>
                <Grid item xs={2} sm={1}>
                  <Autocomplete
                    fullWidth
                    options={listRoles}
                    value={watchValue.roleData}
                    onChange={(_, value) => setValue('roleData', value)}
                    id="role"
                    getOptionLabel={option => option.name}
                    isOptionEqualToValue={(option, value) =>
                      option.id === value.id
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        label="Select Role *"
                        {...register('role', {
                          required: 'Please select role'
                        })}
                        error={
                          !isEmpty(errors.role?.message) &&
                          isEmpty(watchValue.roleData)
                        }
                        helperText={
                          errors.role?.message && isEmpty(watchValue.roleData)
                            ? errors.role?.message
                            : ''
                        }
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={2} sm={1}>
                  <TextField
                    label="Email Address *"
                    variant="outlined"
                    id="email"
                    autoComplete="off"
                    fullWidth
                    {...register('email', {
                      required: 'Please insert email address',
                      pattern: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g
                    })}
                    value={watchValue.email}
                    error={!isEmpty(errors.email?.type)}
                    helperText={
                      errors.email?.type === 'pattern'
                        ? 'Please insert valid email address'
                        : errors.email?.message
                    }
                  />
                </Grid>
                <Grid item xs={2} sm={1}>
                  <TextField
                    label="Password"
                    variant="outlined"
                    id="password"
                    autoComplete="new-password"
                    fullWidth
                    {...register('password', {
                      minLength: 4
                    })}
                    value={watchValue.password}
                    error={!isEmpty(errors.password?.type)}
                    helperText={
                      errors.password?.type === 'minLength'
                        ? 'Password should be more than 4 characters'
                        : errors.password?.message
                    }
                    type="password"
                  />
                </Grid>
                <Grid item xs={2} sm={1}>
                  <TextField
                    label="Confirm Password"
                    variant="outlined"
                    id="confirmPassword"
                    fullWidth
                    {...register('confirmPassword', {
                      required:
                        !isEmpty(watchValue.password) &&
                        'Please confirm password',
                      validate: value => value === getValues('password')
                    })}
                    value={watchValue.confirmPassword}
                    error={!isEmpty(errors.confirmPassword?.type)}
                    helperText={
                      errors.confirmPassword?.type === 'validate'
                        ? "Password doesn't match"
                        : errors.confirmPassword?.message
                    }
                    type="password"
                  />
                </Grid>
                <Grid item xs={2} sm={1}>
                  <Autocomplete
                    fullWidth
                    multiple
                    options={listCompany}
                    id="companies"
                    value={watchValue.companies}
                    onChange={(_, value) => setValue('companies', value)}
                    getOptionLabel={option => option.companyName}
                    isOptionEqualToValue={(option, value) =>
                      option.companyCode === value.companyCode
                    }
                    renderInput={params => (
                      <TextField {...params} label="Select Company" />
                    )}
                  />
                </Grid>
                <Grid item xs={2} sm={1}>
                  <Autocomplete
                    fullWidth
                    multiple
                    limitTags={2}
                    options={listOutlet}
                    id="outlets"
                    value={watchValue.outlets}
                    onChange={(_, value) => handleChangeOutlet(value)}
                    getOptionLabel={option =>
                      option.outletName === 'All Outlet'
                        ? option.outletName
                        : `${option.outletName} - ${option.brandName}`
                    }
                    isOptionEqualToValue={(option, value) =>
                      option.outletId === value.outletId
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        label="Select Outlet *"
                        {...register('outlet', {
                          validate: () => !isEmpty(watchValue.outlets)
                        })}
                        error={
                          !isEmpty(errors.outlet?.type) &&
                          isEmpty(watchValue.outlets)
                        }
                        helperText={
                          errors.outlet?.type === 'validate' &&
                          isEmpty(watchValue.outlets)
                            ? 'Please select at least 1 Outlet'
                            : ''
                        }
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </CardContent>
            <CardActions
              sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
              <Button
                variant="outlined"
                onClick={() => router.push('/home/user-management/user')}>
                Cancel
              </Button>
              <Button type="submit" variant="contained">
                Submit
              </Button>
            </CardActions>
          </Card>
        </form>
      </TemplateLayout>
    );
  }, [
    breadcrumbs,
    errors.confirmPassword?.message,
    errors.confirmPassword?.type,
    errors.email?.message,
    errors.email?.type,
    errors.fullName?.message,
    errors.outlet?.type,
    errors.password?.message,
    errors.password?.type,
    errors.role?.message,
    errors.username?.message,
    getValues,
    handleChangeOutlet,
    handleSubmit,
    listCompany,
    listOutlet,
    listRoles,
    onSubmit,
    register,
    router,
    setValue,
    watchValue.companies,
    watchValue.confirmPassword,
    watchValue.email,
    watchValue.fullName,
    watchValue.outlets,
    watchValue.password,
    watchValue.roleData,
    watchValue.username
  ]);

  return renderMain;
};

export default EditUserPage;
