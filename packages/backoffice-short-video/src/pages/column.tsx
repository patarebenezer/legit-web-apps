import { MRT_ColumnDef } from 'material-react-table'
import { IListShortVideo } from '../types'
import { Box, Link } from '@mui/material'
import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  onClickCoinDetail: (_row: IListShortVideo) => void,
  setOpenModalDelete: (_row: IListShortVideo) => void,
  setOpenModalViewVideoDetails: (_row: IListShortVideo) => void,
  visible: any
): MRT_ColumnDef<IListShortVideo>[] => [
  {
    accessorKey: 'action',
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
    accessorKey: 'title',
    header: 'Title',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'caption',
    header: 'Description',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'urlThumbnail',
    header: 'Thumbnail',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
          Link Thumbnail
        </Link>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'urlVideo',
    header: 'Video',
    enableColumnFilter: false,
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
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
            setOpenModalViewVideoDetails(row.original)
          }}
        >
          View Video
        </Box>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'position',
    header: 'Position',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'preferenceName',
    header: 'Preference',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>().toString() : <span>-</span>)
  },
  {
    accessorKey: 'brandName',
    header: 'Brand',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'startDate',
    header: 'Start Date',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YYYY') : <span>-</span>
  },
  {
    accessorKey: 'endDate',
    header: 'End Date',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD/MM/YYYY') : <span>-</span>
  }
]

export default columns
