import React, { FC, Fragment, ElementRef, useRef } from 'react'
import {
  IconButton,
  Paper,
  TableContainer,
  TableBody,
  TableHead,
  TableRow,
  Table,
  TextField,
  Autocomplete,
  Grid,
  Button,
  Divider
} from '@mui/material'
import TableCell, { tableCellClasses } from '@mui/material/TableCell'
import { styled } from '@mui/material/styles'
import { SubstituteRow } from 'src/components'
import { DeleteOutlineOutlined, Add } from '@mui/icons-material'
import { useFieldArray, Controller } from 'react-hook-form'
import { get } from 'lodash'
import { IOptionsTypeProduct } from 'src/pages/add'

interface IProps {
  nestIndex: number
  control: any
  register: any
  setValue: any
  getValues: any
  errors: any
  optionsProductMaterial: IOptionsTypeProduct[]
  onSelectedProductMaterialPackaging: (_val: number) => void
  onRemoveSelectedProductMaterialPackaging: (_val: number) => void
  onChangeMaterial: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>
  onBlurMaterial: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>
}

type SubstituteRowHandle = ElementRef<typeof SubstituteRow>

const MaterialRow: FC<IProps> = (props: IProps) => {
  const substituteRowRef = useRef<SubstituteRowHandle[] | null[]>([])
  const {
    nestIndex,
    control,
    register,
    setValue,
    getValues,
    optionsProductMaterial,
    onSelectedProductMaterialPackaging,
    onRemoveSelectedProductMaterialPackaging,
    errors,
    onChangeMaterial,
    onBlurMaterial
  } = props

  const { fields, append, remove } = useFieldArray({
    control,
    name: `recipePackaging.${nestIndex}.packagingDetail`
  })

  const StyledTableCell = styled(TableCell)(() => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: '#F5F5F7'
    }
  }))

  return (
    <>
      <TableContainer component={Paper}>
        <Table aria-label='collapsible table'>
          <TableHead>
            <TableRow>
              <StyledTableCell>Material</StyledTableCell>
              <StyledTableCell>Material Description</StyledTableCell>
              <StyledTableCell>QTY</StyledTableCell>
              <StyledTableCell>UOM</StyledTableCell>
              <StyledTableCell>Scrap Factor</StyledTableCell>
              <StyledTableCell style={{ width: 150 }} align='center'>
                Subtitute
              </StyledTableCell>
              <StyledTableCell align='center'>Action</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {fields.map((field, index) => {
              return (
                <Fragment key={field.id}>
                  <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
                    <TableCell component='th' scope='row' style={{ width: 250 }}>
                      <Controller
                        control={control}
                        defaultValue={null}
                        name={`recipePackaging.${nestIndex}.packagingDetail.${index}.product`}
                        rules={{ required: true }}
                        render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                          <Autocomplete
                            {...rest}
                            value={fieldValue}
                            id={`packaging-code-${nestIndex}-${index}`}
                            disablePortal
                            options={optionsProductMaterial || []}
                            getOptionLabel={(options: IOptionsTypeProduct) => options.productCode || ''}
                            isOptionEqualToValue={(option, value) => option.productCode === value.productCode}
                            sx={{ width: '100%' }}
                            onChange={(_, value: any) => {
                              onChange(value)
                              setValue(
                                `recipePackaging.${nestIndex}.packagingDetail.${index}.masterProductId`,
                                value?.masterProductId || ''
                              )
                              setValue(
                                `recipePackaging.${nestIndex}.packagingDetail.${index}.unitOfMeasure`,
                                value?.recipeUOM || ''
                              )

                              if (value?.masterProductId) {
                                onSelectedProductMaterialPackaging(value.masterProductId)
                              } else {
                                if (fieldValue?.masterProductId) {
                                  onRemoveSelectedProductMaterialPackaging(fieldValue.masterProductId)
                                }
                              }
                            }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                label='Material Code'
                                className='form-control'
                                placeholder='Enter Material Code'
                                size='small'
                                error={Boolean(
                                  get(errors, `recipePackaging.${nestIndex}.packagingDetail.${index}.product`, '')
                                )}
                                onChange={onChangeMaterial}
                                onBlur={onBlurMaterial}
                              />
                            )}
                          />
                        )}
                      />
                    </TableCell>
                    <TableCell align='left' style={{ width: 250 }}>
                      <Controller
                        control={control}
                        defaultValue={null}
                        name={`recipePackaging.${nestIndex}.packagingDetail.${index}.product`}
                        rules={{ required: true }}
                        render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                          <Autocomplete
                            {...rest}
                            value={fieldValue}
                            disablePortal
                            id={`packaging-name-${nestIndex}-${index}`}
                            options={optionsProductMaterial || []}
                            getOptionLabel={(options: IOptionsTypeProduct) => options.productName || ''}
                            isOptionEqualToValue={(option, value) => option.productName === value.productName}
                            sx={{ width: '100%' }}
                            onChange={(_, value: any) => {
                              onChange(value)
                              setValue(
                                `recipePackaging.${nestIndex}.packagingDetail.${index}.masterProductId`,
                                value?.masterProductId || ''
                              )
                              setValue(
                                `recipePackaging.${nestIndex}.packagingDetail.${index}.unitOfMeasure`,
                                value?.recipeUOM || ''
                              )

                              if (value?.masterProductId) {
                                onSelectedProductMaterialPackaging(value.masterProductId)
                              } else {
                                if (fieldValue?.masterProductId) {
                                  onRemoveSelectedProductMaterialPackaging(fieldValue.masterProductId)
                                }
                              }
                            }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Enter Material Description'
                                size='small'
                                label='Material Description'
                                error={Boolean(
                                  get(errors, `recipePackaging.${nestIndex}.packagingDetail.${index}.product`, '')
                                )}
                                onChange={onChangeMaterial}
                                onBlur={onBlurMaterial}
                              />
                            )}
                          />
                        )}
                      />
                    </TableCell>
                    <TableCell align='right'>
                      <TextField
                        size='small'
                        label='Quantity'
                        className='form-control'
                        placeholder='Enter Quantity'
                        fullWidth
                        {...register(`recipePackaging.${nestIndex}.packagingDetail.${index}.qtyUnit`, {
                          required: true,
                          validate: {
                            min: (value: any) => Number(value) > 0
                          }
                        })}
                        type='text'
                        inputProps={{ step: 'any' }}
                        onKeyPress={event => {
                          if (!/^[0-9|\.]+$/.test(event.key)) {
                            event.preventDefault()
                          }
                        }}
                        error={Boolean(
                          get(errors, `recipePackaging.${nestIndex}.packagingDetail.${index}.qtyUnit`, '')
                        )}
                      />
                    </TableCell>
                    <TableCell align='right'>
                      <Controller
                        control={control}
                        name={`recipePackaging.${nestIndex}.packagingDetail.${index}.unitOfMeasure`}
                        defaultValue=''
                        render={({ field }) => (
                          <TextField
                            {...field}
                            size='small'
                            label='UOM'
                            disabled
                            className='form-control'
                            placeholder='Enter UOM'
                            fullWidth
                          />
                        )}
                      />
                    </TableCell>
                    <TableCell align='right'>
                      <TextField
                        size='small'
                        label='Scrap Factor'
                        className='form-control'
                        placeholder='Enter Scrap Factor'
                        fullWidth
                        {...register(`recipePackaging.${nestIndex}.packagingDetail.${index}.scrapFactor`, {
                          required: true,
                          validate: { max: (value: string) => Number(value) < 1 }
                        })}
                        type='text'
                        inputProps={{ min: 0, step: 'any' }}
                        onKeyPress={event => {
                          if (!/^[0-9|\.]+$/.test(event.key)) {
                            event.preventDefault()
                          }
                        }}
                        error={Boolean(
                          get(errors, `recipePackaging.${nestIndex}.packagingDetail.${index}.scrapFactor`, '')
                        )}
                      />
                    </TableCell>
                    <TableCell align='center'>
                      <IconButton size='small' onClick={() => substituteRowRef?.current[index]?.appendRow?.()}>
                        <Add />
                      </IconButton>
                    </TableCell>
                    <TableCell>
                      <IconButton
                        size='small'
                        onClick={() => {
                          const masterProductId =
                            getValues().recipePackaging[nestIndex].packagingDetail[index]?.product?.masterProductId

                          if (masterProductId) {
                            onRemoveSelectedProductMaterialPackaging(masterProductId)
                          }

                          remove(index)
                        }}
                      >
                        <DeleteOutlineOutlined />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                  <SubstituteRow
                    nameUsefield={`recipePackaging.${nestIndex}.packagingDetail.${index}.substitute`}
                    ref={el => (substituteRowRef.current[index] = el)}
                    nestIndex={index}
                    optionsProductMaterial={optionsProductMaterial}
                    onRemoveSelectedProductMaterial={onRemoveSelectedProductMaterialPackaging}
                    onSelectedProductMaterial={onSelectedProductMaterialPackaging}
                    {...{
                      control,
                      register,
                      setValue,
                      getValues,
                      onChangeMaterial,
                      onBlurMaterial
                    }}
                  />
                </Fragment>
              )
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <Grid item xs={12} marginTop={5}>
        <Button
          size='large'
          type='button'
          color='secondary'
          variant='outlined'
          startIcon={<Add />}
          onClick={() => {
            append({
              masterProductId: '',
              productMaterialCode: '',
              productMaterialDescription: '',
              qtyUnit: '',
              scrapFactor: '',
              unitOfMeasure: '',
              substitute: []
            })
          }}
        >
          Add More
        </Button>
        <Grid item xs={12} marginTop={5}>
          <Divider />
        </Grid>
      </Grid>
    </>
  )
}

export default MaterialRow
