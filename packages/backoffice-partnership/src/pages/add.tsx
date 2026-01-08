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
import columns from './columnMember'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { IPropsPartnership } from 'src/types'
import * as Utils from '@backoffice/utils'
import MaterialReactTable from 'material-react-table'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { Dropzone, ModalUpload } from 'src/components'
import type { PaginationState } from '@tanstack/react-table'
import { useGetDropdownContent, useAddPartnership, useGetMemberFromFile } from 'src/hook'

const DEFAULT_VALUE = {
  partnerName: '',
  idUrl: '',
  descText: '',
  imageUrl: '',
  contentId: '',
  status: ''
}

const BreadCrumbs = () => (
  <Breadcrumbs separator='›' aria-label='breadcrumb'>
    <Link underline='hover' color='inherit' href='/en'>
      Home
    </Link>
    <Link underline='hover' color='inherit' href='/en'>
      Customer
    </Link>
    <Link underline='hover' color='inherit' href='/en/partnership'>
      Partnership
    </Link>
    <Typography color='text.primary'>Add Partnership</Typography>
  </Breadcrumbs>
)

export function AddPartnership() {
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useAddPartnership()
  const { data: dataDropdownContent } = useGetDropdownContent()
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm<IPropsPartnership>({
    defaultValues: DEFAULT_VALUE
  })

  //STATE
  const [linkDocument, setLinkDocument] = useState<any>(null)
  const [linkImage, setLinkImage] = useState<any>(null)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const {
    data: dataUpload,
    isError: isErrorUpload,
    isFetching: isFetchingUpload,
    isLoading: isLoadingUpload
  } = useGetMemberFromFile({
    globalFilter,
    pagination,
    urlId: linkDocument?.data?.data?.id ?? ''
  })

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const onSubmit = useCallback(
    (val: IPropsPartnership, status: string) => {
      try {
        mutation.mutate(
          {
            ...val,
            imageUrl: linkImage?.data?.data?.link ?? null,
            idUrl: linkDocument?.data?.data?.id ?? null,
            status
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push(`/partnership`)
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Partnership'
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
      } catch (error: any) {
        console.log('<<error', error)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: error?.response?.data?.message ?? 'Error Submit'
          })
        )
      }
    },
    [linkDocument?.data?.data?.id, dispatch, mutation, router, linkImage?.data?.data?.link]
  )

  const RenderForm = useMemo(() => {
    return (
      <>
        <BreadCrumbs />
        <form>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='Add Partnership' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Partnership Name'
                    fullWidth
                    placeholder='Enter Partnership Name'
                    {...register('partnerName', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'partnerName.message', '') === '' ? false : true}
                    helperText={get(errors, 'partnerName.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Content Partnership Name'
                    fullWidth
                    placeholder='Enter Content Partnership Name'
                    {...register('descText', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'descText.message', '') === '' ? false : true}
                    helperText={get(errors, 'descText.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Member List</Typography>
                  <Button
                    onClick={() => {
                      toggleModalUpload()
                    }}
                    color='primary'
                    variant='outlined'
                  >
                    UPLOAD DATA
                  </Button>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Upload Image</Typography>
                  <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={dataDropdownContent?.data}
                    sx={{ mt: 5 }}
                    fullWidth
                    {...register('contentId', {
                      required: 'This is required'
                    })}
                    onChange={(_, value) => setValue('contentId', value?.contentId ?? '')}
                    getOptionLabel={(options: any) => options.contentName || options}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Mapping CMS'
                        size='small'
                        label='Mapping CMS'
                        color='error'
                        error={get(errors, 'contentId.message', '') === '' ? false : true}
                        helperText={get(errors, 'contentId.message', undefined)}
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
                  onClick={handleSubmit(val => onSubmit(val, 'active'))}
                >
                  Publish
                </Button>
                <Button
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  disabled={mutation?.isLoading}
                  onClick={() => {
                    router.push(`/partnership`)
                  }}
                >
                  Cancel
                </Button>
              </Box>
              <Button
                size='medium'
                color='secondary'
                variant='outlined'
                disabled={mutation?.isLoading}
                onClick={handleSubmit(val => onSubmit(val, 'draft'))}
              >
                Save As Draft
              </Button>
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    register,
    errors,
    linkImage,
    dataDropdownContent?.data,
    mutation?.isLoading,
    toggleModalUpload,
    handleSubmit,
    setValue,
    onSubmit,
    router
  ])

  const RenderMainTable = useMemo(() => {
    return (
      <>
        <Card sx={{ mt: 5 }}>
          <CardHeader title='Member List' />
          <MaterialReactTable
            columns={columns(() => {}, linkDocument?.data?.data?.id)}
            data={dataUpload?.data || []}
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            muiToolbarAlertBannerProps={
              isErrorUpload
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF'
              }
            })}
            enableRowSelection={false}
            positionToolbarAlertBanner='bottom'
            rowCount={dataUpload?.total ?? 0}
            state={{
              isLoading: isLoadingUpload,
              showAlertBanner: isErrorUpload,
              showProgressBars: isFetchingUpload
            }}
          />
        </Card>
      </>
    )
  }, [
    linkDocument?.data?.data?.id,
    isLoadingUpload,
    isFetchingUpload,
    dataUpload?.data,
    dataUpload?.total,
    isErrorUpload
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderForm}
        {!isEmpty(dataUpload?.data) && RenderMainTable}
        <ModalUpload
          openModal={openModalUpload}
          toggle={toggleModalUpload}
          setLinkDocument={setLinkDocument}
          linkDocument={linkDocument}
        />
      </>
    )
  }, [RenderForm, RenderMainTable, dataUpload?.data, linkDocument, openModalUpload, toggleModalUpload])
  return RenderMain
}

export default AddPartnership
