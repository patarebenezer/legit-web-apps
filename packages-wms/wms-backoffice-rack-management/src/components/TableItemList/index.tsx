/** React Imports */
import React, { useCallback, useState } from 'react'

/** Mui Imports */
import {
  Paper,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  tableCellClasses,
  Typography
} from '@mui/material'

/** Custom Imports */
import { RowList, ModalDelete } from 'src/components'

/** Render Function  */
const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

type Props = {
  removeRack: (_idx: number) => void
  fields: any
  openModal: boolean
  toggleDelete: () => void
  onClickAddLevel: (_idx: number) => void
}

const TableItemList = (props: Props) => {
  /** Params */
  const { removeRack, fields, openModal, toggleDelete, onClickAddLevel } = props

  /** States */
  const [indexSelected, setSelectedIndex] = useState<number>(0)

  /** Functions */
  const onToggleModalDelete = useCallback(
    (idx: number) => {
      toggleDelete()
      setSelectedIndex(idx)
    },
    [toggleDelete]
  )

  return (
    <TableContainer component={Paper} sx={{ mb: 8 }}>
      <Table>
        <TableHead>
          <TableRow>
            <StyledTableCell align='center'>Action</StyledTableCell>
            <StyledTableCell>Rack Name</StyledTableCell>
            <StyledTableCell>Action</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {fields.map((rack: any, idx: number) => (
            <RowList
              index={idx}
              key={rack.id}
              totalLengthParent={fields.length}
              onClickAddLevel={onClickAddLevel}
              toggleDelete={onToggleModalDelete}
            />
          ))}
          {fields.length === 0 && (
            <TableRow>
              <TableCell colSpan={9} align='center' sx={{ fontStyle: 'italic' }}>
                <Typography>No Data Available Here</Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <ModalDelete
        onClickOk={() => removeRack(indexSelected)}
        openModal={openModal}
        title='Delete Storage'
        toggle={toggleDelete}
      />
    </TableContainer>
  )
}

export default TableItemList
