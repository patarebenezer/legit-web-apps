import { FC, useCallback, useMemo, useState } from 'react'

import MaterialReactTable from 'material-react-table'
import type { SortingState } from '@tanstack/react-table'
import { Box, Button, Card, CardHeader, Grid, TextField, Tooltip, Typography, useTheme } from '@mui/material'

import { useActionSync, useGetListTable } from '../../../hooks/syncPoScp/lines'

import columns from './column'
import { useRouter } from 'next/router'

import { Sync } from '@mui/icons-material'
import { useAppDispatch } from 'prpo/src/hooks/useStore'
import * as Utils from '@prpo/utils'

const MainPage: FC<{}> = () => {
  const dispatch = useAppDispatch()
  const theme = useTheme()
  const router = useRouter()

  const mutation = useActionSync()
  const dataTable = useGetListTable({
    poNumDesc: router.query.po_num?.toString(),
    siteCode: router.query.site_code?.toString()
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const [sorting, setSorting] = useState<SortingState>([])

  const onSubmitActionSync = useCallback(() => {
    mutation.mutate(
      {
        po_num_desc: router.query.po_num?.toString(),
        site_code: router.query.site_code?.toString()!
      },
      {
        onSuccess(data: any) {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: `${data?.data?.message}`
              })
            )
            refetch()
          }
        },
        onError(err: any) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }, [dispatch, mutation, refetch, router.query.po_num, router.query.site_code])

  const renderToolbar = useCallback(() => {
    return (
      <Box width={'100%'} marginBottom={5}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Box display={'flex'} gap={2}>
              <TextField
                id='status'
                label='Status'
                type='text'
                size='small'
                value={data?.result?.success}
                disabled
                color='primary'
                InputLabelProps={{ shrink: true }}
              />
              {data?.result?.success !== 'Failed' ? null : (
                <Tooltip title='Resync'>
                  <Button
                    id='resync'
                    color='primary'
                    variant='contained'
                    size='small'
                    type='submit'
                    onClick={onSubmitActionSync}
                  >
                    <Sync />
                  </Button>
                </Tooltip>
              )}
            </Box>
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ backgroundColor: '#EDEDEF', borderRadius: '10px', py: 2, px: 3 }}>
              {data?.result?.message?.split('<br>').map((e: any) => (
                <Typography>{e}</Typography>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Box>
    )
  }, [data?.result?.message, onSubmitActionSync, data?.result?.success])

  const dataparams = useMemo(() => {
    return {
      page: `Sync PO SCP Lines ${router.query.po_num}`,
      sorting: sorting
    }
  }, [router.query.po_num, sorting])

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
        <Card>
          <CardHeader title='Table List Sync PO SCP Lines' />
          <MaterialReactTable
            columns={columns()}
            data={data?.result.syncPODetails ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            enableStickyHeader
            enableStickyFooter
            enableGlobalFilter={false}
            enableColumnFilters={false}
            enablePagination={false}
            renderTopToolbarCustomActions={renderToolbar}
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : ''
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
            onSortingChange={setSorting}
            enableRowSelection={false}
            positionToolbarAlertBanner='bottom'
            state={{
              isLoading,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '450px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [isLoading, data, isError, isFetching, sorting, theme, renderToolbar, dataparams])

  return RenderMain
}

export default MainPage
