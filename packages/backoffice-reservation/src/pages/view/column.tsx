import { Box } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IPropsListTableWA } from 'src/types'
import { startCase, camelCase } from 'lodash'
import moment from 'moment'

interface StatusStyles {
  [key: string]: React.CSSProperties // Add an index signature to describe the object properties
}

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ')
}

const getStatusStyles: StatusStyles = {
  SENT: {
    borderRadius: '16px',
    border: '1px solid #72E128',
    color: '#72E128',
    maxWidth: '7ch',
    textAlign: 'center',
    alignItems: 'center'
  },
  FAILED: {
    borderRadius: '16px',
    border: '1px solid #FF4D49',
    color: '#FF4D49',
    maxWidth: '7ch',
    textAlign: 'center',
    alignItems: 'center'
  },
  SENDING: {
    borderRadius: '16px',
    border: '1px solid #FDB528',
    color: '#FDB528',
    maxWidth: '7ch',
    textAlign: 'center',
    alignItems: 'center'
  },
  DEFAULT: {
    borderRadius: '16px',
    border: '1px solid rgba(76, 78, 100, 0.22)',
    color: 'rgba(76, 78, 100, 0.87)',
    maxWidth: '9ch',
    textAlign: 'center',
    alignItems: 'center'
  }
}

const columnWA = (data: any): MRT_ColumnDef<IPropsListTableWA>[] => [
  {
    accessorKey: 'type',
    header: 'Type',
    size: 20,
    enableColumnFilter: false,
    Cell: ({ row }) => <span>{row.index === 0 ? 'Confirmation' : row.index === 1 ? 'Reminder' : 'Thank You'}</span>
  },
  {
    accessorKey: 'lastSentDatetime',
    header: 'Sent Time',
    size: 20,
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm') : <span>-</span>
  },
  {
    accessorKey: 'isResend',
    header: 'Status',
    size: 20,
    enableColumnFilter: false,
    Cell: ({ cell, row }) => {
      return (
        <Box sx={getStatusStyles[cell.getValue<boolean>() === true ? 'SENT' : 'DEFAULT'] || getStatusStyles['DEFAULT']}>
          {/* {row.index !== 0 && cell.getValue<boolean>() === false && data?.[row?.index - 1]?.isResend === false
            ? 'Upcoming'
            : cell.getValue<boolean>() === true
            ? 'Sent'
            : 'Unsent'} */}
          {cell.getValue<boolean>() ? 'Sent' : 'Unsent'}
        </Box>
      )
    }
  }
]

export default columnWA
