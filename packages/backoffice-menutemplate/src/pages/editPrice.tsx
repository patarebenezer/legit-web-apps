import React, { useMemo, useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import {
  Card,
  CardContent,
  CardHeader,
  InputAdornment,
  TextField,
  Box,
  Button,
  Checkbox,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material'
import Typography from '@mui/material/Typography'
import { NumericFormat } from 'react-number-format'
import { isEmpty, toString } from 'lodash'
import { useGetDatatablePriceMenuTemplate, useEditPrice } from '../hooks'
import { columnsMenu } from '../components/CategoryDetailEditListMenu/columnsMenu'
import { columnsVariant } from '../components/CategoryDetailEditListMenu/columnsVariant'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import * as Utils from '@backoffice/utils'
import ModalInformation from 'src/components/ModalInformation'
import ModalKeepEditing from 'src/components/ModalKeepEditing'

import { EditPriceListMenuCategory, EditPriceListMenu, MenuPriceUpdated } from '../types'
import { ExpandMoreOutlined } from '@mui/icons-material'

type IProps = {
  id: string
}

export function Beverage(props: IProps) {
  const { id } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { data, remove } = useGetDatatablePriceMenuTemplate({ id })

  const [dataMenuCategory, setDataMenuCategory] = useState<Array<EditPriceListMenuCategory>>([])
  const [openDialogInformation, setOpenDialogInformation] = useState<boolean>(false)
  const [tabValue, setTabValue] = useState<string>('0')
  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)

  const toggleModalInformation = useCallback(() => {
    setOpenDialogInformation(!openDialogInformation)
  }, [openDialogInformation])

  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

  const mutationEditPrice = useEditPrice()

  useEffect(() => {
    return () => {
      remove()
    }
  }, [remove])

  useEffect(() => {
    if (!isEmpty(data?.data)) {
      const temp = data?.data as EditPriceListMenuCategory[]
      temp.forEach(itemMenuCat =>
        itemMenuCat.listMenuCategoryDetail.forEach(itemMenuCatDetail =>
          itemMenuCatDetail.listMenu.sort((a, b) => a.seqnum - b.seqnum)
        )
      )
      setDataMenuCategory(temp)
    }
  }, [data?.data])

  const leavePage = useCallback(() => {
    router.push(`/menu-template`)
  }, [router])

  const onClickButton = (value: number) => {
    setTabValue(toString(value))
  }

  const onChangeCheckboxPos = useCallback(
    (_idx: number, _indexMenuCatDetail: number) => {
      return (
        <Checkbox
          checked={
            dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[_idx].isshownPos
          }
          onChange={e => {
            dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[_idx].isshownPos =
              e.target.checked
            if (!e.target.checked) {
              dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[
                _idx
              ].isshownFooma = e.target.checked
            }
            setDataMenuCategory([...dataMenuCategory])
          }}
        />
      )
    },
    [dataMenuCategory, tabValue]
  )

  const onChangeCheckboxFooma = useCallback(
    (_idx: number, _indexMenuCatDetail: number) => {
      return (
        <Checkbox
          disabled={
            !dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[_idx].isshownPos
          }
          checked={
            dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[_idx].isshownFooma
          }
          onChange={e => {
            dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[_idx].isshownFooma =
              e.target.checked
            setDataMenuCategory([...dataMenuCategory])
          }}
        />
      )
    },
    [dataMenuCategory, tabValue]
  )

  const onChangeMenuPrice = useCallback(
    (_idx: number, _indexMenuCatDetail: number) => {
      return (
        <>
          <NumericFormat
            className='form-control'
            placeholder='Enter Menu Price'
            color='primary'
            size='small'
            fullWidth
            required
            allowNegative={false}
            customInput={TextField}
            thousandSeparator='.'
            decimalSeparator=','
            InputProps={{
              startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
            }}
            value={
              data?.isInclusive
                ? dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[_idx]
                    .menuPriceAfterTax
                : dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[_idx]
                    .menuPriceBeforeTax
            }
            onValueChange={val => {
              if (data?.isInclusive) {
                dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[
                  _idx
                ].menuPriceAfterTax = val.floatValue || 0
                setDataMenuCategory([...dataMenuCategory])
              } else {
                dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[
                  _idx
                ].menuPriceBeforeTax = val.floatValue || 0
                setDataMenuCategory([...dataMenuCategory])
              }
            }}
          />
        </>
      )
    },
    [data?.isInclusive, dataMenuCategory, tabValue]
  )

  const onChangeVariantPrice = useCallback(
    (_idx: number, _indexMenuItem: number, _indexMenuCatDetail: number) => {
      return (
        <>
          <NumericFormat
            className='form-control'
            placeholder='Enter Variant Price'
            color='primary'
            size='small'
            fullWidth
            required
            allowNegative={false}
            customInput={TextField}
            thousandSeparator='.'
            decimalSeparator=','
            InputProps={{
              startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
            }}
            value={
              data?.isInclusive
                ? dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[
                    _indexMenuItem
                  ].listVariant[_idx].variantPriceAfterTax
                : dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[
                    _indexMenuItem
                  ].listVariant[_idx].variantPriceBeforeTax
            }
            onValueChange={val => {
              if (data?.isInclusive) {
                dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[
                  _indexMenuItem
                ].listVariant[_idx].variantPriceAfterTax = val.floatValue || 0
                setDataMenuCategory([...dataMenuCategory])
              } else {
                dataMenuCategory[Number(tabValue)].listMenuCategoryDetail[_indexMenuCatDetail].listMenu[
                  _indexMenuItem
                ].listVariant[_idx].variantPriceBeforeTax = val.floatValue || 0
                setDataMenuCategory([...dataMenuCategory])
              }
            }}
          />
        </>
      )
    },
    [data?.isInclusive, dataMenuCategory, tabValue]
  )

  const onSubmit = useCallback(() => {
    const payload: MenuPriceUpdated[] = []
    dataMenuCategory.forEach(itemMenuCat =>
      itemMenuCat.listMenuCategoryDetail.forEach(itemMenuCatDetail =>
        itemMenuCatDetail.listMenu.forEach((itemMenuItem, index) => {
          payload.push({
            menuId: itemMenuItem.menuId,
            priceAfterTax: itemMenuItem.menuPriceAfterTax,
            priceBeforeTax: itemMenuItem.menuPriceBeforeTax,
            isshownPos: itemMenuItem.isshownPos,
            isshownFooma: itemMenuItem.isshownFooma,
            seqnum: index + 1,
            variants: itemMenuItem.listVariant.map(itemVariant => ({
              vcvId: itemVariant.vcvId,
              priceAfterTax: itemVariant.variantPriceAfterTax,
              priceBeforeTax: itemVariant.variantPriceBeforeTax
            }))
          })
        })
      )
    )
    try {
      mutationEditPrice.mutate(
        {
          menuTemplatePricing: payload,
          menuTemplateId: id
        },
        {
          onSuccess(data) {
            if (data) {
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Edit Price'
                })
              )
              router.push(`/menu-template`)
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
  }, [dataMenuCategory, dispatch, id, mutationEditPrice, router])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card sx={{ mt: '24px' }}>
          <CardHeader title='Menu Template Detail' />
          <Box sx={{ display: 'flex', alignItems: 'left', marginLeft: 4 }}>
            {!isEmpty(dataMenuCategory) &&
              dataMenuCategory.map((itemMenuCat, indexMenuCat) => (
                <>
                  <Button
                    color={Number(tabValue) === indexMenuCat ? 'primary' : 'secondary'}
                    onClick={() => onClickButton(indexMenuCat)}
                    variant={Number(tabValue) === indexMenuCat ? 'contained' : 'outlined'}
                    sx={{ marginRight: 2 }}
                  >
                    {itemMenuCat?.menuCategoryName}
                  </Button>
                </>
              ))}
          </Box>
          <CardContent>
            {!isEmpty(dataMenuCategory?.[Number(tabValue)]?.listMenuCategoryDetail) &&
              dataMenuCategory?.[Number(tabValue)]?.listMenuCategoryDetail.map(
                (itemMenuCatDetail, indexMenuCatDetail) => (
                  <>
                    <Accordion>
                      <AccordionSummary
                        id='accordion-menu-category-detail'
                        aria-controls='accordion-menu-category-detail'
                        expandIcon={<ExpandMoreOutlined />}
                      >
                        <Typography>{itemMenuCatDetail.menuCategoryDetailName}</Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Card>
                          <MaterialReactTable
                            columns={columnsMenu(
                              onChangeCheckboxPos,
                              onChangeCheckboxFooma,
                              onChangeMenuPrice,
                              indexMenuCatDetail,
                              itemMenuCatDetail?.listMenu,
                              data?.isInclusive || false
                            )}
                            data={itemMenuCatDetail?.listMenu || []}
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
                                  dataMenuCategory[Number(tabValue)]?.listMenuCategoryDetail[
                                    indexMenuCatDetail
                                  ]?.listMenu?.splice(
                                    (hoveredRow as MRT_Row<EditPriceListMenu>).index,
                                    0,
                                    dataMenuCategory[Number(tabValue)]?.listMenuCategoryDetail[
                                      indexMenuCatDetail
                                    ]?.listMenu?.splice(draggingRow.index, 1)[0]
                                  )
                                  setDataMenuCategory([...dataMenuCategory])
                                }
                              }
                            })}
                            renderDetailPanel={({ row }) => (
                              <Card>
                                {!isEmpty(itemMenuCatDetail?.listMenu[row.index]?.listVariant) && (
                                  <MaterialReactTable
                                    columns={columnsVariant(
                                      onChangeVariantPrice,
                                      row.index,
                                      indexMenuCatDetail,
                                      data?.isInclusive || false
                                    )}
                                    data={itemMenuCatDetail?.listMenu[row.index]?.listVariant || []}
                                    enablePagination={false}
                                    muiTableBodyRowProps={() => ({ sx: { backgroundColor: '#FFFFFF' } })}
                                    enableTopToolbar={false}
                                    enableBottomToolbar={false}
                                    enableFilters={false}
                                    enableDensityToggle={false}
                                    enableHiding={false}
                                    enableFullScreenToggle={false}
                                    enableSorting={false}
                                    enableColumnActions={false}
                                  />
                                )}
                              </Card>
                            )}
                          />
                        </Card>
                      </AccordionDetails>
                    </Accordion>
                  </>
                )
              )}
          </CardContent>
        </Card>
        <Card sx={{ marginTop: '2rem', padding: '20px' }}>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Button
              size='large'
              type='submit'
              variant='contained'
              disabled={mutationEditPrice.isLoading}
              onClick={onSubmit}
            >
              Submit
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
    data?.isInclusive,
    dataMenuCategory,
    leavePage,
    mutationEditPrice.isLoading,
    onChangeCheckboxFooma,
    onChangeCheckboxPos,
    onChangeMenuPrice,
    onChangeVariantPrice,
    onSubmit,
    openDialogInformation,
    openDialogKeepEditing,
    tabValue,
    toggleModalInformation,
    toggleModalKeepEditing
  ])

  return RenderMain
}

export default Beverage
