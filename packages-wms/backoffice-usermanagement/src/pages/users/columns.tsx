import type { MRT_ColumnDef } from 'material-react-table'
import type { BackofficeUserType } from 'src/types'
import { Box, TextField } from '@mui/material'
import { EditOutlined } from '@mui/icons-material'
import dayjs from 'dayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'

export const ACCESS_COLUMNS = (
  onClickDetail: (_row: BackofficeUserType) => void,
  dataBrand: any,
  dataOutlet: any
): MRT_ColumnDef<BackofficeUserType>[] => [
  {
    size: 10,
    accessorKey: 'action',
    header: 'ACTION',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {/* <Box
          sx={() => ({
            cursor: 'pointer'
          })}
          onClick={() => onClickDetail(row.original)}
        >
          <VisibilityOutlined />
        </Box> */}
        <Box
          sx={() => ({
            cursor: 'pointer'
          })}
          onClick={() => onClickDetail(row.original)}
        >
          <EditOutlined />
        </Box>
      </Box>
    )
  },
  {
    accessorKey: 'name',
    header: 'NAME',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'roleName',
    header: 'ROLES',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'mobilePhoneNumber',
    header: 'PHONE NUMBER',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'dob',
    header: 'DATE OF BIRTH',
    Filter: ({ column }) => (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          inputFormat='DD/MM/YYYY'
          onChange={(newValue: any) => {
            column.setFilterValue(newValue.format('YYYY-MM-DD'))
          }}
          renderInput={params => <TextField {...params} sx={{ minWidth: '120px' }} variant='standard' />}
          value={column.getFilterValue()}
        />
      </LocalizationProvider>
    ),
    Cell: ({ cell }) => (cell.getValue<string>() ? dayjs(cell.getValue<string>()).format('YYYY-MM-DD') : <span>-</span>)
  },
  {
    accessorKey: 'gender',
    header: 'GENDER',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Male', value: 'M' },
      { text: 'Female', value: 'F' }
    ],
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        cell.getValue<string>() === 'M' ? (
          <span>Male</span>
        ) : cell.getValue<string>() === 'F' ? (
          <span>Female</span>
        ) : (
          <span>-</span>
        )
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'masterWarehouseCode',
    header: 'WAREHOUSE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'brandNames',
    header: 'BRAND',
    Cell: ({ row }) => {
      const brandIds = row?.original?.brandIds
      const filteredBrands = dataBrand?.data?.data?.data?.filter((brand: any) => brandIds?.includes(brand.brandId))
      const brandNames = filteredBrands?.map((brand: any) => brand.brandName)
      return brandNames && brandNames.length > 0 ? <span>{brandNames.join(', ')}</span> : <span>-</span>
    }
  },
  {
    accessorKey: 'outletNames',
    header: 'OUTLET',
    Cell: ({ row }) => {
      const outletIds = row?.original?.outletIds
      const filteredOutlets = dataOutlet?.data?.data?.data?.filter((outlet: any) => outletIds?.includes(outlet.id))
      const outletdNames = filteredOutlets?.map((outlet: any) => outlet.outletName)
      return outletdNames && outletdNames.length > 0 ? <span>{outletdNames.join(', ')}</span> : <span>-</span>
    }
  }
]
