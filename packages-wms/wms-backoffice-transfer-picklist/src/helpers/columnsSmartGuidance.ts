import { GridColDef } from '@mui/x-data-grid'

const columnsSmartGuidance: GridColDef[] = [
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
    field: 'productExpired',
    headerName: 'Expired Date',
    width: 240,
    sortable: false
  },
  {
    field: 'location',
    headerName: 'Lokasi',
    sortable: false,
    width: 200
  }
]

export default columnsSmartGuidance
