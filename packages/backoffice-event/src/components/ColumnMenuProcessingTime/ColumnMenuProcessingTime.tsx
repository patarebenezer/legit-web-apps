import { MRT_ColumnDef } from 'material-react-table'
import { IPropsGetListMenuprocessingTimeData } from 'src/types'

const ColumnMenuProcessingTime = (
  renderMenuType: (idx: number) => React.ReactNode,
  renderAPT: (idx: number) => React.ReactNode
): MRT_ColumnDef<IPropsGetListMenuprocessingTimeData>[] => [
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
    header: 'Menu Name',
    accessorKey: 'productName'
  },
  {
    header: 'Menu Type',
    accessorKey: 'averageProcessingTimeCategory',
    Cell: ({ row }) => renderMenuType(row.index)
  },
  {
    header: 'Average Processing Time',
    accessorKey: 'averageProcessingTimeInMinutes',
    Cell: ({ row }) => renderAPT(row.index)
  },
  {
    header: 'Menu Category',
    accessorKey: 'menuCategoryName'
  }
]

export default ColumnMenuProcessingTime
