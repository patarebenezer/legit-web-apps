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
  selectedMenuCategory: IList[]
}

interface IList {
  name: string
  id: string
}

interface IProps {
  openModal: boolean
  toggle: () => void
  options: any[]
  addVariantCategory?: (_val: string[]) => void
}

export function ModalAddMenuCategory(props: IProps) {
  const { openModal, toggle, options, addVariantCategory: addMenuCategory } = props

  const { handleSubmit, reset, setValue, watch } = useForm<IFormInput>({})

  const watchState = watch()

  useEffect(() => {
    if (openModal && options) {
      reset({
        selectedMenuCategory: []
      })
    }
  }, [openModal, options, reset])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      if (!isEmpty(data.selectedMenuCategory) && addMenuCategory) {
        const temp = data.selectedMenuCategory.map(item => item.id)
        addMenuCategory(temp)
        toggle()
      }
    },
    [addMenuCategory, toggle]
  )

  const renderOptions = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.id}>
        {option.name}
      </li>
    )
  }

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add by Menu Category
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
                      multiple
                      fullWidth
                      options={options ?? []}
                      renderOption={renderOptions}
                      getOptionLabel={(options: any) => options.name}
                      isOptionEqualToValue={(option, value) => option.id === value.id}
                      value={watchState.selectedMenuCategory || []}
                      onChange={(_, values) => setValue('selectedMenuCategory', values)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          label='Menu Category'
                          placeholder='Choose Menu Category'
                          color='primary'
                          required={isEmpty(watchState.selectedMenuCategory)}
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
  }, [handleSubmit, onSubmit, openModal, options, setValue, toggle, watchState.selectedMenuCategory])

  return <>{renderMain}</>
}

export default ModalAddMenuCategory
