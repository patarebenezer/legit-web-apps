import { useMemo } from 'react'
import { Button, Dialog, DialogContent, Grid, Typography } from '@mui/material'

import { CoreUtilsNumbro } from '@prpo/utils'

interface IProps {
  data: any
  toggleModalDelete: (_val: any) => void
  onDeleteData: (_val: any) => void
  openModalDelete: boolean
}

export function DetailItem(props: IProps) {
  const { openModalDelete, toggleModalDelete, onDeleteData, data } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModalDelete} onClose={toggleModalDelete} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <Grid>
            <DialogContent>
              <Grid item xs={12} sx={{ textAlign: 'center', mb: 3 }}>
                <Typography variant='h6'>Confirmation</Typography>
                <p>Are you sure to delete this?</p>
                {data.item_code && (
                  <p style={{ margin: 0 }}>{`${data.item_code} - ${
                    data.item_name ? data.item_name : data.item_desc
                  }`}</p>
                )}
                {data.vendor_code && <p style={{ margin: 0 }}>{`${data.vendor_code} - ${data.vendor_name}`}</p>}
                {data?.amount && (
                  <p style={{ margin: 0 }}>{`MOQ Amount ${CoreUtilsNumbro.default.formatCurrency(data?.amount)}`}</p>
                )}
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', marginTop: 10, justifyContent: 'center', gap: 3 }}>
                <>
                  <Button type='button' variant='contained' size='medium' onClick={() => onDeleteData({ id: data.id })}>
                    Yes
                  </Button>
                  <Button type='button' color='error' variant='contained' size='medium' onClick={toggleModalDelete}>
                    No
                  </Button>
                </>
              </Grid>
            </DialogContent>
          </Grid>
        </Dialog>
      </>
    )
  }, [
    openModalDelete,
    toggleModalDelete,
    data.item_code,
    data.item_name,
    data.item_desc,
    data.vendor_code,
    data.vendor_name,
    data?.amount,
    data.id,
    onDeleteData
  ])

  return renderMain
}

export default DetailItem
