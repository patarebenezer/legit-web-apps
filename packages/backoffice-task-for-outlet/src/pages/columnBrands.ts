import { MRT_ColumnDef } from 'material-react-table'
import { ListBrandByCampaignIdProps } from 'src/types'

const columnBrands = (): MRT_ColumnDef<ListBrandByCampaignIdProps>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 5
  },
  {
    header: 'Brand Name',
    accessorKey: 'brandName'
  },
  {
    header: 'Outlet Name',
    accessorKey: 'outletName'
  }
]

export default columnBrands
