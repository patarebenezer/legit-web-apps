import { Box, Checkbox } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListPaymentMethod } from 'src/types'

const columns = (
  selectedFilterIds: IListPaymentMethod[],
  onSelectedAll: (_e: any) => void,
  onCheckSelected: (_row: IListPaymentMethod, _event: any) => void,
  pageIndex: number,
  pageSize: number,
  paymentMethodList: IListPaymentMethod[]
): MRT_ColumnDef<IListPaymentMethod>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    id: 'action',
    accessorFn: () => null,
    header: 'Action',
    Filter: () => <Checkbox checked={selectedFilterIds.length == paymentMethodList.length} onChange={onSelectedAll} />,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Checkbox
          value={row.original.paymentMethodCode}
          checked={
            selectedFilterIds.find(
              (payments: IListPaymentMethod) => payments.paymentMethodCode == row.original.paymentMethodCode
            ) !== undefined
          }
          onChange={e => onCheckSelected(row.original, e)}
        />
      </Box>
    )
  },
  {
    accessorKey: 'paymentMethodName',
    header: 'Payment Method',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 300
  }
]

export default columns
