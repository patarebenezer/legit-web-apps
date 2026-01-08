import {
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Typography
} from '@mui/material';
import React, { useMemo } from 'react';
import { UseFormSetValue } from 'react-hook-form';
import { MenuItemForm } from 'src/pages/AddMenuItemPage';

type PlatformSectionProps = {
  watchValue: MenuItemForm;
  setValue: UseFormSetValue<MenuItemForm>;
  disabled?: boolean;
};

const PlatformSection = (props: PlatformSectionProps) => {
  const { watchValue, setValue, disabled } = props;
  const renderSection = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Platform Availability" />
        <CardContent
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start'
          }}>
          <Typography mb={2}>Show on</Typography>
          <FormGroup>
            <FormControlLabel
              label={'Gojek'}
              control={
                <Checkbox
                  disabled={disabled}
                  checked={watchValue.isshownGojek}
                  onChange={event =>
                    setValue('isshownGojek', event.target.checked)
                  }
                />
              }
            />
            <FormControlLabel
              label={'Grab'}
              control={
                <Checkbox
                  disabled={disabled}
                  checked={watchValue.isshownGrab}
                  onChange={event =>
                    setValue('isshownGrab', event.target.checked)
                  }
                />
              }
            />
            <FormControlLabel
              label={'Kitchen Display System (KDS)'}
              control={
                <Checkbox
                  disabled={disabled}
                  checked={watchValue.isshownKds}
                  onChange={event =>
                    setValue('isshownKds', event.target.checked)
                  }
                />
              }
            />
          </FormGroup>
        </CardContent>
      </Card>
    ),
    [
      disabled,
      setValue,
      watchValue.isshownGojek,
      watchValue.isshownGrab,
      watchValue.isshownKds
    ]
  );

  return renderSection;
};

export default PlatformSection;
