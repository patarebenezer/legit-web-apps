/* React Imports */
import React, { useEffect, useState } from 'react'

/* MUI Imports */
import { Breadcrumbs, Typography, Stack, Card, CardHeader, CardContent, Box, Grid, Alert } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import dayjs from 'dayjs'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useForm, useFieldArray, FormProvider } from 'react-hook-form'
import { InventoriesInvestigate, QuantityWarnModal } from 'src/components'
import { useGetDetail, usePutUpdate, useImageUploader } from 'src/hooks'
import { uploadAll } from 'src/utils'

/* NEXT Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'

/* Type Imports */
import type { IFormEdit } from 'src/types'

type IProps = {
  transferInvestigateId: string
}

const ProcessPage: React.FC<IProps> = props => {
  /* Params */
  const { transferInvestigateId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [isOpenModalQty, setIsModalQty] = useState<boolean>(false)
  const [indexItem, setIndexItem] = useState<any>([])
  const [isSubmitBtn, setIsSubmitBtn] = useState<boolean>(false)

  /* Queries */
  const { data: dataDetail, isSuccess: isSuccessFetchData } = useGetDetail({ transferInvestigateId })

  /* Mutations */
  const { mutateAsync: uploadImage } = useImageUploader()
  const { mutate: mutationPut, isLoading: isLoadingPut } = usePutUpdate({ transferInvestigateId })

  /* Stores */
  const useFormMethods = useForm<IFormEdit>({
    defaultValues: {
      items: []
    }
  })

  const { control, setValue, handleSubmit, watch } = useFormMethods

  const { fields } = useFieldArray({ name: 'items', control })

  /* Side Effects */
  useEffect(() => {
    if (isSuccessFetchData) {
      const formatted = dataDetail?.items.map(el => ({
        productId: el?.productId,
        itemCode: el?.itemCode,
        itemName: el?.itemName,
        unitOfMeasure: el?.unitOfMeasure,
        unreceived: el?.unreceived,
        inventoriesExpDate: el.inventories,
        itemsInvestigate: [{ qty: '', reason: null, notes: '', inventories: null }],
        documents: null
      }))
      setValue('items', formatted)
    }
  }, [dataDetail?.items, isSuccessFetchData, setValue])

  /* Functions */
  const toggleModalQty = () => {
    setIndexItem([])
    setIsModalQty(prev => !prev)
  }

  const onSubmit = async (data: IFormEdit) => {
    const inventoryList = data?.items?.map((el, idx) => {
      const totalQty = el?.itemsInvestigate.reduce((total, list) => total + (Number(list.qty) as number), 0) || 0
      return totalQty > el.unreceived ? `Investigate Item ${idx + 1}` : ''
    })

    if (inventoryList.some(Boolean)) {
      setIndexItem(inventoryList)
      setIsModalQty(true)
      return
    }

    const result = await Promise.all(
      data?.items.map(async (el, index) => {
        const categories = await Promise.all(
          el.itemsInvestigate.map(async child => {
            if (child.reason?.module === 'TVMO') {
              const responses = await uploadAll({ documents: child.documents || [], uploadFunc: uploadImage })
              if (!responses) return Promise.reject('Error Uploading Files')
              return {
                qty: Number(child?.qty),
                reason: child?.reason?.code as string,
                reasonId: child.reason?.masterReasonId as string,
                notes: child?.notes,
                documents: responses,
                transferInInventoryId: child?.inventories
                  ? child?.inventories?.transferInInventoryId
                  : data?.items[index].inventoriesExpDate[0].transferInInventoryId,
                transferOutInventoryId: child?.inventories
                  ? child?.inventories?.transferOutInventoryId
                  : data?.items[index].inventoriesExpDate[0].transferOutInventoryId
              }
            } else {
              return {
                qty: Number(child?.qty),
                reason: child?.reason?.code as string,
                notes: child?.notes,
                reasonId: child.reason?.masterReasonId as string,
                documents: [],
                transferInInventoryId: child?.inventories
                  ? child?.inventories?.transferInInventoryId
                  : data?.items[index].inventoriesExpDate[0].transferInInventoryId,
                transferOutInventoryId: child?.inventories
                  ? child?.inventories?.transferOutInventoryId
                  : data?.items[index].inventoriesExpDate[0].transferOutInventoryId
              }
            }
          })
        )
        return { productId: el.productId, items: categories }
      })
    )

    const payload = {
      remarks: '',
      data: result
    }

    mutationPut(
      { ...payload },
      {
        onSuccess(data) {
          if (data) {
            setIsSubmitBtn(true)
            router.push('/wms/investigate-transfer')
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Items Successfully Submited'
              })
            )
          }
        }
      }
    )
  }

  /* Render Functions */
  const breadcrumbs = [
    <Link passHref href='/' color='error'>
      <Typography key='1' sx={{ cursor: 'pointer' }}>
        Home
      </Typography>
    </Link>,
    <Link passHref href='/wms/investigate-transfer'>
      <Typography key='2' sx={{ cursor: 'pointer' }}>
        Stock In
      </Typography>
    </Link>,
    <Link passHref href='/wms/investigate-transfer'>
      <Typography key='3' sx={{ cursor: 'pointer' }}>
        Transfer Investigate
      </Typography>
    </Link>,
    <Typography key='4' fontWeight='600'>
      {`Transfer Investigate: ${dataDetail?.transferInvestigateCode || '-'}`}
    </Typography>
  ]

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title={`Transfer Investigate: ${dataDetail?.transferInvestigateCode || '-'}`} />
        <CardContent>
          <form>
            <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>TV Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{dataDetail?.transferInvestigateCode || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='120px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Origin</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{dataDetail?.origin}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='120px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>TO Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {dataDetail?.transferOutCode || '-'}
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Delivery Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {dataDetail?.deliveryDate ? dayjs(dataDetail.deliveryDate).format('DD MMM YYYY') : '-'}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='120px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Destination</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{dataDetail?.destination || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='120px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>TR Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{dataDetail?.transferRequestCode || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item md={12}>
                {watch('items').length > 0 && (
                  <Alert severity='warning'>{` ${dataDetail?.items?.length} Item need to investigate  `}</Alert>
                )}
              </Grid>
              <Grid item md={12}>
                <FormProvider {...useFormMethods}>
                  {fields.map((el, idx) => (
                    <InventoriesInvestigate
                      key={el.id}
                      index={idx}
                      isMaintainExpiredDate={dataDetail?.isMaintainExpiredDate || false}
                    />
                  ))}
                  {watch('items').length === 0 && (
                    <Box
                      sx={{
                        border: '2px solid rgba(76, 78, 100, 0.22)',
                        borderRadius: '10px',
                        p: 5,
                        mb: 6,
                        textAlign: 'center'
                      }}
                    >
                      <Typography fontStyle='italic'>No Data Available Here</Typography>
                    </Box>
                  )}
                </FormProvider>
              </Grid>
            </Grid>
            <Grid display='flex' justifyContent='flex-end' gap={3} sx={{ mt: 5 }}>
              <Grid item>
                <LoadingButton
                  size='large'
                  variant='outlined'
                  color='secondary'
                  loading={isNavigatingBack}
                  onClick={() => {
                    router.back()
                    setIsNavigatingBack(true)
                  }}
                >
                  Back
                </LoadingButton>
              </Grid>
              {watch('items').length > 0 && (
                <Grid item>
                  <LoadingButton
                    size='large'
                    variant='contained'
                    disabled={isSubmitBtn}
                    loading={isLoadingPut}
                    onClick={handleSubmit((data: IFormEdit) => onSubmit(data))}
                  >
                    Submit
                  </LoadingButton>
                </Grid>
              )}
            </Grid>
          </form>
        </CardContent>
        <QuantityWarnModal open={isOpenModalQty} onClose={toggleModalQty} index={indexItem} />
      </Card>
    </Stack>
  )
}

export default ProcessPage
