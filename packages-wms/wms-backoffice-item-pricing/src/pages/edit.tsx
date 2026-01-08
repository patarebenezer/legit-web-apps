/* React Imports */
import { useState, useEffect, useMemo } from 'react'

/* MUI Imports */
import { NavigateNext } from '@mui/icons-material'
import { Breadcrumbs, CardContent, Stack, Typography, Card, CardHeader, Box, Grid, TextField } from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton'

/* Third Party Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'

/* Custom Imports */
import { useGetDetailMasterPrice, useGetListMasterPriceGroup, useUpdateMasterPrice } from 'src/hooks'
import { IPropPrice, IPropsListToggle } from 'src/types'
import { CoreUtilsNumbro } from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

type IProps = {
  productId: number
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/item-pricing'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/item-pricing'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Item Pricing
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Edit New Item Pricing
  </Typography>
]

const EditItemPricing: React.FC<IProps> = props => {
  const { productId } = props
  const { control, handleSubmit, setValue } = useForm({
    defaultValues: {
      itemCode: '',
      itemName: '',
      uom: '',
      groupPriceList: [
        {
          active: false,
          masterPriceGroupId: '',
          number: 0,
          price: 0
        }
      ]
    }
  })
  const { fields } = useFieldArray({ name: 'groupPriceList', control })
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const { mutate: mutationEditMasterPrice, isLoading: isLoadingEditMasterPrice } = useUpdateMasterPrice()
  const { data: masterpriceGroup, isSuccess: isSuccessGetListMasterPriceGroup } = useGetListMasterPriceGroup()
  const listMasterPriceGroup = useMemo(() => masterpriceGroup?.data ?? [], [masterpriceGroup?.data])
  const { data: detailMasterPrice, isSuccess: isSuccessDetailMasterPrice } = useGetDetailMasterPrice({
    productId: productId
  })
  const detailMasterPriceResponse = useMemo(() => detailMasterPrice ?? {}, [detailMasterPrice])
  const dispatch = useAppDispatch()
  const router = useRouter()
  const onSubmit = (data: any) => {
    const submitData = {
      productId: productId,
      prices: data.groupPriceList
        .filter((itm: any) => itm.price !== undefined)
        .map((item: any) => ({
          masterPriceGroupId: item.masterPriceGroupId,
          value: item.price
        }))
    }
    mutationEditMasterPrice(submitData, {
      onSuccess: data => {
        if (data) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'New Item Pricing Successfully Edited'
            })
          )
          router.back()
        }
      }
    })
  }

  useEffect(() => {
    if (isSuccessGetListMasterPriceGroup) {
      setValue('groupPriceList', listMasterPriceGroup)
    }
  }, [isSuccessGetListMasterPriceGroup, listMasterPriceGroup, setValue])

  useEffect(() => {
    if (isSuccessDetailMasterPrice) {
      setValue('itemCode', detailMasterPriceResponse.code)
      setValue('itemName', detailMasterPriceResponse.name)
      setValue('uom', detailMasterPriceResponse.unitOfMeasure)
      setValue(
        'groupPriceList',
        listMasterPriceGroup.map((item: IPropsListToggle) => ({
          ...item,
          price:
            detailMasterPriceResponse?.prices?.find(
              (itm: IPropPrice) => itm.masterPriceGroupId === item.masterPriceGroupId
            )?.value ?? ''
        }))
      )
    }
  }, [
    detailMasterPriceResponse.code,
    detailMasterPriceResponse.name,
    detailMasterPriceResponse.price,
    detailMasterPriceResponse.prices,
    detailMasterPriceResponse.unitOfMeasure,
    isSuccessDetailMasterPrice,
    listMasterPriceGroup,
    setValue
  ])

  const checkKeyDown = (e: any) => {
    if (e.key === 'Enter') e.preventDefault()
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Edit New Item Pricing' />
        <CardContent>
          <Box component='form' onSubmit={handleSubmit(onSubmit)} onKeyDown={e => checkKeyDown(e)}>
            <Grid container>
              <Grid container spacing={4}>
                <Grid item xs={12} md={4}>
                  <Controller
                    control={control}
                    name='itemCode'
                    defaultValue={''}
                    render={({ field: { value } }) => (
                      <TextField
                        disabled
                        value={value}
                        size='small'
                        label='Item Code'
                        placeholder='Enter Item Code'
                        fullWidth
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Controller
                    control={control}
                    name='itemName'
                    defaultValue={''}
                    render={({ field: { value } }) => (
                      <TextField
                        disabled
                        value={value}
                        size='small'
                        label='Item Name'
                        placeholder='Enter Item Name'
                        fullWidth
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Controller
                    control={control}
                    name='uom'
                    defaultValue={''}
                    render={({ field: { value } }) => (
                      <TextField disabled value={value} size='small' label='Uom' placeholder='Enter Uom' fullWidth />
                    )}
                  />
                </Grid>
              </Grid>
              <Grid container spacing={4} mt={1}>
                <Grid item xs={12} md={12}>
                  <Typography>Group Pricing</Typography>
                </Grid>
                {fields.map((field, index) => (
                  <Grid item xs={12} md={12} key={field.id}>
                    <Controller
                      control={control}
                      name={`groupPriceList.${index}.price`}
                      defaultValue={field.price}
                      render={({ field: { onChange, value } }) => (
                        <NumericFormat
                          disabled={!field.active}
                          value={
                            //@ts-ignore
                            value !== 0 || value !== ''
                              ? CoreUtilsNumbro.default.formatCurrency(value?.toString())
                              : value
                          }
                          size='small'
                          label={`Price ${index + 1}`}
                          fullWidth
                          className='form-control'
                          customInput={TextField}
                          thousandSeparator='.'
                          decimalSeparator=','
                          placeholder={`Enter Price ${index + 1}`}
                          onValueChange={e => {
                            if (/^(\+)?[0-9]*$/.test(e.value)) {
                              onChange(e.value)
                            }
                          }}
                        />
                      )}
                    />
                  </Grid>
                ))}
                <Grid item xs={12} md={12} display='flex' justifyContent='flex-end'>
                  <Stack direction='row' spacing={2}>
                    <LoadingButton
                      variant='outlined'
                      loading={isNavigatingBack}
                      onClick={() => {
                        router.back()
                        setIsNavigatingBack(true)
                      }}
                    >
                      CANCEL
                    </LoadingButton>
                    <LoadingButton loading={isLoadingEditMasterPrice} variant='contained' type='submit'>
                      SUBMIT
                    </LoadingButton>
                  </Stack>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default EditItemPricing
