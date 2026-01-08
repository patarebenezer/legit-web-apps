import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { useFieldArray, useForm } from 'react-hook-form'
import { get } from 'lodash'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import { IFormMenuCategory, IListOptionColor, IListThemeColor, IMenuCategoryDetail } from 'src/types'
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  FormHelperText,
  Typography,
  Box,
  Breadcrumbs
} from '@mui/material'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { columnsMenuCategoryDetail } from 'src/pages/columns'
import {
  cogsAccountNumber,
  discountAccountNumber,
  listOptionCategory,
  listSalesAccountNumber,
  themeColor
} from 'src/dummyData'
import ModalInformation from 'src/components/ModalInformation'
import { useAddMenuCategory } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import ModalKeepEditing from 'src/components/ModalKeepEditing'
import Link from 'next/link'
import { NavigateNext } from '@mui/icons-material'

type option = {
  id: number
  label: string
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Product
    </Typography>
  </Link>,
  <Link passHref href='/menu-category-v2' color='error'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Menu Category
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add Menu Category
  </Typography>
]

const AddMenuCategoryPage = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationAddMenuCategory = useAddMenuCategory()

  const [openDialogInformation, setOpenDialogInformation] = useState<boolean>(false)
  const toggleModalInformation = useCallback(() => {
    setOpenDialogInformation(!openDialogInformation)
  }, [openDialogInformation])
  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)
  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

  const [listMenuCategoryDetail, setListMenuCategoryDetail] = useState<IMenuCategoryDetail[]>([
    {
      name: '',
      nameOnFooma: '',
      code: '',
      themeColor: '',
      themeColorName: '',
      id: 0,
      fontColor: ''
    }
  ])

  const [themeColorSelected, setThemeColorSelected] = useState<IListOptionColor>({
    key: '',
    value: '',
    label: '',
    fontColor: ''
  })

  const [themeOptionCategoryOnPOS, setThemeOptionCategoryOnPOS] = useState<option>({
    id: 0,
    label: ''
  })

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    getValues,
    formState: { errors }
  } = useForm<IFormMenuCategory>({
    defaultValues: {
      menuCategoryName: '',
      menuCategoryCode: '',
      menuCategoryOnFooma: '',
      salesAccountNumber: listSalesAccountNumber[0].value,
      cogsAccountNumber: cogsAccountNumber[0].value,
      discountAccountNumber: discountAccountNumber[0].value,
      themeCategoryOnPOS: 'Blue',
      themeOptionCategoryOnPOS: '',
      menuCategoryDetails: [
        {
          name: '',
          nameOnFooma: '',
          code: '',
          themeColor: ''
        }
      ]
    }
  })

  const {} = useFieldArray({
    name: 'menuCategoryDetails',
    control,
    rules: {
      required: 'This is required'
    }
  })

  useEffect(() => {
    setThemeColorSelected(mapOptionsThemeColor(themeColor)[0])
  }, [])

  useEffect(() => {
    setValue('menuCategoryDetails', listMenuCategoryDetail)
  }, [listMenuCategoryDetail, setValue])

  const filterOptionsSalesAccountNumber = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: { id: number; label: string }) => option.label
  })

  const mapOptionsThemeColor = (lists: IListThemeColor[]) => {
    let tempOption: any = []

    tempOption = lists.map(list => {
      return {
        key: list.themeColor,
        value: list.themeColor,
        label: list.themeColorName,
        fontColor: list.fontColor
      }
    })

    return tempOption
  }

  const filterNameColorToHex = useCallback((nameColor: string) => {
    return themeColor.filter(item => item.themeColorName.toLowerCase() === nameColor.toLowerCase())[0].themeColor
  }, [])

  const leavePage = useCallback(() => {
    reset({
      menuCategoryName: '',
      menuCategoryCode: '',
      menuCategoryOnFooma: '',
      salesAccountNumber: '',
      cogsAccountNumber: '',
      discountAccountNumber: '',
      themeCategoryOnPOS: '',
      themeOptionCategoryOnPOS: '',
      menuCategoryDetails: [
        {
          name: '',
          nameOnFooma: '',
          code: '',
          themeColor: ''
        }
      ]
    })
    router.push(`/menu-category-v2`)
  }, [reset, router])

  const onSubmit = useCallback(
    (val: any) => {
      let tampListMenuCategoryDetail: {
        name: string
        nameOnFooma: string
        code: string
        maxOrderQty: number
        themeColor: string
        position: number
      }[] = []

      listMenuCategoryDetail.map((detail: any, index: number) => {
        tampListMenuCategoryDetail.push({
          name: detail.name,
          nameOnFooma: detail.nameOnFooma,
          code: detail.code,
          maxOrderQty: Number(detail.maxOrderQty),
          themeColor: filterNameColorToHex(detail.themeColorName),
          position: index + 1
        })
      })

      try {
        mutationAddMenuCategory.mutate(
          {
            name: val.menuCategoryName,
            desc_category: val.menuCategoryName,
            foomaName: val.menuCategoryOnFooma,
            code: val.menuCategoryCode,
            salesAccountNumber: val.salesAccountNumber,
            cogsAccountNumber: val.cogsAccountNumber,
            discountAccountNumber: val.discountAccountNumber,
            themeColor: filterNameColorToHex(val.themeCategoryOnPOS),
            isActive: true,
            themeOptionCategory: themeOptionCategoryOnPOS.label,
            menuCategoryDetails: tampListMenuCategoryDetail
          },
          {
            onSuccess(data) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Menu Category'
                  })
                )
                router.push(`/menu-category-v2`)
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [
      dispatch,
      filterNameColorToHex,
      listMenuCategoryDetail,
      mutationAddMenuCategory,
      router,
      themeOptionCategoryOnPOS.label
    ]
  )

  const onDeleteRowMenuCategoryDetail = useCallback(
    (data: IMenuCategoryDetail, index: number) => {
      const updatedItems = listMenuCategoryDetail.filter((item, i) => i !== index)
      if (updatedItems.length > 1) {
        setListMenuCategoryDetail(updatedItems)
        setValue('menuCategoryDetails', updatedItems)
        getValues()
      } else {
        const temp = {
          name: '',
          nameOnFooma: '',
          code: '',
          themeColor: themeOptionCategoryOnPOS.id === 2 ? themeColorSelected.value : '',
          themeColorName: themeOptionCategoryOnPOS.id === 2 ? themeColorSelected.label : '',
          id: 0,
          fontColor: ''
        }
        setListMenuCategoryDetail([temp])
      }
    },
    [
      listMenuCategoryDetail,
      setValue,
      getValues,
      themeOptionCategoryOnPOS.id,
      themeColorSelected.value,
      themeColorSelected.label
    ]
  )

  const inputCategoryDetailName = useCallback(
    (_idx: number) => {
      return (
        <>
          <TextField
            size='small'
            label='Menu Category Detail Name'
            className='form-control'
            placeholder='Enter Menu Category Detail Name'
            fullWidth
            color='error'
            {...register(`menuCategoryDetails.${_idx}.name`, { required: 'This is required' })}
            error={get(errors, `menuCategoryDetails.${_idx}.name`, '') === '' ? false : true}
            value={listMenuCategoryDetail[_idx].name ?? ''}
            onChange={(val: any) => {
              const temp = listMenuCategoryDetail.map(item => item)
              temp[_idx].name = val.target.value
              setListMenuCategoryDetail(temp)
            }}
          />
          {errors?.menuCategoryDetails && errors?.menuCategoryDetails[_idx]?.name && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.menuCategoryDetails && errors?.menuCategoryDetails[_idx]?.name?.message}
            </FormHelperText>
          )}
        </>
      )
    },
    [errors, listMenuCategoryDetail, register]
  )

  const inputCategoryDetailNameOnFooma = useCallback(
    (_idx: number) => {
      return (
        <>
          <TextField
            size='small'
            label='Menu Category Detail On Fooma'
            className='form-control'
            placeholder='Enter Menu Category Detail On Fooma'
            fullWidth
            color='error'
            {...register(`menuCategoryDetails.${_idx}.nameOnFooma`, { required: 'This is required' })}
            error={get(errors, `menuCategoryDetails.${_idx}.nameOnFooma`, '') === '' ? false : true}
            value={listMenuCategoryDetail[_idx].nameOnFooma ?? ''}
            onChange={(val: any) => {
              const temp = listMenuCategoryDetail.map(item => item)
              temp[_idx].nameOnFooma = val.target.value
              setListMenuCategoryDetail(temp)
            }}
          />
          {errors?.menuCategoryDetails && errors?.menuCategoryDetails[_idx]?.nameOnFooma && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.menuCategoryDetails && errors?.menuCategoryDetails[_idx]?.nameOnFooma?.message}
            </FormHelperText>
          )}
        </>
      )
    },
    [errors, listMenuCategoryDetail, register]
  )

  const inputCategoryDetailCode = useCallback(
    (_idx: number) => {
      return (
        <>
          <TextField
            size='small'
            label='Menu Category Detail Code'
            className='form-control'
            placeholder='Enter Menu Category Detail Code'
            fullWidth
            color='error'
            {...register(`menuCategoryDetails.${_idx}.code`, { required: 'This is required' })}
            error={get(errors, `menuCategoryDetails.${_idx}.code`, '') === '' ? false : true}
            value={listMenuCategoryDetail[_idx].code ?? ''}
            onChange={(val: any) => {
              const temp = listMenuCategoryDetail.map(item => item)
              temp[_idx].code = val.target.value
              setListMenuCategoryDetail(temp)
            }}
          />
          {errors?.menuCategoryDetails && errors?.menuCategoryDetails[_idx]?.code && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.menuCategoryDetails && errors?.menuCategoryDetails[_idx]?.code?.message}
            </FormHelperText>
          )}
        </>
      )
    },
    [errors, listMenuCategoryDetail, register]
  )

  const inputMaxOrderQty = useCallback(
    (_idx: number) => {
      return (
        <>
          <TextField
            required
            className='form-control'
            placeholder='Enter Max Order Qty'
            color='error'
            size='small'
            fullWidth
            onKeyPress={event => {
              if (!/[0-9]/.test(event.key)) {
                event.preventDefault()
              }
            }}
            {...register(`menuCategoryDetails.${_idx}.maxOrderQty`, {
              required: 'This is required',
              min: {
                value: 0,
                message: 'Max Order Qty cannot be empty'
              }
            })}
            error={get(errors, `menuCategoryDetails.${_idx}.maxOrderQty`, '') === '' ? false : true}
            value={listMenuCategoryDetail[_idx].maxOrderQty ?? ''}
            onChange={(e: any) => {
              let val = e.target.value
              const temp = listMenuCategoryDetail.map(item => item)
              temp[_idx].maxOrderQty = val
              setValue(`menuCategoryDetails.${_idx}.maxOrderQty`, val)
              setListMenuCategoryDetail(temp)
            }}
          />
          {errors?.menuCategoryDetails && errors?.menuCategoryDetails[_idx]?.maxOrderQty && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.menuCategoryDetails && errors?.menuCategoryDetails[_idx]?.maxOrderQty?.message}
            </FormHelperText>
          )}
        </>
      )
    },
    [errors, listMenuCategoryDetail, register, setValue]
  )

  const listThemeColor = useCallback(
    (_idx: number) => {
      return (
        <>
          <Autocomplete
            id='combo-box-demo'
            disabled={themeOptionCategoryOnPOS.id === 2}
            size='small'
            fullWidth
            options={themeColor || []}
            getOptionLabel={options => options.themeColorName ?? ''}
            isOptionEqualToValue={(option, value) => option.themeColor === value.themeColor}
            value={listMenuCategoryDetail[_idx] || null}
            onChange={(_, values) => {
              const temp = listMenuCategoryDetail.map(item => item)
              values &&
                (temp[_idx] = {
                  ...temp[_idx],
                  themeColor: values.themeColor,
                  themeColorName: values.themeColorName,
                  fontColor: values.fontColor
                })
              setListMenuCategoryDetail(temp)
            }}
            renderOption={(props, option: any) => (
              <Box component='li' {...props}>
                <Box
                  sx={{ backgroundColor: option.themeColor, height: '20px', width: '20px', borderRadius: '5px' }}
                  mr={2}
                ></Box>
                {option.themeColorName}
              </Box>
            )}
            renderInput={params => (
              <TextField
                {...params}
                className='form-control'
                placeholder='Choose Theme Color'
                color='error'
                size='small'
                required
                error={get(errors, `menuCategoryDetails.${_idx}.themeColorName`, '') === '' ? false : true}
                {...register(`menuCategoryDetails.${_idx}.themeColorName`, {
                  required: 'This is required'
                })}
              />
            )}
          />
          {errors?.menuCategoryDetails && errors?.menuCategoryDetails[_idx]?.themeColorName && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.menuCategoryDetails && errors?.menuCategoryDetails[_idx]?.themeColorName?.message}
            </FormHelperText>
          )}
        </>
      )
    },
    [errors, listMenuCategoryDetail, register, themeOptionCategoryOnPOS.id]
  )

  const renderDetailMenuCategory = useMemo(() => {
    return (
      <Card sx={{ marginTop: '2rem' }}>
        <CardHeader
          title='Menu Category Detail'
          action={
            <Button
              variant='contained'
              onClick={() =>
                setListMenuCategoryDetail(prev => [
                  ...prev,
                  {
                    name: '',
                    nameOnFooma: '',
                    code: '',
                    themeColor: themeOptionCategoryOnPOS.id === 2 ? themeColorSelected.value : '',
                    themeColorName: themeOptionCategoryOnPOS.id === 2 ? themeColorSelected.label : '',
                    id: 0,
                    fontColor: ''
                  }
                ])
              }
            >
              ADD CATEGORY DETAIL
            </Button>
          }
        />
        <Grid container spacing={5}>
          <Grid item xs={12}>
            <MaterialReactTable
              columns={columnsMenuCategoryDetail(
                onDeleteRowMenuCategoryDetail,
                inputCategoryDetailName,
                inputCategoryDetailNameOnFooma,
                inputCategoryDetailCode,
                inputMaxOrderQty,
                listThemeColor
              )}
              data={listMenuCategoryDetail ?? []}
              autoResetPageIndex={false}
              enableRowOrdering
              enableSorting={false}
              enableTopToolbar={false}
              enablePagination={false}
              muiTableBodyRowDragHandleProps={({ table }) => ({
                onDragEnd: () => {
                  const { draggingRow, hoveredRow } = table.getState()
                  if (hoveredRow && draggingRow) {
                    listMenuCategoryDetail.splice(
                      (hoveredRow as MRT_Row<IMenuCategoryDetail>).index,
                      0,
                      listMenuCategoryDetail.splice(draggingRow.index, 1)[0]
                    )
                    setValue('menuCategoryDetails', [...listMenuCategoryDetail])
                    setListMenuCategoryDetail([...listMenuCategoryDetail])
                  }
                }
              })}
            />
          </Grid>
        </Grid>
      </Card>
    )
  }, [
    inputCategoryDetailCode,
    inputCategoryDetailName,
    inputCategoryDetailNameOnFooma,
    inputMaxOrderQty,
    listMenuCategoryDetail,
    listThemeColor,
    onDeleteRowMenuCategoryDetail,
    setValue,
    themeColorSelected.label,
    themeColorSelected.value,
    themeOptionCategoryOnPOS.id
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='Add Menu Category' />
          <CardContent>
            <Grid container rowSpacing={5} columnSpacing={5}>
              <Grid item xs={12}>
                <TextField
                  required
                  size='small'
                  label='Menu Category'
                  className='form-control'
                  placeholder='Enter Menu Category'
                  fullWidth
                  {...register('menuCategoryName', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'menuCategoryName.message', '') === '' ? false : true}
                />
                {errors.menuCategoryName && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.menuCategoryName.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={6}>
                <TextField
                  required
                  size='small'
                  label='Menu Category Code'
                  className='form-control'
                  placeholder='Enter Menu Code'
                  fullWidth
                  {...register('menuCategoryCode', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'menuCategoryCode.message', '') === '' ? false : true}
                />
                {errors.menuCategoryCode && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.menuCategoryCode.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={6}>
                <TextField
                  required
                  size='small'
                  label='Menu Category on Fooma'
                  className='form-control'
                  placeholder='Enter Menu on Fooma'
                  fullWidth
                  {...register('menuCategoryOnFooma', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'menuCategoryOnFooma.message', '') === '' ? false : true}
                />
                {errors.menuCategoryOnFooma && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.menuCategoryOnFooma.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12}>
                <Typography variant='h6' component='h3'>
                  Accounting
                </Typography>
              </Grid>
              <Grid item xs={4}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={listSalesAccountNumber || []}
                  sx={{ width: '100%' }}
                  getOptionLabel={(options: any) => options.label}
                  renderInput={params => (
                    <TextField
                      {...params}
                      required
                      className='form-control'
                      placeholder='Choose Sales Account Number'
                      size='small'
                      label='Sales Account Number'
                      color='error'
                      {...register('salesAccountNumber', {
                        required: 'This is required'
                      })}
                      error={get(errors, 'salesAccountNumber.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.salesAccountNumber && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.salesAccountNumber.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={4}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={cogsAccountNumber || []}
                  filterOptions={filterOptionsSalesAccountNumber}
                  getOptionLabel={(options: any) => options.label}
                  sx={{ width: '100%' }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      required
                      className='form-control'
                      placeholder='Choose COGS Account Number'
                      size='small'
                      label='COGS Account Number'
                      color='error'
                      {...register('cogsAccountNumber', {
                        required: 'This is required'
                      })}
                      error={get(errors, 'cogsAccountNumber.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.cogsAccountNumber && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.cogsAccountNumber.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={4}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={discountAccountNumber || []}
                  filterOptions={filterOptionsSalesAccountNumber}
                  getOptionLabel={(options: any) => options.label}
                  sx={{ width: '100%' }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      required
                      className='form-control'
                      placeholder='Choose Discount Account Number'
                      size='small'
                      label='Discount Account Number'
                      color='error'
                      {...register('discountAccountNumber', {
                        required: 'This is required'
                      })}
                      error={get(errors, 'discountAccountNumber.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.discountAccountNumber && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.discountAccountNumber.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12}>
                <Typography variant='h6' component='h3'>
                  Theme
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={mapOptionsThemeColor(themeColor) || []}
                  defaultValue={mapOptionsThemeColor(themeColor)[0]}
                  getOptionLabel={(option: any) => option.label}
                  isOptionEqualToValue={(option, value) => option.key === value.key}
                  sx={{ width: '100%' }}
                  onChange={(e, values: IListOptionColor) => {
                    setThemeOptionCategoryOnPOS({
                      id: 0,
                      label: ''
                    })
                    if (values !== null) {
                      setThemeColorSelected(values)
                    }
                    setValue('themeOptionCategoryOnPOS', '')
                  }}
                  renderOption={(props, option: any) => (
                    <Box component='li' {...props}>
                      <Box
                        sx={{ backgroundColor: option.value, height: '20px', width: '20px', borderRadius: '5px' }}
                        mr={2}
                      ></Box>
                      {option.label}
                    </Box>
                  )}
                  renderInput={params => (
                    <TextField
                      {...params}
                      required
                      className='form-control'
                      placeholder='Choose Theme Category on POS'
                      size='small'
                      label='Theme Category on POS'
                      color='error'
                      {...register('themeCategoryOnPOS', {
                        required: 'This is required'
                      })}
                      error={get(errors, 'themeCategoryOnPOS.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.themeCategoryOnPOS && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.themeCategoryOnPOS.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={listOptionCategory || []}
                  getOptionLabel={(options: any) => options.label}
                  sx={{ width: '100%' }}
                  value={themeOptionCategoryOnPOS}
                  onChange={(e, values) => {
                    const newListCategoryDetail = [...listMenuCategoryDetail]

                    setThemeOptionCategoryOnPOS({
                      id: values ? values.id : 0,
                      label: values ? values.label : ''
                    })

                    if (values?.id === 2) {
                      listMenuCategoryDetail.map((item, index) => {
                        newListCategoryDetail[index].themeColor = themeColorSelected.key
                        newListCategoryDetail[index].themeColorName = themeColorSelected.label
                        setListMenuCategoryDetail(newListCategoryDetail)
                        setValue(`menuCategoryDetails.${index}.themeColor`, themeColorSelected.value)
                      })
                    }
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      required
                      className='form-control'
                      placeholder='Choose Theme Option Category On POS'
                      size='small'
                      label='Theme Option Category On POS'
                      color='error'
                      {...register('themeOptionCategoryOnPOS', {
                        required: 'This is required'
                      })}
                      error={get(errors, 'themeOptionCategoryOnPOS.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.themeOptionCategoryOnPOS && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors.themeOptionCategoryOnPOS.message}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={5}>
                <Typography variant='body2' component='p'>
                  Preview Button on POS
                </Typography>
                <Box
                  sx={{
                    width: '100%',
                    height: '100px',
                    borderRadius: '10px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontWeight: 'bold',
                    backgroundColor: themeColorSelected.value
                  }}
                >
                  <Typography variant='body1' component='p' sx={{ color: themeColorSelected.fontColor }}>
                    {themeColorSelected.label}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {renderDetailMenuCategory}

        <Card sx={{ marginTop: '2rem', padding: '20px' }}>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Button
              size='large'
              disabled={mutationAddMenuCategory.isLoading}
              type='submit'
              variant='contained'
              onClick={handleSubmit(onSubmit)}
            >
              Save Changes
            </Button>
            <Button
              size='large'
              color='secondary'
              variant='outlined'
              onClick={() => {
                toggleModalKeepEditing()
              }}
              disabled={false}
            >
              Cancel
            </Button>
          </Box>
        </Card>

        <ModalInformation openModal={openDialogInformation} toggle={toggleModalInformation} />
        <ModalKeepEditing openModal={openDialogKeepEditing} toggle={toggleModalKeepEditing} leavePage={leavePage} />
      </>
    )
  }, [
    register,
    errors,
    filterOptionsSalesAccountNumber,
    themeOptionCategoryOnPOS,
    themeColorSelected.value,
    themeColorSelected.fontColor,
    themeColorSelected.label,
    themeColorSelected.key,
    renderDetailMenuCategory,
    mutationAddMenuCategory.isLoading,
    handleSubmit,
    onSubmit,
    openDialogInformation,
    toggleModalInformation,
    openDialogKeepEditing,
    toggleModalKeepEditing,
    leavePage,
    setValue,
    listMenuCategoryDetail
  ])

  return RenderMain
}

export default AddMenuCategoryPage
