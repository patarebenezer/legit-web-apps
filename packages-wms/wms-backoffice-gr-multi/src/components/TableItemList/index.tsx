/** React Imports */
import React from 'react'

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
  tableCellClasses
} from '@mui/material'

/** Third Imports */
import { useFormContext } from 'react-hook-form'

/** Custom Imports */
import { RowList } from 'src/components'

/** Types Imports */
import { IForm } from 'src/types'

/** Render Function  */
const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

type IProps = {
  persona?: string
  statusForDisabled: boolean
  canManage: boolean
}

const TableItemList: React.FC<IProps> = props => {
  /** Params */
  const { persona, statusForDisabled, canManage } = props

  /** Stores */
  const { watch } = useFormContext<IForm>()

  const [productList] = watch(['productList'])

  return (
    <TableContainer component={Paper} sx={{ mb: 8 }}>
      <Table>
        <TableHead>
          <TableRow>
            <StyledTableCell align='center'>Action</StyledTableCell>
            <StyledTableCell>Item Code</StyledTableCell>
            <StyledTableCell>Item Name</StyledTableCell>
            <StyledTableCell>UOM</StyledTableCell>
            <StyledTableCell align='center'>Qty PO</StyledTableCell>
            <StyledTableCell align='center'>Qty Receiving</StyledTableCell>
            <StyledTableCell align='center'>Qty Outstanding</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {productList.map((product, idx) => (
            <RowList
              persona={persona}
              product={product}
              index={idx}
              statusForDisabled={statusForDisabled}
              canManage={canManage}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default TableItemList
