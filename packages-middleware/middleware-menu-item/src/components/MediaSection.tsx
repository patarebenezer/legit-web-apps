import { InsertLink } from '@mui/icons-material';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  InputAdornment,
  TextField
} from '@mui/material';
import { isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form';
import { MenuItemForm } from 'src/pages/AddMenuItemPage';

type MediaSectionProps = {
  register: UseFormRegister<MenuItemForm>;
  errors: FieldErrors<MenuItemForm>;
  watchValue: MenuItemForm;
  setValue: UseFormSetValue<MenuItemForm>;
  disabled?: boolean;
};

const MediaSection = (props: MediaSectionProps) => {
  const { register, errors, watchValue, setValue, disabled } = props;

  const renderSection = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Item Media" />
        <CardContent
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: 6
          }}>
          <TextField
            disabled={disabled}
            fullWidth
            label="Item Image URL *"
            variant="outlined"
            id="menuItemImage"
            {...register('menuItemImage', {
              required: 'This is required',
              pattern: /^[^\s]*$/
            })}
            value={watchValue.menuItemImage}
            error={!isEmpty(errors.menuItemImage?.type)}
            helperText={
              errors.menuItemImage?.type === 'pattern'
                ? 'No space allowed'
                : errors.menuItemImage?.message
            }
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <InsertLink />
                </InputAdornment>
              )
            }}
          />
          {!isEmpty(watchValue.menuItemImage) &&
            watchValue.menuItemImage !== '-' && (
              <img
                src={watchValue.menuItemImage}
                width={500}
                alt="Menu Item Image"
              />
            )}
          {!isEmpty(watchValue.menuItemImage) &&
            watchValue.menuItemImage !== '-' &&
            !disabled && (
              <Button onClick={() => setValue('menuItemImage', '')}>
                Remove
              </Button>
            )}
        </CardContent>
      </Card>
    ),
    [
      disabled,
      errors.menuItemImage?.message,
      errors.menuItemImage?.type,
      register,
      setValue,
      watchValue.menuItemImage
    ]
  );
  return renderSection;
};

export default MediaSection;
