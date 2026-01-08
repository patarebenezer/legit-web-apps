import { FC, useCallback, useMemo, useState } from 'react'

import type { ColumnFiltersState, SortingState } from '@tanstack/react-table'
import {
  Card,
  CardHeader,
  useTheme,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Box,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TextField
} from '@mui/material'

import { useGetListTable, useGetPageList, useGetRoleList, useUpdateGmSecurity } from '../../hooks/gmSecurity'

import { IListGetPage, IListGetRole } from 'src/types'
import { useAppDispatch } from 'prpo/src/hooks/useStore'

import * as Utils from '@prpo/utils'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const dispatch = useAppDispatch()

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [roleIdSelected, setRoleIdSelected] = useState<string>('0')
  const [pageIdSelected, setPageIdSelected] = useState<number>(0)
  const [userGroupSecurity, setUserGroupSecurity] = useState<any>([])
  const [itemTemp, setItemTemp] = useState<any>([])

  // const [userGroupSecurityOri, setUserGroupSecurityOri] = useState<any>([])

  const [itemChanges, setItemChanges] = useState<any>([])

  const { data: roleList } = useGetRoleList()
  const { data: pageList } = useGetPageList()
  const mutationUpdateGMSecurity = useUpdateGmSecurity()

  const getFirstRoleList = roleList?.data?.result[0]
  const getFirstPageList = pageList?.data?.result[0]

  const dataTable = useGetListTable({
    roleId: getFirstRoleList && roleIdSelected === '0' ? getFirstRoleList.role_id : roleIdSelected,
    pageId: getFirstPageList && pageIdSelected === 0 ? getFirstPageList.page_id : pageIdSelected,
    columnFilters,
    globalFilter,
    // pagination,
    sorting
  })

  const { data, refetch } = dataTable

  // console.log('data', data)

  const actionGetData = () => {
    const dataGroupSecurity: any = data?.result
    setUserGroupSecurity(dataGroupSecurity)
  }

  const actionSearch = () => {
    const dataGroupSecurity: any = data?.result
    setUserGroupSecurity(dataGroupSecurity)
  }

  const isItemChange = (type: any, e: any, row: any) => {
    const itemId = itemChanges.findIndex((o: any) => o.id === row.id)
    const itemIdTemp = itemTemp.find((o: any) => o.id === row.id)

    if (itemId === -1) {
      setItemTemp([
        ...itemTemp,
        {
          id: row.id,
          auth_object_id: row.auth_object_id,
          is_enable: row.is_enable,
          is_mandatory: row.is_mandatory,
          is_visible: row.is_visible,
          role_id: getFirstRoleList && roleIdSelected === '0' ? getFirstRoleList.role_id : roleIdSelected
        }
      ])
    }

    if (type === 'is_visible') {
      row.is_visible = e
    } else if (type === 'is_enable') {
      row.is_enable = e
    } else {
      row.is_mandatory = e
    }

    if (itemId === -1) {
      setItemChanges([
        ...itemChanges,
        {
          auth_object_id: row.auth_object_id,
          id: row.id,
          is_enable: row.is_enable,
          is_mandatory: row.is_mandatory,
          is_visible: row.is_visible,
          role_id: getFirstRoleList && roleIdSelected === '0' ? getFirstRoleList.role_id : roleIdSelected
        }
      ])
    } else {
      if (
        itemIdTemp?.is_enable === row?.is_enable &&
        itemIdTemp?.is_visible === row?.is_visible &&
        itemIdTemp?.is_mandatory === row?.is_mandatory
      ) {
        const updateSameValue = [...itemChanges.slice(0, itemId)]
        setItemChanges(updateSameValue)
      } else {
        const updatedProjects = [
          ...itemChanges.slice(0, itemId),
          {
            auth_object_id: row.auth_object_id,
            id: row.id,
            is_enable: row.is_enable,
            is_mandatory: row.is_mandatory,
            is_visible: row.is_visible,
            role_id: getFirstRoleList && roleIdSelected === '0' ? getFirstRoleList.role_id : roleIdSelected
          },
          ...itemChanges.slice(itemId + 1)
        ]
        setItemChanges(updatedProjects)
      }
    }
  }

  const onSaveChanges = useCallback(() => {
    mutationUpdateGMSecurity.mutate(itemChanges, {
      onSuccess(data: any) {
        if (data) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Success Save Changes'
            })
          )
          setItemChanges([])
          refetch()
        }
      },
      onError(err: any) {
        console.log('err>>response>>submit', err)
      }
    })
  }, [mutationUpdateGMSecurity, refetch])

  const dataParams = useMemo(() => {
    return {
      page: 'Menu Security'
    }
  }, [])

  const RenderMain = useMemo(() => {
    // if (isLoading) {
    //   return (
    //     <>
    //       <CLoading />
    //     </>
    //   );
    // }

    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card sx={{ mb: 3 }}>
          {getFirstRoleList && getFirstPageList ? (
            <Grid container spacing={2} style={{ padding: '20px' }}>
              <Grid item xs={3}>
                <FormControl fullWidth>
                  <InputLabel id='demo-simple-select-label'>Select Role</InputLabel>
                  <Select
                    defaultValue={getFirstRoleList?.role_id}
                    size='small'
                    label='Select Role'
                    onChange={e => {
                      setRoleIdSelected(e.target.value)
                    }}
                  >
                    {roleList?.data?.result?.map((item: IListGetRole) => (
                      <MenuItem
                        key={item?.role_id}
                        value={`${item?.role_id}`}
                      >{`${item?.role_id}-${item?.role_name}`}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={3}>
                <FormControl fullWidth>
                  <InputLabel id='demo-simple-select-label'>Select Page</InputLabel>
                  <Select
                    defaultValue={getFirstPageList?.page_id}
                    size='small'
                    label='Select Page'
                    onChange={e => {
                      setPageIdSelected(Number(e.target.value))
                    }}
                  >
                    {pageList?.data?.result?.map((item: IListGetPage) => (
                      <MenuItem
                        key={item?.page_id}
                        value={item?.page_id}
                      >{`${item?.page_id}-${item?.page_name}`}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={1}>
                <Button color='primary' onClick={() => actionGetData()} variant='contained' fullWidth>
                  Go
                </Button>
              </Grid>
            </Grid>
          ) : (
            <Box sx={{ textAlign: 'center', p: 10 }}>
              <CircularProgress />
            </Box>
          )}
        </Card>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardHeader title='List Group Menu Security' />
              {itemChanges.length ? (
                <Button sx={{ ml: 4, mb: 4 }} color='primary' variant='contained' size='small' onClick={onSaveChanges}>
                  <div style={{ color: 'white' }}>Save Changes</div>
                </Button>
              ) : (
                ''
              )}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'end', gap: 3, p: 5 }}>
                  <TextField
                    id='searchGroupMenu'
                    label='Search Group Menu'
                    type='text'
                    size='small'
                    value={globalFilter}
                    onChange={e => setGlobalFilter(e.target.value)}
                    // fullWidth
                    // disabled={isEnable(fieldData, 'warehouse')}
                    placeholder='Search Group Menu'
                    color='primary'
                  />
                  <Button color='primary' variant='contained' size='medium' onClick={() => actionSearch()}>
                    <div style={{ color: 'white' }}>Search</div>
                  </Button>
                </Box>
              </Grid>

              <TableContainer sx={{ maxHeight: 400 }}>
                <Table size='small' sx={{ minWidth: 650 }} stickyHeader aria-label='sticky table'>
                  <TableHead sx={{ backgroundColor: 'rgb(247, 247, 249)' }}>
                    <TableRow>
                      {[
                        'Object Id',
                        'Object Name',
                        'Object Text',
                        'Object Type',
                        'Is Visible',
                        'Is Enable',
                        'Is Mandatory'
                      ].map((row, index) => (
                        <TableCell key={index} align={row === '#' ? 'center' : 'left'}>
                          {row}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {userGroupSecurity.map((row: any) => {
                      return (
                        <TableRow
                          key={row.summary_id}
                          sx={{
                            '&:nth-of-type(odd)': { backgroundColor: theme.palette.mode === 'light' ? '#ebebf4' : '' },
                            '&:last-of-type td, &:last-of-type th': { border: 0 }
                          }}
                        >
                          <TableCell>{row.object_id}</TableCell>
                          <TableCell>{row.object_name}</TableCell>
                          <TableCell>{row.object_text}</TableCell>
                          <TableCell>{row.object_type}</TableCell>
                          <TableCell>
                            <input
                              className='input_check'
                              type='checkbox'
                              checked={row.is_visible}
                              onChange={e => isItemChange('is_visible', e.target.checked, row)}
                            />
                          </TableCell>
                          <TableCell>
                            <input
                              className='input_check'
                              type='checkbox'
                              checked={row.is_enable}
                              onChange={e => isItemChange('is_enable', e.target.checked, row)}
                            />
                          </TableCell>
                          <TableCell>
                            <input
                              className='input_check'
                              type='checkbox'
                              checked={row.is_mandatory}
                              onChange={e => isItemChange('is_mandatory', e.target.checked, row)}
                            />
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>
          </Grid>
        </Grid>
        <input type='hidden' id='tempState' value={JSON.stringify(dataParams)} />
      </>
    )
  }, [
    dataParams,
    columnFilters,
    globalFilter,
    sorting,
    theme,
    roleList,
    pageList,
    actionGetData,
    userGroupSecurity,
    roleIdSelected,
    pageIdSelected,
    actionSearch,
    data,
    isItemChange,
    itemTemp,
    itemChanges
  ])

  return RenderMain
}

export default MainPage
