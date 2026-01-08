import { Box, Link } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import moment from 'moment'
import { IListWidgetDetail } from '../types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  setOpenModalEditDetails: (_row: IListWidgetDetail) => void,
  setOpenModalViewVideoDetails: (_row: IListWidgetDetail) => void,
  setOpenModalDelete: (_row: IListWidgetDetail) => void,
  setOpenBundle: (_row: IListWidgetDetail) => void,
  visible: any
): MRT_ColumnDef<IListWidgetDetail>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Box
          sx={theme => ({
            backgroundColor: theme.palette.primary.main,
            borderRadius: '16px',
            color: '#fff',
            width: '7ch',
            p: '0.25rem',
            textAlign: 'center',
            alignItems: 'center',
            cursor: 'pointer'
          })}
          onClick={() => {
            setOpenModalEditDetails(row.original)
          }}
        >
          View
        </Box>
        <Box
          sx={theme => ({
            backgroundColor: theme.palette.primary.main,
            borderRadius: '16px',
            color: '#fff',
            width: '8ch',
            p: '0.25rem',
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
        <Box
          sx={theme => ({
            backgroundColor: theme.palette.primary.main,
            borderRadius: '16px',
            color: '#fff',
            width: '8ch',
            p: '0.25rem',
            textAlign: 'center',
            alignItems: 'center',
            cursor: 'pointer'
          })}
          onClick={() => {
            setOpenBundle(row.original)
          }}
        >
          Bundle
        </Box>
      </Box>
    ),
    enableColumnFilter: false
  },
  {
    accessorKey: 'name',
    header: 'Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'validFrom',
    header: 'Valid From',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm') : <span>-</span>
  },
  {
    accessorKey: 'validTo',
    header: 'Valid To',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm') : <span>-</span>
  },
  // {
  //   accessorKey: 'validTo',
  //   header: 'Customer Group',
  //   Cell: ({ cell }) =>
  //     cell.getValue<string>() ? (
  //       moment(cell.getValue<string>()).format('DD-MM-YYYY')
  //     ) : (
  //       <span>-</span>
  //     ),
  // },
  {
    accessorKey: 'urlVideo',
    header: 'Video',
    enableColumnFilter: false,
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <Link
          rel='noopener noreferrer'
          onClick={() => {
            setOpenModalViewVideoDetails(row.original)
          }}
        >
          Link Video
        </Link>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'urlImage',
    header: 'Thumbnail Image',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
          Link Image
        </Link>
      ) : (
        <span>-</span>
      )
  }
  // {
  //   header: 'CMS',
  //   Cell: ({ row }) => (
  //     <Box
  //       sx={(theme) => ({
  //         backgroundColor: theme.palette.primary.main,
  //         borderRadius: '0.25rem',
  //         color: '#fff',
  //         maxWidth: '12ch',
  //         p: '0.25rem',
  //         textAlign: 'center',
  //         alignItems: 'center',
  //         cursor: 'pointer',
  //       })}
  //       onClick={() => {
  //         // setOpenModalEditDetails(row.original);
  //       }}
  //     >
  //       Edit CMS
  //     </Box>
  //   ),
  //   enableColumnFilter: false,
  // },
]

export default columns
