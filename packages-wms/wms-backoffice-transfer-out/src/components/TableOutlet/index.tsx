/* React Imports */
import React from 'react'

/* Third Party Imports */
import columnsDetailOutlet from '../../pages/columnsDetailOutlet'
import MaterialReactTable from 'material-react-table'
import { useGetProductListOutlet } from 'src/hooks'

type IProps = {
  transferRequestId: string
}

const TableOutlet: React.FC<IProps> = props => {
  const { transferRequestId } = props

  /* Queries */
  const productListData = useGetProductListOutlet({ transferRequestId })
  const { data: dataProductList, isError, isLoading, isFetching } = productListData

  return (
    <>
      <MaterialReactTable
        columns={columnsDetailOutlet()}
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

export default TableOutlet
