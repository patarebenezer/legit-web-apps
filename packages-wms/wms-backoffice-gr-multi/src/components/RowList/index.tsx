/** React Imports */
import React, { useState, useCallback, useRef, useMemo } from 'react'

/** Mui Imports */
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
  tableCellClasses,
  Button,
  Grid,
  Typography
} from '@mui/material'
import { KeyboardArrowDown, KeyboardArrowUp, AddOutlined, Close, NoteAlt } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/** Third Imports */
import { useFormContext, useFieldArray } from 'react-hook-form'
import dayjs from 'dayjs'
import { ReceiveForm } from 'src/components'
import { useReactToPrint } from 'react-to-print'
import debounce from 'lodash/debounce'

/** Custom Components Imports */
import { useImageUploader, usePostSubmitTemp, useGetImageUrl, useGetTransferUom, useMutationPrintKoli } from 'src/hooks'
import { uploadAll } from 'src/utils'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { ModalAddNotes, KoliToPrint } from 'src/components'

/** Types Imports */
import { IFormListProduct, IForm, IParamsSubmitTemp, IListProductSubmitted, TApiPrintKolipResponse } from 'src/types'

interface IProps {
  persona?: string
  product: IFormListProduct
  index: number
  statusForDisabled: boolean
  canManage: boolean
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const RowList = (props: IProps) => {
  /** Params */
  const { persona, product, index, statusForDisabled, canManage } = props

  /** Hooks */
  const dispatch = useAppDispatch()
  const paletComponentRef = useRef(null)

  /** Vars */
  const isWarehouseAccount = persona === 'WAREHOUSE'

  /** States */
  const [open, setOpen] = useState<boolean>(false)
  const [openModal, setOpenModal] = useState<boolean>(false)
  const [indexState, setIndexState] = useState<number>(0)
  const [openModalNotes, setOpenModalNotes] = useState<boolean>(false)
  const [selectedProduct, setSelectedProduct] = useState<IListProductSubmitted | null>(null)
  const [dataPrintSticker, setDataPrintSticker] = useState<TApiPrintKolipResponse>()

  /** Stores */
  const { control, setError, getValues, setValue, watch } = useFormContext<IForm>()

  const { fields, append, remove } = useFieldArray({
    name: `productList.${index}.savedProducts`,
    control
  })

  /** Queries */
  const { data: dataTransferUom } = useGetTransferUom({ purchaseOrderProductId: product.purchaseOrderProductId })

  /** Mutations */
  const { mutateAsync: uploadImage, isLoading: isLoaidngImage } = useImageUploader()
  const { mutateAsync: mutationSaveTemp, isLoading: isLoadingSubmitTemp } = usePostSubmitTemp()
  const { mutateAsync: getImageUrl } = useGetImageUrl()
  const { mutateAsync: mutationPrintKoli } = useMutationPrintKoli()

  /** Functions */
  const appendProductReceive = useCallback(() => {
    append({
      qtyReceive: null,
      basket: null,
      expiredDate: null,
      isSubmitted: false,
      receiveUom: null,
      documents: []
    })
  }, [append])

  const removeProductReceive = useCallback(
    (index: number) => {
      remove(index)
    },
    [remove]
  )

  const onToggleOpenModalNotes = useCallback(() => setOpenModalNotes(prev => !prev), [])

  const onToggleModal = useCallback(() => setOpenModal(prev => !prev), [])

  const handleSetNotes = useCallback(
    (notes: string) => {
      setValue(`productList.${index}.notes`, notes)
    },
    [index, setValue]
  )

  const showModal = useCallback(
    (indexChild: number) => {
      const dataProduct = getValues()?.productList[index]
      const qtyMax = dataProduct?.qtyOutstandingTolerance || 0
      const totalReceive = dataProduct.savedProducts.reduce(
        (total, receive) => total + (receive.qtyReceive as number),
        0
      )
      const totalValidation = qtyMax * (dataProduct?.savedProducts[indexChild]?.receiveUom?.conversionValue || 0)

      if (totalReceive > totalValidation) {
        setError(`productList.${index}.savedProducts.${indexChild}.qtyReceive`, {
          type: 'max',
          message: `Unable to accept quantity exceeding the PO quantity`
        })
        return
      }
      onToggleModal()
      setIndexState(indexChild)
    },
    [getValues, index, onToggleModal, setError]
  )

  const debouncedFn = useMemo(() => debounce(fn => fn(), 100), [])

  const handlePaletPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => paletComponentRef.current,
    onAfterPrint: () => window.focus()
  })

  const onPrint = useCallback(
    (product: IListProductSubmitted) => {
      setSelectedProduct(product)
      mutationPrintKoli(
        { goodsReceivePurchaseOrderProductId: product.goodsReceivePurchaseOrderProductId },
        {
          onSuccess(data) {
            const resData: TApiPrintKolipResponse = data.data
            setDataPrintSticker(resData)
            if (data) {
              debouncedFn(() => {
                handlePaletPrint()
              })
            }
          }
        }
      )
    },
    [debouncedFn, handlePaletPrint, mutationPrintKoli]
  )

  const onSubmit = useCallback(
    async (data: IForm) => {
      const dataProduct = data?.productList[index]

      const docResult = await uploadAll({
        documents: dataProduct?.savedProducts?.[indexState]?.documents || [],
        uploadFunc: uploadImage
      })

      const payload = {
        persona,
        purchaseOrderId: data?.purchaseOrderId,
        purchaseOrderProductId: dataProduct.purchaseOrderProductId,
        qtyReceived: dataProduct.savedProducts[indexState].qtyReceive,
        notes: dataProduct.notes || '',
        qtyBucket:
          isWarehouseAccount && dataProduct.productType.toLocaleUpperCase() === 'INVENTORY'
            ? dataProduct.savedProducts[indexState].basket
            : 0,
        expiredDate: product?.isHasExpiredDate
          ? (dayjs(new Date(dataProduct.savedProducts[indexState].expiredDate as string)).format(
              'YYYY-MM-DD'
            ) as string)
          : null,
        documents: docResult,
        productType: dataProduct.productType,
        ...(dataProduct.productType.toLocaleUpperCase() === 'INVENTORY'
          ? {
              productId: dataProduct.savedProducts[indexState].receiveUom?.productId
            }
          : { nonInventoryProductId: dataProduct.nonInventoryProductId })
      }

      if (!docResult) return Promise.reject('Error Uploading Files')
      await mutationSaveTemp(
        { ...(payload as IParamsSubmitTemp) },
        {
          onSuccess: async response => {
            if (response) {
              const res = response?.data?.data
              const imgRes = await Promise.all(
                res?.documents.map(async (doc: any) => {
                  if (doc.documentUrl.startsWith('https://')) {
                    return {
                      src: doc.documentUrl,
                      file: null,
                      isAlreadyUploaded: true,
                      imageId: doc.documentUrl
                    }
                  }
                  const imageResponse = await getImageUrl(doc.documentUrl)
                  if (!imageResponse) return Promise.reject('Error Getting Files')
                  return {
                    src: imageResponse.data.data.link,
                    file: null,
                    isAlreadyUploaded: true,
                    imageId: doc.documentUrl
                  }
                })
              )
              if (!imgRes) return Promise.reject('Error Getting Files')
              const formattedRes = {
                qtyReceive: res.qtyReceived,
                basket: res.qtyBucket,
                expiredDate: res.expiredDate,
                isSubmitted: true,
                documents: imgRes,
                goodsReceivePurchaseOrderProductId: res.gRPOProductId,
                productType: res.productType,
                receiveUom: {
                  productId: res.productId,
                  productName: res.productName,
                  productCode: res.productCode,
                  unitOfMeasure: res.unitOfMeasure,
                  conversionValue: 0
                }
              }

              setValue(`productList.${index}.savedProducts.${indexState}`, formattedRes)
              setValue('isCanSubmitState', true)

              if (isWarehouseAccount && res.productType === 'INVENTORY') {
                const format: IListProductSubmitted = {
                  ...res,
                  goodsReceivePurchaseOrderProductId: res.gRPOProductId
                }
                onPrint(format)
              }
              onToggleModal()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Submit Data'
                })
              )
            }
          }
        }
      )
    },
    [
      index,
      indexState,
      uploadImage,
      persona,
      isWarehouseAccount,
      product?.isHasExpiredDate,
      mutationSaveTemp,
      setValue,
      onToggleModal,
      dispatch,
      getImageUrl,
      onPrint
    ]
  )

  return (
    <React.Fragment key={product.masterProductId}>
      <TableRow>
        <TableCell align='center'>
          <IconButton
            aria-label='expand row'
            size='small'
            onClick={() => setOpen(!open)}
            disabled={statusForDisabled || product.status === 'CLOSED' || !canManage}
          >
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
        <TableCell>{product.productCode}</TableCell>
        <TableCell>{product.productName}</TableCell>
        <TableCell>{product.unitOfMeasure || '-'}</TableCell>
        <TableCell align='center'>{product.qtyPurchaseOrder}</TableCell>
        <TableCell align='center'>{product.qtyReceived}</TableCell>
        <TableCell align='center'>{product.qtyOutstanding}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={7}>
          <Collapse in={open} timeout='auto' unmountOnExit>
            <Grid container spacing={2} my={3}>
              <Grid item xs={12} md={2}>
                <Button color='secondary' variant='outlined' startIcon={<NoteAlt />} onClick={onToggleOpenModalNotes}>
                  Add Notes
                </Button>
              </Grid>
              {watch(`productList.${index}.notes`) && (
                <Grid item xs={12} md={10}>
                  <Box
                    display='flex'
                    gap={2}
                    sx={{ backgroundColor: '#F7F7F9', px: 4, borderRadius: 1, justifyContent: 'space-between' }}
                  >
                    <Box sx={{ alignSelf: 'center' }}>
                      <Typography color='#4C4E64AD' variant='caption' alignSelf='center' fontWeight='500' mr={2}>
                        Notes:
                      </Typography>
                      <Typography color='#4C4E64AD' variant='caption' alignSelf='center'>
                        {watch(`productList.${index}.notes`)}
                      </Typography>
                    </Box>
                    <IconButton onClick={() => setValue(`productList.${index}.notes`, '')}>
                      <Close />
                    </IconButton>
                  </Box>
                </Grid>
              )}
            </Grid>
            <Box sx={{ margin: 1 }}>
              <Table component={Paper} size='small' aria-label='purchases'>
                <TableHead>
                  <TableRow>
                    {<StyledTableCell>Evidence Picture</StyledTableCell>}
                    <StyledTableCell>Receive</StyledTableCell>
                    {product?.isMaintainExpiredDate ? <StyledTableCell>Expired Date</StyledTableCell> : null}
                    <StyledTableCell>Receive UOM</StyledTableCell>
                    {isWarehouseAccount && product.productType.toLocaleUpperCase() === 'INVENTORY' ? (
                      <StyledTableCell>Basket Qty</StyledTableCell>
                    ) : null}
                    <StyledTableCell align='center'>Action</StyledTableCell>
                  </TableRow>
                </TableHead>
                {fields.map((el, idx) => (
                  <ReceiveForm
                    statusForDisabled={statusForDisabled}
                    key={el.id}
                    persona={persona}
                    parentIndex={index}
                    childIndex={idx}
                    onSubmit={onSubmit}
                    removeParent={removeProductReceive}
                    totalDataFields={fields.length}
                    isHasExpired={product?.isHasExpiredDate}
                    isMaintainExpiredDate={product?.isMaintainExpiredDate}
                    showModal={() => showModal(idx)}
                    openModal={openModal}
                    onToggleModal={onToggleModal}
                    isLoading={isLoadingSubmitTemp || isLoaidngImage}
                    availableOptionReceive={
                      watch(`productList.${index}.savedProducts`).filter(el => el.isSubmitted).length === 0
                        ? dataTransferUom?.data || []
                        : dataTransferUom?.data.filter(
                            el =>
                              el.productId ===
                              watch(`productList.${index}.savedProducts.${indexState}.receiveUom.productId`)
                          ) || []
                    }
                    onPrint={() => {
                      const format: IListProductSubmitted = {
                        goodsReceivePurchaseOrderProductId:
                          watch(
                            `productList.${index}.savedProducts.${indexState}.goodsReceivePurchaseOrderProductId`
                          ) || '',
                        bucketCode: '',
                        documents: [],
                        expiredDate: '',
                        productCode: product.productCode,
                        productName: product.productName,
                        productType: '',
                        qtyActual: 0,
                        qtyBucket: watch(`productList.${index}.savedProducts.${indexState}.basket`) || 0,
                        qtyReceived: 0,
                        qtyReturned: 0,
                        unitOfMeasure: product.unitOfMeasure
                      }
                      onPrint(format)
                    }}
                  />
                ))}
              </Table>
              {product?.isMaintainExpiredDate && (
                <LoadingButton
                  fullWidth
                  variant='outlined'
                  color='secondary'
                  startIcon={<AddOutlined />}
                  sx={{ my: 3 }}
                  onClick={appendProductReceive}
                >
                  Add Receive Data
                </LoadingButton>
              )}
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
      <ModalAddNotes
        onClickOk={handleSetNotes}
        openModal={openModalNotes}
        toggle={onToggleOpenModalNotes}
        defaultValueNotes={watch(`productList.${index}.notes`)}
      />
      <KoliToPrint
        ref={paletComponentRef}
        data={selectedProduct}
        bucketCode={dataPrintSticker?.data.bucketCode || '-'}
        grDate={dataPrintSticker?.data.grDate || ''}
        expiredDate={dataPrintSticker?.data.expiredDate || ''}
        goodsReceiveCode={dataPrintSticker?.data.goodsReceiveCode || ''}
        qrCode={dataPrintSticker?.data.qrCode || '-'}
        purchaseOrderCode={dataPrintSticker?.data.purchaseOrderCode || '-'}
      />
    </React.Fragment>
  )
}

export default RowList
