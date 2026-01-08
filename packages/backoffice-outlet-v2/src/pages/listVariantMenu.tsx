import {
  Box,
  Button,
  Card,
  CardActions,
  CardHeader,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  TextField
} from '@mui/material'
import React, { useMemo, useState, useCallback } from 'react'
import columnsVariant from './columnVariant'
import {
  useGetEnumInventoryLevel,
  useGetListTableVariantByOutlet,
  useGetMultipleMenu,
  useUpdateStockMenuVariant
} from 'src/hooks'
import { IListVariantByOutlet, INVENTORY_LEVEL_TYPE, IPropsUpdateStockMenuVariant } from 'src/types'
import MaterialReactTable from 'material-react-table'
import ModalMultipleMenu from 'src/components/ModalMultipleMenu'
import { Add, Remove } from '@mui/icons-material'
import { NumericFormat } from 'react-number-format'
import { isEmpty } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

type IProps = {
  outletID: number
}

export default function ListVariantMenu(props: IProps) {
  const { outletID } = props
  const dispatch = useAppDispatch()
  const [variantSelected, setVariantSelected] = useState<IListVariantByOutlet>()
  const [listVariant, setListVariant] = useState<IListVariantByOutlet[]>([])
  const [originalListVariant, setOriginalListVariant] = useState<IListVariantByOutlet[]>([])
  const [changedVariant, setChangedVariant] = useState<number[]>([])
  const [openModalMultipleMenu, setOpenModalMultipleMenu] = useState<boolean>(false)

  const toggleModalMultipleMenu = useCallback(() => {
    setOpenModalMultipleMenu(!openModalMultipleMenu)
  }, [openModalMultipleMenu])

  const { isError, isFetching, isLoading, refetch } = useGetListTableVariantByOutlet({
    outletID,
    onSuccess: data => handleSuccessGetData(data)
  })

  const { data: dataMenu } = useGetMultipleMenu({
    outletID,
    variantSelected
  })

  const enumInventoryLevel = useGetEnumInventoryLevel()

  const mutationUpdate = useUpdateStockMenuVariant()

  const handleSuccessGetData = useCallback((data: IListVariantByOutlet[]) => {
    setListVariant(data)
    setOriginalListVariant(JSON.parse(JSON.stringify(data)))
    setChangedVariant([])
  }, [])

  const handleGetRelatedMenu = useCallback(
    (data: IListVariantByOutlet) => {
      setVariantSelected(data)
      toggleModalMultipleMenu()
    },

    [toggleModalMultipleMenu]
  )

  const handleChangedVariant = useCallback(
    (variant: IListVariantByOutlet) => {
      const isRecorded = changedVariant.find(e => e === variant.variantId)
      const idx = originalListVariant.findIndex(e => e.variantId === variant.variantId)
      if (
        isRecorded !== undefined &&
        idx !== -1 &&
        (variant.adjustBy === undefined || variant.adjustBy === 0) &&
        originalListVariant[idx].isOutOfStock === variant.isOutOfStock
      ) {
        const filtered = changedVariant.filter(e => e !== variant.variantId)
        setChangedVariant(filtered)
      } else if (
        (variant.adjustBy !== undefined && variant.adjustBy !== 0) ||
        originalListVariant[idx].isOutOfStock !== variant.isOutOfStock
      ) {
        setChangedVariant(prev => [...prev, variant.variantId])
      }
    },
    [changedVariant, originalListVariant]
  )

  const renderAdjustBy = useCallback(
    (data: IListVariantByOutlet) => {
      const disabled = data.inventoryLevelType === INVENTORY_LEVEL_TYPE.NO_INVENTORY_LEVEL
      const disabledMinus = (data.adjustBy ?? 0) + (data.stockLevel ?? 0) <= 0

      return (
        <Box sx={{ display: 'flex', gap: 1, width: 220 }}>
          <IconButton
            disabled={disabled || disabledMinus}
            onClick={() => {
              const temp: IListVariantByOutlet[] = JSON.parse(JSON.stringify(listVariant))
              const idx = temp.findIndex(e => e.variantId === data.variantId)
              temp[idx].adjustBy = (temp[idx].adjustBy ?? 0) - 1
              setListVariant(temp)
              handleChangedVariant(temp[idx])
            }}
          >
            <Remove />
          </IconButton>
          <NumericFormat
            disabled={disabled}
            label='Stock level'
            fullWidth
            InputLabelProps={{ shrink: true }}
            allowNegative
            customInput={TextField}
            thousandSeparator='.'
            decimalSeparator=','
            decimalScale={0}
            isAllowed={val => (val.floatValue ?? 0) + (data.stockLevel ?? 0) >= 0}
            InputProps={{
              endAdornment: <InputAdornment position='end'>qty</InputAdornment>
            }}
            value={data.adjustBy ?? 0}
            onValueChange={val => {
              const temp: IListVariantByOutlet[] = JSON.parse(JSON.stringify(listVariant))
              const idx = temp.findIndex(e => e.variantId === data.variantId)
              temp[idx].adjustBy = val.floatValue
              setListVariant(temp)
              handleChangedVariant(temp[idx])
            }}
          />
          <IconButton
            disabled={disabled}
            onClick={() => {
              const temp: IListVariantByOutlet[] = JSON.parse(JSON.stringify(listVariant))
              const idx = temp.findIndex(e => e.variantId === data.variantId)
              temp[idx].adjustBy = (temp[idx].adjustBy ?? 0) + 1
              setListVariant(temp)
              handleChangedVariant(temp[idx])
            }}
          >
            <Add />
          </IconButton>
        </Box>
      )
    },
    [listVariant, handleChangedVariant]
  )

  const renderAvaibility = useCallback(
    (data: IListVariantByOutlet) => {
      return (
        <FormControlLabel
          control={
            <Checkbox
              checked={data.isOutOfStock}
              onChange={e => {
                const temp: IListVariantByOutlet[] = JSON.parse(JSON.stringify(listVariant))
                const idx = temp.findIndex(e => e.variantId === data.variantId)
                temp[idx].isOutOfStock = e.target.checked
                setListVariant(temp)
                handleChangedVariant(temp[idx])
              }}
            />
          }
          label=''
        />
      )
    },
    [listVariant, handleChangedVariant]
  )

  const handleDiscard = useCallback(
    (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      event.preventDefault()

      refetch()
    },
    [refetch]
  )

  const handleSubmit = useCallback(
    (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      event.preventDefault()

      const mapStockVariant = changedVariant.reduce((list, variantId) => {
        const stock = listVariant.find(e => e.variantId === variantId)?.adjustBy
        if (stock !== 0 && stock !== undefined) {
          return { ...list, [variantId]: stock }
        }

        return list
      }, {})

      const mapAvailabilityVariant = changedVariant.reduce((list, variantId) => {
        const status = listVariant.find(e => e.variantId === variantId)?.isOutOfStock
        const prevStatus = originalListVariant.find(e => e.variantId === variantId)?.isOutOfStock
        if (status !== prevStatus) {
          return { ...list, [variantId]: status }
        }

        return list
      }, {})

      const payload: IPropsUpdateStockMenuVariant = {
        outletId: outletID,
        mapStockVariant,
        mapAvailabilityVariant,
        mapStockMenuItem: {},
        mapAvailabilityMenuItem: {}
      }

      mutationUpdate.mutate(payload, {
        onSuccess: data => {
          if (data) {
            refetch()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Successfully update stock Variant'
              })
            )
          }
        }
      })
    },
    [changedVariant, dispatch, listVariant, mutationUpdate, originalListVariant, outletID, refetch]
  )

  const RenderMain = useMemo(() => {
    return (
      <Card>
        <CardHeader title='List Outlet Varian' />
        <MaterialReactTable
          columns={columnsVariant(
            enumInventoryLevel.data?.data ?? [],
            handleGetRelatedMenu,
            renderAdjustBy,
            renderAvaibility
          )}
          data={listVariant ?? []}
          enableStickyHeader
          enableTopToolbar={false}
          enableColumnActions={false}
          muiTableBodyRowProps={() => ({
            sx: {
              backgroundColor: '#FFFFFF'
            }
          })}
          muiToolbarAlertBannerProps={
            isError
              ? {
                  color: 'error',
                  children: 'Error loading data'
                }
              : undefined
          }
          positionToolbarAlertBanner='bottom'
          state={{
            isLoading,
            showAlertBanner: isError,
            showProgressBars: isFetching
          }}
          muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          muiTablePaperProps={{ sx: { boxShadow: 'none' } }}
          muiBottomToolbarProps={{ sx: { backgroundColor: 'transparent' } }}
          autoResetPageIndex={false}
        />
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <Button variant='outlined' color='secondary' onClick={handleDiscard} disabled={isEmpty(changedVariant)}>
            Discard Changes
          </Button>
          <Button variant='contained' onClick={handleSubmit} disabled={isEmpty(changedVariant)}>
            Submit
          </Button>
        </CardActions>
        <ModalMultipleMenu
          openModal={openModalMultipleMenu}
          toggle={toggleModalMultipleMenu}
          dataMenu={dataMenu?.data?.data}
        />
      </Card>
    )
  }, [
    enumInventoryLevel.data?.data,
    handleGetRelatedMenu,
    renderAdjustBy,
    renderAvaibility,
    listVariant,
    isError,
    isLoading,
    isFetching,
    handleDiscard,
    changedVariant,
    handleSubmit,
    openModalMultipleMenu,
    toggleModalMultipleMenu,
    dataMenu?.data?.data
  ])
  return RenderMain
}
