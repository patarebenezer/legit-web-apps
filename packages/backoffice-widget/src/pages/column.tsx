import { Box, Tooltip, IconButton, Link, TextField } from '@mui/material'
import { RemoveRedEyeOutlined, DeleteOutlineOutlined, Close } from '@mui/icons-material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListWidget } from '../types'
import moment from 'moment'
import { startCase, lowerCase } from 'lodash'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const toTitleCase = (str: any) => {
  return startCase(lowerCase(str))
}

const columns = (
  setOpenModalEditDetails: (_row: IListWidget) => void,
  setOpenModalDelete: (_row: IListWidget) => void,
  visible: any
): MRT_ColumnDef<IListWidget>[] => [
  {
    header: 'Action',
    Cell: ({ row, cell }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip
          sx={{
            display: visible ? 'block' : 'none'
          }}
          title='Delete Widget'
        >
          <IconButton
            size='large'
            onClick={() => {
              setOpenModalDelete(row.original)
            }}
          >
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
        <Tooltip title='View Details'>
          <Box>
            <IconButton
              size='large'
              onContextMenu={event => {
                event.preventDefault()
                window.open(`/widget/${row?.original?.widgetId}`, '_blank')
              }}
              onClick={() => {
                setOpenModalEditDetails(row.original)
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false
  },
  {
    accessorKey: 'isActive',
    accessorFn: row => (row.isActive ? 'true' : 'false'),
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={theme => ({
          backgroundColor: cell.getValue<string>() === 'false' ? '#ffeae9' : '#eefbe5',
          borderRadius: '16px',
          color: cell.getValue<string>() === 'false' ? '#ff4d49' : '#72e128',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        })}
      >
        {cell.getValue<string>() === 'true' ? 'Active' : 'InActive'}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'active' },
      { text: 'InActive', value: 'inActive' }
    ]
  },
  {
    accessorKey: 'widgetId',
    header: 'Widget Id',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>,
    enableColumnFilter: false
  },
  {
    accessorKey: 'widgetDescription',
    header: 'Widget Description',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  // {
  //   accessorKey: 'position',
  //   header: 'Position',
  //   enableColumnFilter: false,
  //   Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  // },
  {
    accessorKey: 'widgetType',
    header: 'Widget Type',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Main Banner', value: 'Main Banner' },
      { text: 'Image Carousel', value: 'Image Carousel' },
      { text: 'Listing Category', value: 'Listing Category' },
      { text: 'Listing Brand', value: 'Listing Brand' },
      { text: 'Image Carousel With Background', value: 'Image Carousel With Background' },
      { text: 'Promo / Event', value: 'Promo / Event' },
      { text: 'Video', value: 'Video' },
      { text: 'Ticket', value: 'Ticket' },
      { text: 'Splash Screen', value: 'Splash Screen' },
      { text: 'Pop Up Banner', value: 'Pop Up Banner' },
      { text: 'Small Banner', value: 'Small Banner' },
      { text: 'Voucher', value: 'Voucher' },
      { text: 'Mission', value: 'Mission' },
      { text: 'Grid Thumbnail', value: 'Grid Thumbnail' }
    ],
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'view',
    header: 'View',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? toTitleCase(cell.getValue<string>().replace('_', ' ')) : <span>-</span>,
    enableColumnFilter: false
  },
  {
    accessorKey: 'linkUrl',
    header: 'Link URL',
    enableColumnFilter: false,
    Cell: ({ cell }) => {
      if (
        cell.getValue<string>()?.includes('https://') ||
        cell.getValue<string>()?.includes('http://') ||
        cell.getValue<string>()?.includes('onelink')
      ) {
        return cell.getValue<string>() ? (
          <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
            Link URL
          </Link>
        ) : (
          <span>-</span>
        )
      } else {
        ;<span>-</span>
      }
    }
  },
  {
    accessorKey: 'validFrom',
    header: 'Valid From',
    Filter: ({ column }) => {
      return (
        <>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <DatePicker
                inputFormat='DD/MM/YYYY'
                onChange={(newValue: any) => {
                  column.setFilterValue(newValue.format('YYYY-MM-DD 00:00:00'))
                }}
                renderInput={params => (
                  <TextField {...params} sx={{ minWidth: '120px' }} variant='standard'></TextField>
                )}
                value={!column.getFilterValue() ? null : column.getFilterValue()}
              />
              <Box>
                <IconButton
                  size='large'
                  onClick={() => {
                    column.setFilterValue('')
                  }}
                >
                  <Close />
                </IconButton>
              </Box>
            </Box>
          </LocalizationProvider>
        </>
      )
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm') : <span>-</span>
  },
  {
    accessorKey: 'validTo',
    header: 'Valid To',
    Filter: ({ column }) => {
      return (
        <>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <DatePicker
                inputFormat='DD/MM/YYYY'
                onChange={(newValue: any) => {
                  column.setFilterValue(newValue.format('YYYY-MM-DD 00:00:00'))
                }}
                renderInput={params => (
                  <TextField {...params} sx={{ minWidth: '120px' }} variant='standard'></TextField>
                )}
                value={!column.getFilterValue() ? null : column.getFilterValue()}
              />
              <Box>
                <IconButton
                  size='large'
                  onClick={() => {
                    column.setFilterValue('')
                  }}
                >
                  <Close />
                </IconButton>
              </Box>
            </Box>
          </LocalizationProvider>
        </>
      )
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm') : <span>-</span>
  }
]

export default columns
