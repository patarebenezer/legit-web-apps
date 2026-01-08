import { Add, DeleteOutline } from '@mui/icons-material';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  IconButton,
  TextField,
  Typography
} from '@mui/material';
import { isEmpty } from 'lodash';
import React, { useCallback, useMemo } from 'react';
import {
  Control,
  FieldErrors,
  UseFormClearErrors,
  UseFormGetValues,
  UseFormRegister,
  UseFormSetError,
  UseFormSetValue
} from 'react-hook-form';
import { defaultItemPackage, defaultVariantCategory } from 'src/constant';
import {
  MenuItemForm,
  VariantCategoryForm,
  VariantItemForm
} from 'src/pages/AddMenuItemPage';
import VariantItemSection from './VariantItemSection';

type VariantCategorySectionProps = {
  watchValue: MenuItemForm;
  register: UseFormRegister<MenuItemForm>;
  errors: FieldErrors<MenuItemForm>;
  setValue: UseFormSetValue<MenuItemForm>;
  getValues: UseFormGetValues<MenuItemForm>;
  setError: UseFormSetError<MenuItemForm>;
  clearErrors: UseFormClearErrors<MenuItemForm>;
  listVariantCategory: VariantCategoryForm[];
  control?: Control<MenuItemForm>;
  disabled?: boolean;
};

const VariantCategorySection = (props: VariantCategorySectionProps) => {
  const {
    watchValue,
    register,
    errors,
    setValue,
    setError,
    clearErrors,
    listVariantCategory,
    control,
    disabled
  } = props;

  const handleAddVariantCategory = useCallback(
    (isItemPacakge: boolean) => {
      setValue('listVariantCategory', [
        ...listVariantCategory,
        isItemPacakge ? defaultItemPackage : defaultVariantCategory
      ]);
    },
    [listVariantCategory, setValue]
  );

  const handleRemoveVariantCategory = useCallback(
    (idx: number) => {
      const filtered = listVariantCategory.filter((_, i) => i !== idx);
      setValue('listVariantCategory', filtered);
    },
    [listVariantCategory, setValue]
  );

  const renderVariantItem = useCallback(
    (idxVarCat: number) => {
      return (
        <VariantItemSection
          idxVarCat={idxVarCat}
          register={register}
          errors={errors}
          control={control}
          watchValue={watchValue}
          setValue={setValue}
          setError={setError}
          clearErrors={clearErrors}
          disabled={disabled}
        />
      );
    },
    [
      clearErrors,
      control,
      disabled,
      errors,
      register,
      setError,
      setValue,
      watchValue
    ]
  );

  const renderItemPackageList = useCallback(
    (data: VariantItemForm, idxVarCat: number) => (
      <Grid container spacing={6} columns={3} mt={3}>
        <Grid item xs={3} md={1}>
          <TextField
            disabled={disabled}
            label="Item package name *"
            variant="outlined"
            id="variantName"
            {...register(
              `listVariantCategory.${idxVarCat}.listVariant.${0}.variantName`,
              {
                required: 'This is required'
              }
            )}
            value={data.variantName}
            error={
              !isEmpty(
                errors.listVariantCategory?.[idxVarCat]?.listVariant?.[0]
                  ?.variantName?.message
              )
            }
            helperText={
              errors.listVariantCategory?.[idxVarCat]?.listVariant?.[0]
                ?.variantName?.message
            }
            fullWidth
            sx={{ display: 'flex', alignSelf: 'flex-start' }}
          />
        </Grid>
        <Grid item xs={3} md={1}>
          <TextField
            disabled={disabled}
            label="Item package code (ESB)* *"
            variant="outlined"
            id="variantIdInternal"
            {...register(
              `listVariantCategory.${idxVarCat}.listVariant.${0}.variantIdInternal`,
              {
                required: 'This is required'
              }
            )}
            value={data.variantIdInternal}
            error={
              !isEmpty(
                errors.listVariantCategory?.[idxVarCat]?.listVariant?.[0]
                  ?.variantIdInternal?.message
              )
            }
            helperText={
              !isEmpty(
                errors.listVariantCategory?.[idxVarCat]?.listVariant?.[0]
                  ?.variantIdInternal?.message
              )
                ? errors.listVariantCategory?.[idxVarCat]?.listVariant?.[0]
                    ?.variantIdInternal?.message
                : 'input "-99" if your item is not listed at ESB'
            }
            fullWidth
            sx={{ display: 'flex', alignSelf: 'flex-start' }}
          />
        </Grid>
      </Grid>
    ),
    [disabled, errors.listVariantCategory, register]
  );

  const renderCard = useCallback(
    (data: VariantCategoryForm, idxVarCat: number) => {
      const errorMinQtyInternal =
        errors.listVariantCategory?.[idxVarCat]
          ?.rulesSelectionMinQuantityInternal?.type === 'validate' &&
        !isEmpty(data.rulesSelectionMinQuantityInternal) &&
        !isEmpty(data.rulesSelectionMaxQuantity) &&
        data.rulesSelectionMinQuantityInternal > data.rulesSelectionMaxQuantity;

      const errorMinQty =
        errors.listVariantCategory?.[idxVarCat]?.rulesSelectionMinQuantity
          ?.type === 'validate' &&
        !isEmpty(data.rulesSelectionMinQuantity) &&
        !isEmpty(data.rulesSelectionMaxQuantity) &&
        data.rulesSelectionMinQuantity > data.rulesSelectionMaxQuantity;

      const errorMaxQty = errorMinQty || errorMinQtyInternal;

      return (
        <Box
          key={idxVarCat.toString()}
          sx={theme => ({
            border: 1,
            borderRadius: '8px',
            borderColor: theme.palette.grey[300]
          })}>
          <Box sx={{ p: 5 }}>
            <Box
              sx={{
                mb: 5,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
              <Typography fontWeight="600">
                {data.isMenuItemPackage
                  ? 'Item Package List'
                  : 'Variant Category'}
              </Typography>
              {!disabled && (
                <IconButton
                  onClick={() => handleRemoveVariantCategory(idxVarCat)}>
                  <DeleteOutline />
                </IconButton>
              )}
            </Box>
            {!data.isMenuItemPackage && (
              <TextField
                disabled={disabled}
                sx={{ mb: 6 }}
                label="Variant category name *"
                variant="outlined"
                id="variantCategoryName"
                {...register(
                  `listVariantCategory.${idxVarCat}.variantCategoryName`,
                  {
                    required: 'This is required'
                  }
                )}
                value={data.variantCategoryName}
                error={
                  !isEmpty(
                    errors.listVariantCategory?.[idxVarCat]?.variantCategoryName
                      ?.message
                  )
                }
                helperText={
                  errors.listVariantCategory?.[idxVarCat]?.variantCategoryName
                    ?.message
                }
                fullWidth
              />
            )}
            <TextField
              disabled={disabled}
              sx={{ mb: 6 }}
              label={
                data.isMenuItemPackage
                  ? 'Detail group code internal *'
                  : 'Variant category code (ESB) *'
              }
              variant="outlined"
              id="variantCategoryIdInternal"
              {...register(
                `listVariantCategory.${idxVarCat}.variantCategoryIdInternal`,
                {
                  required: 'This is required'
                }
              )}
              value={data.variantCategoryIdInternal}
              error={
                !isEmpty(
                  errors.listVariantCategory?.[idxVarCat]
                    ?.variantCategoryIdInternal?.message
                )
              }
              helperText={
                !isEmpty(
                  errors.listVariantCategory?.[idxVarCat]
                    ?.variantCategoryIdInternal?.message
                )
                  ? errors.listVariantCategory?.[idxVarCat]
                      ?.variantCategoryIdInternal?.message
                  : 'input "-99" if your item is not listed at ESB'
              }
              fullWidth
            />
            <Grid container spacing={6} columns={3}>
              {!data.isMenuItemPackage && (
                <Grid item xs={3} md={1}>
                  <TextField
                    disabled={disabled}
                    type="number"
                    label="Min qty *"
                    variant="outlined"
                    id="rulesSelectionMinQuantity"
                    {...register(
                      `listVariantCategory.${idxVarCat}.rulesSelectionMinQuantity`,
                      {
                        required: 'This is required',
                        validate: val => val <= data.rulesSelectionMaxQuantity
                      }
                    )}
                    value={data.rulesSelectionMinQuantity}
                    error={
                      errorMinQty ||
                      !isEmpty(
                        errors.listVariantCategory?.[idxVarCat]
                          ?.rulesSelectionMinQuantity?.message
                      )
                    }
                    helperText={
                      errorMinQty
                        ? 'Cannot higher than max qty'
                        : errors.listVariantCategory?.[idxVarCat]
                            ?.rulesSelectionMinQuantity?.message
                    }
                    fullWidth
                    inputProps={{ min: 0, step: 1 }}
                  />
                </Grid>
              )}
              {!data.isMenuItemPackage && (
                <Grid item xs={3} md={1}>
                  <TextField
                    disabled={disabled}
                    type="number"
                    label="Min qty internal *"
                    variant="outlined"
                    id="rulesSelectionMinQuantityInternal"
                    {...register(
                      `listVariantCategory.${idxVarCat}.rulesSelectionMinQuantityInternal`,
                      {
                        required: 'This is required',
                        validate: val => val <= data.rulesSelectionMaxQuantity
                      }
                    )}
                    value={data.rulesSelectionMinQuantityInternal}
                    error={
                      errorMinQtyInternal ||
                      !isEmpty(
                        errors.listVariantCategory?.[idxVarCat]
                          ?.rulesSelectionMinQuantityInternal?.message
                      )
                    }
                    helperText={
                      errorMinQtyInternal
                        ? 'Cannot higher than max qty'
                        : errors.listVariantCategory?.[idxVarCat]
                            ?.rulesSelectionMinQuantityInternal?.message
                    }
                    fullWidth
                    inputProps={{ min: 0, step: 1 }}
                  />
                </Grid>
              )}
              <Grid item xs={3} md={1}>
                <TextField
                  disabled={disabled}
                  type="number"
                  label={data.isMenuItemPackage ? 'Qty *' : 'Max qty total *'}
                  variant="outlined"
                  id="rulesSelectionMaxQuantity"
                  {...register(
                    `listVariantCategory.${idxVarCat}.rulesSelectionMaxQuantity`,
                    {
                      required: 'This is required',
                      validate: val => val >= data.rulesSelectionMinQuantity
                    }
                  )}
                  value={data.rulesSelectionMaxQuantity}
                  error={
                    errorMaxQty ||
                    !isEmpty(
                      errors.listVariantCategory?.[idxVarCat]
                        ?.rulesSelectionMaxQuantity?.message
                    )
                  }
                  helperText={
                    errorMaxQty
                      ? 'Cannot lower than min qty'
                      : errors.listVariantCategory?.[idxVarCat]
                          ?.rulesSelectionMaxQuantity?.message
                  }
                  fullWidth
                  inputProps={{ min: 0, step: 1 }}
                />
              </Grid>
              <Grid item xs={3} md={1}>
                <TextField
                  disabled={disabled}
                  type="number"
                  label="Sequence number *"
                  variant="outlined"
                  id="variantCategorySequence"
                  {...register(
                    `listVariantCategory.${idxVarCat}.variantCategorySequence`
                  )}
                  value={data.variantCategorySequence}
                  fullWidth
                  inputProps={{ min: 0, step: 1 }}
                />
              </Grid>
            </Grid>
            {data.isMenuItemPackage
              ? renderItemPackageList(data.listVariant[0], idxVarCat)
              : renderVariantItem(idxVarCat)}
          </Box>
        </Box>
      );
    },
    [
      disabled,
      errors.listVariantCategory,
      handleRemoveVariantCategory,
      register,
      renderItemPackageList,
      renderVariantItem
    ]
  );

  const renderSection = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Variant" />
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {!isEmpty(listVariantCategory) &&
            listVariantCategory.map((item, idx) => renderCard(item, idx))}
          {!disabled && (
            <Box>
              <Button
                startIcon={<Add />}
                onClick={() => handleAddVariantCategory(false)}>
                Add Variant Category
              </Button>
              <Button
                startIcon={<Add />}
                onClick={() => handleAddVariantCategory(true)}>
                Add Item Package
              </Button>
            </Box>
          )}
        </CardContent>
      </Card>
    ),
    [listVariantCategory, disabled, renderCard, handleAddVariantCategory]
  );

  return renderSection;
};

export default VariantCategorySection;
