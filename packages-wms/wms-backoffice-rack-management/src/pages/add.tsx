/* React Imports */
import React, { useCallback, useEffect, useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Breadcrumbs,
  Typography,
  Stack,
  Grid,
  Autocomplete,
  TextField,
  Divider,
  Button,
  InputAdornment,
  Box
} from '@mui/material'
import { LoadingButton } from '@mui/lab'

/* Icon Imports */
import { NavigateNext, Add, Search } from '@mui/icons-material'

/* Third Party Imports */
import { Controller, useForm, FormProvider, useFieldArray } from 'react-hook-form'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useGetListStockLocation, useGetWarehouse, usePostSubmit } from 'src/hooks'
import { debounce } from 'lodash'
import { TableItemList, AddLevelStorage, BadgeTotal } from 'src/components'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import * as Utils from '@backoffice/utils'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'

/* Type Imports */
import { IListLocationWarehouse, IListStockLocation, IForm, IListSite } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/rack-management'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/rack-management'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Storage Management
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Add Storage Management
  </Typography>
]

type TypeAdd = {
  dynamicRoute: string
}

const AddRackManagement: React.FC<TypeAdd> = props => {
  const { dynamicRoute } = props

  /* States */
  const [searchWarehouseQueryString, setSearchWarehouseQueryString] = useState<string>('')
  const [searchStockLocation, setSearchStockLocation] = useState<string>('')
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [isStorageAdd, setStorageAdd] = useState<boolean>(false)
  const [indexParent, setIndexParent] = useState<number>(0)
  const [searchText, setSearchText] = useState<string>('')

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /** Stores */
  const useFormMethods = useForm<IForm>({
    defaultValues: { rackList: [{ rackName: '', levelList: [] }] },
    mode: 'all'
  })

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setError
  } = useFormMethods

  const { append, remove, fields } = useFieldArray({
    name: `rackList`,
    control
  })

  const fieldsFiltered = fields?.filter(el => el.rackName.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()))

  /* Queries */
  const dataStockLocation = useGetListStockLocation(searchStockLocation)
  const { data: dataResStockLocation } = dataStockLocation

  const dataMasterWarehouseList = useGetWarehouse({
    sites: selectedSite?.sitesCode,
    search: searchWarehouseQueryString
  })
  const { data: dataResMasterWarehouseList } = dataMasterWarehouseList

  /** Mutations */
  const { mutateAsync: mutationSubmit, isLoading: isLoadingSubmit } = usePostSubmit()

  /* Functions */
  const handleWarehouseSearch = debounce((value: string) => setSearchWarehouseQueryString(value), 1000)
  const handleStockLocationSearch = debounce((value: string) => setSearchStockLocation(value), 1000)

  const onToggleModalDelete = useCallback(() => {
    setOpenModalDelete(prev => !prev)
  }, [])

  const ontToggleStorageAdd = useCallback(() => {
    setStorageAdd(prev => !prev)
  }, [])

  const onClickAddLevel = useCallback(
    (idx: number) => {
      setIndexParent(idx)
      ontToggleStorageAdd()
    },
    [ontToggleStorageAdd]
  )

  const appendRack = useCallback(() => {
    append({ levelList: [], rackName: '' })
  }, [append])

  const removeRack = useCallback(
    (index: number) => {
      remove(index)
      onToggleModalDelete()
    },
    [onToggleModalDelete, remove]
  )

  const onSubmit = useCallback(
    (data: IForm) => {
      for (let index = 0; index < watch('rackList').length; index++) {
        if (watch(`rackList.${index}.levelList`).length === 0) {
          setError(`rackList.${index}.levelList`, { type: 'required', message: 'Please Add Level Data Min 1' })
          return
        }
      }
      const payload = {
        masterWarehouseId: data.warehouse?.masterWarehouseId as number,
        warehouseTypeId: data.location?.warehouseTypeId as number,
        storages: data.rackList.map(el => ({
          name: el.rackName,
          racks: el.levelList.map(child => ({
            level: child.levelName,
            capacity: child.capacity as number
          }))
        }))
      }

      mutationSubmit(
        { ...payload },
        {
          onSuccess(data) {
            if (data) {
              router.push('/wms/rack-management')
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Submit Data'
                })
              )
            }
          }
        }
      )
    },
    [dispatch, mutationSubmit, router, setError, watch]
  )

  /* Effects */
  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  return (
    <Stack spacing={5}>
      <FormProvider {...useFormMethods}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        {isStorageAdd ? (
          <AddLevelStorage index={indexParent} isStorageAdd={isStorageAdd} onToggleCancel={ontToggleStorageAdd} />
        ) : (
          <Card>
            <CardHeader title='Add New Storage Management' />
            <CardContent>
              <Grid container columnSpacing={6} rowSpacing={4} mb={5}>
                <Grid item xs={12} md={6}>
                  <Controller
                    control={control}
                    name='warehouse'
                    defaultValue={null}
                    rules={{ required: { value: true, message: 'This Field is Required' } }}
                    render={({ field: { onChange, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        options={dataResMasterWarehouseList?.data || []}
                        getOptionLabel={(option: IListLocationWarehouse) => option.masterWarehouseName || ''}
                        isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                        onChange={(_, value) => onChange(value)}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='Warehouse'
                            placeholder='Enter Warehouse Name'
                            onChange={e => handleWarehouseSearch(e.target.value)}
                            onBlur={() => setSearchWarehouseQueryString('')}
                            error={Boolean(errors.warehouse)}
                            helperText={errors.warehouse?.message}
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Controller
                    control={control}
                    name='location'
                    defaultValue={null}
                    rules={{ required: { value: true, message: 'This Field is Required' } }}
                    render={({ field: { onChange, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        options={dataResStockLocation?.data.data || []}
                        getOptionLabel={(option: IListStockLocation) => option.warehouseTypeName || ''}
                        isOptionEqualToValue={(option, value) => option.warehouseTypeId === value.warehouseTypeId}
                        onChange={(_, value) => onChange(value)}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='Stock Location'
                            placeholder='Enter Stock Location'
                            onChange={e => handleStockLocationSearch(e.target.value)}
                            onBlur={() => setSearchStockLocation('')}
                            error={Boolean(errors.location)}
                            helperText={errors.location?.message}
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={12}>
                  <BadgeTotal
                    totalCapacity={
                      watch('rackList')?.reduce(
                        (total, el) =>
                          total +
                          el.levelList.reduce((totalChild, qty: any) => totalChild + (qty.capacity as number), 0),
                        0
                      ) || 0
                    }
                    totalLevel={watch('rackList')
                      .map(el => el.levelList.length)
                      .reduce((partialSum, a) => partialSum + a, 0)}
                    totalStorage={fields.length}
                  />
                </Grid>
              </Grid>
              <Divider />
              <Typography variant='h6' mb={3}>
                Rack List
              </Typography>
              <Grid container columnSpacing={6} rowSpacing={4} mb={5}>
                <Grid item xs={12} md={6}>
                  <TextField
                    placeholder='Search Rack Here'
                    fullWidth
                    onChange={e => setSearchText(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position='start'>
                          <Search />
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' justifyContent='flex-end'>
                    <Button variant='outlined' color='secondary' startIcon={<Add />} onClick={appendRack}>
                      Add More Rack
                    </Button>
                  </Box>
                </Grid>
              </Grid>
              <TableItemList
                removeRack={removeRack}
                fields={fieldsFiltered}
                openModal={openModalDelete}
                toggleDelete={onToggleModalDelete}
                onClickAddLevel={onClickAddLevel}
              />
              <Grid display='flex' justifyContent='flex-end' gap={3} sx={{ mt: 5 }}>
                <Grid item>
                  <LoadingButton size='large' onClick={() => router.back()} variant='outlined'>
                    Back
                  </LoadingButton>
                </Grid>
                <Grid item>
                  <LoadingButton
                    size='large'
                    loading={isLoadingSubmit}
                    onClick={handleSubmit(onSubmit)}
                    variant='contained'
                  >
                    Submit
                  </LoadingButton>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )}
      </FormProvider>
    </Stack>
  )
}

export default AddRackManagement
