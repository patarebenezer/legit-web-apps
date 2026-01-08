import { useCallback, useMemo } from 'react'
import { Box, Card, Typography } from '@mui/material'
import { CardGiftcard, DeleteForever, Receipt } from '@mui/icons-material'
import { IListTransaction, IListVoidTransaction, IListVoucherTransaction } from 'src/types'

interface IProps {
  dataTransactionReport: IListTransaction
  dataVoidTransaction: IListVoidTransaction
  voucherTransaction: IListVoucherTransaction
}
export function TransactionReport(props: IProps) {
  const { dataTransactionReport, dataVoidTransaction, voucherTransaction } = props

  const formatCurrency = (value: number): string => {
    if (isNaN(value)) {
      return 'Rp 0'
    }
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value)
  }

  const getTotalAndTokenText = useCallback((data: any) => {
    if (data.totalPrice !== null && data.totalToken === null) {
      return formatCurrency(data.totalPrice)
    }
    if (data.totalToken !== null && data.totalPrice === null) {
      return `${data.totalToken} Token`
    } else if (data.totalPrice !== null && data.totalToken !== null) {
      return `${formatCurrency(data.totalPrice)} + ${data.totalToken} Token`
    }
  }, [])

  const formatTextBasedOnData = useCallback((data: any) => {
    if (data.totalPrice !== null && data.totalToken === null) {
      return '(Rp)'
    } else if (data.totalToken !== null && data.totalPrice === null) {
      return '(Token)'
    } else {
      return '(Rp)'
    }
  }, [])

  const totalTransactions = useCallback((data: any) => {
    if (data.totalToken !== null && data.totalPrice !== null) {
      return (
        <Typography variant='h5' sx={{ fontWeight: 500 }}>
          {formatCurrency(data.totalCost)}
        </Typography>
      )
    }
  }, [])

  const RenderMain = useMemo(() => {
    return (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5, minWidth: 300, flex: 1 }}>
          <Card sx={{ p: '20px', flex: 1 }}>
            <Box
              sx={{
                backgroundColor: '#ededff',
                borderRadius: '8px',
                width: '40px',
                height: '40px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <Receipt sx={{ color: '#666CFF' }} />
            </Box>
            <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
              {dataTransactionReport.transactionTotal ?? 0}
            </Typography>
            <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
              Total Transaction {'('}Bill{')'}
            </Typography>
          </Card>

          <Card sx={{ p: '20px', flex: 1 }}>
            <Box
              sx={{
                backgroundColor: '#ededff',
                borderRadius: '8px',
                width: '40px',
                height: '40px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <Receipt sx={{ color: '#666CFF' }} />
            </Box>
            <Box sx={{ mt: '24px' }}>
              {totalTransactions(dataTransactionReport)}
              <Typography variant='h6' sx={{ fontWeight: 500 }}>
                {getTotalAndTokenText(dataTransactionReport)}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
                Total Transaction {formatTextBasedOnData(dataTransactionReport)}
              </Typography>
            </Box>
          </Card>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5, minWidth: 300, flex: 1 }}>
          <Card sx={{ p: '20px', flex: 1 }}>
            <Box
              sx={{
                backgroundColor: '#f9e9e9',
                borderRadius: '8px',
                width: '40px',
                height: '40px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <DeleteForever sx={{ color: '#FF625F' }} />
            </Box>
            <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
              {dataVoidTransaction.transactionTotal ?? 0}
            </Typography>
            <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
              Total Void Transaction {'('}Bill{')'}
            </Typography>
          </Card>

          <Card sx={{ p: '20px', flex: 1 }}>
            <Box
              sx={{
                backgroundColor: '#f9e9e9',
                borderRadius: '8px',
                width: '40px',
                height: '40px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <DeleteForever sx={{ color: '#FF625F' }} />
            </Box>
            <Box sx={{ mt: '24px' }}>
              {totalTransactions(dataVoidTransaction)}
              <Typography variant='h6' sx={{ fontWeight: 500 }}>
                {getTotalAndTokenText(dataVoidTransaction)}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
                Total Void Transaction {formatTextBasedOnData(dataVoidTransaction)}
              </Typography>
            </Box>
          </Card>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5, minWidth: 300, flex: 1 }}>
          <Card sx={{ p: '20px', flex: 1 }}>
            <Box
              sx={{
                backgroundColor: '#f7f3e9',
                borderRadius: '8px',
                width: '40px',
                height: '40px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <CardGiftcard sx={{ color: '#FDB528' }} />
            </Box>
            <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
              {voucherTransaction.transactionTotal ?? 0}
            </Typography>
            <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
              Total Voucher Transaction {'('}Bill{')'}
            </Typography>
          </Card>

          <Card sx={{ p: '20px', flex: 1 }}>
            <Box
              sx={{
                backgroundColor: '#f7f3e9',
                borderRadius: '8px',
                width: '40px',
                height: '40px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <CardGiftcard sx={{ color: '#FDB528' }} />
            </Box>
            <Box sx={{ mt: '24px' }}>
              {totalTransactions(voucherTransaction)}
              <Typography variant='h6' sx={{ fontWeight: 500 }}>
                {getTotalAndTokenText(voucherTransaction)}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
                Total Voucher Transaction {formatTextBasedOnData(voucherTransaction)}
              </Typography>
            </Box>
          </Card>
        </Box>
      </Box>
    )
  }, [
    dataTransactionReport,
    dataVoidTransaction,
    formatTextBasedOnData,
    getTotalAndTokenText,
    totalTransactions,
    voucherTransaction
  ])
  return RenderMain
}

export default TransactionReport
