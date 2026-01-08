/* React Imports */
import React, { useEffect, useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Stack,
  Box,
  Typography,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  styled,
  tableCellClasses,
  Chip
} from '@mui/material'

/* Third Party Imports */
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { AddOutlined } from '@mui/icons-material'
import * as Utils from '@backoffice/utils'
import { LoadingButton } from '@mui/lab'
import { startCase, toLower } from 'lodash'
import { useForm, useFieldArray, useController, FormProvider } from 'react-hook-form'
import { IListSite, IProductListOutlet, IProductListOutletRecom } from 'src/types'
import { useGetRecommendedProduct, useGetDetailTransferOut, usePostPickupOutlet } from 'src/hooks'
import { numericFormatter } from 'react-number-format'
import numbro from 'numbro'
import { FormProduct, ModalSubmit } from 'src/components'
import dayjs from 'dayjs'

/* Type Imports */
import type { NumericFormatProps } from 'react-number-format'
import { IListUOM, TListDataAddRecomm, TDataInformation, TStateModal } from 'src/types'

const format = (value: number, configs?: NumericFormatProps) =>
  numericFormatter(value.toString(), { thousandSeparator: ',', decimalScale: 3, ...(configs || {}) })

interface IProps {
  selectedItem: IProductListOutlet
  transferOutId: string
  transferReqId: string
  setSelectedItem: React.Dispatch<any>
  isMaintainExpDate: boolean
  dataInformationm: TDataInformation | null
}

interface IFormValues {
  totalPicked: number
  productList: Array<
    IProductListOutletRecom & {
      qty: string | number
      isAddItem: boolean
      uomSelected?: IListUOM | null
      expDateSelected?: TListDataAddRecomm | null
    }
  >
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const AddItemPage: React.FC<IProps> = props => {
  const { selectedItem, setSelectedItem, transferOutId, transferReqId, isMaintainExpDate, dataInformationm } = props

  /* Hooks */
  const dispatch = useAppDispatch()

  /** States */
  const [modalState, setModalState] = useState<TStateModal>({
    openModal: false,
    title: '',
    labelMain: '',
    onClickMain() {}
  })
  const [selectedProductInvIds, setSelectedProductInvIds] = useState<string[]>([])

  /* Hooks */
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const useForMethods = useForm<IFormValues>({
    defaultValues: {
      totalPicked: 0,
      productList: []
    },
    reValidateMode: 'onChange'
  })

  const {
    control,
    setValue,
    handleSubmit,
    formState: { isValid },
    getValues
  } = useForMethods

  const {
    field: { value: totalPickedValue, onChange: setTotalPicked }
  } = useController({
    control,
    name: 'totalPicked',
    rules: { max: selectedItem.qtyOutstanding, validate: val => Number(val) > 0 }
  })

  const { fields, append } = useFieldArray({ control, name: 'productList' })

  /* Queries */
  const dataDetailTransferOut = useGetDetailTransferOut({ transferOutId })
  const { data: detailTransferOut } = dataDetailTransferOut

  const dataProductRecommendation = useGetRecommendedProduct({
    transferRequestId: detailTransferOut?.data.data.transferRequestId || '',
    masterProductId: selectedItem.masterProductId.toString(),
    sites: selectedSite?.sitesCode
  })

  const { data: recommendationProductlist, isSuccess: isSuccessFetchRecomm } = dataProductRecommendation

  /* Mutations */
  const { mutate: mutationPickup, isLoading: isLoadingPickup } = usePostPickupOutlet({ transferOutId })

  /* Side Effects */
  useEffect(() => {
    if (isSuccessFetchRecomm) {
      setValue(
        'productList',
        recommendationProductlist.data.productList.map(product => ({
          ...product,
          qty: '',
          isAddItem: false
        }))
      )
      setSelectedProductInvIds(recommendationProductlist.data.productList.map(el => el.productInventoryId))
    }
  }, [isSuccessFetchRecomm, recommendationProductlist, setValue])

  /* Functions */
  const onResetModalState = () => {
    setModalState({
      openModal: false,
      title: '',
      labelMain: '',
      onClickMain() {}
    })
  }

  const appendProduct = () => {
    append({
      productId: 0,
      masterProductId: 0,
      productName: selectedItem.productName,
      productCode: selectedItem.productCode,
      productInventoryId: '',
      unitOfMeasure: '',
      qtyRequest: 0,
      qtyPicked: 0,
      qtyPick: 0,
      qtyAvailable: 0,
      location: '',
      expiredDate: '',
      qtyOnHand: 0,
      conversionValue: 0,
      qty: '',
      isAddItem: true
    })
  }

  const onSubmitPickup = (val: IFormValues) => {
    const data = {
      masterProductId: selectedItem.masterProductId,
      productInventories: val.productList.reduce(
        (total, product) => {
          if (!product.qty) return total
          return [
            ...total,
            {
              productInventoryId: product.productInventoryId,
              qty: Number(product.qty)
            }
          ]
        },
        [] as Array<Pick<(typeof val)['productList'][number], 'productInventoryId'> & { qty: number }>
      )
    }
    mutationPickup(
      { ...data },
      {
        onSuccess: data => {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Pick Up Product'
              })
            )
            setSelectedItem(null)
            onResetModalState()
          }
        }
      }
    )
  }

  const onClickSavePackage = () => {
    setModalState({
      ...modalState,
      title: 'Are You Sure Want to Submit This Data',
      labelMain: 'Submit',
      onClickMain() {
        onSubmitPickup(getValues())
      },
      openModal: true
    })
  }

  return (
    <Card>
      <CardHeader
        title='Process Transfer Out'
        sx={{
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'divider',
          marginBottom: '20px'
        }}
      />
      <CardContent>
        <form>
          <Grid container columnSpacing={2} rowSpacing={4}>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>TR Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dataInformationm?.transferRequestCode || ''}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Origin</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dataInformationm?.originMasterWarehouse || ''}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {dataInformationm?.transferOutStatus ? (
                    <Chip
                      size='small'
                      label={startCase(toLower(dataInformationm?.transferOutStatus))}
                      color='primary'
                    />
                  ) : (
                    ''
                  )}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Request Qty</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>TO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dataInformationm?.transferOutCode || ''}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Destination</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dataInformationm?.destinationMasterWarehouse || ''}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2} sx={{ mb: 4 }}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Pick Qty</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Box sx={{ minWidth: 100, display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Typography>{format(selectedItem.qtyPicked)}</Typography>
                  <Typography>{selectedItem.unitOfMeasure}</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box
                sx={{
                  minWidth: 100,
                  display: 'flex',
                  gap: 2,
                  backgroundColor: '#F7F7F9',
                  padding: 4,
                  borderRadius: 1,
                  border: '1px solid #4C4E641F',
                  justifyContent: 'center'
                }}
              >
                <Typography>{format(selectedItem.qtyRequestUnitOfMeasure || 0)}</Typography>
                <Typography>{selectedItem?.requestUnitOfMeasure}</Typography>
                <Typography>{'OR'}</Typography>
                <Typography>{format(selectedItem.qtyOutstanding)}</Typography>
                <Typography>{selectedItem.unitOfMeasure}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Delivery Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {dataInformationm?.deliveryDate ? dayjs(dataInformationm.deliveryDate).format('DD MMM YYYY') : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Actual Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {dataInformationm?.actualDate ? dayjs(dataInformationm.actualDate).format('DD MMM YYYY') : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Outstanding Qty</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Box sx={{ minWidth: 100, display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Typography
                    sx={{
                      color:
                        numbro(selectedItem.qtyOutstanding).subtract(totalPickedValue).value() < 0 ? 'red' : undefined
                    }}
                  >
                    {format(numbro(selectedItem.qtyOutstanding).subtract(totalPickedValue).value())}
                  </Typography>
                  <Typography>{selectedItem.unitOfMeasure}</Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
          <Typography variant='h6' mt={7} mb={3}>
            Item Details
          </Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <StyledTableCell>Item Code</StyledTableCell>
                  <StyledTableCell>Item Name</StyledTableCell>
                  <StyledTableCell>Expired Date</StyledTableCell>
                  <StyledTableCell align='center'>Qty SOH</StyledTableCell>
                  <StyledTableCell align='center'>Pick Qty</StyledTableCell>
                  <StyledTableCell align='center'>UOM</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <FormProvider {...useForMethods}>
                  {fields.map((field, index) => (
                    <FormProduct
                      key={field.id}
                      indexParent={index}
                      selectedItem={selectedItem}
                      setTotalPicked={setTotalPicked}
                      transferReqId={transferReqId}
                      selectedProductInvIds={selectedProductInvIds}
                    />
                  ))}
                </FormProvider>
                {fields.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} align='center' sx={{ fontStyle: 'italic' }}>
                      <Typography>This item is out of stock</Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <Button
            variant='outlined'
            color='secondary'
            fullWidth
            sx={{ mt: 3 }}
            startIcon={<AddOutlined />}
            onClick={appendProduct}
            disabled={!selectedItem.isHasExpiredDate || !isMaintainExpDate}
          >
            Add More Item
          </Button>
          <Stack direction='row' justifyContent='flex-end' spacing={3} sx={{ mt: 5 }}>
            <Button size='large' variant='outlined' onClick={() => setSelectedItem(null)}>
              Back
            </Button>
            <LoadingButton
              size='large'
              variant='contained'
              onClick={handleSubmit(onClickSavePackage)}
              disabled={!isValid}
              loading={isLoadingPickup}
            >
              Submit
            </LoadingButton>
          </Stack>
        </form>
        <ModalSubmit
          labelMain={modalState.labelMain}
          open={modalState.openModal}
          onYes={modalState.onClickMain}
          title={modalState.title}
          onClose={onResetModalState}
        />
      </CardContent>
    </Card>
  )
}

export default AddItemPage
