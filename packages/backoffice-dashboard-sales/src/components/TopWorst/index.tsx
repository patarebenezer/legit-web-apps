import React, { useCallback } from 'react'
import { Autocomplete, Card, CardContent, CardHeader, Chip, Grid, IconButton, TextField } from '@mui/material'
import { useMemo } from 'react'
import MaterialReactTable from 'material-react-table'
import { ColumnsNoSalesMenu, ColumnsTop5Menu, ColumnsWorst5Menu } from '..'
import { ModalMultipleSelectedMenuCategory } from '../ModalMultipleSelectedMenuCategory'
import { IListTopMenu, IListWorstMenu, IListSalesMenu, IListMenuCategory } from 'src/types'
import { useModal } from 'src/hooks'

interface IProps {
  dataTopMenu: IListTopMenu[]
  dataWorstMenu: IListWorstMenu[]
  dataNoSalesMenu: IListSalesMenu[]
  dataMenuCategory: IListMenuCategory[]
  isError?: boolean | undefined
  isLoading?: boolean | undefined
  isFetching?: boolean | undefined
  isErrorCategory?: boolean | undefined
  isLoadingCategory?: boolean | undefined
  isFetchingCategory?: boolean | undefined
  selectedFilterIds: IListMenuCategory[]
  setSelectedFilterIds: (_key: IListMenuCategory[]) => void
  selectedFilterIdsMenuCategoryName: IListMenuCategory[]
  setSelectedFilterIdsMenuCategoryName: (_key: IListMenuCategory[]) => void
  globalFilter?: string | undefined
  setGlobalFilter?: (_key: string) => void
  dataRow: any
  pagination: any
  setPagination: any
  refetch: () => void
}

export function TopWorst(props: IProps) {
  const {
    dataTopMenu,
    dataWorstMenu,
    dataNoSalesMenu,
    isError,
    isLoading,
    isFetching,
    selectedFilterIds,
    setSelectedFilterIds,
    selectedFilterIdsMenuCategoryName,
    setSelectedFilterIdsMenuCategoryName,
    isErrorCategory,
    isLoadingCategory,
    isFetchingCategory,
    dataMenuCategory,
    globalFilter,
    setGlobalFilter,
    dataRow,
    pagination,
    setPagination,
    refetch
  } = props

  /* Custom Hook */
  const [modalOpenMenuCategory, setModalOpenMenuCategory] = useModal(false)

  /* Query */

  /* State */

  /* functions */
  const toggleMultipleSelectedMenuCategory = useCallback(() => {
    setModalOpenMenuCategory(!modalOpenMenuCategory)
  }, [modalOpenMenuCategory, setModalOpenMenuCategory])

  const renderTags = (value: any, getTagProps: any) => {
    const moreCount = value.length - 4
    return value
      .slice(0, 4)
      .map((option: any, index: any) => <Chip label={option} {...getTagProps({ index })} key={option} />)
      .concat(moreCount > 0 && <Chip label={`+${moreCount} more`} key='more' />)
  }

  const RenderMain = useMemo(() => {
    return (
      <>
        <Grid marginTop={10}>
          <Card>
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <Autocomplete
                    multiple
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    getOptionLabel={(options: any) => options}
                    value={selectedFilterIdsMenuCategoryName?.map(menuCategory => menuCategory?.menuCategoryName)}
                    options={selectedFilterIdsMenuCategoryName?.map(menuCategory => menuCategory?.menuCategoryName)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Filter By Category Name'
                        placeholder='Choose Category Name'
                        color='primary'
                        onClick={() => toggleMultipleSelectedMenuCategory()}
                        disabled
                      />
                    )}
                    renderTags={renderTags}
                    onChange={(event, value) => {
                      const updatedSelectedFilterIds = selectedFilterIdsMenuCategoryName.filter(menuCategory =>
                        value.includes(menuCategory.menuCategoryName)
                      )
                      setSelectedFilterIdsMenuCategoryName(updatedSelectedFilterIds)
                      setSelectedFilterIds(updatedSelectedFilterIds)
                    }}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <ModalMultipleSelectedMenuCategory
            openModal={modalOpenMenuCategory}
            toggle={toggleMultipleSelectedMenuCategory}
            selectedFilterId={selectedFilterIds}
            selectedFilterIdsMenuCategoryName={selectedFilterIdsMenuCategoryName}
            setSelectedFilterId={setSelectedFilterIds}
            setSelectedFilterIdsMenuCategoryName={setSelectedFilterIdsMenuCategoryName}
            dataMenuCategory={dataMenuCategory}
            isError={isErrorCategory}
            isLoading={isLoadingCategory}
            isFetching={isFetchingCategory}
            globalFilter={globalFilter}
            setGlobalFilter={setGlobalFilter}
            pagination={pagination}
            setPagination={setPagination}
            dataRow={dataRow}
            refetch={refetch}
          />
        </Grid>
        <Grid marginTop={10}>
          <Card>
            <CardHeader
              title='Top 5 Menu'
              action={<IconButton size='small' aria-label='settings' className='card-more-options'></IconButton>}
            />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <MaterialReactTable
                    columns={ColumnsTop5Menu()}
                    data={dataTopMenu}
                    renderTopToolbar={false}
                    enableTopToolbar={false}
                    enablePagination={false}
                    enableStickyHeader
                    enableStickyFooter
                    initialState={{ pagination: { pageSize: 5, pageIndex: 0 } }}
                    muiTableBodyRowProps={() => ({
                      sx: {
                        backgroundColor: '#FFFFFF'
                      }
                    })}
                    muiTableHeadRowProps={() => ({
                      sx: {
                        backgroundColor: '#F5F5F7'
                      }
                    })}
                    state={{
                      isLoading,
                      showAlertBanner: isError,
                      showProgressBars: isFetching
                    }}
                    muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid marginTop={10}>
          <Card>
            <CardHeader
              title='Worst 5 Menu'
              action={<IconButton size='small' aria-label='settings' className='card-more-options'></IconButton>}
            />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <MaterialReactTable
                    columns={ColumnsWorst5Menu()}
                    data={dataWorstMenu}
                    renderTopToolbar={false}
                    enableTopToolbar={false}
                    enablePagination={false}
                    enableStickyHeader
                    enableStickyFooter
                    initialState={{ pagination: { pageSize: 5, pageIndex: 0 } }}
                    muiTableBodyRowProps={() => ({
                      sx: {
                        backgroundColor: '#FFFFFF'
                      }
                    })}
                    muiTableHeadRowProps={() => ({
                      sx: {
                        backgroundColor: '#F5F5F7'
                      }
                    })}
                    state={{
                      isLoading,
                      showAlertBanner: isError,
                      showProgressBars: isFetching
                    }}
                    muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid marginTop={10}>
          <Card>
            <CardHeader
              title='No Sales Menu'
              action={<IconButton size='small' aria-label='settings' className='card-more-options'></IconButton>}
            />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <MaterialReactTable
                    columns={ColumnsNoSalesMenu()}
                    data={dataNoSalesMenu}
                    renderTopToolbar={false}
                    enableTopToolbar={false}
                    enablePagination={false}
                    enableStickyHeader
                    enableStickyFooter
                    initialState={{ pagination: { pageSize: 5, pageIndex: 0 } }}
                    muiTableBodyRowProps={() => ({
                      sx: {
                        backgroundColor: '#FFFFFF'
                      }
                    })}
                    muiTableHeadRowProps={() => ({
                      sx: {
                        backgroundColor: '#F5F5F7'
                      }
                    })}
                    state={{
                      isLoading,
                      showAlertBanner: isError,
                      showProgressBars: isFetching
                    }}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </>
    )
  }, [
    dataMenuCategory,
    dataNoSalesMenu,
    dataRow,
    dataTopMenu,
    dataWorstMenu,
    globalFilter,
    isError,
    isErrorCategory,
    isFetching,
    isFetchingCategory,
    isLoading,
    isLoadingCategory,
    modalOpenMenuCategory,
    pagination,
    refetch,
    selectedFilterIds,
    selectedFilterIdsMenuCategoryName,
    setGlobalFilter,
    setPagination,
    setSelectedFilterIds,
    setSelectedFilterIdsMenuCategoryName,
    toggleMultipleSelectedMenuCategory
  ])
  return RenderMain
}

export default TopWorst
