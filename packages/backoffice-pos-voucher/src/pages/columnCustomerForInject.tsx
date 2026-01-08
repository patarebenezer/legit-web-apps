import React from 'react'
import { Box, Checkbox } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListCustomerList } from '../types'

const columns: MRT_ColumnDef<IListCustomerList>[] = [
  {
    accessorKey: 'checked',
    header: '',
    enableColumnFilter: false,
    size: 10,
    Cell: ({ cell }) => <Checkbox checked={cell.getValue<boolean>()} inputProps={{ 'aria-label': 'controlled' }} />
  },
  {
    accessorKey: 'name',
    header: 'Customer Name',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorKey: 'memberCode',
    header: 'Member Code',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'mobilePhoneNumber',
    header: 'Phone Number',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
