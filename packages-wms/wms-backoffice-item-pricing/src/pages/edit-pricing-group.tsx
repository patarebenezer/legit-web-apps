/* React Imports */
import React, { useState, useEffect, useMemo } from 'react'

/* MUI Imports */
import {
  Breadcrumbs,
  Card,
  CardContent,
  Stack,
  Typography,
  CardHeader,
  Grid,
  Switch,
  FormControlLabel,
  Divider,
  Box,
  Button
} from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import { Add } from '@mui/icons-material'
import LoadingButton from '@mui/lab/LoadingButton'

/* Third Party Imports */
import Link from 'next/link'
import { Controller, useFieldArray, useForm, FormProvider } from 'react-hook-form'

/* Custom Imports */
import { useRouter } from 'next/router'
import { IPropsAdd } from 'src/types'
import { useGetListMasterPriceGroup, useUpdateMasterPriceGroup } from 'src/hooks'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { TForm } from 'src/types'
import { EditPriceName } from 'src/components'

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
    Edit Pricing Group
  </Typography>
]

const EditPricingGroup: React.FC<IPropsAdd> = () => {
  /** Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /** States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  /** Stores */

  const useFormMethods = useForm<TForm>({
    defaultValues: {
      groupPriceList: [
        {
          active: false,
          masterPriceGroupId: null,
          number: 0,
          name: ''
        }
      ]
    }
  })

  const { control, handleSubmit, setValue } = useFormMethods

  const { fields, append } = useFieldArray({ name: 'groupPriceList', control })

  /** Queries */
  const { data, isSuccess: isSuccessGetListMasterPriceGroup } = useGetListMasterPriceGroup()
  const mutationUpdateListPriceGroup = useUpdateMasterPriceGroup()
  const listMasterPriceGroup = useMemo(() => data?.data ?? [], [data?.data])

  /** Side Effects */
  useEffect(() => {
    if (isSuccessGetListMasterPriceGroup) {
      setValue('groupPriceList', listMasterPriceGroup)
    }
  }, [isSuccessGetListMasterPriceGroup, listMasterPriceGroup, setValue])

  /** Functions */
  const onSubmit = (data: any) => {
    mutationUpdateListPriceGroup.mutate(data, {
      onSuccess: data => {
        if (data) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Edit Pricing Group Successfully Updated'
            })
          )
          router.back()
        }
      }
    })
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />}>{breadcrumbs}</Breadcrumbs>
      <Card>
        <CardHeader title='Edit Pricing Group' />
        <CardContent>
          <FormProvider {...useFormMethods}>
            <Grid container mt={2}>
              <Grid item xs={12} md={12}>
                <Typography>Group Pricing List</Typography>
                <Divider />
              </Grid>
              <Grid item xs={12} md={12}>
                <Box component='form' onSubmit={handleSubmit(onSubmit)}>
                  {fields.map((item, index) => (
                    <>
                      <Box key={item.id} sx={{ display: 'flex' }}>
                        <Box sx={{ width: '20%' }}>
                          <Controller
                            control={control}
                            name={`groupPriceList.${index}.active`}
                            defaultValue={false}
                            render={({ field: { value, onChange } }) => {
                              return (
                                <Box>
                                  <FormControlLabel
                                    control={
                                      <Switch
                                        checked={value}
                                        value={value}
                                        onChange={(e, val) => {
                                          onChange(val)
                                        }}
                                      />
                                    }
                                    label={
                                      <Typography variant='body1' fontWeight='300'>
                                        Price {index + 1}{' '}
                                      </Typography>
                                    }
                                  />
                                </Box>
                              )
                            }}
                          />
                        </Box>
                        <Box
                          sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}
                        >
                          <EditPriceName parentIndex={index} />
                        </Box>
                      </Box>
                      <Divider />
                    </>
                  ))}
                  <Grid item mt={5}>
                    <Button
                      variant='outlined'
                      startIcon={<Add />}
                      onClick={() =>
                        append({
                          active: false,
                          masterPriceGroupId: null,
                          number: 0,
                          name: 'Price'
                        })
                      }
                    >
                      Add More Price Group
                    </Button>
                  </Grid>
                  <Grid item xs={12} md={12} mt={5}>
                    <Stack direction='row' justifyContent='flex-end' spacing={2}>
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
                      <Button variant='contained' type='submit'>
                        SAVE
                      </Button>
                    </Stack>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </FormProvider>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default EditPricingGroup
