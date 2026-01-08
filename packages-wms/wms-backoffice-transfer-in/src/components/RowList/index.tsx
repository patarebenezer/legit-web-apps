/* React Imports */
import React, { Fragment, useState, useCallback, useEffect, useContext } from 'react'

/* MUI Imports */
import {
  Paper,
  Table,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Collapse,
  Box,
  styled,
  tableCellClasses
} from '@mui/material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { ReceiveForm } from 'src/components'
import { formatNumber } from 'src/utils'
import { LoadingButton } from '@mui/lab'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useFormContext, useFieldArray } from 'react-hook-form'
import { KeyboardArrowDown, KeyboardArrowUp, AddOutlined } from '@mui/icons-material'
import { useGetImageUrl, useGetListSubmittedTempData, useTransferInContext } from 'src/hooks'

/* Type Imports */
import type { IPropsRegisterTransferInFormInputWithAdjustableExpiredDate } from 'src/types'

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const RowList: React.FC = () => {
  /* States */
  const [open, setOpen] = useState<boolean>(false)

  /* Mutations */
  const { mutateAsync: getImageUrl } = useGetImageUrl()

  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const { control } = useFormContext<IPropsRegisterTransferInFormInputWithAdjustableExpiredDate>()
  const { transferInDetail, selectedProduct } = useTransferInContext()

  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: 'receiving'
  })

  /* Queries */
  const dataListSubmittedTempData = useGetListSubmittedTempData({
    transferOutInventoryId: selectedProduct?.transferOutInventoryId ?? ''
  })
  const { data: submittedTempDataList, isSuccess: isSuccessFetchSubmittedTempDataList } = dataListSubmittedTempData

  /* Variables */
  const isWarehouse = transferInDetail?.persona === 'WAREHOUSE'
  const canManage = !!ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])

  /* Functions */
  const appendProductReceive = useCallback(() => {
    append({
      qtyReceived: '',
      qtyBucket: '',
      expiredDate: null,
      documents: []
    })
  }, [append])

  /* Effects */
  useEffect(() => {
    if (isSuccessFetchSubmittedTempDataList && submittedTempDataList.data.length) {
      ;(async () => {
        const result = await Promise.all(
          submittedTempDataList.data.map(async submittedTempData => {
            const documents = await Promise.all(
              submittedTempData.documents.map(async document => {
                if (document.documentUrl.startsWith('https://')) {
                  return {
                    src: document.documentUrl,
                    file: null,
                    isAlreadyUploaded: true,
                    imageId: document.documentUrl
                  }
                }
                const imageResponse = await getImageUrl(document.documentUrl)
                if (!imageResponse) return Promise.reject('Error Getting Files')
                return {
                  src: imageResponse.data.data.link,
                  file: null,
                  isAlreadyUploaded: true,
                  imageId: document.documentUrl
                }
              })
            )
            return {
              transferInInventoryTempId: submittedTempData.transferInInventoryTempId || '',
              isReaccepted: selectedProduct?.reaccept ? !!submittedTempData.isReaccept : false,
              isSubmitted: true,
              expiredDate: submittedTempData.expiredDate ? dayjs(submittedTempData.expiredDate) : null,
              qtyBucket: submittedTempData.qtyBasket || 0,
              qtyReceived: submittedTempData.qtyReceived,
              documents
            }
          })
        )
        replace(result)
      })()
    }
  }, [replace, getImageUrl, isSuccessFetchSubmittedTempDataList, submittedTempDataList, selectedProduct])

  return (
    <Fragment>
      <TableRow sx={{ '& > td': { borderBottom: 'unset' } }}>
        <TableCell align='center' sx={{ borderBottom: 'unset' }}>
          <IconButton size='small' onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
        <TableCell>{selectedProduct?.productCode || '-'}</TableCell>
        <TableCell>{selectedProduct?.productName || '-'}</TableCell>
        <TableCell>{selectedProduct?.unitOfMeasure || '-'}</TableCell>
        <TableCell align='center'>
          {selectedProduct?.qtyShipped == null ? '-' : formatNumber(selectedProduct.qtyShipped)}
        </TableCell>
        <TableCell align='center'>
          {selectedProduct?.qtyReceived == null ? '-' : formatNumber(selectedProduct.qtyReceived)}
        </TableCell>
        <TableCell align='center'>
          {selectedProduct?.qtyNotReceived == null ? '-' : formatNumber(selectedProduct.qtyNotReceived)}
        </TableCell>
        <TableCell align='center'>
          {selectedProduct?.qtyReturn == null ? '-' : formatNumber(selectedProduct.qtyReturn)}
        </TableCell>
        <TableCell align='center'>
          {selectedProduct?.qtyOutstanding == null ? '-' : formatNumber(selectedProduct.qtyOutstanding)}
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0, borderBottom: 'unset' }} colSpan={9}>
          <Collapse in={open} timeout='auto' unmountOnExit>
            <Box
              sx={{
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'divider',
                borderRadius: '10px',
                overflow: 'hidden',
                mb: 3
              }}
            >
              <Table component={Paper} sx={{ boxShadow: 'none' }}>
                <TableHead>
                  <TableRow>
                    <StyledTableCell>Evidence Picture</StyledTableCell>
                    <StyledTableCell>Receive Qty</StyledTableCell>
                    <StyledTableCell>Expired Date</StyledTableCell>
                    {isWarehouse ? <StyledTableCell>Basket Qty</StyledTableCell> : null}
                    <StyledTableCell>Unit Price</StyledTableCell>
                    <StyledTableCell>Action</StyledTableCell>
                  </TableRow>
                </TableHead>
                {fields.map((field, index) => (
                  <ReceiveForm
                    key={field.id}
                    parentIndex={index}
                    showClearButton={fields.length > 1}
                    onClearButtonClick={remove}
                  />
                ))}
              </Table>
            </Box>
            {canManage && (!selectedProduct?.transferInInventoryId || selectedProduct.reaccept) ? (
              <LoadingButton
                fullWidth
                variant='outlined'
                color='secondary'
                startIcon={<AddOutlined />}
                sx={{ mb: 3 }}
                onClick={appendProductReceive}
              >
                Add Receive Data
              </LoadingButton>
            ) : null}
          </Collapse>
        </TableCell>
      </TableRow>
    </Fragment>
  )
}

export default RowList
