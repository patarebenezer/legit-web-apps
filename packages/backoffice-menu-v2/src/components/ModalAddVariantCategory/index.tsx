import React, { useCallback, useEffect, useMemo } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Button,
  Box
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useForm } from 'react-hook-form'
import { isEmpty } from 'lodash'
interface IFormInput {
  selectedVariantCategory: any
}

interface IProps {
  openModal: boolean
  toggle: () => void
  options: any[]
  addVariantCategory: (_val: number) => void
}

export function ModalAddVariantCategory(props: IProps) {
  const { openModal, toggle, options, addVariantCategory } = props

  const { handleSubmit, reset, setValue } = useForm<IFormInput>({})

  useEffect(() => {
    if (openModal && options) {
      reset({
        selectedVariantCategory: null
      })
    }
  }, [openModal, options, reset])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      if (!isEmpty(data.selectedVariantCategory)) {
        addVariantCategory(data.selectedVariantCategory.variantCategoryId)
        toggle()
      }
    },
    [addVariantCategory, toggle]
  )

  const renderOptions = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.variantCategoryId}>
        {option.variantCategoryName} ({option.variantCategoryCode})
      </li>
    )
  }

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Variant Category
            </Typography>
            <Typography variant='body2'>Please fill in the data correctly</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <Autocomplete
                      id='combo-box-demo'
                      fullWidth
                      options={options ?? []}
                      renderOption={renderOptions}
                      getOptionLabel={(options: any) =>
                        `${options.variantCategoryName} (${options.variantCategoryCode})`
                      }
                      onChange={(_, values) => setValue('selectedVariantCategory', values)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          label='Variant Category'
                          placeholder='Choose Variant Category'
                          color='primary'
                          required
                          InputLabelProps={{ shrink: true }}
                        />
                      )}
                    />
                  </FormControl>
                  <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
                    <Box className='demo-space-x'>
                      <Button size='large' type='submit' variant='contained'>
                        Submit
                      </Button>
                      <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                        Cancel
                      </Button>
                    </Box>
                  </DialogActions>
                </Grid>
              </DialogContent>
            </Grid>
          </form>
        </Dialog>
      </>
    )
  }, [handleSubmit, onSubmit, openModal, options, setValue, toggle])

  return <>{renderMain}</>
}

export default ModalAddVariantCategory
