// import
import React, { useState, useMemo, useEffect } from 'react'
import { get } from 'lodash'
import { useForm, Controller } from 'react-hook-form'
import { useRouter } from 'next/router'
import type { PaginationState } from '@tanstack/react-table'

// Component
import { Grid, TextField, Card, CardHeader, CardContent, Box } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import MaterialReactTable from 'material-react-table'

// Custom Hook
import { useGetDetailSite, usePostEditSite } from 'src/hooks'

//etc
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { IFormInput, IListWarehouse } from 'src/types'
import columnsInput from './columnInput'
interface IProps {
  sitesId: string
}

function DetailSites(props: IProps) {
  const { sitesId } = props

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IFormInput>()
  const router = useRouter()
  const dispatch = useAppDispatch()

  // Hooks
  const { mutate: mutation, isLoading: loadingSubmit } = usePostEditSite({ sitesId })
  const { data: siteDetail, isSuccess: isSuccessSiteDetail } = useGetDetailSite({ sitesId })
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [warhouseListOption, setWarhouseListOption] = useState<IListWarehouse[]>([])
  const [listSelectedWarehouse, setListSelectedWarehouse] = useState<IListWarehouse[]>([])

  const onSubmit = (data: IFormInput) => {
    mutation(
      {
        sitesCode: data.sitesCode,
        sitesName: data.sitesName
      },
      {
        onSuccess(data) {
          if (data) {
            router.push(`/wms/sites`)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Sites Successfully Edited'
              })
            )
          }
        },
        onError(err) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }

  useEffect(() => {
    if (isSuccessSiteDetail) {
      setValue('sitesCode', siteDetail.data.sitesCode)
      setValue('sitesName', siteDetail.data.sitesName)
    }
  }, [isSuccessSiteDetail])

  const Render = useMemo(() => {
    return (
      <>
        <Card>
          <CardHeader title='Detail Sites' titleTypographyProps={{ variant: 'h6' }} />
          {/* Input Form */}
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={5}>
                <Grid item md={6}>
                  <Controller
                    name='sitesCode'
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <>
                        <TextField
                          disabled
                          size='small'
                          className='form-control'
                          label='Sites Code'
                          placeholder='Enter Sites Code'
                          fullWidth
                          onChange={onChange}
                          value={value ?? ''}
                          helperText={get(errors, 'sitesCode', null) ? 'Sites Code is required.' : ''}
                        />
                      </>
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Controller
                    name='sitesName'
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <>
                        <TextField
                          disabled
                          size='small'
                          className='form-control'
                          placeholder='Enter Sites Name'
                          label='Sites Name'
                          onChange={onChange}
                          value={value ?? ''}
                          fullWidth
                          error={get(errors, 'sitesName.message', '') === '' ? false : true}
                          helperText={get(errors, 'sitesName', null) ? 'Sites Name is required.' : ''}
                        />
                      </>
                    )}
                  />
                </Grid>

                {/* Tabel */}
                <Grid item xs={12}>
                  <MaterialReactTable
                    data={siteDetail?.data?.sitesMasterWarehouseList ?? []}
                    columns={columnsInput(pagination.pageIndex, pagination.pageSize)}
                    rowNumberMode='static'
                    initialState={{ showColumnFilters: false, density: 'compact' }}
                    manualFiltering
                    manualPagination
                    enableTopToolbar={false}
                    enableSorting={false}
                    enableColumnActions={false}
                    manualSorting
                    enableStickyHeader
                    enableStickyFooter
                    enablePagination={false}
                    positionToolbarAlertBanner='bottom'
                    // rowCount={listSelectedWarehouse?.length ?? 0}
                  />
                </Grid>

                {/* Button Submit and Cancel */}
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 3, justifyContent: 'end' }}>
                    <LoadingButton
                      size='large'
                      color='secondary'
                      variant='outlined'
                      loading={isNavigatingBack}
                      onClick={() => {
                        router.push('/wms/sites')
                        setIsNavigatingBack(true)
                      }}
                      disabled={loadingSubmit}
                    >
                      Cancel
                    </LoadingButton>
                  </Box>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    handleSubmit,
    siteDetail,
    onSubmit,
    register,
    errors,
    control,
    watch,
    loadingSubmit,
    warhouseListOption,
    setValue,
    router,
    isNavigatingBack
  ])

  return Render
}

export default DetailSites
