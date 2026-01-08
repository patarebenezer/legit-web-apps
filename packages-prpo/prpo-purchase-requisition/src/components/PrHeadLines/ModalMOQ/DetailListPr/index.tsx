import { useMemo } from 'react'
import { Box, Button, Card, CardHeader, Grid, Paper, TableBody } from '@mui/material'

import { motion } from 'framer-motion'

import Table from '@mui/material/Table'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import { FormAddPrMoq } from 'src/types'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import moment from 'moment'

interface IProps {
  listItem: FormAddPrMoq[]
  toggle: () => void
  setIsFormOpen: (val: boolean) => void
  onSubmitAction: () => void
  isSubmit: boolean
}

export function DetailListPr(props: IProps) {
  const { listItem, toggle, setIsFormOpen, onSubmitAction, isSubmit } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: {
              ease: 'linear',
              duration: 0.8,
              x: { duration: 1 }
            }
          }}
          exit={{
            opacity: 0,
            transition: {
              ease: 'linear'
            }
          }}
        >
          <Card sx={{ maxHeight: '600px', overflowY: 'scroll', width: 700 }}>
            <CardHeader title='List PR Lines' />
            <TableContainer component={Paper}>
              <Table sx={{ width: 780, overflowX: 'scroll' }} aria-label='caption table'>
                <TableHead>
                  <TableRow>
                    <TableCell align='left' sx={{ width: 400 }}>
                      Req Line
                    </TableCell>
                    <TableCell align='left'>Item Code</TableCell>
                    <TableCell align='center'>UoM</TableCell>
                    <TableCell align='center'>Qty</TableCell>
                    <TableCell align='center' sx={{ width: 500 }}>
                      Whse Code
                    </TableCell>
                    <TableCell align='right' sx={{ width: 500 }}>
                      Due Date
                    </TableCell>
                    <TableCell align='right' sx={{ width: 900 }}>
                      Notes
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {listItem.map(row => (
                    <TableRow key={row.req_line}>
                      <TableCell align='left'>{row.req_line}</TableCell>
                      <TableCell align='left'>
                        {row.item_code} - {row.item_desc}
                      </TableCell>
                      <TableCell align='center'>{row.uom}</TableCell>
                      <TableCell align='center'>{row.qty}</TableCell>
                      <TableCell align='center'>{row.whse_code}</TableCell>
                      <TableCell align='right' sx={{ width: 500 }}>
                        {moment(row.due_date).format('DD-MM-YYYY')}
                      </TableCell>
                      <TableCell align='right' sx={{ width: 900 }}>
                        {row.remarks}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Grid item xs={12} mt={10} paddingY={10} paddingRight={5}>
              <Box display={'flex'} justifyContent={'end'} gap={5}>
                {isSubmit ? (
                  <>
                    <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                      Cancel
                    </LoadingButton>
                    <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                      Submit
                    </LoadingButton>
                  </>
                ) : (
                  <>
                    <Button
                      id='moq_pr_lines_add_cancel'
                      size='medium'
                      type='submit'
                      variant='contained'
                      color='error'
                      onClick={() => {
                        toggle()
                        setIsFormOpen(false)
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      id='moq_pr_lines_add_submit'
                      color='primary'
                      variant='contained'
                      size='medium'
                      onClick={() => {
                        onSubmitAction()
                      }}
                    >
                      Submit
                    </Button>
                  </>
                )}
              </Box>
            </Grid>
          </Card>
        </motion.div>
      </>
    )
  }, [isSubmit, listItem, onSubmitAction, setIsFormOpen, toggle])

  return renderMain
}

export default DetailListPr
