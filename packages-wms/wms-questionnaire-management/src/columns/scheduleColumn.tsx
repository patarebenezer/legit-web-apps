import { DeleteOutlined, EditOutlined } from '@mui/icons-material'
import { Box, IconButton } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { frequencyOptions, repeatOnOptions } from 'src/constants'
import { FREQUENCY, IScheduleType } from 'src/types'

function addNumberSuffix(date: number) {
  const remainderTen = date % 10

  switch (remainderTen) {
    case 1:
      return date + 'st'
    case 2:
      return date + 'nd'
    case 3:
      return date + 'rd'
    default:
      return date + 'th'
  }
}

const renderRepeatOn = (data: IScheduleType) => {
  return data.type === FREQUENCY.MONTHLY ? (
    data.repeatOnDate.map(e => addNumberSuffix(e)).join(', ') + ' of every month'
  ) : (
    <ul style={{ paddingLeft: '16px' }}>
      {data.repeatOnDay?.map(e => <li key={e}>{repeatOnOptions.find(day => day.id === e)?.name}</li>)}
    </ul>
  )
}

const scheduleColumn = (
  onClickEdit: (idx: number, data: IScheduleType) => void,
  onClickemove: (idx: number) => void
): MRT_ColumnDef<IScheduleType>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    header: 'Outlet',
    Cell: ({ row }) => (
      <ul style={{ paddingLeft: '16px' }}>
        {row.original.masterWarehouses.map(e => (
          <li key={e.masterWarehouseId}>{e.masterWarehouseName}</li>
        ))}
      </ul>
    )
  },
  {
    header: 'Frequency',
    Cell: ({ row }) => frequencyOptions.find(e => e.id === row.original.type)?.name
  },
  {
    header: 'Repeat On',
    Cell: ({ row }) => renderRepeatOn(row.original)
  },
  {
    header: 'Start Time',
    accessorKey: 'startTime'
  },
  {
    header: 'End Time',
    accessorKey: 'endTime'
  },
  {
    header: 'Actions',
    Cell: ({ row }) => (
      <Box>
        <IconButton onClick={() => onClickEdit(row.index, row.original)}>
          <EditOutlined />
        </IconButton>
        <IconButton onClick={() => onClickemove(row.index)}>
          <DeleteOutlined />
        </IconButton>
      </Box>
    )
  }
]

export default scheduleColumn
