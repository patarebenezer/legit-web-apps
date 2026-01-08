import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { useFieldArray, useForm } from 'react-hook-form'
import { get } from 'lodash'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import { IFormMenuCategoryEdit, IListOptionColor, IListThemeColor, IMenuCategoryDetail } from 'src/types'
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
  FormControl,
  FormLabel,
  RadioGroup,
  Radio,
  FormControlLabel,
  Breadcrumbs
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { columnsMenuCategoryDetail } from 'src/pages/columns'
import {
  cogsAccountNumber,
  discountAccountNumber,
  listOptionCategory,
  listSalesAccountNumber,
  themeColor
} from 'src/dummyData'
import ModalInformation from 'src/components/ModalInformation'
import { useGetMenuCategoryById, useUpdateMenuCategory } from 'src/hooks'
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
    View Menu Category
  </Typography>
]

const EditMenuCategoryPage = (props: any) => {
  const { menuCategoryId } = props
  const router = useRouter()
  const dispatch = useAppDispatch()

  const dataDetailMenuCategory = useGetMenuCategoryById({ menuCategoryId })
  const mutationUpdateMenuCategory = useUpdateMenuCategory()

  const { data } = dataDetailMenuCategory

  const mode = router.route.split('/')[2]

  const [openDialogInformation, setOpenDialogInformation] = useState<boolean>(false)
  const toggleModalInformation = useCallback(() => {
    setOpenDialogInformation(!openDialogInformation)
  }, [openDialogInformation])

  const [isActive, setisActive] = useState<boolean>(false)
  const [listMenuCategoryDetail, setListMenuCategoryDetail] = useState<IMenuCategoryDetail[]>([])

  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)
  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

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
    watch,
    formState: { errors }
  } = useForm<IFormMenuCategoryEdit>({
    defaultValues: {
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

  const watchState = watch()

  const {} = useFieldArray({
    name: 'menuCategoryDetails',
    control,
    rules: {
      required: 'This is required'
    }
  })

  useEffect(() => {
    setValue('menuCategoryDetails', listMenuCategoryDetail)
  }, [listMenuCategoryDetail, setValue])

  const addColorNameMenuCategoryDetail = (menuCategoryDetails: any[], themeColor: any[]) => {
    return menuCategoryDetails.map(item => {
      const color = themeColor.find(c => c.themeColor === item.themeColor)
      return {
        ...item,
        themeColorName: color ? color.themeColorName : ''
      }
    })
  }

  useEffect(() => {
    if (mode === 'detail' && data?.data) {
      setListMenuCategoryDetail(addColorNameMenuCategoryDetail(data?.data.menuCategoryDetails, themeColor))
      setThemeColorSelected(mapOptionThemeColorSelected(data?.data.themeColor, themeColor))
    }
  }, [data?.data, data?.data.menuCategoryDetails, mode, setValue])

  const filterNameColorToHex = useCallback((nameColor: string) => {
    return themeColor.filter(item => item.themeColorName.toLowerCase() === nameColor.toLowerCase())[0].themeColor
  }, [])

  const filterHexToNameColor = useCallback((hexColor: string) => {
    return themeColor.filter((item: any) => item.themeColor.toLowerCase() === hexColor.toLowerCase())[0]
  }, [])

  const filterlabelToGetId = useCallback((data: any[], value: any) => {
    let tempOption = {
      id: 0,
      label: ''
    }

    let item = data.find((item: any) => item?.label?.toLowerCase() === value?.toLowerCase())

    tempOption = {
      id: item?.id ? item.id : 0,
      label: value ? value : ''
    }

    return tempOption
  }, [])

  useEffect(() => {
    if (mode === 'detail' && data) {
      setValue('name', data?.data.name)
      setValue('menuCategoryCode', data?.data.code)
      setValue('menuCategoryOnFooma', data?.data.foomaName)
      setValue('themeCategoryOnPOS', filterHexToNameColor(data?.data.themeColor).themeColorName)
      setValue('salesAccountNumber', data?.data.salesAccountNumber)
      setValue('discountAccountNumber', data?.data.discountAccountNumber)
      setValue('cogsAccountNumber', data?.data.cogsAccountNumber)
      setValue('themeOptionCategoryOnPOS', data?.data.themeOptionCategory)
      setThemeOptionCategoryOnPOS(filterlabelToGetId(listOptionCategory, data?.data.themeOptionCategory))
      setisActive(data?.data.isActive)
    }
  }, [
    data,
    data?.data,
    data?.data.code,
    data?.data.cogsAccountNumber,
    data?.data.discountAccountNumber,
    data?.data.foomaName,
    data?.data.name,
    data?.data.salesAccountNumber,
    data?.data.themeColor,
    filterHexToNameColor,
    filterlabelToGetId,
    mode,
    setValue
  ])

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

  const mapOptionThemeColorSelected = (themeSelected: string, themeColor: any) => {
    let tempOption: any = ''
    const color = themeColor.find((tc: any) => tc.themeColor.toLowerCase() === themeSelected.toLowerCase())

    tempOption = {
      key: color ? color.themeColor : '',
      value: color ? color.themeColor : '',
      label: color ? color.themeColorName : '',
      fontColor: color ? color.fontColor : ''
    }

    return tempOption
  }

  const mapOption = (data: any) => {
    let tempOption: any = []

    tempOption = {
      key: data,
      value: data,
      label: data,
      fontColor: data
    }

    return tempOption
  }

  const mapOptionColor = (color: any) => {
    let tempOption: any = []
    tempOption = {
      key: color.themeColor,
      value: color.themeColor,
      label: color.themeColorName,
      fontColor: color.fontColor
    }
    return tempOption
  }

  function filterColorTheme(menuCategoryDetails: any[], themeColor: any[]) {
    return menuCategoryDetails.map((item: any) => {
      const color = themeColor.find(tc => tc.themeColorName === item.themeColorName)
      return {
        ...item,
        themeColor: color ? color.themeColor : ''
      }
    })
  }

  const onSubmit = useCallback(
    (val: any) => {
      let tempMenuCategoryDetail: {
        menuCategoryDetailId?: string
        name: string
        nameOnFooma: string
        code: string
        maxOrderQty: number
        themeColor: string
        position: number
      }[] = []

      filterColorTheme(listMenuCategoryDetail, themeColor).map((item, index) => {
        if (typeof item.id === 'string') {
          tempMenuCategoryDetail.push({
            menuCategoryDetailId: item.id,
            name: item.name,
            nameOnFooma: item.nameOnFooma,
            code: item.code,
            maxOrderQty: Number(item.maxOrderQty),
            themeColor: item.themeColor,
            position: index + 1
          })
        } else {
          tempMenuCategoryDetail.push({
            name: item.name,
            nameOnFooma: item.nameOnFooma,
            code: item.code,
            maxOrderQty: Number(item.maxOrderQty),
            themeColor: item.themeColor,
            position: index + 1
          })
        }
      })

      try {
        mutationUpdateMenuCategory.mutate(
          {
            menuCategoryId: data?.data.id,
            name: val.name,
            desc_category: val.name,
            foomaName: val.menuCategoryOnFooma,
            code: val.menuCategoryCode,
            salesAccountNumber: val.salesAccountNumber,
            cogsAccountNumber: val.cogsAccountNumber,
            discountAccountNumber: val.discountAccountNumber,
            themeColor: filterNameColorToHex(val.themeCategoryOnPOS),
            isActive: isActive,
            menuCategoryDetails: tempMenuCategoryDetail,
            themeOptionCategory: themeOptionCategoryOnPOS.label
          },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Menu Category'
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
      data?.data.id,
      dispatch,
      filterNameColorToHex,
      isActive,
      listMenuCategoryDetail,
      mutationUpdateMenuCategory,
      router,
      themeOptionCategoryOnPOS.label
    ]
  )

  const onDeleteRowMenuCategoryDetail = useCallback(
    (data: IMenuCategoryDetail, index: number) => {
      const updatedItems = listMenuCategoryDetail.filter((item, i) => i !== index)
      if (updatedItems.length > 0) {
        setListMenuCategoryDetail(updatedItems)
        setValue('menuCategoryDetails', updatedItems)
        getValues()
      }
    },
    [listMenuCategoryDetail, setValue, getValues]
  )

  const leavePage = useCallback(() => {
    reset({
      name: '',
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
          <CardHeader
            title='View Menu Category'
            action={
              <Button variant='contained' onClick={() => setOpenDialogInformation(true)}>
                Information
              </Button>
            }
          />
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
                  defaultValue={data?.data?.name}
                  {...register('name', {
                    required: 'This is required'
                  })}
                  color='error'
                  InputLabelProps={{ shrink: true }}
                  error={get(errors, 'name.message', '') === '' ? false : true}
                />
                {errors.name && <FormHelperText sx={{ color: 'error.main' }}>{errors.name.message}</FormHelperText>}
              </Grid>
              <Grid item xs={6}>
                <TextField
                  required
                  size='small'
                  label='Menu Category Code'
                  className='form-control'
                  placeholder='Enter Menu Code'
                  defaultValue={data?.data.code}
                  fullWidth
                  {...register('menuCategoryCode', {
                    required: 'This is required'
                  })}
                  color='error'
                  InputLabelProps={{ shrink: true }}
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
                  InputLabelProps={{ shrink: true }}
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
                {data && (
                  <>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={listSalesAccountNumber || []}
                      sx={{ width: '100%' }}
                      getOptionLabel={(options: any) => options.label}
                      value={mapOption(watchState.salesAccountNumber)}
                      onChange={(_, values) => {
                        setValue('salesAccountNumber', values.value)
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          required
                          className='form-control'
                          placeholder='Choose Sales Account Number'
                          size='small'
                          label='Sales Account Number'
                          {...register('salesAccountNumber', {
                            required: 'This is required'
                          })}
                          color='error'
                          error={get(errors, 'salesAccountNumber.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors.salesAccountNumber && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.salesAccountNumber.message}</FormHelperText>
                    )}
                  </>
                )}
              </Grid>
              <Grid item xs={4}>
                {data && (
                  <>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={cogsAccountNumber || []}
                      getOptionLabel={(options: any) => options.label}
                      sx={{ width: '100%' }}
                      value={mapOption(watchState.cogsAccountNumber)}
                      onChange={(_, values) => {
                        setValue('cogsAccountNumber', values.value)
                      }}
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
                  </>
                )}
              </Grid>
              <Grid item xs={4}>
                {data && (
                  <>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={discountAccountNumber || []}
                      getOptionLabel={(options: any) => options.label}
                      sx={{ width: '100%' }}
                      value={mapOption(watchState.discountAccountNumber)}
                      onChange={(_, values) => {
                        setValue('discountAccountNumber', values.value)
                      }}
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
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors.discountAccountNumber.message}
                      </FormHelperText>
                    )}
                  </>
                )}
              </Grid>
              <Grid item xs={12}>
                <Typography variant='h6' component='h3'>
                  Theme
                </Typography>
              </Grid>
              <Grid item xs={6}>
                {data && (
                  <>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={mapOptionsThemeColor(themeColor) || []}
                      getOptionLabel={(option: any) => option.label}
                      defaultValue={mapOptionColor(filterHexToNameColor(data?.data.themeColor))}
                      sx={{ width: '100%' }}
                      onChange={(_, values: IListOptionColor) => {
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
                  </>
                )}
              </Grid>
              <Grid item xs={6}>
                {data && (
                  <>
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
                  </>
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
              <Grid item xs={12}>
                {data && (
                  <FormControl>
                    <FormLabel id='demo-row-radio-buttons-group-label'>Status</FormLabel>
                    <RadioGroup
                      row
                      aria-labelledby='demo-row-radio-buttons-group-label'
                      value={isActive}
                      onChange={(e: any) => {
                        e.target.value === 'true' ? setisActive(true) : setisActive(false)
                      }}
                    >
                      <FormControlLabel value={true} control={<Radio />} label='Active' />
                      <FormControlLabel value={false} control={<Radio />} label='Inactive' />
                    </RadioGroup>
                  </FormControl>
                )}
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {renderDetailMenuCategory}

        <Card sx={{ marginTop: '2rem', padding: '20px' }}>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Button
              size='large'
              disabled={mutationUpdateMenuCategory.isLoading}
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

        <ModalInformation openModal={openDialogInformation} toggle={toggleModalInformation} data={data?.data} />
        <ModalKeepEditing openModal={openDialogKeepEditing} toggle={toggleModalKeepEditing} leavePage={leavePage} />
      </>
    )
  }, [
    data,
    register,
    errors,
    watchState.salesAccountNumber,
    watchState.cogsAccountNumber,
    watchState.discountAccountNumber,
    filterHexToNameColor,
    themeOptionCategoryOnPOS,
    themeColorSelected.value,
    themeColorSelected.fontColor,
    themeColorSelected.label,
    themeColorSelected.key,
    isActive,
    renderDetailMenuCategory,
    mutationUpdateMenuCategory.isLoading,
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

export default EditMenuCategoryPage
