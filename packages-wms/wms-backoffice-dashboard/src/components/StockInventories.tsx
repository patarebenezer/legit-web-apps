import React, { FC } from 'react'
import {
  Card,
  CardHeader,
  Typography,
  IconButton,
  CardContent,
  Box,
  TableContainer,
  Table,
  TableBody,
  TableRow,
  TableCell,
  TableHead
} from '@mui/material'
import { IArrayDetail, IListInventoriesDetail } from 'src/types'
import dayjs from 'dayjs'

const StockInventories: FC<IArrayDetail> = props => {
  const { inventories, location } = props
  return (
    <>
      <Card>
        <CardHeader
          title='Location'
          titleTypographyProps={{ sx: { lineHeight: '2rem !important', letterSpacing: '0.15px !important' } }}
          action={<IconButton size='small' aria-label='settings' className='card-more-options'></IconButton>}
        />
        <CardContent sx={{ pb: theme => `${theme.spacing(1.75)} !important` }}>
          <Box sx={{ mb: 5, display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ mb: 1.25, display: 'flex', alignItems: 'center' }}>
              <Typography variant='h3' sx={{ mr: 3.5 }}>
                {location}
              </Typography>
            </Box>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow
                  sx={{
                    '&:last-of-type td': { border: 0, pb: 0 },
                    '&:first-of-type td': { borderTop: theme => `1px solid ${theme.palette.divider}` },
                    '& .MuiTableCell-root': {
                      '&:last-of-type': { pr: 0 },
                      '&:first-of-type': { pl: 0 },
                      py: theme => `${theme.spacing(2.75)} !important`
                    }
                  }}
                >
                  <TableCell>
                    <Typography variant='subtitle2' sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                      Item Code
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant='subtitle2' sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                      Item Name
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant='subtitle2' sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                      Expired Date
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant='subtitle2' sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                      Basket Number
                    </Typography>
                  </TableCell>
                  <TableCell align='right'>
                    <Typography variant='subtitle2' sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                      Qty
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {inventories.map((row: IListInventoriesDetail, idx: number) => {
                  return (
                    <TableRow
                      key={`${row.productCode}-${idx}`}
                      sx={{
                        '&:last-of-type td': { border: 0, pb: 0 },
                        '&:first-of-type td': { borderTop: theme => `1px solid ${theme.palette.divider}` },
                        '& .MuiTableCell-root': {
                          '&:last-of-type': { pr: 0 },
                          '&:first-of-type': { pl: 0 },
                          py: theme => `${theme.spacing(2.75)} !important`
                        }
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Typography sx={{ fontSize: '0.875rem' }}>{row.productCode}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell align='left'>
                        <Typography sx={{ fontSize: '0.875rem' }}>{row.productName}</Typography>
                      </TableCell>
                      <TableCell align='left'>
                        <Typography sx={{ fontSize: '0.875rem' }}>
                          {row.expiredDate ? dayjs(row.expiredDate).format('DD MMM YYYY') : '-'}
                        </Typography>
                      </TableCell>
                      <TableCell align='left'>
                        <Typography sx={{ fontSize: '0.875rem' }}>{row.basketCode || '-'}</Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                          <Typography sx={{ mr: 1.5, fontWeight: 600, fontSize: '0.875rem' }}>{row.qty}</Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </>
  )
}

export default StockInventories
