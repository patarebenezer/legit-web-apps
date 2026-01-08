import { GridColDef } from '@mui/x-data-grid'

const columnsSearchOrScan: GridColDef[] = [
  {
    field: 'id',
    headerName: 'No',
    width: 60,
    sortable: false,
    align: 'center'
  },
  {
    field: 'productCode',
    headerName: 'Item Code',
    width: 240,
    sortable: false
  },
  {
    field: 'productName',
    headerName: 'Item Name',
    width: 280,
    sortable: false
  },
  {
    field: 'expiredDate',
    headerName: 'Expired Date',
    width: 240,
    sortable: false
  },
  {
    field: 'qty',
    headerName: 'Stock',
    sortable: false,
    width: 200
  }
]

export default columnsSearchOrScan
