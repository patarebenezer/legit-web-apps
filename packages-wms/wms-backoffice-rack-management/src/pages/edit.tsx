/* React Imports */
import React, { useCallback, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Breadcrumbs,
  Typography,
  Stack,
  Grid,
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
import { useForm, FormProvider, useFieldArray } from 'react-hook-form'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { usePutSubmit, useGetDetail } from 'src/hooks'
import { TableItemList, AddLevelStorage, BadgeTotal } from 'src/components'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'

/* Type Imports */
import { IForm } from 'src/types'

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
    Edit Storage Management
  </Typography>
]

type TypeAdd = {
  masterStorageId: string
}

const EditRackManagement: React.FC<TypeAdd> = props => {
  const { masterStorageId } = props

  /* States */
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [isStorageAdd, setStorageAdd] = useState<boolean>(false)
  const [indexParent, setIndexParent] = useState<number>(0)
  const [searchText, setSearchText] = useState<string>('')

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /** Stores */
  const useFormMethods = useForm<IForm>({
    defaultValues: { rackList: [{ rackName: '', levelList: [] }] },
    mode: 'all',
    reValidateMode: 'onChange'
  })

  const { control, handleSubmit, watch, setError } = useFormMethods

  const { append, remove, fields, replace } = useFieldArray({
    name: `rackList`,
    control
  })

  const fieldsFiltered = fields?.filter(el => el.rackName.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()))

  /* Queries */
  const dataDetail = useGetDetail({ masterStorageId })
  const { data: dataResDetail, isSuccess: isSuccessFetchDetail } = dataDetail

  /** Mutations */
  const { mutateAsync: mutationSubmit, isLoading: isLoadingSubmit } = usePutSubmit({ masterStorageId })

  /** Side Effects */
  useEffect(() => {
    if (isSuccessFetchDetail) {
      const formattData = {
        rackList: dataResDetail?.storages.map(el => ({
          rackName: el.name,
          levelList: el.racks.map(child => ({
            levelName: child.level,
            capacity: child.capacity,
            rackNumber: child.code,
            rackId: child.rackId
          }))
        }))
      }
      replace(formattData.rackList)
    }
  }, [dataResDetail?.storages, isSuccessFetchDetail, replace])

  /* Functions */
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
        storages: data.rackList.map((el, idx) => ({
          storageId: dataResDetail?.storages[idx]?.storageId || null,
          name: el.rackName,
          racks: el.levelList.map((child, indexChild) => ({
            rackId: dataResDetail?.storages[idx]?.racks[indexChild]?.rackId || null,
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
                  msg: 'Success Edit Data'
                })
              )
            }
          }
        }
      )
    },
    [dataResDetail?.storages, dispatch, mutationSubmit, router, setError, watch]
  )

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
            <CardHeader title='Edit Storage Management' />
            <CardContent>
              <Grid container columnSpacing={6} rowSpacing={4} mb={5}>
                <Grid item xs={12} md={6}>
                  <TextField
                    label='Warehouse'
                    placeholder='Enter Warehouse Name'
                    disabled
                    fullWidth
                    value={dataResDetail?.warehouseName || ''}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    label='Location'
                    placeholder='Enter Location'
                    disabled
                    fullWidth
                    value={dataResDetail?.location || ''}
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

export default EditRackManagement
