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
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Switch,
  CircularProgress,
  Stack
} from '@mui/material'

import { useGetRoleId, useGetWarehouse, useUpdateWarehouse } from '../../hooks'

import { useAppDispatch } from 'prpo/src/hooks/useStore'

import * as Utils from '@prpo/utils'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const dispatch = useAppDispatch()

  const [userIdSelected, setUserIdSelected] = useState<number>(0)
  const [siteCodeSelected, setSiteCodeSelected] = useState<string>('')
  const [tempWarehouse, setTempWarehouse] = useState<any>([])
  const [actualData, setActualData] = useState<any>([])
  const [allSelected, setAllSelected] = useState<boolean>(false)

  const mutationWarehouse = useUpdateWarehouse()
  const { data: RoleId } = useGetRoleId()
  const { data: WareHouse, refetch } = useGetWarehouse(
    userIdSelected,
    siteCodeSelected === 'All Site' ? '' : siteCodeSelected
  )

  const siteCode = useMemo(() => [{ siteCode: 'KNL' }, { siteCode: 'PIS' }, { siteCode: 'All Site' }], [])

  const objectsEqual = (o1: any, o2: any) => {
    return Object.keys(o1).length === Object.keys(o2).length && Object.keys(o1).every(p => o1[p] === o2[p])
  }
  const arraysEqual = useCallback((a1: any, a2: any) => {
    return a1.length === a2.length && a1.every((o: any, idx: number) => objectsEqual(o, a2[idx]))
  }, [])

  const changeSwitch = useCallback(
    (event: boolean, row: any) => {
      const handledSwitch = tempWarehouse.map((item: any) => {
        if (item.site_code === row.site_code && item.whse_code === row.whse_code) {
          return {
            site_code: item.site_code,
            whse_code: item.whse_code,
            site_name: item.site_name,
            is_default: event,
            is_selected: item.is_selected
          }
        } else if (item.site_code === row.site_code && item.whse_code !== row.whse_code && item.is_default === true) {
          return {
            site_code: item.site_code,
            whse_code: item.whse_code,
            site_name: item.site_name,
            is_default: false,
            is_selected: item.is_selected
          }
        } else {
          return {
            site_code: item.site_code,
            whse_code: item.whse_code,
            site_name: item.site_name,
            is_default: item.is_default,
            is_selected: item.is_selected
          }
        }
      })
      setTempWarehouse(handledSwitch)
    },
    [tempWarehouse]
  )
  const changeCheckbox = useCallback(
    (event: boolean, row: any) => {
      const itemId = tempWarehouse.findIndex((o: any) => o.whse_code === row.whse_code && o.site_code === row.site_code)
      const updatedChild = [
        ...tempWarehouse.slice(0, itemId),
        {
          site_code: row.site_code,
          whse_code: row.whse_code,
          site_name: row.site_name,
          is_default: row.is_default,
          is_selected: event
        },
        ...tempWarehouse.slice(itemId + 1)
      ]
      setTempWarehouse(updatedChild)
    },
    [tempWarehouse]
  )

  const Save = useCallback(() => {
    const selectedWarehouse = tempWarehouse.filter((item: any) => item.is_selected === true)
    const payloadSelectedWarehouse = selectedWarehouse.map((item: any) => {
      return {
        site_code: item.site_code,
        whse_code: item.whse_code,
        is_default: item.is_default === null ? false : item.is_default,
        is_selected: item.is_selected
      }
    })
    const payload = {
      userId: userIdSelected,
      site_code: siteCodeSelected === 'All Site' ? '' : siteCodeSelected,
      selectedUserWarehouse: payloadSelectedWarehouse
    }
    mutationWarehouse.mutate(payload, {
      onSuccess() {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'success',
            msg: 'Update warehouse success'
          })
        )
        refetch()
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
  }, [tempWarehouse, userIdSelected, siteCodeSelected, mutationWarehouse, dispatch, refetch])

  useEffect(() => {
    if (userIdSelected !== 0 && siteCodeSelected !== '') {
      refetch()
      setTempWarehouse(WareHouse)
      setActualData(WareHouse)
      setAllSelected(true)
    }
  }, [WareHouse, refetch, siteCodeSelected, userIdSelected])

  useEffect(() => {
    console.log(tempWarehouse)
  }, [tempWarehouse])

  const dataParams = useMemo(() => {
    return {
      page: 'Warehouse'
    }
  }, [])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card sx={{ mb: 3 }}>
          <Grid container spacing={2} style={{ padding: '20px' }}>
            <Grid item xs={3}>
              <FormControl fullWidth size='small'>
                <InputLabel id='demo-simple-select-label'>Username</InputLabel>
                <Select
                  size='small'
                  label='Username'
                  defaultValue=''
                  onChange={e => {
                    setUserIdSelected(Number(e.target.value))
                  }}
                >
                  {RoleId?.data?.result?.map((item: any, index: number) => (
                    <MenuItem key={index} value={`${item.user_id}`}>{`${item?.user_fullname}`}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={3}>
              <FormControl fullWidth size='small'>
                <InputLabel id='demo-simple-select-label'>Site Code</InputLabel>
                <Select
                  size='small'
                  label='Site Code'
                  defaultValue=''
                  onChange={e => {
                    setSiteCodeSelected(e.target.value)
                  }}
                >
                  {siteCode.map((item: any, index: number) => (
                    <MenuItem key={index} value={`${item.siteCode}`}>{`${item?.siteCode}`}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={1}>
              <Button
                color='primary'
                disabled={actualData && tempWarehouse ? arraysEqual(actualData, tempWarehouse) : true}
                onClick={Save}
                variant='contained'
                fullWidth
              >
                Save
              </Button>
            </Grid>
          </Grid>
        </Card>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardHeader title='Warehouse' />
              <TableContainer sx={{ maxHeight: 400, position: 'relative' }}>
                <Table
                  size='small'
                  sx={{ minWidth: 650, height: allSelected && !tempWarehouse ? 300 : '' }}
                  stickyHeader
                  aria-label='sticky table'
                >
                  <TableHead sx={{ backgroundColor: 'rgb(247, 247, 249)' }}>
                    <TableRow>
                      {['No', 'siteCode', 'Whse', 'Whse Name', 'Is Default', 'Is Selected'].map((row, index) => (
                        <TableCell key={index} align='center'>
                          {row}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  {allSelected && tempWarehouse ? (
                    <TableBody>
                      {tempWarehouse.map((row: any, index: number) => (
                        <TableRow
                          key={index}
                          sx={{
                            '&:nth-of-type(odd)': {
                              backgroundColor: theme.palette.mode === 'light' ? '#ebebf4' : ''
                            },
                            '&:last-of-type td, &:last-of-type th': { border: 0 }
                          }}
                        >
                          <TableCell align='center' sx={{ width: '50px' }}>
                            {index + 1}
                          </TableCell>
                          <TableCell align='center'>{row.site_code}</TableCell>
                          <TableCell align='center'>{row.whse_code}</TableCell>
                          <TableCell align='center'>{row.site_name}</TableCell>
                          <TableCell align='center'>
                            <Switch
                              checked={row.is_default}
                              disabled={row.is_selected === false || row.is_default === true}
                              onChange={e => changeSwitch(e.target.checked, row)}
                            />
                          </TableCell>
                          <TableCell align='right' sx={{ width: '300px', paddingLeft: '135px' }}>
                            <input
                              className='input_check'
                              onChange={e => changeCheckbox(e.target.checked, row)}
                              disabled={row.is_default === true}
                              type='checkbox'
                              checked={row.is_selected}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  ) : allSelected ? (
                    <Stack
                      sx={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        justifyContent: 'center',
                        alignItems: 'center'
                      }}
                    >
                      <CircularProgress />
                    </Stack>
                  ) : null}
                </Table>
              </TableContainer>
            </Card>
          </Grid>
        </Grid>
        <input type='hidden' id='tempState' value={JSON.stringify(dataParams)} />
      </>
    )
  }, [
    RoleId?.data?.result,
    siteCode,
    actualData,
    tempWarehouse,
    arraysEqual,
    Save,
    allSelected,
    theme.palette.mode,
    changeSwitch,
    changeCheckbox,
    dataParams
  ])

  return RenderMain
}

export default MainPage
