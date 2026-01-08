import { GridColDef } from '@mui/x-data-grid'

export const columnDetail: GridColDef[] = [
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
    width: 190,
    sortable: false
  },
  {
    field: 'productName',
    headerName: 'Item Name',
    width: 350,
    sortable: false
  },
  {
    field: 'expiredDate',
    headerName: 'Expired Date',
    width: 250,
    sortable: false
  },
  {
    field: 'qty',
    headerName: 'PICK&PACK',
    sortable: false,
    width: 130
  },
  {
    field: 'uOM',
    headerName: 'UOM',
    sortable: false,
    width: 200
  }
]
