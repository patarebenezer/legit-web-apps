import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { useFieldArray, useForm } from 'react-hook-form'
import { get } from 'lodash'
import MaterialReactTable, { MRT_Row, MaterialReactTableProps } from 'material-react-table'
import { IListMenuCategoryDetail, IListOptionColor, IListThemeColor, IMenuCategoryDetail } from 'src/types'
import { Button, Card, CardHeader, CardContent, Grid, TextField, FormHelperText, Typography, Box } from '@mui/material'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { columnsMenuCategoryDetail } from 'src/pages/columns'
import ModalInformation from '../ModalInformation'
import { dummyMenuCategoryDetails, listOptionCategory, themeColor } from 'src/dummyData'

type IProps = {
  menuCategoryId: any
}

type option = {
  id: number
  label: string
}

const options = [
  { label: 'The Godfather', id: 1 },
  { label: 'Pulp Fiction', id: 2 },
  { label: '1234ASDF-3', id: 2 }
]

const MainPage = (props: IProps) => {
  const { menuCategoryId } = props
  const router = useRouter()
  const mode = router.route.split('/')[2]
  const [openDialogInformation, setOpenDialogInformation] = useState<boolean>(false)
  const toggleModalInformation = useCallback(() => {
    setOpenDialogInformation(!openDialogInformation)
  }, [openDialogInformation])
  const [listMenuCategory, setListMenuCategory] = useState<IListMenuCategoryDetail>({
    name: '',
    desc_category: '',
    foomaName: '',
    code: '',
    salesAccountNumber: '',
    cogsAccountNumber: '',
    discountAccountNumber: '',
    themeColor: '',
    isActive: true,
    menuCategoryDetails: [
      {
        name: '',
        nameOnFooma: '',
        code: '',
        maxOrderQty: 0,
        themeColor: ''
      }
    ]
  })

  const [listMenuCategoryDetail, setListMenuCategoryDetail] = useState<IMenuCategoryDetail[]>([
    {
      name: '',
      nameOnFooma: '',
      code: '',
      maxOrderQty: 0,
      themeColor: ''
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
  } = useForm({
    defaultValues: {
      menuCategory: '',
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
          maxOrderQty: 0,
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
    if (mode === 'detail') {
      setValue(
        'menuCategoryDetails',
        addColorNameMenuCategoryDetail(dummyMenuCategoryDetails.menuCategoryDetails, themeColor)
      )
      setListMenuCategory(dummyMenuCategoryDetails)
      setListMenuCategoryDetail(
        addColorNameMenuCategoryDetail(dummyMenuCategoryDetails.menuCategoryDetails, themeColor)
      )
      setThemeColorSelected(mapOptionThemeColorSelected(dummyMenuCategoryDetails.themeColor, themeColor))
    }
  }, [mode, setValue])

  useEffect(() => {
    if (mode === 'detail') {
      setValue('menuCategory', listMenuCategory.name)
      setValue('menuCategoryCode', listMenuCategory.code)
      setValue('menuCategoryOnFooma', listMenuCategory.foomaName)
      setValue('salesAccountNumber', mapOption(listMenuCategory.salesAccountNumber))
      setValue('cogsAccountNumber', listMenuCategory.cogsAccountNumber)
      setValue('discountAccountNumber', listMenuCategory.discountAccountNumber)
      setValue('themeCategoryOnPOS', listMenuCategory.themeColor)
    }
  }, [
    listMenuCategory.code,
    listMenuCategory.cogsAccountNumber,
    listMenuCategory.discountAccountNumber,
    listMenuCategory.foomaName,
    listMenuCategory.name,
    listMenuCategory.salesAccountNumber,
    listMenuCategory.themeColor,
    mode,
    setValue
  ])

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
      console.log(val)
      console.log(filterColorTheme(listMenuCategoryDetail, themeColor))
    },
    [listMenuCategoryDetail]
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

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleSaveRow: MaterialReactTableProps<IMenuCategoryDetail>['onEditingRowSave'] = async ({
    exitEditingMode,
    row,
    values
  }) => {
    listMenuCategoryDetail[row.index] = values
    setListMenuCategoryDetail([...listMenuCategoryDetail])
    exitEditingMode() //required to exit editing mode
  }

  const RenderMain = useMemo(() => {
    console.log(options.find((item: any) => item.label === listMenuCategory.salesAccountNumber))
    return (
      <>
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
                  {...register('menuCategory', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'menuCategory.message', '') === '' ? false : true}
                />
                {errors.menuCategory && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.menuCategory.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={6}>
                <TextField
                  required
                  size='small'
                  label='Menu Category Code'
                  className='form-control'
                  placeholder='Enter Menu Category'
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
                  options={options || []}
                  // filterOptions={filterOptionsSalesAccountNumber}
                  sx={{ width: '100%' }}
                  // onChange={(e, values) => console.log({ e, values })
                  getOptionLabel={(options: any) => options.label}
                  defaultValue={
                    options && options.find((item: any) => item.label === listMenuCategory.salesAccountNumber)
                  }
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
                        // required: 'This is required'
                      })}
                      error={get(errors, 'salesAccountNumber.message', '') === '' ? false : true}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={4}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={options || []}
                  filterOptions={filterOptionsSalesAccountNumber}
                  getOptionLabel={(options: any) => options.label}
                  sx={{ width: '100%' }}
                  // onChange={(e, values) => console.log({ e, values })}
                  isOptionEqualToValue={(option, value) => option.key === value.key}
                  defaultValue={mapOption(listMenuCategory.cogsAccountNumber)}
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
                        // required: 'This is required'
                      })}
                      error={get(errors, 'cogsAccountNumber.message', '') === '' ? false : true}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={4}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={options || []}
                  filterOptions={filterOptionsSalesAccountNumber}
                  getOptionLabel={(options: any) => options.label}
                  isOptionEqualToValue={(option, value) => option.key === value.key}
                  sx={{ width: '100%' }}
                  // onChange={(e, values) => console.log({ e, values })}
                  defaultValue={mapOption(listMenuCategory.discountAccountNumber)}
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
                        // required: 'This is required'
                      })}
                      error={get(errors, 'discountAccountNumber.message', '') === '' ? false : true}
                    />
                  )}
                />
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
                  // filterOptions={filterOptionsSalesAccountNumber}
                  getOptionLabel={(option: any) => option.label}
                  defaultValue={mapOptionThemeColorSelected(listMenuCategory.themeColor, themeColor)}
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
                        // required: 'This is required'
                      })}
                      error={get(errors, 'themeCategoryOnPOS.message', '') === '' ? false : true}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={listOptionCategory || []}
                  filterOptions={filterOptionsSalesAccountNumber}
                  getOptionLabel={(options: any) => options.label}
                  sx={{ width: '100%' }}
                  value={themeOptionCategoryOnPOS}
                  onChange={(e, values) => {
                    const newListCategoryDetail = [...listMenuCategoryDetail]

                    setThemeOptionCategoryOnPOS({
                      id: values ? values.id : 0,
                      label: values ? values.label : ''
                    })

                    listMenuCategoryDetail.map((item, index) => {
                      newListCategoryDetail[index].themeColor = themeColorSelected.key
                      newListCategoryDetail[index].themeColorName = themeColorSelected.label
                      setListMenuCategoryDetail(newListCategoryDetail)
                      setValue(`menuCategoryDetails.${index}.themeColor`, themeColorSelected.value)
                    })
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
                        // required: 'This is required'
                      })}
                      error={get(errors, 'themeOptionCategoryOnPOS.message', '') === '' ? false : true}
                    />
                  )}
                />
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
                      maxOrderQty: 0,
                      themeColor: '',
                      themeColorName: ''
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
                  mapOptionsThemeColor(themeColor),
                  themeOptionCategoryOnPOS
                )}
                data={listMenuCategoryDetail ?? []}
                autoResetPageIndex={false}
                enableRowOrdering
                editingMode='row'
                enableEditing
                onEditingRowSave={handleSaveRow}
                enableSorting={false}
                enableTopToolbar={false}
                enablePagination={false}
                displayColumnDefOptions={{
                  'mrt-row-actions': {
                    header: 'Edit' //change "Actions" to "Edit"
                    //use a text button instead of a icon button
                  }
                }}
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

        <Card sx={{ marginTop: '2rem', padding: '20px' }}>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Button size='large' disabled={false} type='submit' variant='contained' onClick={handleSubmit(onSubmit)}>
              Save Changes
            </Button>
            <Button
              size='large'
              color='secondary'
              variant='outlined'
              onClick={() => {
                reset({
                  menuCategory: '',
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
                      maxOrderQty: 0,
                      themeColor: ''
                    }
                  ]
                })
                router.push(`/menu-category`)
              }}
              disabled={false}
            >
              Cancel
            </Button>
          </Box>
        </Card>

        <ModalInformation openModal={openDialogInformation} toggle={toggleModalInformation} />
      </>
    )
  }, [
    register,
    errors,
    filterOptionsSalesAccountNumber,
    listMenuCategory.salesAccountNumber,
    listMenuCategory.cogsAccountNumber,
    listMenuCategory.discountAccountNumber,
    listMenuCategory.themeColor,
    themeOptionCategoryOnPOS,
    themeColorSelected.value,
    themeColorSelected.fontColor,
    themeColorSelected.label,
    themeColorSelected.key,
    onDeleteRowMenuCategoryDetail,
    listMenuCategoryDetail,
    handleSaveRow,
    handleSubmit,
    onSubmit,
    openDialogInformation,
    toggleModalInformation,
    setValue,
    reset,
    router
  ])

  return RenderMain
}

export default MainPage
