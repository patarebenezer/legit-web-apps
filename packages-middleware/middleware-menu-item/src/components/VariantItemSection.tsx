import { TableWrapper } from '@middleware/components';
import { Add } from '@mui/icons-material';
import { Box, Button, Card, InputAdornment, TextField } from '@mui/material';
import { isEmpty } from 'lodash';
import {
  MRT_ColumnDef,
  MRT_Row,
  MRT_TableInstance
} from 'material-react-table';
import { useCallback, useMemo } from 'react';
import {
  Control,
  FieldErrors,
  UseFormClearErrors,
  UseFormRegister,
  UseFormSetError,
  UseFormSetValue,
  useWatch
} from 'react-hook-form';
import { NumericFormat } from 'react-number-format';
import VariantItemColumn from 'src/columns/VariantItemColumn';
import { defautlVariantItem } from 'src/constant';
import { MenuItemForm, VariantItemForm } from 'src/pages/AddMenuItemPage';

type VariantItemSectionProps = {
  idxVarCat: number;
  register: UseFormRegister<MenuItemForm>;
  errors: FieldErrors<MenuItemForm>;
  control?: Control<MenuItemForm>;
  watchValue: MenuItemForm;
  setValue: UseFormSetValue<MenuItemForm>;
  setError: UseFormSetError<MenuItemForm>;
  clearErrors: UseFormClearErrors<MenuItemForm>;
  disabled?: boolean;
};

const VariantItemSection = (props: VariantItemSectionProps) => {
  const {
    idxVarCat,
    register,
    errors,
    control,
    setValue,
    setError,
    clearErrors,
    disabled
  } = props;

  const watchListVariantCategory = useWatch({
    control,
    name: 'listVariantCategory'
  });

  const listVariant = watchListVariantCategory?.[idxVarCat].listVariant.map(
    e => e
  );

  const errorVariant = errors.listVariantCategory?.[idxVarCat]?.listVariant;

  const handleAddVariantItem = useCallback(() => {
    setValue(`listVariantCategory.${idxVarCat}.listVariant`, [
      ...listVariant,
      defautlVariantItem
    ]);
  }, [idxVarCat, listVariant, setValue]);

  const handleRemoveVariantItem = useCallback(
    (idxVar: number) => {
      const filtered = listVariant.filter((_, i) => i !== idxVar);
      setValue(`listVariantCategory.${idxVarCat}.listVariant`, filtered);
    },
    [idxVarCat, listVariant, setValue]
  );

  const handleDragAndDropVariant = useCallback(
    (table: MRT_TableInstance<any>) => ({
      onDragEnd: () => {
        const { draggingRow, hoveredRow } = table.getState();
        const temp = listVariant.map(e => e);
        if (hoveredRow && draggingRow) {
          temp?.splice(
            (hoveredRow as MRT_Row<VariantItemForm>).index,
            0,
            temp?.splice(draggingRow.index, 1)[0]
          );
          setValue(`listVariantCategory.${idxVarCat}.listVariant`, [...temp]);
        }
      }
    }),
    [idxVarCat, listVariant, setValue]
  );

  const renderVariantName = useCallback(
    (idxVar: number) => {
      return (
        <TextField
          disabled={disabled}
          label="Variant name *"
          variant="outlined"
          id="variantName"
          {...register(
            `listVariantCategory.${idxVarCat}.listVariant.${idxVar}.variantName`,
            {
              required: 'This is required'
            }
          )}
          value={listVariant[idxVar].variantName}
          error={!isEmpty(errorVariant?.[idxVar]?.variantName?.message)}
          helperText={errorVariant?.[idxVar]?.variantName?.message}
          fullWidth
          sx={{ display: 'flex', alignSelf: 'flex-start' }}
        />
      );
    },
    [disabled, errorVariant, idxVarCat, listVariant, register]
  );

  const renderVarianCode = useCallback(
    (idxVar: number) => {
      return (
        <TextField
          disabled={disabled}
          label="Variant code (ESB) *"
          variant="outlined"
          id="variantIdInternal"
          {...register(
            `listVariantCategory.${idxVarCat}.listVariant.${idxVar}.variantIdInternal`,
            {
              required: 'This is required'
            }
          )}
          value={listVariant[idxVar].variantIdInternal}
          error={!isEmpty(errorVariant?.[idxVar]?.variantIdInternal?.message)}
          helperText={
            !isEmpty(errorVariant?.[idxVar]?.variantIdInternal?.message)
              ? errorVariant?.[idxVar]?.variantIdInternal?.message
              : 'input "-99" if your item is not listed at ESB'
          }
          fullWidth
          sx={{ display: 'flex', alignSelf: 'flex-start' }}
        />
      );
    },
    [disabled, errorVariant, idxVarCat, listVariant, register]
  );

  const renderVariantPrice = useCallback(
    (idxVar: number) => {
      return (
        <NumericFormat
          disabled={disabled}
          label="Price *"
          placeholder="Enter Price"
          allowNegative={false}
          customInput={TextField}
          thousandSeparator="."
          decimalSeparator=","
          fullWidth
          InputProps={{
            startAdornment: <InputAdornment position="start">Rp</InputAdornment>
          }}
          value={listVariant[idxVar].variantPrice}
          onValueChange={val => {
            setValue(
              `listVariantCategory.${idxVarCat}.listVariant.${idxVar}.variantPrice`,
              val.floatValue
            );
            if (val.floatValue === undefined) {
              setError(
                `listVariantCategory.${idxVarCat}.listVariant.${idxVar}.variantPrice`,
                {
                  type: 'required',
                  message: 'This is required'
                }
              );
            } else {
              clearErrors(
                `listVariantCategory.${idxVarCat}.listVariant.${idxVar}.variantPrice`
              );
            }
          }}
          error={!isEmpty(errorVariant?.[idxVar]?.variantPrice?.message)}
          helperText={errorVariant?.[idxVar]?.variantPrice?.message}
          sx={{ display: 'flex', alignSelf: 'flex-start' }}
        />
      );
    },
    [
      clearErrors,
      disabled,
      errorVariant,
      idxVarCat,
      listVariant,
      setError,
      setValue
    ]
  );

  const renderSection = useMemo(
    () => (
      <Box mt={6}>
        {!disabled && (
          <Button startIcon={<Add />} onClick={handleAddVariantItem}>
            Add Variant Item
          </Button>
        )}
        {!isEmpty(listVariant) && (
          <Card sx={{ mt: 6 }}>
            <TableWrapper
              enableTableHead={false}
              maxHeight={0}
              data={listVariant}
              column={
                VariantItemColumn(
                  renderVariantName,
                  renderVarianCode,
                  renderVariantPrice,
                  handleRemoveVariantItem,
                  disabled
                ) as MRT_ColumnDef<any>[]
              }
              enableRowOrdering={!disabled}
              rowDragAndDropProps={({ table }) =>
                handleDragAndDropVariant(table)
              }
              enableSorting={false}
            />
          </Card>
        )}
      </Box>
    ),
    [
      disabled,
      handleAddVariantItem,
      handleDragAndDropVariant,
      handleRemoveVariantItem,
      listVariant,
      renderVarianCode,
      renderVariantName,
      renderVariantPrice
    ]
  );

  return renderSection;
};

export default VariantItemSection;
