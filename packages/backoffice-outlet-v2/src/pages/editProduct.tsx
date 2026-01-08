import React, { useCallback, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import columns from './columnProduct'
import { useGetEnumInventoryLevel, useGetListTableProductByOutlet, useUpdateStockMenuVariant } from '../hooks/index'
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
import { IListProductByOutlet, INVENTORY_LEVEL_TYPE, IPropsUpdateStockMenuVariant } from 'src/types'
import { NumericFormat } from 'react-number-format'
import { Add, Remove } from '@mui/icons-material'
import { isEmpty } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

type IProps = {
  outletID: number
}

export function EditProduct(props: IProps) {
  const { outletID } = props
  const dispatch = useAppDispatch()
  const [listMenu, setListMenu] = useState<IListProductByOutlet[]>([])
  const [originalListMenu, setOriginalListMenu] = useState<IListProductByOutlet[]>([])
  const [changedMenu, setChangedMenu] = useState<string[]>([])

  const { isError, isFetching, isLoading, refetch } = useGetListTableProductByOutlet({
    outletID,
    onSuccess: data => handleSuccessGetData(data)
  })

  const enumInventoryLevel = useGetEnumInventoryLevel()

  const mutationUpdate = useUpdateStockMenuVariant()

  const handleSuccessGetData = useCallback((data: IListProductByOutlet[]) => {
    setListMenu(data)
    setOriginalListMenu(JSON.parse(JSON.stringify(data)))
    setChangedMenu([])
  }, [])

  const handleChangedMenu = useCallback(
    (menu: IListProductByOutlet) => {
      const isRecorded = changedMenu.find(e => e === menu.menuId)
      const idx = originalListMenu.findIndex(e => e.menuId === menu.menuId)
      if (
        isRecorded !== undefined &&
        idx !== -1 &&
        (menu.adjustBy === undefined || menu.adjustBy === 0) &&
        originalListMenu[idx].isOutOfStock === menu.isOutOfStock
      ) {
        const filtered = changedMenu.filter(e => e !== menu.menuId)
        setChangedMenu(filtered)
      } else if (
        (menu.adjustBy !== undefined && menu.adjustBy !== 0) ||
        originalListMenu[idx].isOutOfStock !== menu.isOutOfStock
      ) {
        setChangedMenu(prev => [...prev, menu.menuId])
      }
    },
    [changedMenu, originalListMenu]
  )

  const renderAdjustBy = useCallback(
    (data: IListProductByOutlet) => {
      const disabled = data.inventoryLevelType === INVENTORY_LEVEL_TYPE.NO_INVENTORY_LEVEL
      const disabledMinus = (data.adjustBy ?? 0) + (data.stockLevel ?? 0) <= 0

      return (
        <Box sx={{ display: 'flex', gap: 1, width: 220 }}>
          <IconButton
            disabled={disabled || disabledMinus}
            onClick={() => {
              const temp: IListProductByOutlet[] = JSON.parse(JSON.stringify(listMenu))
              const idx = temp.findIndex(e => e.menuId === data.menuId)
              temp[idx].adjustBy = (temp[idx].adjustBy ?? 0) - 1
              setListMenu(temp)
              handleChangedMenu(temp[idx])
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
              const temp: IListProductByOutlet[] = JSON.parse(JSON.stringify(listMenu))
              const idx = temp.findIndex(e => e.menuId === data.menuId)
              temp[idx].adjustBy = val.floatValue
              setListMenu(temp)
              handleChangedMenu(temp[idx])
            }}
          />
          <IconButton
            disabled={disabled}
            onClick={() => {
              const temp: IListProductByOutlet[] = JSON.parse(JSON.stringify(listMenu))
              const idx = temp.findIndex(e => e.menuId === data.menuId)
              temp[idx].adjustBy = (temp[idx].adjustBy ?? 0) + 1
              setListMenu(temp)
              handleChangedMenu(temp[idx])
            }}
          >
            <Add />
          </IconButton>
        </Box>
      )
    },
    [listMenu, handleChangedMenu]
  )

  const renderAvaibility = useCallback(
    (data: IListProductByOutlet) => {
      return (
        <FormControlLabel
          control={
            <Checkbox
              checked={data.isOutOfStock}
              onChange={e => {
                const temp: IListProductByOutlet[] = JSON.parse(JSON.stringify(listMenu))
                const idx = temp.findIndex(e => e.menuId === data.menuId)
                temp[idx].isOutOfStock = e.target.checked
                setListMenu(temp)
                handleChangedMenu(temp[idx])
              }}
            />
          }
          label=''
        />
      )
    },
    [listMenu, handleChangedMenu]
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

      const mapStockMenuItem = changedMenu.reduce((list, menuId) => {
        const stock = listMenu.find(e => e.menuId === menuId)?.adjustBy
        if (stock !== 0 && stock !== undefined) {
          return { ...list, [menuId]: stock }
        }

        return list
      }, {})

      const mapAvailabilityMenuItem = changedMenu.reduce((list, menuId) => {
        const status = listMenu.find(e => e.menuId === menuId)?.isOutOfStock
        const prevStatus = originalListMenu.find(e => e.menuId === menuId)?.isOutOfStock
        if (status !== prevStatus) {
          return { ...list, [menuId]: status }
        }

        return list
      }, {})

      const payload: IPropsUpdateStockMenuVariant = {
        outletId: outletID,
        mapStockMenuItem,
        mapAvailabilityMenuItem,
        mapStockVariant: {},
        mapAvailabilityVariant: {}
      }

      mutationUpdate.mutate(payload, {
        onSuccess: data => {
          if (data) {
            refetch()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Successfully update stock Menu'
              })
            )
          }
        }
      })
    },
    [changedMenu, dispatch, listMenu, mutationUpdate, originalListMenu, outletID, refetch]
  )

  const RenderMain = useMemo(() => {
    return (
      <Card>
        <CardHeader title='List Outlet Menu' />
        <MaterialReactTable
          columns={columns(enumInventoryLevel.data?.data ?? [], renderAdjustBy, renderAvaibility)}
          data={listMenu}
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
          muiTablePaperProps={{ sx: { boxShadow: 'none' } }}
          muiBottomToolbarProps={{ sx: { backgroundColor: 'transparent' } }}
          autoResetPageIndex={false}
        />
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <Button variant='outlined' color='secondary' onClick={handleDiscard} disabled={isEmpty(changedMenu)}>
            Discard Changes
          </Button>
          <Button variant='contained' onClick={handleSubmit} disabled={isEmpty(changedMenu)}>
            Submit
          </Button>
        </CardActions>
      </Card>
    )
  }, [
    enumInventoryLevel.data?.data,
    renderAdjustBy,
    renderAvaibility,
    listMenu,
    isError,
    isLoading,
    isFetching,
    handleDiscard,
    changedMenu,
    handleSubmit
  ])

  return RenderMain
}

export default EditProduct
