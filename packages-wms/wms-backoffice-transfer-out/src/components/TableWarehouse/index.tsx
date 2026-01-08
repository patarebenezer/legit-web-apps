/* React Imports */
import React from 'react'

/* Third Party Imports */
import columnsDetail from '../../pages/columnsDetail'
import MaterialReactTable from 'material-react-table'
import { useGetProductListOrderDetails } from 'src/hooks'

type IProps = {
  transferOutId: string
}

const TableWarehouse: React.FC<IProps> = props => {
  const { transferOutId } = props

  /* Queries */
  const productListData = useGetProductListOrderDetails({ transferOutId })
  const { data: dataProductList, isError, isLoading, isFetching } = productListData

  return (
    <>
      <MaterialReactTable
        columns={columnsDetail()}
        data={dataProductList?.data.data ?? []}
        rowNumberMode='static'
        manualFiltering
        enablePagination={false}
        enableTopToolbar={false}
        enableSorting={false}
        enableColumnActions={false}
        enableBottomToolbar={false}
        manualSorting
        enableStickyHeader
        enableStickyFooter
        muiTableBodyRowProps={() => ({
          sx: {
            backgroundColor: '#FFFFFF',
            cursor: 'pointer'
          }
        })}
        muiTableHeadRowProps={() => ({
          sx: {
            backgroundColor: '#F5F5F7'
          }
        })}
        muiToolbarAlertBannerProps={
          isError
            ? {
                color: 'error',
                children: 'Error loading data'
              }
            : undefined
        }
        state={{
          isLoading,
          showAlertBanner: isError,
          showProgressBars: isFetching
        }}
        muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
      />
    </>
  )
}

export default TableWarehouse
