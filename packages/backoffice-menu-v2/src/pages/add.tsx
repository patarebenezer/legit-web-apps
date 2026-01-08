import React, { useMemo, useCallback, useState, useEffect } from 'react'
import {
  Button,
  FormControl,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  TextField,
  Typography,
  Card,
  InputAdornment,
  CardHeader,
  Box,
  CardContent,
  Switch,
  Checkbox,
  Breadcrumbs,
  Link
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import {
  useAddMenu,
  useGetListGroup,
  useGetListPreferences,
  useGetListMenuCategoryDetail,
  useGetListMenuTag,
  useGetListVariantCategory,
  useGetDetailVariantCategory,
  useGetListMenuBundle,
  useGetListTax,
  useGetListInventoryAlert
} from '../hooks'
import { NumericFormat } from 'react-number-format'
import * as Utils from '@backoffice/utils'
import Autocomplete from '@mui/material/Autocomplete'
import { isEmpty } from 'lodash'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import ModalAddVariantCategory from 'src/components/ModalAddVariantCategory'
import { Dropzone, ModalInventoryAlert } from 'src/components'
import { DetailMenuBundle, IListMenuBundle, IListVariantCategory, optionInventoryAlert, optionTax } from 'src/types'
import columnsVariantCategory from './columnVariantCategory'
import columnsVariant from './columnVariant'
import useGetListMenuCategory from 'src/hooks/useGetListMenuCategory'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import columnsMenuBundle from './columnMenuBundle'
import { NavigateNext } from '@mui/icons-material'

interface IFormInput {
  menuName: string
  menuShortName: string
  menuCode: string
  menuCategory: any
  menuCategoryDetail: any
  preference: any
  menuTag: any
  billOfMaterial: any
  group: any
  startDate: string
  endDate: string
  description: string
  salesAccountNumber: string
  COGSAccountNumber: string
  discountAccountNumber: string
  priceBeforeTax: number
  priceAfterTax: number
  taxValue: optionTax | null
  theme: OptionColor
  variantCategoryIds: number[]

  checkerStationList: any
  stationList: any
  inventoryLevelType: optionInventoryAlert | null
  inventoryThreshold: number
}

interface OptionBoM {
  bomId: number
  bomName: string
}

interface OptionColor {
  colorTheme: string
  colorCodeTheme: string
  colorFont: string
  colorCodeFont: string
}

const breadcrumbs = [
  <Link key='1' href='/home' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/home' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Product</Typography>
  </Link>,
  <Link key='3' href='/menu-v2' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Menu</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add Menu
  </Typography>
]

export function AddMenu() {
  const listBoM = useMemo((): OptionBoM[] => {
    return [
      {
        bomId: 52,
        bomName: 'Menu Extra Chilli Oil'
      },
      {
        bomId: 53,
        bomName: 'Menu Extra Sambal Korek'
      },
      {
        bomId: 54,
        bomName: 'Menu Extra Sei Ayam Juicy 30gr'
      },
      {
        bomId: 55,
        bomName: 'Menu Extra Sei Sapi Premium 30gr'
      },
      {
        bomId: 56,
        bomName: 'Menu Fruit Tea Btl [@500ML](profile/500ML)'
      },
      {
        bomId: 57,
        bomName: 'Menu Greentea Pokka - Can@330ml'
      },
      {
        bomId: 58,
        bomName: 'Menu Heineken - Can@320ml'
      },
      {
        bomId: 59,
        bomName: 'Menu Kung Pao Chicken'
      },
      {
        bomId: 60,
        bomName: 'Menu Kung Pao Chicken Ala Carte 2 Person'
      }
    ]
  }, [])

  const dummyColorOption = useMemo((): OptionColor[] => {
    return [
      {
        colorTheme: 'Blue',
        colorCodeTheme: '#006AFF',
        colorFont: 'White',
        colorCodeFont: '#FFFFFF'
      },
      {
        colorTheme: 'Red',
        colorCodeTheme: '#FF0000',
        colorFont: 'White',
        colorCodeFont: '#FFFFFF'
      },
      {
        colorTheme: 'Yellow',
        colorCodeTheme: '#FFF500',
        colorFont: 'Black',
        colorCodeFont: '#000000'
      },
      {
        colorTheme: 'Green',
        colorCodeTheme: '#00FF19',
        colorFont: 'Black',
        colorCodeFont: '#000000'
      },
      {
        colorTheme: 'Blue Ocean',
        colorCodeTheme: '#00CAFF',
        colorFont: 'Black',
        colorCodeFont: '#000000'
      },
      {
        colorTheme: 'Purple',
        colorCodeTheme: '#B500FF',
        colorFont: 'White',
        colorCodeFont: '#FFFFFF'
      },
      {
        colorTheme: 'Orange',
        colorCodeTheme: '#FF8D3B',
        colorFont: 'White',
        colorCodeFont: '#FFFFFF'
      },
      {
        colorTheme: 'Cream',
        colorCodeTheme: '#ECE5DA',
        colorFont: 'Black',
        colorCodeFont: '#000000'
      },
      {
        colorTheme: 'Brown',
        colorCodeTheme: '#914900',
        colorFont: 'White',
        colorCodeFont: '#FFFFFF'
      },
      {
        colorTheme: 'Grey',
        colorCodeTheme: '#7C7C7C',
        colorFont: 'White',
        colorCodeFont: '#FFFFFF'
      }
    ]
  }, [])

  const DateNow = new Date().toISOString().slice(0, 10)
  const router = useRouter()
  const dispatch = useAppDispatch()

  const [dataVariantCategory, setDataVariantCategory] = useState<Array<IListVariantCategory>>([])
  const [dataMenuBundle, setDataMenuBundle] = useState<Array<IListMenuBundle>>([
    {
      id: '',
      productName: '',
      productShortName: '',
      category: '',
      categoryDetail: '',
      menuCode: '',
      price: 0,
      quantity: 0,
      priceAfterTax: 0,
      priceBeforeTax: 0
    }
  ])
  const [selectedMenuCategoryId, setSelectedMenuCategoryId] = useState<string>('')
  const [selectedVariantCategoryId, setSelectedVariantCategoryId] = useState<number>(0)

  const mutation = useAddMenu()
  const { data: listGroup, remove: removeListGroup } = useGetListGroup()
  const { data: listPreferences, remove: removeListPreferences } = useGetListPreferences()
  const { data: listMenuCategory, remove: removeListMenuCategory } = useGetListMenuCategory()
  const { data: listMenuTag, remove: removeListMenuTag } = useGetListMenuTag()
  const { data: listMenuBundle, remove: removeListMenuBundle } = useGetListMenuBundle()
  const { data: listVariantCategory, remove: removeListVariantCategory } = useGetListVariantCategory()
  const {
    data: listMenuCategoryDetail,
    refetch: refetchMenuCategoryDetail,
    remove: removeMenuCategoryDetail
  } = useGetListMenuCategoryDetail(selectedMenuCategoryId)
  const {
    data: detailVariantCategory,
    refetch: refetchDetailVariantCategory,
    remove: removeDetailVariantCategory
  } = useGetDetailVariantCategory(selectedVariantCategoryId)
  const { data: listTax, remove: removeListTax } = useGetListTax()
  const { data: listInventoryAlert, remove: removeListInventoryAlert } = useGetListInventoryAlert()
  const [linkImage, setLinkImage] = useState<any>(null)

  const [openModalAddVariantCategory, setOpenModalAddVariantCategory] = useState<boolean>(false)
  const [openModalInventoryAlert, setOpenModalInventoryAlert] = useState<boolean>(false)
  const [isInclusivePrice, setIsInclusivePrice] = useState<boolean>(false)
  const [printZeroValueCheck, setPrintZeroValueCheck] = useState<boolean>(false)
  const [openPriceCheck, setOpenPriceCheck] = useState<boolean>(false)
  const [isUpdateStation, setIsUpdateStation] = useState<boolean>(false)
  const [isPermanentMenu, setIsPermanentMenu] = useState<boolean>(false)
  const [isMenuBundle, setIsMenuBundle] = useState<boolean>(false)
  const [isSubmit, setIsSubmit] = useState<boolean>(false)

  const { handleSubmit, setValue, watch, reset } = useForm<IFormInput>({
    defaultValues: {
      menuName: '',
      menuShortName: '',
      menuCode: '',
      menuCategory: '',
      menuCategoryDetail: '',
      preference: '',
      menuTag: '',
      billOfMaterial: '',
      group: '',
      description: '',
      salesAccountNumber: '',
      COGSAccountNumber: '',
      discountAccountNumber: '',
      taxValue: null,
      theme: dummyColorOption[0],
      variantCategoryIds: [],
      inventoryLevelType: null,
      inventoryThreshold: 0
    }
  })

  const watchState = watch()

  useEffect(() => {
    return () => {
      removeDetailVariantCategory()
      removeListGroup()
      removeListMenuBundle()
      removeListMenuCategory()
      removeListMenuTag()
      removeListPreferences()
      removeListVariantCategory()
      removeMenuCategoryDetail()
      removeListTax()
      removeListInventoryAlert()
    }
  }, [
    removeDetailVariantCategory,
    removeListGroup,
    removeListMenuBundle,
    removeListMenuCategory,
    removeListMenuTag,
    removeListPreferences,
    removeListTax,
    removeListVariantCategory,
    removeMenuCategoryDetail,
    removeListInventoryAlert
  ])

  const onRemoveVariantCategory = useCallback(
    (data: IListVariantCategory) => {
      const temp = dataVariantCategory?.filter(item => item?.variantCategoryId !== data?.variantCategoryId)
      setDataVariantCategory(temp)
    },
    [dataVariantCategory]
  )

  const toggleModalAddVariantCategory = useCallback(() => {
    setOpenModalAddVariantCategory(!openModalAddVariantCategory)
  }, [openModalAddVariantCategory])

  const toggleModalAddInventoryAlert = useCallback(() => {
    setOpenModalInventoryAlert(!openModalInventoryAlert)
  }, [openModalInventoryAlert])

  const handleSelectMenuCategory = useCallback(
    (values: any) => {
      if (!isEmpty(values)) {
        setSelectedMenuCategoryId(values.id)
      }
      setValue('menuCategory', values)
      setValue('menuCategoryDetail', null)
    },
    [setValue]
  )

  const handleChangeMenuCategoryDetail = useCallback(
    (values: any) => {
      setValue('menuCategoryDetail', values)
      setValue('salesAccountNumber', listMenuCategoryDetail?.data.data.salesAccountNumber)
      setValue('COGSAccountNumber', listMenuCategoryDetail?.data.data.cogsAccountNumber)
      setValue('discountAccountNumber', listMenuCategoryDetail?.data.data.discountAccountNumber)
    },
    [listMenuCategoryDetail, setValue]
  )

  const onSubmit = useCallback(
    (val: IFormInput) => {
      if (isSubmit) {
        const preferenceIds = val.preference.map((item: any) => item.preferenceId)
        const tagIds = val.menuTag.map((item: any) => item.id)
        const isEndDateValid = !(!isPermanentMenu && val.startDate > val.endDate)
        const bundleMenus: DetailMenuBundle[] = dataMenuBundle.map(item => ({
          menuId: item.id,
          quantity: item.quantity
        }))
        let totalQty = 0
        dataMenuBundle.forEach(item => {
          totalQty = totalQty + item.quantity
        })

        if (val.startDate < DateNow || !isEndDateValid) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Invalid Effective Date'
            })
          )
        } else if (totalQty < 2 && isMenuBundle) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Min Quantity in Menu Bundle: 2'
            })
          )
        } else if (isEndDateValid) {
          try {
            mutation.mutate(
              {
                name: val.menuName,
                shortName: val.menuShortName,
                menuCode: val.menuCode,
                isActive: true,
                detail: val.description,
                imgUrl: linkImage?.data?.data?.link ?? '',
                productGroup: val.group,
                menuCategoryDetail: val.menuCategoryDetail.id,
                preferenceIds: preferenceIds,
                tagIds: tagIds,
                billOfMaterialId: val.billOfMaterial ? val.billOfMaterial.bomId : null,
                variantCategoryIds: !isMenuBundle ? val.variantCategoryIds : [],
                hasVariant: !isMenuBundle ? !isEmpty(val.variantCategoryIds) : false,
                themeMenuOnPOS: val.theme.colorCodeTheme,
                isInclusive: isInclusivePrice,
                taxValue: val.taxValue?.value || 0,
                priceBeforeTax: val.priceBeforeTax || 0,
                priceAfterTax: val.priceAfterTax || 0,
                printZeroValue: printZeroValueCheck,
                openPrice: openPriceCheck,
                effectiveStartDate: val.startDate,
                effectiveEndDate: isPermanentMenu ? null : val.endDate,
                isBundle: isMenuBundle,
                bundleMenus: isMenuBundle ? bundleMenus : [],
                inventoryLevelType: val.inventoryLevelType ? val.inventoryLevelType.id : '',
                inventoryThreshold:
                  val.inventoryLevelType && val.inventoryLevelType.id !== 'NO_INVENTORY_LEVEL'
                    ? val.inventoryThreshold
                    : 0
              },
              {
                onSuccess(data) {
                  if (data?.status === 200) {
                    dispatch(
                      Utils.utilActions.UtilsShowAlert({
                        type: 'success',
                        msg: 'Success Add Menu'
                      })
                    )
                    removeDetailVariantCategory()
                    setDataVariantCategory([])
                    reset()
                    router.push(`/menu-v2`)
                  }
                },
                onError(err) {
                  console.log('err>>response>>submit', err)
                }
              }
            )
            setIsSubmit(false)
          } catch (error) {
            console.log('err>>response>>submit', error)
          }
        }
      }
    },
    [
      isSubmit,
      isPermanentMenu,
      dataMenuBundle,
      DateNow,
      isMenuBundle,
      dispatch,
      mutation,
      linkImage?.data?.data?.link,
      isInclusivePrice,
      printZeroValueCheck,
      openPriceCheck,
      removeDetailVariantCategory,
      reset,
      router
    ]
  )

  useEffect(() => {
    if (selectedVariantCategoryId) {
      refetchDetailVariantCategory()
      setSelectedVariantCategoryId(0)
    }
  }, [refetchDetailVariantCategory, selectedVariantCategoryId])

  useEffect(() => {
    if (detailVariantCategory) {
      const isExist = dataVariantCategory.some(
        item => item.variantCategoryId === detailVariantCategory.data.variantCategory.variantCategoryId
      )
      if (!isExist) {
        setDataVariantCategory(prev => [...prev, detailVariantCategory.data.variantCategory as IListVariantCategory])
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detailVariantCategory])

  useEffect(() => {
    if (selectedMenuCategoryId) {
      refetchMenuCategoryDetail()
    }
  }, [refetchMenuCategoryDetail, selectedMenuCategoryId])

  useEffect(() => {
    const temp = dataVariantCategory?.map(item => item?.variantCategoryId)
    setValue('variantCategoryIds', temp)
  }, [dataVariantCategory, setValue])

  useEffect(() => {
    setIsSubmit(false)
  }, [watchState])

  const renderMenuPrice = useMemo(() => {
    if (isInclusivePrice) {
      return (
        <Grid item xs={6}>
          <NumericFormat
            className='form-control'
            label='Price After Tax'
            placeholder='Enter Price'
            color='primary'
            fullWidth
            required
            disabled={isMenuBundle}
            allowNegative={false}
            customInput={TextField}
            thousandSeparator='.'
            decimalSeparator=','
            InputProps={{
              startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
            }}
            value={watchState?.priceAfterTax || ''}
            onValueChange={(val: any) => setValue('priceAfterTax', val.floatValue)}
          />
        </Grid>
      )
    } else {
      return (
        <Grid item xs={6}>
          <NumericFormat
            className='form-control'
            label='Price Before Tax'
            placeholder='Enter Price'
            color='primary'
            fullWidth
            required
            disabled={isMenuBundle}
            allowNegative={false}
            customInput={TextField}
            thousandSeparator='.'
            decimalSeparator=','
            InputProps={{
              startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
            }}
            value={watchState?.priceBeforeTax || ''}
            onValueChange={(val: any) => setValue('priceBeforeTax', val.floatValue)}
          />
        </Grid>
      )
    }
  }, [isInclusivePrice, isMenuBundle, setValue, watchState?.priceAfterTax, watchState?.priceBeforeTax])

  const filterListVariantCategory = useMemo(() => {
    return listVariantCategory?.data?.data?.filter(
      (item: any) => !dataVariantCategory?.some(val => val?.variantCategoryId === item?.variantCategoryId)
    )
  }, [dataVariantCategory, listVariantCategory?.data?.data])

  const renderOptionsMenuCategory = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.id}>
        {option.name}
      </li>
    )
  }

  const renderOptionsPreferences = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.preferenceId}>
        {option.preferenceItem}
      </li>
    )
  }

  const renderThemeOption = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.colorCodeTheme}>
        <Box sx={{ backgroundColor: option.colorCodeTheme, height: 20, width: 20, mr: 2, borderRadius: '25%' }} />
        {option.colorTheme}
      </li>
    )
  }

  const renderVariantCategoryTable = useMemo(() => {
    return (
      <Card sx={{ mt: 4 }}>
        <CardHeader
          title='Variant Category'
          action={
            <Button color='primary' onClick={toggleModalAddVariantCategory} variant='contained'>
              Add Variant Category
            </Button>
          }
        />
        <MaterialReactTable
          columns={columnsVariantCategory(onRemoveVariantCategory)}
          data={dataVariantCategory || []}
          enableRowOrdering
          enableTopToolbar={false}
          enableBottomToolbar={false}
          enableFilters={false}
          enableDensityToggle={false}
          enableHiding={false}
          enableFullScreenToggle={false}
          enableSorting={false}
          enableColumnActions={false}
          displayColumnDefOptions={{
            'mrt-row-actions': { header: 'Edit' },
            'mrt-row-drag': { header: 'Sort' },
            'mrt-row-numbers': { header: 'Number' }
          }}
          muiTableBodyRowProps={() => ({ sx: { backgroundColor: '#FFFFFF' } })}
          muiTableBodyRowDragHandleProps={({ table }) => ({
            onDragEnd: () => {
              const { draggingRow, hoveredRow } = table.getState()
              if (hoveredRow && draggingRow) {
                dataVariantCategory.splice(
                  (hoveredRow as MRT_Row<IListVariantCategory>).index,
                  0,
                  dataVariantCategory.splice(draggingRow.index, 1)[0]
                )
                setDataVariantCategory([...dataVariantCategory])
              }
            }
          })}
          renderDetailPanel={({ row }) => (
            <Card>
              <MaterialReactTable
                columns={columnsVariant()}
                data={row?.original?.listVariant || []}
                muiTableBodyRowProps={() => ({ sx: { backgroundColor: '#FFFFFF' } })}
                enableTopToolbar={false}
                enableBottomToolbar={false}
                enableFilters={false}
                enableDensityToggle={false}
                enableHiding={false}
                enableFullScreenToggle={false}
                enableSorting={false}
                enableColumnActions={false}
                enableRowNumbers
              />
            </Card>
          )}
        />
        <Grid item xs={12} md={6}>
          <ModalAddVariantCategory
            openModal={openModalAddVariantCategory}
            toggle={toggleModalAddVariantCategory}
            options={filterListVariantCategory}
            addVariantCategory={(val: number) => setSelectedVariantCategoryId(val)}
          />
        </Grid>
      </Card>
    )
  }, [
    dataVariantCategory,
    filterListVariantCategory,
    onRemoveVariantCategory,
    openModalAddVariantCategory,
    toggleModalAddVariantCategory
  ])

  useEffect(() => {
    if (dataMenuBundle && isMenuBundle) {
      let totalPrice = 0
      if (isInclusivePrice) {
        dataMenuBundle.forEach(item => {
          totalPrice = totalPrice + item.quantity * item.priceAfterTax
        })
        setValue('priceAfterTax', totalPrice)
      } else {
        dataMenuBundle.forEach(item => {
          totalPrice = totalPrice + item.quantity * item.priceBeforeTax
        })
        setValue('priceBeforeTax', totalPrice)
      }
    }
  }, [dataMenuBundle, isInclusivePrice, isMenuBundle, setValue])

  const handleAddRowMenu = useCallback(() => {
    const temp: IListMenuBundle = {
      id: '',
      productName: '',
      productShortName: '',
      menuCode: '',
      category: '',
      categoryDetail: '',
      price: 0,
      quantity: 0,
      priceAfterTax: 0,
      priceBeforeTax: 0
    }
    setDataMenuBundle(prev => [...prev, temp])
  }, [])

  const onRemoveMenuBundle = useCallback(
    (data: IListMenuBundle) => {
      if (dataMenuBundle?.length > 1) {
        const temp = dataMenuBundle.filter(item => item.id !== data.id)
        setDataMenuBundle(temp)
      } else {
        const temp: IListMenuBundle = {
          id: '',
          productName: '',
          productShortName: '',
          menuCode: '',
          category: '',
          categoryDetail: '',
          price: 0,
          quantity: 0,
          priceAfterTax: 0,
          priceBeforeTax: 0
        }
        setDataMenuBundle([temp])
      }
    },
    [dataMenuBundle]
  )

  const filterListMenu = useCallback(() => {
    if (!isEmpty(listMenuBundle?.data?.data)) {
      return listMenuBundle?.data?.data?.filter(
        (val: IListMenuBundle) => !dataMenuBundle.some(item => item.id === val.id)
      )
    }
  }, [dataMenuBundle, listMenuBundle?.data?.data])

  const listMenu = useCallback(
    (_idx: number) => {
      return (
        <Autocomplete
          id='combo-box-demo'
          size='small'
          fullWidth
          options={filterListMenu() || []}
          getOptionLabel={options => options.productName ?? ''}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          value={dataMenuBundle[_idx] || null}
          onChange={(_, values) => {
            const temp = dataMenuBundle.map(item => item)
            values &&
              (temp[_idx] = {
                ...values,
                quantity: 1
              })
            setDataMenuBundle(temp)
          }}
          renderInput={params => (
            <TextField
              {...params}
              className='form-control'
              placeholder='Choose Menu'
              color='primary'
              size='small'
              required
            />
          )}
        />
      )
    },
    [dataMenuBundle, filterListMenu]
  )

  const inputQuantity = useCallback(
    (_idx: number) => {
      return (
        <NumericFormat
          className='form-control'
          placeholder='Enter Quantity'
          color='primary'
          size='small'
          fullWidth
          required
          allowNegative={false}
          decimalScale={0}
          customInput={TextField}
          thousandSeparator='.'
          decimalSeparator=','
          value={dataMenuBundle[_idx].quantity ?? 0}
          onValueChange={(val: any) => {
            const temp = dataMenuBundle.map(item => item)
            temp[_idx].quantity = val.floatValue
            setDataMenuBundle(temp)
          }}
        />
      )
    },
    [dataMenuBundle]
  )

  const renderMenuBundleTable = useMemo(() => {
    return (
      <Card sx={{ mt: 4 }}>
        <CardHeader
          title='Menu'
          action={
            <Button variant='contained' color='primary' onClick={handleAddRowMenu}>
              Add Menu
            </Button>
          }
        />
        <MaterialReactTable
          columns={columnsMenuBundle(onRemoveMenuBundle, listMenu, inputQuantity)}
          data={dataMenuBundle || []}
          enableRowOrdering
          enablePagination={false}
          enableTopToolbar={false}
          enableBottomToolbar={false}
          enableFilters={false}
          enableDensityToggle={false}
          enableHiding={false}
          enableFullScreenToggle={false}
          enableSorting={false}
          enableColumnActions={false}
          displayColumnDefOptions={{
            'mrt-row-drag': { header: 'Sort' }
          }}
          muiTableBodyRowProps={() => ({ sx: { backgroundColor: '#FFFFFF' } })}
          muiTableBodyRowDragHandleProps={({ table }) => ({
            onDragEnd: () => {
              const { draggingRow, hoveredRow } = table.getState()
              if (hoveredRow && draggingRow) {
                dataMenuBundle.splice(
                  (hoveredRow as MRT_Row<IListMenuBundle>).index,
                  0,
                  dataMenuBundle.splice(draggingRow.index, 1)[0]
                )
                setDataMenuBundle([...dataMenuBundle])
              }
            }
          })}
        />
      </Card>
    )
  }, [dataMenuBundle, handleAddRowMenu, inputQuantity, listMenu, onRemoveMenuBundle])

  const renderUpdateStation = useMemo(() => {
    return (
      <Card sx={{ mt: 4 }}>
        <CardHeader title='Update Station' />
        <CardContent>
          <Grid container spacing={5}>
            <Grid item xs={12}>
              <FormControlLabel
                disabled
                label='Update Station'
                control={
                  <Switch
                    checked={isUpdateStation}
                    onChange={e => {
                      setIsUpdateStation(e.target.checked)
                    }}
                  />
                }
              />
            </Grid>
            {isUpdateStation && (
              <>
                <Grid item xs={12}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    multiple
                    options={listBoM}
                    getOptionLabel={(options: OptionBoM) => options.bomName}
                    isOptionEqualToValue={(option, value) => option.bomId === value.bomId}
                    value={watchState?.checkerStationList || []}
                    onChange={(_, values) => setValue('checkerStationList', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Checker Station List'
                        placeholder='Select Station'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    multiple
                    options={listBoM}
                    getOptionLabel={(options: OptionBoM) => options.bomName}
                    isOptionEqualToValue={(option, value) => option.bomId === value.bomId}
                    value={watchState?.stationList || []}
                    onChange={(_, values) => setValue('stationList', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Station List'
                        placeholder='Select List'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    className='form-control'
                    placeholder='Menu Station List'
                    label='Menu Station List'
                    color='primary'
                    fullWidth
                    required
                    multiline
                    rows={4}
                    inputProps={{ readOnly: true }}
                  />
                </Grid>
              </>
            )}
          </Grid>
        </CardContent>
      </Card>
    )
  }, [isUpdateStation, listBoM, setValue, watchState?.checkerStationList, watchState?.stationList])

  const RenderForm1 = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Card>
            <CardHeader title='Add Menu' titleTypographyProps={{ variant: 'h6' }} />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    className='form-control'
                    label='Menu Name'
                    placeholder='Enter Menu Name'
                    color='primary'
                    fullWidth
                    required
                    value={watchState?.menuName || ''}
                    onChange={e => setValue('menuName', e.target.value)}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    className='form-control'
                    label='Menu Short Name'
                    placeholder='Enter Menu Short Name'
                    color='primary'
                    fullWidth
                    required
                    value={watchState?.menuShortName || ''}
                    onChange={e => setValue('menuShortName', e.target.value)}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    className='form-control'
                    label='Menu Code'
                    placeholder='Enter Menu Code'
                    color='primary'
                    fullWidth
                    required
                    value={watchState?.menuCode || ''}
                    onChange={e => setValue('menuCode', e.target.value)}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    options={listMenuCategory?.data?.data || []}
                    getOptionLabel={options => options.name}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.menuCategory || null}
                    onChange={(_, values) => handleSelectMenuCategory(values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Menu Category'
                        placeholder='Choose Menu Category'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    options={listMenuCategoryDetail?.data?.data?.menuCategoryDetails || []}
                    getOptionLabel={options => options.name}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.menuCategoryDetail || null}
                    onChange={(_, values) => handleChangeMenuCategoryDetail(values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Menu Category Detail'
                        placeholder='Choose Menu Category Detail'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    multiple
                    options={listPreferences?.data?.data || []}
                    renderOption={renderOptionsPreferences}
                    getOptionLabel={(options: any) => options.preferenceItem}
                    isOptionEqualToValue={(option, value) => option.preferenceId === value.preferenceId}
                    value={watchState?.preference || []}
                    onChange={(_, values) => setValue('preference', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Preference'
                        placeholder='Choose Preference'
                        color='primary'
                        required={isEmpty(watchState?.preference)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    multiple
                    options={listMenuTag?.data?.data || []}
                    renderOption={renderOptionsMenuCategory}
                    getOptionLabel={(options: any) => options.name}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.menuTag || []}
                    onChange={(_, values) => setValue('menuTag', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Menu Tag'
                        placeholder='Choose Menu Tag'
                        color='primary'
                        required={isEmpty(watchState?.menuTag)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    options={listBoM}
                    getOptionLabel={(options: OptionBoM) => options.bomName}
                    isOptionEqualToValue={(option, value) => option.bomId === value.bomId}
                    value={watchState?.billOfMaterial || null}
                    onChange={(_, values) => setValue('billOfMaterial', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Bill of Material'
                        placeholder='Choose Bill of Material'
                        color='primary'
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    options={listGroup?.data || []}
                    getOptionLabel={(options: string) => options}
                    isOptionEqualToValue={(option, value) => option === value}
                    value={watchState?.group || null}
                    onChange={(_, values) => setValue('group', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Group'
                        placeholder='Choose Group'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    options={listInventoryAlert?.data?.data || []}
                    getOptionLabel={(options: any) => options.value}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.inventoryLevelType || null}
                    onChange={(_, values) => setValue('inventoryLevelType', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Inventory alert type'
                        placeholder='Select inventory alert type'
                        color='primary'
                        required={isEmpty(watchState?.inventoryLevelType)}
                        helperText={
                          <Link sx={{ ['&:hover']: { cursor: 'pointer' } }} onClick={toggleModalAddInventoryAlert}>
                            <u>More Information</u>
                          </Link>
                        }
                      />
                    )}
                  />
                </Grid>
                {watchState?.inventoryLevelType?.id && watchState?.inventoryLevelType?.id !== 'NO_INVENTORY_LEVEL' && (
                  <Grid item xs={6}>
                    <NumericFormat
                      className='form-control'
                      label='Menu Qty Threshold for Alert'
                      placeholder='Enter Menu Qty Threshold for Alert*'
                      color='primary'
                      fullWidth
                      required
                      allowNegative={false}
                      customInput={TextField}
                      thousandSeparator='.'
                      decimalSeparator=','
                      InputProps={{
                        endAdornment: <InputAdornment position='start'>Qty</InputAdornment>
                      }}
                      value={watchState?.inventoryThreshold || ''}
                      onValueChange={(val: any) => setValue('inventoryThreshold', val.floatValue)}
                    />
                  </Grid>
                )}
                <Grid item xs={12}>
                  <FormControlLabel
                    label='Menu Bundle'
                    control={
                      <Checkbox
                        checked={isMenuBundle}
                        onChange={e => setIsMenuBundle(e.target.checked)}
                        name='menu-bundle'
                      />
                    }
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    label='Permanent Menu'
                    control={<Switch checked={isPermanentMenu} onChange={e => setIsPermanentMenu(e.target.checked)} />}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    className='form-control'
                    label='Effective Start Date'
                    color='primary'
                    type='date'
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    required
                    value={watchState?.startDate || ''}
                    onChange={e => setValue('startDate', e.target.value)}
                    error={watchState.startDate < DateNow}
                    helperText={
                      watchState?.startDate < DateNow &&
                      `Effective Start Date should be equal or greater than Today (${DateNow})`
                    }
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    className='form-control'
                    label='Effective End Date'
                    color='primary'
                    type='date'
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    required={!isPermanentMenu}
                    disabled={isPermanentMenu}
                    value={watchState?.endDate || ''}
                    onChange={e => setValue('endDate', e.target.value)}
                    error={!isPermanentMenu && watchState?.startDate > watchState?.endDate}
                    helperText={
                      !isPermanentMenu &&
                      watchState?.startDate > watchState?.endDate &&
                      `Effective End Date should be equal or greater than Start Date (${watchState?.startDate})`
                    }
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Upload Image</Typography>
                  <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    className='form-control'
                    label='Description'
                    placeholder='Write the description'
                    color='primary'
                    fullWidth
                    multiline
                    rows={4}
                    required
                    value={watchState?.description || ''}
                    onChange={e => setValue('description', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Accounting</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body2'>Inclusive Price *</Typography>
                  <FormControl fullWidth>
                    <RadioGroup aria-labelledby='inclusive-price' name='inclusive-price' row aria-required>
                      <FormControlLabel
                        value={true}
                        control={
                          <Radio
                            required
                            onChange={() => {
                              setIsInclusivePrice(true)
                            }}
                          />
                        }
                        label='Yes'
                      />
                      <FormControlLabel
                        value={false}
                        control={
                          <Radio
                            required
                            onChange={() => {
                              setIsInclusivePrice(false)
                            }}
                          />
                        }
                        label='No'
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    className='form-control'
                    label='Sales Account Number'
                    color='primary'
                    fullWidth
                    required
                    InputProps={{ readOnly: true }}
                    value={watchState?.salesAccountNumber || '-'}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    className='form-control'
                    label='COGS Account Number'
                    color='primary'
                    fullWidth
                    required
                    InputProps={{ readOnly: true }}
                    value={watchState?.COGSAccountNumber || '-'}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    className='form-control'
                    label='Discount Account Number'
                    color='primary'
                    fullWidth
                    required
                    InputProps={{ readOnly: true }}
                    value={watchState?.discountAccountNumber || '-'}
                  />
                </Grid>
                {renderMenuPrice}
                <Grid item xs={12}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    options={listTax?.data?.data || []}
                    getOptionLabel={(options: optionTax) => options.label}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.taxValue || null}
                    onChange={(_, values) => setValue('taxValue', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Tax'
                        placeholder='Choose Tax Type'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body2'>Print Zero Value *</Typography>
                  <FormControl fullWidth>
                    <RadioGroup aria-labelledby='print-zero-value' name='print-zero-value' row aria-required>
                      <FormControlLabel
                        value={true}
                        control={
                          <Radio
                            required
                            onChange={() => {
                              setPrintZeroValueCheck(true)
                            }}
                          />
                        }
                        label='Yes'
                      />
                      <FormControlLabel
                        value={false}
                        control={
                          <Radio
                            required
                            onChange={() => {
                              setPrintZeroValueCheck(false)
                            }}
                          />
                        }
                        label='No'
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body2'>Open Price *</Typography>
                  <FormControl fullWidth>
                    <RadioGroup aria-labelledby='open-price' name='open-price' row aria-required>
                      <FormControlLabel
                        value={true}
                        control={
                          <Radio
                            required
                            onChange={() => {
                              setOpenPriceCheck(true)
                            }}
                          />
                        }
                        label='Yes'
                      />
                      <FormControlLabel
                        value={false}
                        control={
                          <Radio
                            required
                            onChange={() => {
                              setOpenPriceCheck(false)
                            }}
                          />
                        }
                        label='No'
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Theme</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    options={dummyColorOption || []}
                    renderOption={renderThemeOption}
                    getOptionLabel={(options: OptionColor) => options.colorTheme}
                    isOptionEqualToValue={(option, value) => option.colorCodeTheme === value.colorCodeTheme}
                    value={watchState?.theme || ''}
                    onChange={(e, values) => values && setValue('theme', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Theme Category on POS'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='caption'>Preview Button on POS</Typography>
                  <Box
                    sx={{
                      height: 80,
                      width: 320,
                      borderRadius: 1,
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: watch().theme?.colorCodeTheme
                    }}
                  >
                    <Typography color={watch().theme?.colorCodeFont}>
                      {watch().theme?.colorTheme.toUpperCase()}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
          {!isMenuBundle && renderVariantCategoryTable}
          {isMenuBundle && renderMenuBundleTable}
          {renderUpdateStation}
          <Card sx={{ mt: 4 }}>
            <CardContent>
              <Box sx={{ display: 'flex', gap: 3 }}>
                <Button
                  size='large'
                  type='submit'
                  variant='contained'
                  disabled={mutation?.isLoading}
                  onClick={() => setIsSubmit(true)}
                >
                  Submit
                </Button>
                <Button
                  size='large'
                  color='secondary'
                  variant='outlined'
                  onClick={() => {
                    reset()
                    removeDetailVariantCategory()
                    setDataVariantCategory([])
                    router.push(`/menu-v2`)
                  }}
                  disabled={mutation?.isLoading}
                >
                  Cancel
                </Button>
              </Box>
            </CardContent>
          </Card>
          <ModalInventoryAlert openModal={openModalInventoryAlert} toggle={toggleModalAddInventoryAlert} />
        </form>
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    watchState?.menuName,
    watchState?.menuShortName,
    watchState?.menuCode,
    watchState?.menuCategory,
    watchState?.menuCategoryDetail,
    watchState?.preference,
    watchState?.menuTag,
    watchState?.billOfMaterial,
    watchState?.group,
    watchState?.inventoryLevelType,
    watchState?.inventoryThreshold,
    watchState.startDate,
    watchState?.endDate,
    watchState?.description,
    watchState?.salesAccountNumber,
    watchState?.COGSAccountNumber,
    watchState?.discountAccountNumber,
    watchState?.taxValue,
    watchState?.theme,
    listMenuCategory?.data?.data,
    listMenuCategoryDetail?.data?.data?.menuCategoryDetails,
    listPreferences?.data?.data,
    listMenuTag?.data?.data,
    listBoM,
    listGroup?.data,
    listInventoryAlert?.data?.data,
    toggleModalAddInventoryAlert,
    isMenuBundle,
    isPermanentMenu,
    DateNow,
    linkImage,
    renderMenuPrice,
    listTax?.data?.data,
    dummyColorOption,
    watch,
    renderVariantCategoryTable,
    renderMenuBundleTable,
    renderUpdateStation,
    mutation?.isLoading,
    openModalInventoryAlert,
    setValue,
    handleSelectMenuCategory,
    handleChangeMenuCategoryDetail,
    reset,
    removeDetailVariantCategory,
    router
  ])

  return RenderForm1
}

export default AddMenu
