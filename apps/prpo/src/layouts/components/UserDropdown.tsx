// ** React Imports
import { useState, SyntheticEvent, Fragment } from 'react'

// ** Next Import
import { useRouter } from 'next/router'
import { CoreAuthActions } from '@prpo/auth'
// ** MUI Imports
import Box from '@mui/material/Box'
import Menu from '@mui/material/Menu'
import Badge from '@mui/material/Badge'
import Avatar from '@mui/material/Avatar'
import Divider from '@mui/material/Divider'
import MenuItem from '@mui/material/MenuItem'
import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'

import { useForm, Controller } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

// ** Icons Imports
import LogoutVariant from 'mdi-material-ui/LogoutVariant'
import { KeyOutlined, Visibility, VisibilityOff } from '@mui/icons-material'

// ** Context
import { useAuth } from '@hooks/useAuth'

// ** Type Imports
import { Settings } from '@core/context/settingsContext'
import { useAppDispatch, useAppSelector } from '@hooks/useStore'
import {
  Autocomplete,
  Button,
  Dialog,
  DialogContent,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  TextField
} from '@mui/material'
import useChangePassword from '@core/hooks/useChangePassword'
import { Download } from 'mdi-material-ui'

interface Props {
  settings: Settings
}

// ** Styled Components
const BadgeContentSpan = styled('span')(({ theme }) => ({
  width: 8,
  height: 8,
  borderRadius: '50%',
  backgroundColor: theme.palette.success.main,
  boxShadow: `0 0 0 2px ${theme.palette.background.paper}`
}))

const schema = yup.object().shape({
  user_old_password: yup.string().required('Current Password is a required field'),
  user_new_password: yup.string().required('New Password is a required field'),
  user_confirm_password: yup
    .string()
    .required('Confirm Password is a required field')
    .oneOf([yup.ref('user_new_password')], 'Passwords do not match')
})

interface FormData {
  user_old_password: string
  user_new_password: string
  user_confirm_password?: string
}

const UserDropdown = (props: Props) => {
  // ** Props
  const { settings } = props
  const dispatch = useAppDispatch()
  const mutationChangePassword = useChangePassword()
  const authRedux = useAppSelector((state: any) => state.auth?.userData)

  // ** States
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const [modalChangeWhse, setModalChangeWhse] = useState<boolean>(false)
  const [modalChangePassword, setModalChangesPassword] = useState<boolean>(false)
  const [whseCode, setWhseCode] = useState<string>('')
  const [changeSite, setChangeSite] = useState<boolean>(false)
  const [siteCode, setSiteCode] = useState<string>('')

  // ** Hooks
  const router = useRouter()

  const { logout } = useAuth()

  // ** Vars
  const { direction } = settings

  const [showPassword, setShowPassword] = useState(false)
  const handleClickShowPassword = () => setShowPassword(show => !show)
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
  }

  const handleDropdownOpen = (event: SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const {
    control,
    setError,
    handleSubmit,
    setValue,
    clearErrors,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      user_new_password: '',
      user_old_password: '',
      user_confirm_password: ''
    },
    mode: 'onBlur',
    resolver: yupResolver(schema)
  })

  const handleDropdownClose = (url?: string) => {
    if (url) {
      router.push(url)
    }
    setAnchorEl(null)
  }

  const styles = {
    py: 2,
    px: 4,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    color: 'text.primary',
    textDecoration: 'none',
    '& svg': {
      fontSize: '1.375rem',
      color: 'text.secondary'
    }
  }

  const handleLogout = () => {
    logout()
    dispatch(CoreAuthActions.authLogout({}))
    handleDropdownClose()
  }

  const submitChange = () => {
    const siteName = listSiteName?.find((o: any) => o.site_code === siteCode)?.site_name

    const payload = {
      default_site_code: siteCode != '' ? siteCode : authRedux?.user_whse?.default_site_code,
      default_site_name: siteCode != '' ? siteName : authRedux?.user_whse?.default_site_name,
      default_whse_code: whseCode != '' ? whseCode : authRedux?.user_whse?.default_whse_code,
      whse_list: authRedux?.user_whse?.whse_list
    }
    dispatch(CoreAuthActions.authSetWhse(payload))
    router.push('/')
    setModalChangeWhse(false)
    handleDropdownClose()
  }

  const onSubmit = (params: FormData) => {
    try {
      // console.log('params', params)
      const payload = {
        ...params,
        user_name: authRedux?.user_name
      }
      mutationChangePassword.mutate(
        {
          ...payload
        },
        {
          onSuccess(data: any) {
            if (data) {
              logout()
              setModalChangesPassword(false)
              dispatch(CoreAuthActions.authLogout({}))
            }
          },
          onError(data: any, err: any) {
            // console.log(err)
            // dispatch(
            //   Utils.utilActions.UtilsShowAlert({
            //     type: 'error',
            //     msg: ''
            //   })
            // )
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }

  let listSiteCode: string[] = []
  let listSiteName: any = []
  let listWhseCode: string[] = []
  authRedux?.user_whse?.whse_list?.map((e: any) => {
    if (e.site_code === (siteCode != '' ? siteCode : authRedux?.user_whse?.default_site_code)) {
      listWhseCode.push(e.whse_code)
    }

    if (!listSiteCode.includes(e.site_code)) {
      listSiteCode.push(e.site_code)
      listSiteName.push(e)
    }
  })

  const watchState = watch()

  return (
    <Fragment>
      <Typography
        variant='body1'
        sx={{ fontWeight: 600, mr: 3, cursor: 'pointer', fontSize: 16 }}
        onClick={() => setModalChangeWhse(true)}
      >
        {authRedux?.user_name} | {authRedux?.user_whse?.default_site_name}{' '}
        {authRedux?.user_role !== 'R004' &&
          authRedux?.user_role !== 'R005' &&
          authRedux?.user_role !== 'R006' &&
          `| ${authRedux?.user_whse?.default_whse_code}`}
      </Typography>
      <Badge
        overlap='circular'
        onClick={handleDropdownOpen}
        sx={{ ml: 2, cursor: 'pointer' }}
        badgeContent={<BadgeContentSpan />}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
      >
        <Avatar
          alt='John Doe'
          onClick={handleDropdownOpen}
          sx={{ width: 40, height: 40 }}
          src='/images/avatars/1.png'
        />
      </Badge>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => handleDropdownClose()}
        sx={{ '& .MuiMenu-paper': { width: 230, marginTop: 4 } }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: direction === 'ltr' ? 'right' : 'left'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: direction === 'ltr' ? 'right' : 'left'
        }}
      >
        <Box sx={{ pt: 2, pb: 3, px: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Badge
              overlap='circular'
              badgeContent={<BadgeContentSpan />}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right'
              }}
            >
              <Avatar alt='John Doe' src='/images/avatars/1.png' sx={{ width: '2.5rem', height: '2.5rem' }} />
            </Badge>
            <Box
              sx={{
                display: 'flex',
                marginLeft: 3,
                alignItems: 'flex-start',
                flexDirection: 'column'
              }}
            >
              <Typography sx={{ fontWeight: 600, textTransform: 'capitalize' }}>{authRedux?.user_fullname}</Typography>
              <Typography
                variant='body2'
                sx={{ fontSize: '0.75rem', color: 'text.disabled', textTransform: 'capitalize' }}
              >
                {authRedux?.user_name}
              </Typography>
            </Box>
          </Box>
        </Box>
        <Grid sx={{ textAlign: 'center' }}>
          <Button
            color='primary'
            onClick={() => setModalChangeWhse(true)}
            variant='outlined'
            size='small'
            sx={{ mb: 2, textAlign: 'right' }}
          >
            Change Site & Whse
          </Button>
        </Grid>
        <Divider sx={{ mt: 0, mb: 1 }} />
        <MenuItem sx={{ py: 2 }} onClick={() => setModalChangesPassword(true)}>
          <KeyOutlined
            sx={{
              marginRight: 2,
              fontSize: '1.375rem',
              color: 'text.secondary'
            }}
          />
          Change Password
        </MenuItem>
        {authRedux?.user_role === 'R007' ? (
          <>
            <Divider sx={{ mt: 0, mb: 1 }} />
            <MenuItem sx={{ py: 2 }}>
              <Download
                sx={{
                  marginRight: 2,
                  fontSize: '1.375rem',
                  color: 'text.secondary'
                }}
              />
              <Typography>
                <a
                  href='/guidance/SABRE Approval Guidance.pdf'
                  target='_blank'
                  style={{ textDecoration: 'none', color: '#626578' }}
                >
                  Approval Guidance
                </a>
              </Typography>
            </MenuItem>
          </>
        ) : null}
        <Divider sx={{ mt: 0, mb: 1 }} />
        <MenuItem sx={{ py: 2 }} onClick={handleLogout}>
          <LogoutVariant
            sx={{
              marginRight: 2,
              fontSize: '1.375rem',
              color: 'text.secondary'
            }}
          />
          Logout
        </MenuItem>
      </Menu>
      <Dialog open={modalChangeWhse} aria-labelledby='alert-dialog-slide-title' fullWidth>
        <Grid>
          <DialogContent sx={{ minHeight: '200px' }}>
            <Grid item xs={12} sx={{ textAlign: 'center' }}>
              <Typography variant='h6' sx={{ mb: 3 }}>
                Change Site & Warehouse
              </Typography>
            </Grid>
            <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center', gap: 3 }}>
              <Autocomplete
                sx={{ width: 250 }}
                disableClearable
                id='site_code'
                defaultValue={authRedux?.user_whse?.default_site_code}
                options={listSiteCode || []}
                onChange={(e: any, value: any) => {
                  const getListWhseCode = authRedux?.user_whse?.whse_list?.filter(
                    (e: any) => e?.site_code === value?.toString()
                  )[0]
                  setWhseCode(getListWhseCode?.whse_code)
                  setSiteCode(e.target.textContent)
                  setChangeSite(true)
                }}
                // onSelect={(e: any) => {
                //   setSiteCode(e.target.value)
                //   setChangeSite(true)
                // }}
                renderInput={params => (
                  <TextField
                    {...params}
                    className='form-control'
                    placeholder='Site Code'
                    size='small'
                    color='primary'
                    InputLabelProps={{ shrink: true }}
                    label='Site Code'
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 3 }}>
              <Autocomplete
                sx={{ width: 250 }}
                disableClearable
                id='whse_code'
                // defaultValue={authRedux?.user_whse?.default_whse_code}
                value={whseCode != '' ? whseCode : authRedux?.user_whse?.default_whse_code}
                options={listWhseCode || []}
                onChange={(e: any) => {
                  setWhseCode(e.target.textContent)
                  setChangeSite(false)
                }}
                // onSelect={(e: any) => {
                //   setWhseCode(e.target.value)
                //   setChangeSite(false)
                // }}
                renderInput={params => (
                  <TextField
                    {...params}
                    className='form-control'
                    placeholder='Warehouse'
                    size='small'
                    color='primary'
                    InputLabelProps={{ shrink: true }}
                    label='Warehouse'
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sx={{ display: 'flex', marginTop: 10, justifyContent: 'center', gap: 3 }}>
              <>
                <Button
                  type='button'
                  color='primary'
                  variant='contained'
                  disabled={whseCode === ''}
                  size='medium'
                  onClick={() => submitChange()}
                >
                  Submit
                </Button>
                <Button
                  type='button'
                  color='error'
                  variant='contained'
                  size='medium'
                  onClick={() => {
                    setModalChangeWhse(false)
                    setChangeSite(false)
                    handleDropdownClose()
                    setWhseCode('')
                    setSiteCode('')
                  }}
                >
                  Cancel
                </Button>
              </>
            </Grid>
          </DialogContent>
        </Grid>
      </Dialog>

      <Dialog open={modalChangePassword} aria-labelledby='alert-dialog-slide-title' fullWidth>
        <Grid>
          <DialogContent sx={{ minHeight: '200px' }}>
            <Grid item xs={12} sx={{ textAlign: 'center' }}>
              <Typography variant='h6' sx={{ mb: 6 }}>
                Change Password
              </Typography>
            </Grid>
            <Grid item xs={12} sx={{ textAlign: 'center' }}>
              <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)}>
                <FormControl sx={{ mb: 4, width: '300px' }}>
                  <Controller
                    name='user_old_password'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange, onBlur } }) => (
                      <>
                        <InputLabel htmlFor='outlined-adornment-password'>Current Password</InputLabel>
                        <OutlinedInput
                          id='outlined-adornment-password'
                          type={showPassword ? 'text' : 'password'}
                          value={value}
                          onBlur={onBlur}
                          onChange={onChange}
                          error={Boolean(errors.user_old_password)}
                          endAdornment={
                            <InputAdornment position='end'>
                              <IconButton
                                aria-label='toggle password visibility'
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                                edge='end'
                              >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                            </InputAdornment>
                          }
                          label='Current Password'
                        />
                      </>
                    )}
                  />
                  {errors.user_old_password && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.user_old_password.message}</FormHelperText>
                  )}
                </FormControl>
                <FormControl sx={{ mb: 4, width: '300px' }}>
                  <Controller
                    name='user_new_password'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange, onBlur } }) => (
                      <>
                        <InputLabel htmlFor='outlined-adornment-password'>New Password</InputLabel>
                        <OutlinedInput
                          id='outlined-adornment-password'
                          type={showPassword ? 'text' : 'password'}
                          value={value}
                          onBlur={onBlur}
                          onChange={onChange}
                          error={Boolean(errors.user_new_password)}
                          endAdornment={
                            <InputAdornment position='end'>
                              <IconButton
                                aria-label='toggle password visibility'
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                                edge='end'
                              >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                            </InputAdornment>
                          }
                          label='New Password'
                        />
                      </>
                    )}
                  />
                  {errors.user_new_password && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.user_new_password.message}</FormHelperText>
                  )}
                </FormControl>
                <FormControl sx={{ mb: 4, width: '300px' }}>
                  <Controller
                    name='user_confirm_password'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange, onBlur } }) => (
                      <>
                        <InputLabel htmlFor='outlined-adornment-password'>Password Confirmation</InputLabel>
                        <OutlinedInput
                          id='outlined-adornment-password'
                          type={showPassword ? 'text' : 'password'}
                          value={value}
                          onBlur={onBlur}
                          onChange={onChange}
                          error={Boolean(errors.user_confirm_password)}
                          endAdornment={
                            <InputAdornment position='end'>
                              <IconButton
                                aria-label='toggle password visibility'
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                                edge='end'
                              >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                            </InputAdornment>
                          }
                          label='Password Confirmation'
                        />
                      </>
                    )}
                  />
                  {errors.user_confirm_password && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.user_confirm_password.message}</FormHelperText>
                  )}
                </FormControl>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, justifyContent: 'center', mt: 5 }}>
                  <Button
                    size='large'
                    type='submit'
                    variant='contained'
                    disabled={watchState.user_confirm_password === ''}
                  >
                    Submit
                  </Button>
                  <Button
                    size='large'
                    type='button'
                    variant='contained'
                    color='error'
                    onClick={() => {
                      setValue('user_old_password', '')
                      setValue('user_new_password', '')
                      setValue('user_confirm_password', '')
                      setShowPassword(false)
                      clearErrors()
                      setModalChangesPassword(false)
                      handleDropdownClose()
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              </form>
            </Grid>
          </DialogContent>
        </Grid>
      </Dialog>
    </Fragment>
  )
}

export default UserDropdown
