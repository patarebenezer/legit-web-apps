import { MRT_ColumnDef } from 'material-react-table'
import { IListContent } from '../types'
import { Box } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  onClickCoinDetail: (_row: IListContent) => void,
  setOpenModalDelete: (_row: IListContent) => void,
  visible: any
): MRT_ColumnDef<IListContent>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={theme => ({
              backgroundColor: theme.palette.primary.main,
              borderRadius: '16px',
              color: '#fff',
              maxWidth: '12ch',
              p: '0.25rem',
              px: '0.75rem',
              textAlign: 'center',
              alignItems: 'center',
              cursor: 'pointer'
            })}
            onClick={() => {
              onClickCoinDetail(row.original)
            }}
          >
            View
          </Box>
          <Box
            sx={theme => ({
              backgroundColor: theme.palette.primary.main,
              borderRadius: '16px',
              color: '#fff',
              maxWidth: '12ch',
              p: '0.25rem',
              px: '0.75rem',
              textAlign: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              display: visible ? 'block' : 'none'
            })}
            onClick={() => {
              setOpenModalDelete(row.original)
            }}
          >
            Delete
          </Box>
        </Box>
      </>
    ),
    enableColumnFilter: false,
    enableSorting: false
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
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'ACTIVE' ? (
          <span>Active</span>
        ) : cell.getValue<string>() === 'INACTIVE' ? (
          <span>InActive</span>
        ) : cell.getValue<string>() === 'DRAFT' ? (
          <span>Draft</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'ACTIVE' },
      { text: 'InActive', value: 'INACTIVE' },
      { text: 'Draft', value: 'DRAFT' }
    ],
    enableSorting: false
  },
  {
    accessorKey: 'contentName',
    header: 'Content Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'content',
    header: 'Content',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  }
]

export default columns
