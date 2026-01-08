/** React Imports */
import React, { useState, useCallback, useRef, useMemo } from 'react'

/** Mui Imports */
import { TableCell, TableRow, IconButton, Collapse, Box, TextField, Button, Typography } from '@mui/material'
import { KeyboardArrowDown, KeyboardArrowUp, AddOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/** Third Imports */
import { useFormContext, Controller, useFieldArray } from 'react-hook-form'
import { get, debounce } from 'lodash'
import MaterialReactTable from 'material-react-table'
import { useReactToPrint } from 'react-to-print'

/** Custom Components Imports */
import columnsDetail from '../../pages/columnsDetail'
import { ModalEdit, StickerPrint } from 'src/components'
import { useGetDetailRack } from 'src/hooks'

/** Types Imports */
import { IForm, TLevelList, TRacksPrint } from 'src/types'

interface IProps {
  index: number
  key: string
  totalLengthParent: number
  toggleDelete: (_idx: number) => void
  onClickAddLevel: (_idx: number) => void
}

const RowList = (props: IProps) => {
  /** Params */
  const { index, key, totalLengthParent, toggleDelete, onClickAddLevel } = props

  /** Hooks */
  const paletComponentRef = useRef(null)

  /** States */
  const [open, setOpen] = useState<boolean>(false)
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)
  const [selectedLevel, setSelectedLevel] = useState<TLevelList | null>(null)
  const [selectedIndexLevel, setSelectedIndexLevel] = useState<number>(0)
  const [dataPrintSticker, setDataPrintSticker] = useState<TRacksPrint | null>(null)

  /** Stores */
  const {
    control,
    formState: { errors },
    watch,
    clearErrors
  } = useFormContext<IForm>()

  const { remove, update } = useFieldArray({
    name: `rackList.${index}.levelList`,
    control
  })

  /** Mutations */
  const { mutateAsync: mutationDetailRack } = useGetDetailRack()

  /** Functions */
  const handlePaletPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => paletComponentRef.current,
    onAfterPrint: () => window.focus()
  })

  const debouncedResults = useMemo(() => debounce(fn => fn(), 100), [])

  const onToggleModalEdit = useCallback(() => setOpenModalEdit(prev => !prev), [])

  const onDeleteList = useCallback(
    (idx: number) => {
      remove(idx)
    },
    [remove]
  )

  const onClickEdit = useCallback(
    (data: TLevelList, idx: number) => {
      setSelectedLevel(data)
      setSelectedIndexLevel(idx)
      onToggleModalEdit()
    },
    [onToggleModalEdit]
  )

  const onUpdateLevel = useCallback(
    (data: TLevelList) => {
      const dataUpdate = {
        levelName: data.levelName,
        capacity: data.capacity,
        rackNumber: selectedLevel?.rackNumber as string,
        rackId: selectedLevel?.rackId as string
      }
      update(selectedIndexLevel, dataUpdate)
      onToggleModalEdit()
    },
    [onToggleModalEdit, selectedIndexLevel, selectedLevel?.rackId, selectedLevel?.rackNumber, update]
  )

  const onClickPrint = useCallback(
    (rackId: string) => {
      mutationDetailRack(
        { rackId },
        {
          onSuccess(data) {
            const resData: TRacksPrint = data.data
            setDataPrintSticker(resData)
            if (data) {
              debouncedResults(() => {
                handlePaletPrint()
              })
            }
          }
        }
      )
    },
    [debouncedResults, handlePaletPrint, mutationDetailRack]
  )

  return (
    <React.Fragment key={key}>
      <TableRow>
        <TableCell align='center'>
          <IconButton
            aria-label='expand row'
            size='small'
            onClick={() => setOpen(!open)}
            disabled={Boolean(errors?.rackList?.[index]?.levelList)}
          >
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
        <TableCell>
          <Controller
            control={control}
            name={`rackList.${index}.rackName`}
            rules={{
              required: {
                value: true,
                message: 'This Is Required'
              }
            }}
            defaultValue=''
            render={({ field: { onChange, value, ...rest } }) => (
              <TextField
                {...rest}
                value={value}
                size='small'
                fullWidth
                onChange={onChange}
                error={Boolean(get(errors, `rackList.${index}.rackName`, null))}
              />
            )}
          />
        </TableCell>
        <TableCell>
          {totalLengthParent > 1 && (
            <Button
              variant='outlined'
              color='error'
              onClick={() => {
                toggleDelete(index)
              }}
              style={{ color: '#ff4d49' }}
            >
              Delete Rack
            </Button>
          )}
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={7}>
          <Collapse in={open || Boolean(errors?.rackList?.[index]?.levelList)} timeout='auto' unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <MaterialReactTable
                columns={columnsDetail(onDeleteList, onClickEdit, onClickPrint)}
                data={
                  (watch(`rackList.${index}.levelList`) &&
                    watch(`rackList.${index}.levelList`).filter(el => el.capacity !== null)) ??
                  []
                }
                rowNumberMode='static'
                manualFiltering
                enablePagination={false}
                enableTopToolbar={false}
                enableSorting={false}
                enableColumnActions={false}
                enableBottomToolbar={false}
                manualSorting
                enableStickyHeader
                enableStickyFooter
                muiTableBodyRowProps={() => ({
                  sx: {
                    backgroundColor: '#FFFFFF',
                    cursor: 'pointer'
                  }
                })}
                muiTableHeadRowProps={() => ({
                  sx: {
                    backgroundColor: '#F5F5F7'
                  }
                })}
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
              />
              {errors?.rackList?.[index]?.levelList ? (
                <Typography fontSize='small' color='error'>
                  Please Add Level Data Min 1
                </Typography>
              ) : null}
              <LoadingButton
                fullWidth
                variant='outlined'
                color='secondary'
                startIcon={<AddOutlined />}
                sx={{ my: 3 }}
                onClick={() => {
                  clearErrors(`rackList.${index}.levelList`)
                  onClickAddLevel(index)
                }}
              >
                Add Data
              </LoadingButton>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
      <ModalEdit
        openModal={openModalEdit}
        toggle={onToggleModalEdit}
        data={selectedLevel}
        onUpdateLevel={onUpdateLevel}
      />
      <StickerPrint ref={paletComponentRef} data={dataPrintSticker as TRacksPrint} />
    </React.Fragment>
  )
}

export default RowList
