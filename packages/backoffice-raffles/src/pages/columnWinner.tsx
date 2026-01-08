// import { Box } from '@mui/material'
import { MRT_ColumnDef, MRT_Row } from 'material-react-table'
import { IPropsListWinner } from '../types'
// import Link from 'next/link'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsWinner = (
  onOpenModalPhotos: (_row: MRT_Row<IPropsListWinner>) => void,
  onOpenModalVerification: (_row: MRT_Row<IPropsListWinner>) => void
): MRT_ColumnDef<IPropsListWinner>[] => [
  {
    accessorKey: 'gift',
    header: 'Gift',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'customerCode',
    header: 'Customer Code',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'customerName',
    header: 'Customer Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
  // {
  //   accessorKey: 'winnerPhoto',
  //   header: 'Winner Photo',
  //   Cell: ({ cell, row }) =>
  //     cell.getValue<string>() ? (
  //       <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
  //         Link Image
  //       </Link>
  //     ) : (
  //       <Box
  //         sx={theme => ({
  //           backgroundColor: theme.palette.primary.main,
  //           borderRadius: '16px',
  //           color: '#fff',
  //           maxWidth: '14ch',
  //           p: '0.25rem',
  //           textAlign: 'center',
  //           alignItems: 'center',
  //           cursor: 'pointer'
  //         })}
  //         onClick={() => {
  //           onOpenModalPhotos(row)
  //         }}
  //       >
  //         Upload Photo
  //       </Box>
  //     ),
  //   enableColumnFilter: false,
  //   enableSorting: false
  // },
  // {
  //   accessorKey: 'verification',
  //   header: 'Verification',
  //   Cell: ({ cell, row }) =>
  //     cell.getValue<string>() ? (
  //       <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
  //         Link Image
  //       </Link>
  //     ) : (
  //       <Box
  //         sx={theme => ({
  //           backgroundColor: theme.palette.primary.main,
  //           borderRadius: '16px',
  //           color: '#fff',
  //           maxWidth: '18ch',
  //           p: '0.25rem',
  //           textAlign: 'center',
  //           alignItems: 'center',
  //           cursor: 'pointer'
  //         })}
  //         onClick={() => {
  //           onOpenModalVerification(row)
  //         }}
  //       >
  //         Send & Input OTP
  //       </Box>
  //     ),
  //   enableColumnFilter: false,
  //   enableSorting: false
  // }
]

export default columnsWinner
