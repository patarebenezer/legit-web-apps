import { useMemo } from 'react'

import { Box, Grid, TextField } from '@mui/material'
import { IListPrHistory } from 'src/types'

import { CoreUtilsNumbro } from '@prpo/utils'

import moment from 'moment'
import { useRouter } from 'next/router'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  dataItem: IListPrHistory
}

export function PRHistoryDetail(props: IProps) {
  const { dataItem } = props
  const router = useRouter()

  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const { req_num_desc, str_status_header, document_date, created_by, subtotal_price, vendor_price, qty, uom } =
    dataItem

  const renderMain = useMemo(() => {
    return (
      <Box sx={{ p: 5 }}>
        <Grid container spacing={2} style={{ padding: '6px' }}>
          <Grid item xs={4} md={2}>
            <TextField
              id='requisition_num'
              label='Req Num'
              type='text'
              size='small'
              value={req_num_desc ? req_num_desc : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
          <Grid item xs={4} md={2}>
            <TextField
              id='status'
              label='Req Status'
              type='text'
              size='small'
              value={str_status_header ? str_status_header : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
          <Grid item xs={4} md={2}>
            <TextField
              id='date'
              label='Document Date'
              type='text'
              size='small'
              value={document_date ? moment(document_date).format('DD/MM/YYYY') : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
        </Grid>
        <Grid container spacing={2} style={{ padding: '6px' }}>
          <Grid item xs={2} md={2}>
            <TextField
              id='requester'
              label='Requester'
              type='text'
              size='small'
              value={created_by ? created_by.username : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
          <Grid item xs={2} md={1}>
            <TextField
              id='qty'
              label='QTY'
              type='text'
              size='small'
              value={qty ? qty : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
          <Grid item xs={2} md={1}>
            <TextField
              id='uom'
              label='UoM'
              type='text'
              size='small'
              value={uom ? uom : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
          <Grid item xs={6} md={2}>
            <TextField
              id='reqCost'
              label='Requisitions Cost'
              type='text'
              size='small'
              value={req_num_desc ? CoreUtilsNumbro.default.formatCurrency(router.query.price?.toString()) : '-'}
              disabled
              fullWidth
              color='primary'
            />
          </Grid>
        </Grid>
        {userData.user_role !== 'R002' && (
          <Grid container spacing={2} style={{ padding: '6px' }}>
            <Grid item xs={6} md={3}>
              <TextField
                id='price'
                label='Price'
                type='text'
                size='small'
                value={vendor_price ? CoreUtilsNumbro.default.formatCurrency(Number(vendor_price).toFixed(2)) : '-'}
                disabled
                fullWidth
                color='primary'
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                id='subPrice'
                label='Subtotal Price'
                type='text'
                size='small'
                value={subtotal_price ? CoreUtilsNumbro.default.formatCurrency(Number(subtotal_price).toFixed(2)) : '-'}
                disabled
                fullWidth
                color='primary'
              />
            </Grid>
          </Grid>
        )}
      </Box>
    )
  }, [dataItem])

  return renderMain
}

export default PRHistoryDetail
