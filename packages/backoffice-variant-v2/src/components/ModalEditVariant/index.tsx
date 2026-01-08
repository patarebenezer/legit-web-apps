import React, { useCallback, useMemo, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Button,
  Autocomplete,
  Link
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { INVENTORY_LEVEL_TYPE, IPropsDetailVariantData } from '../../types'
import { useGetDetailVariant, useUpdateVariant } from 'src/hooks'
import { NumericFormat } from 'react-number-format'
import ModalMoreInformation from '../ModalMoreInformatioan'

interface IProps {
  openModal: boolean
  toggle: () => void
  variantId: number
  refetch: () => void
  dispatch: () => void
  inventoryLevelOptions: { id: INVENTORY_LEVEL_TYPE; value: string }[]
}

interface IFormInput {
  variantId: number
  variantName: string
  isActive: boolean
  variantExternalId: string
  variantShortName: string
  createdBy: string
  createdDatetime: string
  updatedBy?: string
  updatedDatetime?: string
  inventoryLevelType: { id: INVENTORY_LEVEL_TYPE; value: string } | null
  inventoryThreshold?: number
}

const defaultValueVariant: IPropsDetailVariantData = {
  variantId: -99,
  variantName: '',
  isActive: false,
  variantExternalId: '',
  variantShortName: '',
  createdBy: '',
  createdDatetime: ''
}

export function ModalEditVariant(props: IProps) {
  const { openModal, toggle, variantId, refetch, dispatch, inventoryLevelOptions } = props
  const [openModalInformation, setOpenModalInformation] = useState<boolean>(false)

  const toggleModalInformation = useCallback(() => {
    setOpenModalInformation(!openModalInformation)
  }, [openModalInformation])

  const { handleSubmit, reset, setValue, watch } = useForm<IFormInput>({
    defaultValues: { ...defaultValueVariant, inventoryLevelType: null }
  })

  const watchValue = watch()

  const showThresholdQty = useMemo(
    () =>
      watchValue.inventoryLevelType?.id === INVENTORY_LEVEL_TYPE.AUTOMATIC_UPDATE_MENU_STATUS_AND_ALERT ||
      watchValue.inventoryLevelType?.id === INVENTORY_LEVEL_TYPE.AUTOMATIC_ALERT,
    [watchValue.inventoryLevelType?.id]
  )

  const onSuccess = (data: any) => {
    const detailVariant = data?.data?.data as IPropsDetailVariantData
    reset({
      variantId: detailVariant.variantId,
      variantName: detailVariant.variantName,
      isActive: detailVariant.isActive,
      variantExternalId: detailVariant.variantExternalId,
      variantShortName: detailVariant.variantShortName,
      createdBy: detailVariant.createdBy,
      createdDatetime: detailVariant.createdDatetime,
      updatedBy: detailVariant.updatedBy,
      updatedDatetime: detailVariant.updatedDatetime,
      inventoryLevelType: inventoryLevelOptions.find(e => detailVariant.inventoryLevelType === e.id) ?? null,
      inventoryThreshold: detailVariant.inventoryThreshold
    })
  }

  const { refetch: refetchDetail } = useGetDetailVariant({
    variantId: variantId,
    enabled: variantId > 0,
    onSuccess
  })

  const mutationUpdate = useUpdateVariant({ variantId })

  const handleClickCancel = useCallback(() => {
    toggle()
    refetchDetail()
  }, [toggle, refetchDetail])

  const onSubmit = useCallback(
    (val: IFormInput) => {
      mutationUpdate.mutate(
        {
          variantExternalId: val.variantExternalId,
          variantName: val.variantName,
          variantShortName: val.variantShortName,
          isActive: val.isActive,
          inventoryLevelType: val.inventoryLevelType?.id,
          inventoryThreshold: showThresholdQty ? val.inventoryThreshold : 0
        },
        {
          onSuccess(data) {
            if (data) {
              toggle()
              refetchDetail()
              refetch()
              dispatch()
            }
          }
        }
      )
    },
    [dispatch, mutationUpdate, refetch, refetchDetail, showThresholdQty, toggle]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} fullWidth maxWidth='sm'>
          <form onSubmit={handleSubmit(onSubmit)}>
            <DialogTitle align='center'>
              <Typography variant='h4'>View Variant</Typography>
              <Typography variant='body2'>Please fill in the variant data correctly</Typography>
            </DialogTitle>
            <DialogContent>
              <Grid container spacing={6} pt={2}>
                <Grid item xs={12} sm={12}>
                  <TextField
                    id='variantExternalId'
                    label='Variant Code'
                    placeholder='Enter Variant Code'
                    required
                    fullWidth
                    value={watchValue.variantExternalId}
                    onChange={e => setValue('variantExternalId', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    id='variantName'
                    label='Variant Name'
                    placeholder='Enter Variant Name'
                    required
                    fullWidth
                    value={watchValue.variantName}
                    onChange={e => setValue('variantName', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    id='variantShortName'
                    label='Variant Short Name'
                    placeholder='Enter Variant Short Name'
                    required
                    fullWidth
                    value={watchValue.variantShortName}
                    onChange={e => setValue('variantShortName', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    id='inventoryLevelType'
                    fullWidth
                    options={inventoryLevelOptions}
                    value={watchValue.inventoryLevelType}
                    onChange={(_, value) => setValue('inventoryLevelType', value)}
                    getOptionLabel={option => option.value}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Inventory level type'
                        required
                        helperText={
                          <Link
                            sx={{ ['&:hover']: { cursor: 'pointer' } }}
                            onClick={() => {
                              toggle()
                              toggleModalInformation()
                            }}
                          >
                            <u>More Information</u>
                          </Link>
                        }
                      />
                    )}
                  />
                </Grid>
                {showThresholdQty && (
                  <Grid item xs={12} sm={6}>
                    <NumericFormat
                      id='inventoryThreshold'
                      label='Variant qty threshold for alert'
                      placeholder='Enter quantity'
                      fullWidth
                      required
                      allowNegative={false}
                      decimalScale={0}
                      customInput={TextField}
                      thousandSeparator='.'
                      decimalSeparator=','
                      value={watchValue.inventoryThreshold}
                      onValueChange={val => setValue('inventoryThreshold', val.floatValue)}
                    />
                  </Grid>
                )}
                <Grid item xs={12}>
                  <Typography variant='body2'>Status</Typography>
                  <RadioGroup id='status' row value={watchValue.isActive}>
                    <FormControlLabel
                      value={true}
                      control={<Radio onChange={() => setValue('isActive', true)} />}
                      label='Active'
                    />
                    <FormControlLabel
                      value={false}
                      control={<Radio onChange={() => setValue('isActive', false)} />}
                      label='InActive'
                    />
                  </RadioGroup>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField id='createdBy' label='Created By' disabled fullWidth value={watchValue.createdBy} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    id='createdDatetime'
                    label='Created At'
                    disabled
                    fullWidth
                    value={watchValue.createdDatetime.replace('T', ' ').slice(0, 19)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField id='updatedBy' label='Updated By' disabled fullWidth value={watchValue.updatedBy ?? '-'} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    id='updatedDatetime'
                    label='Updated At'
                    disabled
                    fullWidth
                    value={watchValue.updatedDatetime?.replace('T', ' ').slice(0, 19) ?? '-'}
                  />
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions sx={{ display: 'flex', justifyContent: 'center', gap: 4 }}>
              <Button
                disabled={mutationUpdate.isLoading}
                color='secondary'
                variant='outlined'
                onClick={handleClickCancel}
              >
                Cancel
              </Button>
              <Button disabled={mutationUpdate.isLoading} type='submit' variant='contained'>
                Save Changes
              </Button>
            </DialogActions>
          </form>
        </Dialog>
        <ModalMoreInformation
          isOpen={openModalInformation}
          onClose={() => {
            toggle()
            toggleModalInformation()
          }}
        />
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    openModal,
    toggle,
    watchValue.variantExternalId,
    watchValue.variantName,
    watchValue.variantShortName,
    watchValue.inventoryLevelType,
    watchValue.inventoryThreshold,
    watchValue.isActive,
    watchValue.createdBy,
    watchValue.createdDatetime,
    watchValue.updatedBy,
    watchValue.updatedDatetime,
    inventoryLevelOptions,
    showThresholdQty,
    mutationUpdate.isLoading,
    handleClickCancel,
    openModalInformation,
    setValue,
    toggleModalInformation
  ])

  return renderMain
}

export default ModalEditVariant
