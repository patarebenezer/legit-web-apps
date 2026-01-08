import { IListGRSended } from 'src/types'
import MaterialReactTable from 'material-react-table'
import columns from './column'

interface IProps {
  listGR: IListGRSended[]
}

export default function TableGRSended(props: IProps) {
  const { listGR } = props

  return (
    <MaterialReactTable
      columns={columns()}
      data={listGR ?? []} //data is undefined on first render
      initialState={{
        showColumnFilters: false,
        density: 'compact'
      }}
      manualFiltering
      manualPagination
      enableStickyHeader
      enableStickyFooter
      enableGlobalFilter={false}
      enableColumnFilters={false}
      enableDensityToggle={false}
      enablePagination={false}
      enableRowSelection={false}
      positionToolbarAlertBanner='bottom'
      rowCount={0}
      muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
      muiTableBodyCellProps={{ size: 'small' }}
    />
  )
}
