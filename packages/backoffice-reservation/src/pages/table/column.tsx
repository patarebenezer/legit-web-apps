import { MRT_ColumnDef } from 'material-react-table'
import { IListReservation } from 'src/types'
import { Box, IconButton, Tooltip } from '@mui/material'
import { Check, RemoveRedEyeOutlined, Send, ThumbUpAlt } from '@mui/icons-material'
import { startCase, camelCase, upperCase } from 'lodash'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ')
}

const getStatusStyles = (status: string) => {
  const statusToBorderColor: Record<string, string> = {
    DP_DONE: '#72e128',
    ACCEPTED: '#839ef9',
    DELAY: '#d7e4fd',
    DEPARTED: '#c175b6',
    WAITING_LIST: '#f29865',
    CONFIRMED: '#566bc5',
    TENTATIVE: '#deacad',
    QUICK_DEPARTED: '#d27b76',
    WL_PHONE: '#d2b975',
    ARRIVED: '#a591c8',
    CANCELLED: '#d2d5d5',
    QUICK_TABLE: '#f9f3a2',
    CANCEL_WL: '#a8d9f4',
    SEATED: '#abdde4',
    NO_SHOW: '#6b6b6b',
    NO_ANSWER: 'rgba(156, 110, 58, 1)',
    LEFT_MESSAGE: '#a69379',
    CHECK_PAID: '#6d6d4e',
    DELETED: '#9ea3a4',
    WRONG_NUMBER: '#867760',
    NOSHOW: 'rgba(28, 29, 41, 1)'
  }

  const statusToTextColor: Record<string, string> = {
    DP_DONE: '#72e128',
    ACCEPTED: '#6f8ef8',
    DELAY: '#c8dbfb',
    DEPARTED: '#a22c90',
    WAITING_LIST: '#f08d57',
    CONFIRMED: '#566bc5',
    TENTATIVE: '#deacad',
    QUICK_DEPARTED: '#d27b76',
    WL_PHONE: '#d2b975',
    ARRIVED: '#a591c8',
    CANCELLED: '#d2d5d5',
    QUICK_TABLE: '#878997',
    CANCEL_WL: '#646679',
    SEATED: '#abdde4',
    NO_SHOW: '#6b6b6b',
    NO_ANSWER: 'rgba(156, 110, 58, 1)',
    LEFT_MESSAGE: '#a69379',
    CHECK_PAID: '#6d6d4e',
    DELETED: '#9ea3a4',
    WRONG_NUMBER: '#867760',
    NOSHOW: 'rgba(28, 29, 41, 1)'
  }

  return {
    borderRadius: '16px',
    border: `1px solid ${statusToBorderColor[status] || '#FDB528'}`,
    color: statusToTextColor[status] || '#fdb528',
    maxWidth: '17ch',
    cursor: 'pointer',
    p: '0.25rem',
    textAlign: 'center',
    alignItems: 'center'
  }
}

const columns = (
  onClickViewReservation: (_row: IListReservation) => void,
  onClickRecomendationReservation: (_row: IListReservation) => void,
  onClickWhatsapp: (_row: IListReservation) => void,
  onClickStatus: (_row: IListReservation) => void,
  isVisible: boolean
): MRT_ColumnDef<IListReservation>[] => [
  {
    header: 'Action',
    size: 10,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='View Details'>
          <Box
            onClick={() => {
              onClickViewReservation(row.original)
            }}
          >
            <IconButton size='medium'>
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
        <Tooltip title='Recomendation'>
          <Box
            onClick={() => {
              onClickRecomendationReservation(row.original)
            }}
          >
            <IconButton size='medium'>
              <ThumbUpAlt />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell, row }) => {
      const status = cell.getValue<string>()
      return (
        <Box
          // onClick={() => {
          //   if (isVisible) {
          //     onClickStatus(row.original)
          //   }
          // }}
          sx={getStatusStyles(upperCase(status))}
        >
          {status ? toPascalCase(status) : <span>-</span>}
        </Box>
      )
    },
    filterFn: 'equals',
    enableSorting: false
  },
  {
    accessorKey: 'sendWA',
    size: 20,
    header: 'Send WA',
    Cell: ({ row }) => (
      <>
        {row?.original?.waConfirmation || row?.original?.waReminder || row?.original?.waThankYou ? (
          <Box
            sx={theme => ({
              backgroundColor: theme.palette.primary.main,
              borderRadius: '16px',
              color: '#fff',
              maxWidth: '12ch',
              textAlign: 'center',
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'center',
              cursor: 'pointer'
            })}
            onClick={() => {
              onClickWhatsapp(row.original)
            }}
          >
            Send
            <IconButton size='small' sx={{ color: 'inherit' }}>
              <Send />
            </IconButton>
          </Box>
        ) : (
          <Box
            sx={theme => ({
              backgroundColor: 'rgba(233,233,236,255)',
              borderRadius: '16px',
              color: 'rgba(192,193,201,255)',
              maxWidth: '12ch',
              textAlign: 'center',
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'center'
            })}
          >
            Send
            <IconButton size='small'>
              <Send />
            </IconButton>
          </Box>
        )}
      </>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'visitTime',
    header: 'Visit Time',
    size: 10,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'customerName',
    header: 'Customer Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'tierName',
    header: 'Tier',
    size: 15,
    Cell: ({ cell }) => {
      const tier = cell.getValue<string>()

      const cellStyles = {
        borderRadius: '16px',
        color: tier === null || tier === '' || tier === '-' ? 'rgba(76, 78, 100, 0.68)' : '#fff',
        maxWidth: tier === 'Black (Shareholder)' ? '17ch' : tier === 'Diamond' ? '9ch' : '7ch',
        padding: '0.25rem 0.75rem',
        fontWeight: '600',
        textAlign: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        background:
          tier === 'Silver'
            ? 'linear-gradient(95.71deg, #7D7E81 21.14%, #FFFFFF 200.07%)'
            : tier === 'Diamond'
            ? 'linear-gradient(107deg, rgba(105,87,189,1) 33%, rgba(86,69,156,1) 52%, rgba(67,48,150,1) 100%)'
            : tier === 'Basic'
            ? 'linear-gradient(69.36deg, #239299 23.09%, #47CDA3 91.1%)'
            : tier === 'Gold'
            ? 'linear-gradient(72.44deg, #FF3452 -1.77%, #FFD600 100%)'
            : tier === 'Black (Shareholder)' || tier === 'Black'
            ? 'linear-gradient(82.4deg, #1C1D29 0%, #42455F 110.32%, #18181D 110.32%)'
            : 'none'
      }

      return <Box sx={cellStyles}>{tier === '-' || tier === null || tier === '' ? <span>-</span> : tier}</Box>
    },
    enableSorting: false
  },
  {
    accessorKey: 'phoneNumber',
    header: 'Phone No.',
    size: 15,
    enableColumnFilter: false,
    Cell: ({ row }) =>
      row?.original?.phoneNumber ? (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span>{row?.original?.phoneNumber}</span>
          <Box
            sx={{
              width: '14px',
              height: '14px',
              borderRadius: '100%',
              backgroundColor: '#72E128',
              alignItems: 'center',
              justifyContent: 'center',
              display: `${row.original.verified ? 'flex' : 'none'}`
            }}
          >
            <Check
              sx={{
                fontSize: '10px',
                color: '#FFF'
              }}
            />
          </Box>
        </Box>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'pax',
    header: 'Pax',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'tables',
    header: 'Table',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>()?.toString() : <span>-</span>),
    enableSorting: false
  }
]

export default columns
