import React, { useCallback, useMemo, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Button,
  Autocomplete,
  Link
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
import { useAddVariant } from 'src/hooks'
import ModalMoreInformation from '../ModalMoreInformatioan'
import { INVENTORY_LEVEL_TYPE } from 'src/types'

interface IFormInput {
  variantExternalId: string
  variantName: string
  variantShortName: string
  inventoryLevelType: { id: INVENTORY_LEVEL_TYPE; value: string } | null
  inventoryThreshold?: number
}

interface IProps {
  openModal: boolean
  toggle: () => void
  inventoryLevelOptions: { id: INVENTORY_LEVEL_TYPE; value: string }[]
  refetch: () => void
  dispatch: () => void
}

const ModalAddCategory = (props: IProps) => {
  const { openModal, toggle, inventoryLevelOptions, refetch, dispatch } = props

  const mutationAdd = useAddVariant()

  const { handleSubmit, reset, setValue, watch } = useForm<IFormInput>({
    defaultValues: {
      variantExternalId: '',
      variantName: '',
      variantShortName: '',
      inventoryLevelType: null
    }
  })

  const watchValue = watch()

  const [openModalInformation, setOpenModalInformation] = useState<boolean>(false)

  const toggleModalInformation = useCallback(() => {
    setOpenModalInformation(!openModalInformation)
  }, [openModalInformation])

  const showThresholdQty = useMemo(
    () =>
      watchValue.inventoryLevelType?.id === INVENTORY_LEVEL_TYPE.AUTOMATIC_UPDATE_MENU_STATUS_AND_ALERT ||
      watchValue.inventoryLevelType?.id === INVENTORY_LEVEL_TYPE.AUTOMATIC_ALERT,
    [watchValue.inventoryLevelType?.id]
  )

  const handleClickCancel = useCallback(() => {
    toggle()
    reset()
  }, [reset, toggle])

  const onSubmit = useCallback(
    (val: IFormInput) => {
      mutationAdd.mutate(
        {
          variantExternalId: val.variantExternalId,
          variantName: val.variantName,
          variantShortName: val.variantShortName,
          inventoryLevelType: val.inventoryLevelType?.id,
          inventoryThreshold: showThresholdQty ? val.inventoryThreshold : 0
        },
        {
          onSuccess(data) {
            if (data) {
              toggle()
              reset()
              refetch()
              dispatch()
            }
          }
        }
      )
    },
    [dispatch, mutationAdd, refetch, reset, showThresholdQty, toggle]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} fullWidth maxWidth='sm'>
          <form onSubmit={handleSubmit(onSubmit)}>
            <DialogTitle align='center'>
              <Typography variant='h4'>Add Variant</Typography>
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
                      onValueChange={val => setValue('inventoryThreshold', val.floatValue ?? 0)}
                    />
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            <DialogActions sx={{ display: 'flex', justifyContent: 'center', gap: 4 }}>
              <Button disabled={mutationAdd.isLoading} color='secondary' variant='outlined' onClick={handleClickCancel}>
                Cancel
              </Button>
              <Button disabled={mutationAdd.isLoading} type='submit' variant='contained'>
                Submit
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
    inventoryLevelOptions,
    showThresholdQty,
    mutationAdd.isLoading,
    handleClickCancel,
    openModalInformation,
    setValue,
    toggleModalInformation
  ])

  return <>{renderMain}</>
}

export default ModalAddCategory
