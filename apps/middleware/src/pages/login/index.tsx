import React, { ReactNode, useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import BlankLayout from '@src/core/layouts/BlankLayout';
import LoginIlustration from '@src/core/layouts/LoginIlustration';
import {
  Button,
  CardContent,
  CircularProgress,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  TextField,
  Typography
} from '@mui/material';
import MuiCard, { CardProps } from '@mui/material/Card';
import Icon from '@core/components/Icon';
import themeConfig from '@src/configs/themeConfig';
import { UseMutationOptions, useMutation } from '@tanstack/react-query';
import { middlewareImpl, MQ } from '@middleware/apis';
import md5 from 'crypto-js/md5';
import { GripLogo } from '@middleware/assets';
import { useRouter } from 'next/router';
import { storage, STORAGE_KEYS } from '@middleware/utils';
import { UsersType } from '@middleware/types';
import { useForm } from 'react-hook-form';
import { isEmpty } from 'lodash';

const Card = styled(MuiCard)<CardProps>(({ theme }) => ({
  [theme.breakpoints.up('sm')]: { width: 450 }
}));

type LoginForm = {
  username: string;
  password: string;
};

const LoginPage = () => {
  const [secureTextEntry, setSecureTextEntry] = useState(true);
  const [errorLogin, setErrorLogin] = useState<string>('');

  const router = useRouter();

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginForm>({
    defaultValues: {
      username: '',
      password: ''
    }
  });

  const handleSuccessLogin = useCallback((data: UsersType.LoginResponseType) => {
    const userData = {
      username: data?.payload?.username,
      userFullName: data?.payload?.userFullName
    };
    storage.setStorage(STORAGE_KEYS.AUTH_TOKEN, data?.payload?.token);
    storage.setStorage(STORAGE_KEYS.ACL_MODULES, data?.payload?.listModuleAccess);
    storage.setStorage(STORAGE_KEYS.USER_DATA, userData);
    router.push('/home/dashboard');
  }, [router]);

  const handleErrorApi = (error: any) => {
    setErrorLogin(error?.response?.data?.message || error?.response?.data?.error_description || error?.message);
  };

  const loginMutationOpt: UseMutationOptions<unknown> = {
    mutationFn: payload => middlewareImpl.getLoginApi(payload as never),
    mutationKey: [MQ.MIDDLEWARE_LOGIN_QUERY],
    onSuccess: data => handleSuccessLogin(data as UsersType.LoginResponseType),
    onError: error => handleErrorApi(error)
  };

  const loginMutation = useMutation<unknown>(loginMutationOpt);

  const onSubmit = (data: LoginForm) => {
    setErrorLogin('');
    const payload: UsersType.LoginParamsType = {
      username: data.username,
      password: md5(data.password).toString()
    };

    loginMutation.mutate(payload as never);
  };

  return (
    <Box className='content-center'>
      <Card sx={{ zIndex: 1 }}>
        <CardContent sx={{ p: theme => `${theme.spacing(13, 7, 6.5)} !important` }}>
          <Box
            sx={{
              mb: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <GripLogo />
          </Box>
          <Box sx={{ mb: 6 }}>
            <Typography variant='h5' sx={{ mb: 1.5, fontWeight: 600, letterSpacing: '0.18px' }}>
              {`Welcome to ${themeConfig.templateName}! 👋🏻`}
            </Typography>
            <Typography variant='body2'>Please sign-in to your accounts and start the adventure</Typography>
          </Box>
          <FormHelperText sx={theme => ({ color: theme.palette.error.main, mb: 6 })}>
            {errorLogin}
          </FormHelperText>
          <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)}>
            <TextField
              autoFocus
              value={watch('username')}
              fullWidth
              id='email'
              label='Username'
              sx={{ mb: 4 }}
              {...register('username', {
                required: 'This is required'
              })}
              helperText={errors.username?.message}
              error={!isEmpty(errors.username?.message)}
            />
            <FormControl fullWidth>
              <InputLabel htmlFor='password' error={!isEmpty(errors.password?.message)}>Password</InputLabel>
              <OutlinedInput
                label='Password'
                value={watch('password')}
                id='password'
                type={secureTextEntry ? 'password' : 'text'}
                error={!isEmpty(errors.password?.type)}
                endAdornment={
                  <InputAdornment position='end'>
                    <IconButton
                      edge='end'
                      onClick={() => setSecureTextEntry(!secureTextEntry)}
                      aria-label='toggle password visibility'
                    >
                      <Icon icon={secureTextEntry ? 'mdi:eye-off-outline' : 'mdi:eye-outline'} />
                    </IconButton>
                  </InputAdornment>
                }
                {...register('password', {
                  required: 'This is required',
                  minLength: 4
                })}
              />
              <FormHelperText sx={theme => ({ color: theme.palette.error.main })}>
                {errors.password?.type === 'minLength' ? 'Password should consist of minimum 4 characters' : errors.password?.message}
              </FormHelperText>
            </FormControl>
            <Button
              fullWidth
              size='large'
              type='submit'
              variant='contained'
              disabled={loginMutation.isLoading}
              sx={{ mb: 7, mt: 5 }}
            >
              {loginMutation.isLoading ? <CircularProgress disableShrink size={25} /> : 'Login'}
            </Button>
          </form>
        </CardContent>
      </Card>
      <LoginIlustration />
    </Box>
  );
};

LoginPage.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>;

LoginPage.guestGuard = true;

export default LoginPage;
