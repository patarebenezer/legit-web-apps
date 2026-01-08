import React, { useMemo, useState, useContext, useCallback, useEffect } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  DialogContent,
  TextField,
  Box,
  Button,
  Tooltip,
  IconButton,
  FormHelperText
} from '@mui/material'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import MaterialReactTable from 'material-react-table'
import { IDataWA, IListWA } from 'src/types'
import { useUpdateWhatsappMessage, useGetListMessageTemplate, useGetDetailMessage } from '../hooks'
import columnWA from './columnWhatsapp'
import { useForm } from 'react-hook-form'
import { ArrowBack } from '@mui/icons-material'
import * as Utils from '@backoffice/utils'
import { ModalUpdate } from 'src/components'
import { isEmpty } from 'lodash'

type IProps = {
  outletID: number
}

export function EditPickupSchedule(props: IProps) {
  const { outletID } = props
  const [waSelected, setWaSelected] = useState<string>('')
  const { data: dataDetailMessage, refetch: refetchDetailMessage } = useGetDetailMessage({
    outletId: outletID,
    templateId: waSelected
  })
  const { data: listMessageTemplate } = useGetListMessageTemplate({ outletId: outletID })
  const mutation = useUpdateWhatsappMessage({
    outletId: outletID,
    templateId: waSelected
  })
  const ability = useContext(AbilityContext)
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [openDetail, setOpenDetail] = useState<boolean>(false)
  const [isModalCreateOpen, setIsModalCreateOpen] = useState<boolean>(false)

  const toggleModalCreate = useCallback(() => {
    setIsModalCreateOpen(!isModalCreateOpen)
  }, [isModalCreateOpen])

  const toggleDetails = useCallback(() => {
    setOpenDetail(true)
  }, [])

  const toggleDetail = useCallback(
    (data: IListWA) => {
      setWaSelected(data?.id)
      toggleDetails()
    },
    [toggleDetails]
  )

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    reset,
    watch,
    formState: { errors }
  } = useForm<IDataWA>()

  const watchState = watch()

  const handleCreateData = useCallback(() => {
    toggleModalCreate()
    mutation.mutate(
      {
        name: watchState?.name,
        content: watchState?.content,
        outletId: outletID
      },
      {
        onSuccess(data) {
          if (data) {
            setOpenDetail(false)
            //set notif success and middleware listen this event
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Edit Whatsapp Message'
              })
            )
            refetchDetailMessage()
            reset({
              name: '',
              content: ''
            })
          }
        },
        onError(err) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }, [
    dispatch,
    mutation,
    outletID,
    refetchDetailMessage,
    reset,
    toggleModalCreate,
    watchState?.content,
    watchState?.name
  ])

  const onSubmit = useCallback(() => {
    toggleModalCreate()
  }, [toggleModalCreate])

  useEffect(() => {
    if (!isEmpty(dataDetailMessage?.data?.data) && waSelected && openDetail) {
      reset({
        name: '',
        content: ''
      })
      setValue('name', dataDetailMessage?.data?.data?.name)
      setValue('content', dataDetailMessage?.data?.data?.content)
    }
  }, [dataDetailMessage?.data?.data, openDetail, reset, setValue, waSelected, watchState?.name])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card>
          <CardContent>
            {!openDetail && (
              <>
                <CardHeader title='Whatsapp Message' />
                <MaterialReactTable
                  columns={columnWA(toggleDetail, ability?.can('MANAGE', '/' + router.pathname.split('/')[1]))}
                  data={listMessageTemplate?.data?.data || []}
                  initialState={{
                    showColumnFilters: false,
                    density: 'compact'
                  }}
                  enableRowNumbers
                  rowNumberMode='static'
                  manualPagination
                  manualFiltering
                  enableStickyHeader
                  manualSorting
                  enableSorting={false}
                  enableDensityToggle={false}
                  enableHiding={false}
                  enableFullScreenToggle={false}
                  enableStickyFooter
                  muiTableBodyRowProps={() => ({
                    sx: {
                      backgroundColor: '#FFFFFF'
                    }
                  })}
                  muiTableHeadRowProps={() => ({
                    sx: {
                      backgroundColor: '#F5F5F7'
                    }
                  })}
                  enableRowSelection={false}
                  enablePagination={false}
                  enableColumnFilters={false}
                  enableGlobalFilter={false}
                  positionToolbarAlertBanner='bottom'
                  rowCount={listMessageTemplate?.data?.total ?? 0}
                  muiTableContainerProps={{ sx: { maxHeight: '800px' } }}
                  enableTopToolbar={false}
                  enableBottomToolbar={false}
                  enableFilters={false}
                  enableColumnActions={false}
                />
              </>
            )}
            {openDetail && waSelected && !isEmpty(dataDetailMessage?.data?.data) && (
              <>
                <Tooltip title='Back'>
                  <Box sx={{ display: 'flex' }}>
                    <IconButton
                      size='large'
                      onClick={() => {
                        setOpenDetail(false)
                        setWaSelected('')
                        reset({
                          name: '',
                          content: ''
                        })
                      }}
                    >
                      <ArrowBack sx={{ color: 'inherit' }} />
                    </IconButton>
                    <CardHeader title='Edit Message' />
                  </Box>
                </Tooltip>
                <form autoComplete='off' onSubmit={handleSubmit(onSubmit)}>
                  <Grid container spacing={5}>
                    <DialogContent sx={{ padding: 10 }}>
                      <Grid container spacing={6}>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            size='small'
                            label='Message name*'
                            id='outlined-search'
                            {...register('name', { required: 'Missing required field' })}
                            onChange={e => {
                              setValue('name', e?.target?.value)
                              clearErrors('name')
                            }}
                            fullWidth
                            className='form-control'
                            color='error'
                            InputLabelProps={{ shrink: true }}
                          />
                          {errors.name && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.name.message}</FormHelperText>
                          )}
                        </Grid>
                        <Grid item xs={12} sm={6}></Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            size='small'
                            label='Message Content*'
                            id='outlined-search'
                            fullWidth
                            multiline
                            rows={5}
                            {...register('content', { required: 'Missing required field' })}
                            onChange={e => {
                              setValue('content', e?.target?.value)
                              clearErrors('content')
                            }}
                            className='form-control'
                            color='error'
                            InputLabelProps={{ shrink: true }}
                          />
                          {errors.content && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.content.message}</FormHelperText>
                          )}
                        </Grid>
                        <Grid item xs={12} sm={6}></Grid>
                      </Grid>
                    </DialogContent>
                  </Grid>
                  <Box
                    sx={{
                      display: 'flex',
                      width: '100%',
                      gap: 3,
                      justifyContent: 'space-between',
                      mt: '26px'
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        gap: 3
                      }}
                    ></Box>
                    <Box
                      sx={{
                        display: 'flex',
                        gap: 3,
                        justifyContent: 'space-between'
                      }}
                    >
                      <Button
                        size='medium'
                        color='secondary'
                        variant='outlined'
                        disabled={mutation?.isLoading}
                        onClick={() => {
                          setOpenDetail(false)
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size='medium'
                        color='primary'
                        disabled={mutation?.isLoading || !watchState?.name || !watchState?.content}
                        type='submit'
                        variant='contained'
                      >
                        Save Changes
                      </Button>
                    </Box>
                  </Box>
                </form>
              </>
            )}
          </CardContent>
        </Card>
        <ModalUpdate
          isModalDeleteOpen={isModalCreateOpen}
          toggleModalDelete={toggleModalCreate}
          handleDeleteData={handleCreateData}
          disabled={mutation?.isLoading}
        />
      </>
    )
  }, [
    ability,
    clearErrors,
    dataDetailMessage?.data?.data,
    errors.content,
    errors.name,
    handleCreateData,
    handleSubmit,
    isModalCreateOpen,
    listMessageTemplate?.data?.data,
    listMessageTemplate?.data?.total,
    mutation?.isLoading,
    onSubmit,
    openDetail,
    register,
    reset,
    router.pathname,
    setValue,
    toggleDetail,
    toggleModalCreate,
    waSelected,
    watchState?.content,
    watchState?.name
  ])

  return RenderMain
}

export default EditPickupSchedule
