import { FC, useEffect, useMemo, useState, useCallback } from 'react'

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
  TableBody
} from '@mui/material'

import { useGetRoleMenu, useGetRoleList, useUpdateRoleMenu } from '../../hooks'

import { IListGetRole } from 'src/types'
import { useAppDispatch } from 'prpo/src/hooks/useStore'

import * as Utils from '@prpo/utils'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const dispatch = useAppDispatch()

  const [roleIdSelected, setRoleIdSelected] = useState<string>('')
  const [tempData, setTempData] = useState<any>([])
  const [actualData, setActualData] = useState<any>([])

  const { data: roleList } = useGetRoleList()
  const { data: roleMenu, refetch } = useGetRoleMenu(roleIdSelected)
  const mutateRoleMenu = useUpdateRoleMenu()

  const objectsEqual = (o1: any, o2: any) => {
    return Object.keys(o1).length === Object.keys(o2).length && Object.keys(o1).every(p => o1[p] === o2[p])
  }
  const arraysEqual = useCallback((a1: any, a2: any) => {
    return a1.length === a2.length && a1.every((o: any, idx: number) => objectsEqual(o, a2[idx]))
  }, [])

  useEffect(() => {
    if (roleIdSelected !== '') {
      refetch()
      if (roleMenu) {
        let allRoleMenu: any[] = []
        roleMenu.map((item: any, index: number) => {
          if (item.sub_menu.length) {
            const parentMenu = {
              no: index + 1,
              id: item.menu_id,
              parentMenu: item.menu_name,
              childId: item.sub_menu.map((value: any) => {
                return value.menu_id
              }),
              isSelected: item.is_selected
            }
            allRoleMenu.push(parentMenu)
            item.sub_menu
              .map((value: any) => ({
                id: value.menu_id,
                parentId: item.menu_id,
                childMenu: value.menu_name,
                isSelected: value.is_selected
              }))
              .forEach((item: any) => {
                allRoleMenu.push(item)
              })
          } else {
            const parentMenu = {
              no: index + 1,
              id: item.menu_id,
              parentMenu: item.menu_name,
              isSelected: item.is_selected
            }
            allRoleMenu.push(parentMenu)
          }
        })
        setTempData(allRoleMenu)
        setActualData(allRoleMenu)
      }
    }
  }, [refetch, roleIdSelected, roleMenu])

  const changeCheckbox = useCallback(
    (event: boolean, row: any) => {
      const itemId = tempData.findIndex((o: any) => o.id === row.id)
      const itemParentId = tempData.findIndex((o: any) => (o.id === row.parentId ? row.parentId : ''))
      let Data: any[] = []
      const updatedChild = [
        ...tempData.slice(0, itemId),
        {
          id: tempData[itemId].id,
          parentId: tempData[itemId].parentId,
          childMenu: tempData[itemId].childMenu,
          isSelected: event
        },
        ...tempData.slice(itemId + 1)
      ]
      if (row.parentId) {
        if (tempData[itemParentId].childId.includes(row.id)) {
          tempData[itemParentId].childId.forEach((item: any) => {
            const everyChild = updatedChild.find((o: any) => o.id === item)
            Data.push(everyChild)
          })
        }
        if (Data.some((o: any) => o.isSelected === true) && tempData[itemParentId].isSelected === false) {
          const updateParent = [
            ...updatedChild.slice(0, itemParentId),
            {
              no: tempData[itemParentId].no,
              id: tempData[itemParentId].id,
              parentMenu: tempData[itemParentId].parentMenu,
              childId: tempData[itemParentId].childId,
              isSelected: true
            },
            ...updatedChild.slice(itemParentId + 1)
          ]
          setTempData(updateParent)
        } else if (Data.every((o: any) => o.isSelected === false) && tempData[itemParentId].isSelected === true) {
          const updateParent = [
            ...updatedChild.slice(0, itemParentId),
            {
              no: tempData[itemParentId].no,
              id: tempData[itemParentId].id,
              parentMenu: tempData[itemParentId].parentMenu,
              childId: tempData[itemParentId].childId,
              isSelected: false
            },
            ...updatedChild.slice(itemParentId + 1)
          ]
          setTempData(updateParent)
        } else {
          setTempData(updatedChild)
        }
      } else if (row.parentMenu && row.childId) {
        const severalMenuVisible = tempData.map((item: any) => {
          if (item.parentMenu && row.id === item.id && item.childId) {
            return {
              no: item.no,
              id: item.id,
              parentMenu: item.parentMenu,
              childId: item.childId,
              isSelected: event
            }
          } else if (item.parentMenu && item.childId) {
            return {
              no: item.no,
              id: item.id,
              parentMenu: item.parentMenu,
              childId: item.childId,
              isSelected: item.isSelected
            }
          } else if (item.parentMenu) {
            return {
              no: item.no,
              id: item.id,
              parentMenu: item.parentMenu,
              isSelected: item.isSelected
            }
          } else if (item.parentId == row.id) {
            return {
              id: item.id,
              parentId: item.parentId,
              childMenu: item.childMenu,
              isSelected: event
            }
          } else {
            return {
              id: item.id,
              parentId: item.parentId,
              childMenu: item.childMenu,
              isSelected: item.isSelected
            }
          }
        })
        setTempData(severalMenuVisible)
      } else {
        const selectedParentMenu = tempData.map((item: any) => {
          if (item.parentMenu && row.id === item.id && !item.childId) {
            return {
              no: item.no,
              id: item.id,
              parentMenu: item.parentMenu,
              isSelected: event
            }
          } else if (item.parentMenu && !item.childId) {
            return {
              no: item.no,
              id: item.id,
              parentMenu: item.parentMenu,
              isSelected: item.isSelected
            }
          } else if (item.parentMenu && item.childId) {
            return {
              no: item.no,
              id: item.id,
              parentMenu: item.parentMenu,
              childId: item.childId,
              isSelected: item.isSelected
            }
          } else {
            return {
              id: item.id,
              parentId: item.parentId,
              childMenu: item.childMenu,
              isSelected: item.isSelected
            }
          }
        })
        setTempData(selectedParentMenu)
      }
    },
    [tempData]
  )

  const Save = useCallback(() => {
    const selectedMenu = tempData.filter((item: any) => item.isSelected === true)
    const payloadSelectedMenu = selectedMenu.map((item: any) => {
      return {
        menu_id: item.id
      }
    })
    const payload = {
      role_id: roleIdSelected,
      selectedMenu: payloadSelectedMenu
    }
    mutateRoleMenu.mutate(payload, {
      onSuccess() {
        refetch()
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'success',
            msg: 'Update menu success'
          })
        )
      },
      onError(err: any) {
        console.log('err>>response>>submit>>>add', err)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: err?.response?.data?.error?.message ?? 'Error Submit'
          })
        )
      }
    })
  }, [dispatch, mutateRoleMenu, refetch, roleIdSelected, tempData])

  const dataParams = useMemo(() => {
    return {
      page: 'Menu'
    }
  }, [])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card sx={{ mb: 3 }}>
          {roleList ? (
            <Grid container spacing={2} style={{ padding: '20px' }}>
              <Grid item xs={3}>
                <FormControl fullWidth size='small'>
                  <InputLabel id='demo-simple-select-label'>Select Role</InputLabel>
                  <Select
                    defaultValue=''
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
              <Grid item xs={1}>
                <Button
                  color='primary'
                  onClick={Save}
                  disabled={actualData && tempData ? arraysEqual(actualData, tempData) : true}
                  variant='contained'
                  fullWidth
                >
                  Save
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
              <CardHeader title='Menu' />
              <TableContainer>
                <Table size='small' sx={{ minWidth: 650 }} stickyHeader aria-label='sticky table'>
                  <TableHead sx={{ backgroundColor: 'rgb(247, 247, 249)' }}>
                    <TableRow>
                      {['No', 'Parent Menu', 'Child Menu', 'Is Visible'].map((row, index) => (
                        <TableCell
                          key={index}
                          align={index == 3 ? 'center' : 'left'}
                          sx={{ width: index == 0 ? '5%' : index == 1 || index == 2 ? '20%' : '55%' }}
                        >
                          {row}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tempData &&
                      tempData.map((row: any, index: number) => {
                        return (
                          <TableRow
                            key={index}
                            sx={{
                              '&:nth-of-type(odd)': {
                                backgroundColor: theme.palette.mode === 'light' ? '#ebebf4' : ''
                              },
                              '&:last-of-type td, &:last-of-type th': { border: 0 }
                            }}
                          >
                            <TableCell align='left'>{row.no}</TableCell>
                            <TableCell align='left'>{row.parentMenu}</TableCell>
                            <TableCell align='left'>{row.childMenu}</TableCell>
                            <TableCell align='left' sx={{ pl: '26.75%' }}>
                              <input
                                className='input_check'
                                onChange={e => changeCheckbox(e.target.checked, row)}
                                type='checkbox'
                                disabled={
                                  roleIdSelected === 'R001' &&
                                  (row.parentMenu === 'Settings' ||
                                    row.childMenu === 'Menu' ||
                                    row.childMenu === 'Warehouse')
                                    ? true
                                    : false
                                }
                                checked={row.isSelected}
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
    Save,
    actualData,
    arraysEqual,
    changeCheckbox,
    roleIdSelected,
    roleList,
    tempData,
    theme.palette.mode,
    dataParams
  ])

  return RenderMain
}

export default MainPage
