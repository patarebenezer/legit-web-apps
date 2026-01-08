import { MRT_ColumnDef } from 'material-react-table'
import { IListToken } from '../types'
import { Box } from '@mui/material'
import moment from 'moment'
import { DataSourceType } from 'src/constant/presale'

const buttonSx = (variant: 'MAIN' | 'SUCCESS' | 'OUTLINE' | 'LIGHT', hasAccses: boolean) => {
  const bgColor = {
    MAIN: '#666CFF',
    SUCCESS: '#72E128',
    OUTLINE: '#FFFFFF',
    LIGHT: '#FFFFFF'
  }
  return {
    backgroundColor: bgColor[variant],
    borderRadius: '16px',
    color: variant === 'OUTLINE' ? '#666CFF' : variant === 'LIGHT' ? '#26C6F9' : '#FFFFFF',
    textAlign: 'center',
    alignItems: 'center',
    py: '4px',
    boxSizing: 'content-box',
    px: '13px',
    cursor: 'pointer',
    display: hasAccses ? 'block' : 'none',
    border: variant === 'OUTLINE' ? '1px solid #666CFF' : variant === 'LIGHT' ? '1px solid #26C6F9' : ''
  }
}

const columnPresale = (
  onClickPresaleDetail: (_row: IListToken) => void,
  onClickPresaleHistory: (_row: IListToken) => void,
  onClickPresaleWinner: (_row: IListToken) => void,
  onClickPresaleDuplicate: (_row: IListToken) => void,
  isVisible: boolean
): MRT_ColumnDef<IListToken>[] => [
  {
    size: 300,
    enableColumnFilter: false,
    enableSorting: false,
    header: 'Action',
    Cell: ({ row }) => (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Box
            sx={() => buttonSx('MAIN', true)}
            onClick={() => {
              onClickPresaleDetail(row.original)
            }}
          >
            View
          </Box>
          <Box sx={() => buttonSx('OUTLINE', true)} onClick={() => onClickPresaleHistory(row.original)}>
            View History
          </Box>

          {row.original.status !== 'DRAFT' && row.original.type === 'COUPON' && (
            <Box sx={() => buttonSx('OUTLINE', true)} onClick={() => onClickPresaleWinner(row.original)}>
              Input Winner
            </Box>
          )}
        </Box>
      </>
    )
  },
  {
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={{
          borderRadius: '16px',
          border:
            cell.getValue<string>() === 'ACTIVE'
              ? '1px solid #72e128'
              : cell.getValue<string>() === 'INACTIVE'
              ? '1px solid #6D788D'
              : '1px solid #FDB528',
          color:
            cell.getValue<string>() === 'ACTIVE'
              ? '#72e128'
              : cell.getValue<string>() === 'INACTIVE'
              ? '#6D788D'
              : '#fdb528',
          py: '0.25rem',
          px: '25px',
          width: 'min-content',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'ACTIVE' ? (
          <span>Active</span>
        ) : cell.getValue<string>() === 'INACTIVE' ? (
          <span>Non Active</span>
        ) : cell.getValue<string>() === 'DRAFT' ? (
          <span>Draft</span>
        ) : cell.getValue<string>() ? (
          <span>{cell.getValue<string>()}</span>
        ) : (
          <span>None</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'ACTIVE' },
      { text: 'Non Active', value: 'INACTIVE' },
      { text: 'Draft', value: 'Draft' }
    ],
    enableSorting: false
  },
  {
    accessorKey: 'type',
    header: 'Type',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        cell.getValue<string>() === DataSourceType.SCAN_QR ? (
          'SCAN QR'
        ) : (
          cell.getValue<string>()
        )
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'name',
    header: 'Program Name',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'programId',
    header: 'Program ID',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    accessorKey: 'periodStartDatetime',
    header: 'Program Period',
    Cell: ({ cell }) => {
      const startDatetime = cell.getValue<string>()
      const endDatetime = cell.row.original.periodEndDatetime

      return startDatetime ? (
        `${moment(startDatetime).format('DD MMM YYYY')} - ${moment(endDatetime).format('DD MMM YYYY')}`
      ) : (
        <span>-</span>
      )
    },
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    size: 100,
    enableColumnFilter: false,
    enableSorting: false,
    header: 'DUPLICATE',
    Cell: ({ row }) => (
      <Box
        sx={() => buttonSx('MAIN', true)}
        onClick={() => {
          onClickPresaleDuplicate(row.original)
        }}
      >
        Duplicate
      </Box>
    )
  }
]

export default columnPresale
