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
import { useGetDetailMasterPrice, useGetListMasterPriceGroup } from 'src/hooks'
import { IPropPrice, IPropsListToggle } from 'src/types'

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
    Detail New Item Pricing
  </Typography>
]

const DetailItemPricing: React.FC<IProps> = props => {
  const { productId } = props
  const { control, setValue } = useForm({
    defaultValues: {
      itemCode: '',
      itemName: '',
      uom: '',
      groupPriceList: [
        {
          masterPriceGroupId: '',
          masterProductPriceGroupId: '',
          number: 0,
          price: 0
        }
      ]
    }
  })
  const { fields } = useFieldArray({ name: 'groupPriceList', control })
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const { data: detailMasterPrice, isSuccess: isSuccessDetailMasterPrice } = useGetDetailMasterPrice({
    productId: productId
  })
  const detailMasterPriceResponse = useMemo(() => detailMasterPrice ?? {}, [detailMasterPrice])
  const { data: masterpriceGroup, isSuccess: isSuccessGetListMasterPriceGroup } = useGetListMasterPriceGroup()
  const listMasterPriceGroup = useMemo(() => masterpriceGroup?.data ?? [], [masterpriceGroup?.data])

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

  const router = useRouter()

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Detail New Item Pricing' />
        <CardContent>
          <Box>
            <Grid container>
              <Grid container spacing={4}>
                <Grid item xs={12} md={4}>
                  <Controller
                    control={control}
                    name='itemCode'
                    defaultValue={''}
                    render={({ field }) => (
                      <TextField
                        disabled
                        size='small'
                        label='Item Code'
                        placeholder='Enter Item Code'
                        fullWidth
                        value={field.value}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Controller
                    control={control}
                    name='itemName'
                    defaultValue={''}
                    render={({ field }) => (
                      <TextField
                        disabled
                        size='small'
                        label='Item Name'
                        placeholder='Enter Item Name'
                        fullWidth
                        value={field.value}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Controller
                    control={control}
                    name='uom'
                    defaultValue={''}
                    render={({ field }) => (
                      <TextField
                        disabled
                        size='small'
                        label='Uom'
                        placeholder='Enter Uom'
                        fullWidth
                        value={field.value}
                      />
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
                      render={({ field: { value } }) => (
                        <NumericFormat
                          value={value}
                          disabled
                          size='small'
                          label={`Price ${index + 1}`}
                          fullWidth
                          className='form-control'
                          customInput={TextField}
                          thousandSeparator='.'
                          decimalSeparator=','
                          placeholder={`Enter Price ${index + 1}`}
                        />
                      )}
                    />
                  </Grid>
                ))}
                <Grid item xs={12} md={12} display='flex' justifyContent='flex-end'>
                  <Stack spacing={2}>
                    <LoadingButton
                      variant='contained'
                      loading={isNavigatingBack}
                      onClick={() => {
                        router.back()
                        setIsNavigatingBack(true)
                      }}
                    >
                      BACK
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

export default DetailItemPricing
