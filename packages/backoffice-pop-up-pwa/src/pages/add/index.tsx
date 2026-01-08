import { useMemo, useState, useCallback } from 'react'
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
  Link
} from '@mui/material'
import { get, isEmpty } from 'lodash'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { IPropsPopUpPWA } from 'src/types'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { Dropzone, ModalBrand, ModalOutlet } from 'src/components'
import { useAddPopUp, useGetListBrand, useGetListOutlet } from 'src/hook'
import columns from './column'
import columnsOutlet from './columnOutlet'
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
    <Typography color='text.primary'>Add Pop Up PWA</Typography>
  </Breadcrumbs>
)

export function AddPopUpPWA() {
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useAddPopUp()
  const { data: listBrand } = useGetListBrand()
  const {
    register,
    setValue,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<IPropsPopUpPWA>({})

  const watchValue = watch()

  //STATE
  const [linkImage, setLinkImage] = useState<any>(null)
  const [openModalBrand, setOpenModalBrand] = useState<boolean>(false)
  const [openModalOutlet, setOpenModalOutlet] = useState<boolean>(false)
  const [paramsBrand, setParamsBrand] = useState<any>()
  const [statusPopUp, setStatusPopUp] = useState<string>('')
  const { data: listOutlets } = useGetListOutlet({ brandIds: paramsBrand ? paramsBrand : null })
  const toggleModalBrand = useCallback(() => {
    setOpenModalBrand(!openModalBrand)
  }, [openModalBrand])
  const toggleModalOutlet = useCallback(() => {
    setOpenModalOutlet(!openModalOutlet)
  }, [openModalOutlet])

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
          status: statusPopUp,
          validFrom: val?.validFrom ? moment(val?.validFrom).format('YYYY-MM-DD HH:mm') : null,
          validTo: val?.validTo ? moment(val?.validTo).format('YYYY-MM-DD HH:mm') : null,
          imageUrl: linkImage?.data?.data?.link ?? null
        },
        {
          onSuccess(data: any) {
            if (data) {
              router.push(`/pop-up-pwa`)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Add Pop Up PWA'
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
    [mutation, statusPopUp, linkImage?.data?.data?.link, router, dispatch]
  )

  const RenderForm = useMemo(() => {
    return (
      <>
        <BreadCrumbs />
        <form onSubmit={handleSubmit(onSubmit)}>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='Add Pop Up PWA' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Pop Up Title'
                    fullWidth
                    placeholder='Enter Pop Up Title'
                    {...register('popUpTitle', {
                      required: 'This is required'
                    })}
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
                    limitTags={3}
                    size='small'
                    value={watchValue?.brands || []}
                    options={watchValue?.brands || []}
                    onChange={(_, value) => setValue('brands', value)}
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
                <Button
                  size='medium'
                  variant='contained'
                  disabled={mutation?.isLoading}
                  type='submit'
                  onClick={() => setStatusPopUp('ACTIVE')}
                >
                  Submit
                </Button>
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
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    register,
    errors,
    linkImage,
    watchValue?.brands,
    watchValue?.outlets,
    mutation?.isLoading,
    setValue,
    toggleModalBrand,
    toggleModalOutlet,
    router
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

export default AddPopUpPWA
