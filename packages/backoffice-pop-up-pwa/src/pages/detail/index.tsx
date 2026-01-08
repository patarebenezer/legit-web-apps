import { useMemo, useState, useCallback, useEffect, useContext } from 'react'
import {
  Box,
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Autocomplete,
  Typography,
  Breadcrumbs,
  Link,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  LinearProgress
} from '@mui/material'
import { get, isEmpty } from 'lodash'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { IPropsPopUpPWA } from 'src/types'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { Dropzone, ModalBrand, ModalOutlet } from 'src/components'
import { useGetDetailPopUp, useGetListBrand, useGetListOutlet, useUpdatePopUp } from 'src/hook'
import columns from './column'
import columnsOutlet from './columnOutlet'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import moment from 'moment'

const BreadCrumbs = () => (
  <Breadcrumbs separator='›' aria-label='breadcrumb'>
    <Link underline='hover' color='inherit' href='/en'>
      Home
    </Link>
    <Link underline='hover' color='inherit' href='/en'>
      Pop Up PWA
    </Link>
    <Link underline='hover' color='inherit' href='/en/pop-up-pwa'>
      List Pop Up PWA
    </Link>
    <Typography color='text.primary'>Edit Pop Up PWA</Typography>
  </Breadcrumbs>
)

type IProps = {
  id: string
  status: string
}

export function EditPopUpPWA(props: IProps) {
  const { id, status: statusPWA } = props
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const { data: listBrand } = useGetListBrand()
  const {
    register,
    setValue,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<IPropsPopUpPWA>({})
  const { data: detailPopUpPWA, refetch } = useGetDetailPopUp({ id })
  const mutation = useUpdatePopUp({ id })
  const watchValue = watch()

  //STATE
  const [linkImage, setLinkImage] = useState<any>(null)
  const [openModalBrand, setOpenModalBrand] = useState<boolean>(false)
  const [openModalOutlet, setOpenModalOutlet] = useState<boolean>(false)
  const [paramsBrand, setParamsBrand] = useState<any>()
  const [statusPopUp, setStatusPopUp] = useState<string>('')
  const [onFirstMount, setOnFirstMount] = useState<boolean>(true)
  const { data: listOutlets } = useGetListOutlet({ brandIds: paramsBrand ? paramsBrand : null })
  const toggleModalBrand = useCallback(() => {
    setOpenModalBrand(!openModalBrand)
  }, [openModalBrand])
  const toggleModalOutlet = useCallback(() => {
    setOpenModalOutlet(!openModalOutlet)
  }, [openModalOutlet])

  useEffect(() => {
    if (
      !isEmpty(detailPopUpPWA?.data?.data) &&
      !isEmpty(listBrand?.data) &&
      !isEmpty(listOutlets?.data) &&
      onFirstMount
    ) {
      setValue('popUpTitle', detailPopUpPWA?.data?.data?.popUpTitle)
      setValue('validFrom', detailPopUpPWA?.data?.data?.validFrom)
      setValue('validTo', detailPopUpPWA?.data?.data?.validTo)
      setValue(
        'brands',
        detailPopUpPWA?.data?.data?.brandIds?.length === 0
          ? listBrand?.data?.map(({ brandId, brandName }: { brandId: number; brandName: string }) => ({
              brandId,
              brandName
            }))
          : (
              listBrand?.data?.filter(
                (e: any) => detailPopUpPWA?.data?.data?.brandIds?.find((f: any) => e?.brandId === f)
              ) ?? []
            ).map(({ brandId, brandName }: { brandId: number; brandName: string }) => ({ brandId, brandName }))
      )
      if (paramsBrand === detailPopUpPWA?.data?.data?.brandIds && onFirstMount) {
        setValue(
          'outlets',
          detailPopUpPWA?.data?.data?.outletIds?.length === 0
            ? listOutlets?.data
            : listOutlets?.data?.filter((outlet: any) => detailPopUpPWA?.data?.data?.outletIds?.includes(outlet?.id)) ??
                null
        )
        setOnFirstMount(false)
      }
      setValue('status', detailPopUpPWA?.data?.data?.status)
      setLinkImage(detailPopUpPWA?.data?.data?.imageUrl ?? null)
      setStatusPopUp(detailPopUpPWA?.data?.data?.status)
      setParamsBrand(detailPopUpPWA?.data?.data?.brandIds)
    }
  }, [setValue, detailPopUpPWA?.data, listBrand?.data, listOutlets?.data, onFirstMount, paramsBrand])

  const onSubmit = useCallback(
    (val: IPropsPopUpPWA) => {
      if (!linkImage) {
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Image required'
          })
        )
      }
      mutation.mutate(
        {
          ...val,
          brands: val?.brands?.length === listBrand?.totalData ? [] : val?.brands,
          outlets: val?.outlets?.length === listOutlets?.data?.length ? [] : val?.outlets,
          status:
            statusPopUp === 'ACTIVE'
              ? 'ACTIVE'
              : statusPopUp === 'ACTIVE' && statusPWA === 'DRAFT'
              ? 'ACTIVE'
              : statusPopUp,
          validFrom: val?.validFrom ? moment(val?.validFrom).format('YYYY-MM-DD HH:mm') : null,
          validTo: val?.validTo ? moment(val?.validTo).format('YYYY-MM-DD HH:mm') : null,
          imageUrl: typeof linkImage === 'string' ? linkImage : linkImage?.data?.data?.link ?? null
        },
        {
          onSuccess(data: any) {
            if (data) {
              router.push(`/pop-up-pwa`)
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Update Pop Up PWA'
                })
              )
            }
          },
          onError(err: any) {
            console.log('<<err', err)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.message ?? 'Error Submit'
              })
            )
          }
        }
      )
    },
    [
      mutation,
      listBrand?.totalData,
      listOutlets?.data?.length,
      statusPopUp,
      statusPWA,
      linkImage,
      router,
      refetch,
      dispatch
    ]
  )

  const RenderForm = useMemo(() => {
    if (isEmpty(detailPopUpPWA?.data?.data) && isEmpty(listBrand?.data)) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <BreadCrumbs />
        <form onSubmit={handleSubmit(onSubmit)}>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='Edit Pop Up PWA' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Pop Up Title'
                    fullWidth
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    placeholder='Enter Pop Up Title'
                    {...register('popUpTitle', {
                      required: 'This is required'
                    })}
                    InputLabelProps={{ shrink: true }}
                    color='error'
                    error={get(errors, 'popUpTitle.message', '') === '' ? false : true}
                    helperText={get(errors, 'popUpTitle.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    {...register('validFrom', {
                      required: 'This is required.'
                    })}
                    id='date'
                    label='Period Start'
                    type='datetime-local'
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    size='small'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='error'
                    error={get(errors, 'validFrom.message', '') === '' ? false : true}
                    helperText={get(errors, 'validFrom.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    {...register('validTo', {
                      required: 'This is required.'
                    })}
                    id='date'
                    label='Period End'
                    type='datetime-local'
                    size='small'
                    fullWidth
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='error'
                    error={get(errors, 'validTo.message', '') === '' ? false : true}
                    helperText={get(errors, 'validTo.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Upload Image</Typography>
                  <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    id='brand'
                    multiple
                    size='small'
                    value={watchValue?.brands || []}
                    options={watchValue?.brands || []}
                    onChange={(_, value) => {
                      setValue('brands', value)
                      setParamsBrand(value?.map(item => item?.brandId))
                      setValue('outlets', null)
                    }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    getOptionLabel={option => option?.brandName}
                    isOptionEqualToValue={(option, value) => option?.brandId === value?.brandId}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Brand'
                        required={isEmpty(watchValue?.brands)}
                        helperText={`${errors.brands?.message ?? ''}`}
                        color='error'
                        onClick={toggleModalBrand}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    id='outlet'
                    multiple
                    limitTags={3}
                    size='small'
                    value={watchValue?.outlets || []}
                    options={watchValue?.outlets || []}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    onChange={(_, value) => setValue('outlets', value)}
                    getOptionLabel={option => option?.outletName}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Outlet'
                        required={isEmpty(watchValue?.outlets)}
                        helperText={`${errors.outlets?.message ?? ''}`}
                        color='error'
                        onClick={toggleModalOutlet}
                      />
                    )}
                  />
                </Grid>
                {statusPWA !== 'DRAFT' && (
                  <Grid item xs={12}>
                    <Typography variant='body2'>Status</Typography>
                    <FormControl fullWidth required>
                      <RadioGroup
                        sx={{ paddingLeft: 3 }}
                        aria-labelledby='demo-controlled-radio-buttons-group'
                        name='controlled-radio-buttons-group'
                        row
                        defaultValue={statusPWA}
                        onChange={(e: any) => {
                          e.target.value === 'ACTIVE' ? setStatusPopUp('ACTIVE') : setStatusPopUp('INACTIVE')
                        }}
                      >
                        <FormControlLabel
                          value='ACTIVE'
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={<Radio size='small' />}
                          label='Active'
                        />
                        <FormControlLabel
                          value='INACTIVE'
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          control={<Radio size='small' />}
                          label='Inactive'
                        />
                      </RadioGroup>
                    </FormControl>
                  </Grid>
                )}
              </Grid>
            </CardContent>
            <CardContent
              sx={{
                pl: 5,
                display: 'flex',
                justifyContent: 'space-between',
                gap: 3
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 3
                }}
              >
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Button
                    size='medium'
                    variant='contained'
                    disabled={mutation?.isLoading}
                    type='submit'
                    onClick={() => statusPWA === 'DRAFT' && setStatusPopUp('ACTIVE')}
                  >
                    Save Changes
                  </Button>
                )}
                <Button
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  disabled={mutation?.isLoading}
                  onClick={() => {
                    router.push(`/pop-up-pwa`)
                  }}
                >
                  Cancel
                </Button>
              </Box>
              {statusPWA === 'DRAFT' && ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                <Button
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  type='submit'
                  disabled={mutation?.isLoading}
                  onClick={() => setStatusPopUp('DRAFT')}
                >
                  Save As Draft
                </Button>
              )}
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    detailPopUpPWA?.data?.data,
    listBrand?.data,
    handleSubmit,
    onSubmit,
    ability,
    router,
    register,
    errors,
    linkImage,
    watchValue?.brands,
    watchValue?.outlets,
    statusPWA,
    mutation?.isLoading,
    setValue,
    toggleModalBrand,
    toggleModalOutlet
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderForm}
        <ModalBrand
          openModal={openModalBrand}
          toggle={toggleModalBrand}
          column={columns()}
          data={listBrand?.data}
          dataSelected={watchValue?.brands}
          onSelectData={data => {
            setValue('brands', data)
            setParamsBrand(data?.map(item => item?.brandId))
            setValue('outlets', null)
          }}
        />
        <ModalOutlet
          openModal={openModalOutlet}
          toggle={toggleModalOutlet}
          column={columnsOutlet()}
          data={listOutlets?.data}
          dataSelected={watchValue?.outlets}
          onSelectData={data => {
            setValue('outlets', data)
          }}
        />
      </>
    )
  }, [
    RenderForm,
    listBrand?.data,
    listOutlets?.data,
    openModalBrand,
    openModalOutlet,
    setValue,
    toggleModalBrand,
    toggleModalOutlet,
    watchValue?.brands,
    watchValue?.outlets
  ])
  return RenderMain
}

export default EditPopUpPWA
