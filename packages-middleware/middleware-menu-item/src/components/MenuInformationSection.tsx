import { ContentCopy } from '@mui/icons-material';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField
} from '@mui/material';
import { isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import { MenuItemForm } from 'src/pages/AddMenuItemPage';

type MenuInformationSectionProps = {
  watchValue: MenuItemForm;
  register: UseFormRegister<MenuItemForm>;
  errors: FieldErrors<MenuItemForm>;
  toggleModal: () => void;
  disabled?: boolean;
};

const MenuInformationSection = (props: MenuInformationSectionProps) => {
  const { watchValue, register, errors, toggleModal, disabled } = props;

  const renderSection = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader
          title="Item Information"
          action={
            !disabled && (
              <Button
                variant="outlined"
                startIcon={<ContentCopy />}
                onClick={toggleModal}>
                Copy Item From ESB
              </Button>
            )
          }
        />
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Grid container columns={3} spacing={6}>
            <Grid item xs={3} md={3}>
              <TextField
                disabled={disabled}
                label="Menu item name *"
                variant="outlined"
                id="menuItemName"
                {...register('menuItemName', {
                  required: 'This is required'
                })}
                value={watchValue.menuItemName}
                error={!isEmpty(errors.menuItemName?.message)}
                helperText={errors.menuItemName?.message}
                fullWidth
              />
            </Grid>
            <Grid item xs={3} md={1}>
              <TextField
                disabled={disabled}
                label="Menu item code *"
                variant="outlined"
                id="menuItemInternalName"
                {...register('menuItemInternalName', {
                  required: 'This is required'
                })}
                value={watchValue.menuItemInternalName}
                error={!isEmpty(errors.menuItemInternalName?.message)}
                helperText={errors.menuItemInternalName?.message}
                fullWidth
              />
            </Grid>
            <Grid item xs={3} md={1}>
              <TextField
                disabled={disabled}
                label="Menu item code (ESB) *"
                variant="outlined"
                id="menuItemIdInternal"
                {...register('menuItemIdInternal', {
                  required: 'This is required'
                })}
                value={watchValue.menuItemIdInternal}
                error={!isEmpty(errors.menuItemIdInternal?.message)}
                helperText={
                  errors.menuItemIdInternal?.message ||
                  'input "-99" if your item is not listed at ESB'
                }
                fullWidth
              />
            </Grid>
            <Grid item xs={3} md={1}>
              <TextField
                disabled={disabled}
                type="number"
                label="Weight *"
                variant="outlined"
                id="menuItemWeight"
                {...register('menuItemWeight', {
                  required: 'This is required'
                })}
                value={watchValue.menuItemWeight}
                error={!isEmpty(errors.menuItemWeight?.message)}
                helperText={
                  errors.menuItemWeight?.message ||
                  'if weight equals 1, will need a plastic bag for item storing'
                }
                fullWidth
                inputProps={{ min: 0, step: 0.1 }}
              />
            </Grid>
            <Grid item xs={3} md={1}>
              <TextField
                disabled={disabled}
                type="number"
                label="Sequence number"
                variant="outlined"
                id="menuItemSequence"
                {...register('menuItemSequence')}
                value={watchValue.menuItemSequence}
                inputProps={{ min: 0, step: 0.1 }}
                fullWidth
              />
            </Grid>
            <Grid item xs={3} md={3}>
              <TextField
                disabled={disabled}
                multiline
                rows={4}
                label="Description *"
                variant="outlined"
                id="menuItemDesc"
                {...register('menuItemDesc', {
                  required: 'This is required'
                })}
                value={watchValue.menuItemDesc}
                error={!isEmpty(errors.menuItemDesc?.message)}
                helperText={errors.menuItemDesc?.message}
                fullWidth
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    ),
    [
      disabled,
      errors.menuItemDesc?.message,
      errors.menuItemIdInternal?.message,
      errors.menuItemInternalName?.message,
      errors.menuItemName?.message,
      errors.menuItemWeight?.message,
      register,
      toggleModal,
      watchValue.menuItemDesc,
      watchValue.menuItemIdInternal,
      watchValue.menuItemInternalName,
      watchValue.menuItemName,
      watchValue.menuItemSequence,
      watchValue.menuItemWeight
    ]
  );
  return renderSection;
};

export default MenuInformationSection;
