import { MRT_ColumnDef } from 'material-react-table'
import { IPropsGetListBufferTimeData } from 'src/types'

const ColumnBufferTime = (
  renderBufferTime: (idx: number) => React.ReactNode
): MRT_ColumnDef<IPropsGetListBufferTimeData>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    header: 'Brand Name',
    accessorKey: 'brandName'
  },
  {
    header: 'Outlet Code',
    accessorKey: 'outletCode'
  },
  {
    header: 'Outlet Name',
    accessorKey: 'outletName'
  },
  {
    header: 'Buffer Time',
    accessorKey: 'bufferAverageProcessingTimeInMinutes',
    Cell: ({ row }) => renderBufferTime(row.index)
  }
]

export default ColumnBufferTime
