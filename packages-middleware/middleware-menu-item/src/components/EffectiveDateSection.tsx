import { TableWrapper } from '@middleware/components';
import {
  MENU_ITEM_DAY,
  MENU_ITEM_DAY_LABEL,
  MENU_ITEM_PERIOD
} from '@middleware/types';
import { helpers } from '@middleware/utils';
import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  Grid,
  Switch,
  TextField,
  Typography
} from '@mui/material';
import dayjs from 'dayjs';
import { isEmpty } from 'lodash';
import { MRT_ColumnDef } from 'material-react-table';
import React, { useCallback, useEffect, useMemo } from 'react';
import {
  FieldErrors,
  UseFormClearErrors,
  UseFormGetValues,
  UseFormRegister,
  UseFormSetError,
  UseFormSetValue
} from 'react-hook-form';
import SpecificTimeColumn from 'src/columns/SpecificTimeColumn';
import { effectiveDateOption } from 'src/constant';
import { MenuItemForm } from 'src/pages/AddMenuItemPage';

type EffectiveDateSectionProps = {
  watchValue: MenuItemForm;
  setValue: UseFormSetValue<MenuItemForm>;
  register: UseFormRegister<MenuItemForm>;
  errors: FieldErrors<MenuItemForm>;
  getValues: UseFormGetValues<MenuItemForm>;
  setError: UseFormSetError<MenuItemForm>;
  clearErrors: UseFormClearErrors<MenuItemForm>;
  disabled?: boolean;
};

const daySort = {
  MON: 1,
  TUE: 2,
  WED: 3,
  THU: 4,
  FRI: 5,
  SAT: 6,
  SUN: 7
};

const EffectiveDateSection = (props: EffectiveDateSectionProps) => {
  const {
    watchValue,
    setValue,
    register,
    errors,
    getValues,
    setError,
    clearErrors,
    disabled
  } = props;

  const today = dayjs().format('YYYY-MM-DD');

  const handleChangePeriod = useCallback(
    (value: { name: string; value: MENU_ITEM_PERIOD } | null) => {
      setValue('effectivePeriod', value);
    },
    [setValue]
  );

  const mappingDays = useCallback((dayName: string) => {
    switch (dayName) {
      case MENU_ITEM_DAY_LABEL.MON:
        return { value: MENU_ITEM_DAY.MON, label: MENU_ITEM_DAY_LABEL.MON };
      case MENU_ITEM_DAY_LABEL.TUE:
        return { value: MENU_ITEM_DAY.TUE, label: MENU_ITEM_DAY_LABEL.TUE };
      case MENU_ITEM_DAY_LABEL.WED:
        return { value: MENU_ITEM_DAY.WED, label: MENU_ITEM_DAY_LABEL.WED };
      case MENU_ITEM_DAY_LABEL.THU:
        return { value: MENU_ITEM_DAY.THU, label: MENU_ITEM_DAY_LABEL.THU };
      case MENU_ITEM_DAY_LABEL.FRI:
        return { value: MENU_ITEM_DAY.FRI, label: MENU_ITEM_DAY_LABEL.FRI };
      case MENU_ITEM_DAY_LABEL.SAT:
        return { value: MENU_ITEM_DAY.SAT, label: MENU_ITEM_DAY_LABEL.SAT };
      case MENU_ITEM_DAY_LABEL.SUN:
        return { value: MENU_ITEM_DAY.SUN, label: MENU_ITEM_DAY_LABEL.SUN };
      default:
        return { value: MENU_ITEM_DAY.SUN, label: MENU_ITEM_DAY_LABEL.SUN };
    }
  }, []);

  const handleCheckBox = useCallback(
    (value: boolean, key: MENU_ITEM_DAY) => {
      const list = watchValue.selectedSpecificDay;
      if (value) {
        list.push(key);
        setValue('selectedSpecificDay', list);
      } else {
        const filtered = list.filter(e => e !== key);
        setValue('selectedSpecificDay', filtered);
      }
    },
    [setValue, watchValue.selectedSpecificDay]
  );

  const handleSelectDays = useCallback(
    (value: { value: MENU_ITEM_DAY; label: MENU_ITEM_DAY_LABEL }[]) => {
      setValue('tempSelectedDay', value);
    },
    [setValue]
  );

  const handleSelectSpecificTime = useCallback(() => {
    const list = getValues('selectedSpecificTime');
    const isConflict = list.some(item =>
      watchValue.tempSelectedDay.some(
        day =>
          day.value === item.value &&
          ((watchValue.tempStartTime >= item.startTime &&
            watchValue.tempStartTime <= item.endTime) ||
            (watchValue.tempEndTime >= item.startTime &&
              watchValue.tempEndTime <= item.endTime) ||
            (watchValue.tempStartTime <= item.startTime &&
              watchValue.tempEndTime >= item.endTime))
      )
    );

    if (isConflict) {
      setError('selectedSpecificTime', {
        type: 'validate',
        message: 'The time range has been selected'
      });
    } else {
      watchValue.tempSelectedDay.forEach(e => {
        list.push({
          value: e.value,
          label: e.label,
          startTime: watchValue.tempStartTime,
          endTime: watchValue.tempEndTime
        });
      });
      list.sort(
        (a, b) =>
          daySort[a.value] - daySort[b.value] ||
          a.startTime.localeCompare(b.startTime)
      );
      setValue('tempSelectedDay', []);
      setValue('tempStartTime', '');
      setValue('tempEndTime', '');
      setValue('selectedSpecificTime', list);
      clearErrors('selectedSpecificTime');
    }
  }, [
    clearErrors,
    getValues,
    setError,
    setValue,
    watchValue.tempEndTime,
    watchValue.tempSelectedDay,
    watchValue.tempStartTime
  ]);

  const handleRemoveSpecificTime = useCallback(
    (index: number) => {
      const list = getValues('selectedSpecificTime');
      const filtered = list.filter((_, idx) => idx !== index);
      setValue('selectedSpecificTime', filtered);
    },
    [getValues, setValue]
  );

  const rangeDays = useMemo(() => {
    const startDate = new Date(watchValue.effectiveStartDate);
    const endDate = new Date(watchValue.effectiveEndDate);
    const permanentDate = new Date(watchValue.effectiveStartDate);
    permanentDate.setDate(startDate.getDate() + 7);
    const listDay = helpers.getRangeDays(
      startDate,
      watchValue.isPermanentMenu ? permanentDate : endDate
    );
    const mapped = listDay.map(e => mappingDays(e));
    mapped.sort((a, b) => daySort[a.value] - daySort[b.value]);
    return mapped;
  }, [
    mappingDays,
    watchValue.effectiveEndDate,
    watchValue.effectiveStartDate,
    watchValue.isPermanentMenu
  ]);

  useEffect(() => {
    const listSelected = getValues('selectedSpecificDay');
    setValue(
      'selectedSpecificDay',
      listSelected.filter(e => rangeDays.some(day => day.value === e))
    );
  }, [getValues, rangeDays, setValue]);

  useEffect(() => {
    const listSelected = getValues('tempSelectedDay');
    const listSpecificTime = getValues('selectedSpecificTime');
    setValue(
      'tempSelectedDay',
      listSelected.filter(e => rangeDays.some(day => day.value === e.value))
    );
    setValue(
      'selectedSpecificTime',
      listSpecificTime.filter(e => rangeDays.some(day => day.value === e.value))
    );
  }, [getValues, rangeDays, setValue]);

  const renderSpecificDay = useMemo(
    () => (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start'
        }}>
        <Typography mb={2}>Show item at</Typography>
        <FormGroup>
          {rangeDays.map(e => (
            <FormControlLabel
              key={e.value}
              label={e.label}
              control={
                <Checkbox
                  disabled={disabled}
                  checked={watchValue.selectedSpecificDay.some(
                    item => item === e.value
                  )}
                  value={e.value}
                  onChange={event =>
                    handleCheckBox(event.target.checked, e.value)
                  }
                />
              }
            />
          ))}
        </FormGroup>
      </Box>
    ),
    [disabled, handleCheckBox, rangeDays, watchValue.selectedSpecificDay]
  );

  const renderSpecificTime = useMemo(
    () => (
      <Box>
        <Typography mb={4}>Item will be shown at day</Typography>
        <Grid container spacing={6} columns={4} mb={6}>
          <Grid item xs={4} md={2}>
            <Autocomplete
              disabled={disabled}
              multiple
              value={watchValue.tempSelectedDay}
              fullWidth
              options={rangeDays}
              onChange={(_, value) => handleSelectDays(value)}
              id="days"
              getOptionLabel={option => option.label}
              isOptionEqualToValue={(option, value) =>
                option.value === value.value
              }
              renderInput={params => (
                <TextField {...params} label="Select multiple days" />
              )}
            />
          </Grid>
        </Grid>
        <Typography mb={4}>Item will be shown at time</Typography>
        <Grid container spacing={6} columns={4} mb={6}>
          <Grid item xs={2}>
            <TextField
              disabled={disabled}
              id="startTime"
              label="Start time"
              type="time"
              fullWidth
              InputLabelProps={{ shrink: true }}
              {...register('tempStartTime')}
              error={
                !isEmpty(watchValue.tempStartTime) &&
                !isEmpty(watchValue.tempEndTime) &&
                watchValue.tempStartTime > watchValue.tempEndTime
              }
              helperText={
                !isEmpty(watchValue.tempStartTime) &&
                !isEmpty(watchValue.tempEndTime) &&
                watchValue.tempStartTime > watchValue.tempEndTime
                  ? 'Start time cannot be after end time'
                  : ''
              }
            />
          </Grid>
          <Grid item xs={2}>
            <TextField
              disabled={disabled}
              id="endTime"
              label="End time"
              type="time"
              fullWidth
              InputLabelProps={{ shrink: true }}
              {...register('tempEndTime')}
              error={
                !isEmpty(watchValue.tempStartTime) &&
                !isEmpty(watchValue.tempEndTime) &&
                watchValue.tempStartTime > watchValue.tempEndTime
              }
              helperText={
                !isEmpty(watchValue.tempStartTime) &&
                !isEmpty(watchValue.tempEndTime) &&
                watchValue.tempStartTime > watchValue.tempEndTime
                  ? 'End time cannot be before start time'
                  : ''
              }
            />
          </Grid>
        </Grid>
        <Button
          sx={{ mb: 2 }}
          variant="outlined"
          disabled={
            isEmpty(watchValue.tempSelectedDay) ||
            isEmpty(watchValue.tempStartTime) ||
            isEmpty(watchValue.tempEndTime) ||
            watchValue.tempStartTime > watchValue.tempEndTime ||
            disabled
          }
          onClick={handleSelectSpecificTime}>
          Add Days and Time
        </Button>
        {errors.selectedSpecificTime?.type === 'validate' && (
          <FormHelperText error sx={{ mb: 2 }}>
            {errors.selectedSpecificTime?.message}
          </FormHelperText>
        )}
        {!isEmpty(watchValue.selectedSpecificTime) && (
          <Card sx={{ mt: 4 }}>
            <TableWrapper
              column={
                SpecificTimeColumn(
                  handleRemoveSpecificTime,
                  disabled
                ) as MRT_ColumnDef<any>[]
              }
              data={watchValue.selectedSpecificTime}
              enablePagination={false}
            />
          </Card>
        )}
      </Box>
    ),
    [
      disabled,
      errors.selectedSpecificTime?.message,
      errors.selectedSpecificTime?.type,
      handleRemoveSpecificTime,
      handleSelectDays,
      handleSelectSpecificTime,
      rangeDays,
      register,
      watchValue.selectedSpecificTime,
      watchValue.tempEndTime,
      watchValue.tempSelectedDay,
      watchValue.tempStartTime
    ]
  );

  const renderShowOn = useMemo(() => {
    if (watchValue.effectivePeriod?.value === MENU_ITEM_PERIOD.SPECIFIC_DAY) {
      return renderSpecificDay;
    } else if (
      watchValue.effectivePeriod?.value === MENU_ITEM_PERIOD.SPECIFIC_TIME
    ) {
      return renderSpecificTime;
    }

    return null;
  }, [
    renderSpecificDay,
    renderSpecificTime,
    watchValue.effectivePeriod?.value
  ]);

  const renderSection = useMemo(
    () => (
      <Card sx={{ mb: 6 }}>
        <CardHeader title="Time Availability" />
        <CardContent>
          <Box
            sx={theme => ({
              mb: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '50%',
              [theme.breakpoints.down('md')]: { width: '100%' }
            })}>
            <Typography>Set as Permanent Menu</Typography>
            <Switch
              disabled={disabled}
              checked={watchValue.isPermanentMenu}
              onChange={e => {
                setValue('isPermanentMenu', e.target.checked);
                setValue('effectiveEndDate', '');
              }}
            />
          </Box>
          <Box mb={6}>
            <Typography mb={4}>Item will be available on</Typography>
            <Grid container spacing={6} columns={4}>
              <Grid item xs={2} md={1}>
                <TextField
                  disabled={disabled}
                  id="effectiveStartDate"
                  label="Start date"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  inputProps={{
                    max: watchValue.effectiveEndDate
                  }}
                  {...register('effectiveStartDate', {
                    required: 'This is required'
                  })}
                  value={watchValue.effectiveStartDate}
                  error={!isEmpty(errors.effectiveStartDate?.message)}
                  helperText={errors.effectiveStartDate?.message}
                />
              </Grid>
              <Grid item xs={2} md={1}>
                <TextField
                  disabled={watchValue.isPermanentMenu || disabled}
                  id="effectiveEndDate"
                  label="End date"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  inputProps={{
                    min:
                      watchValue.effectiveStartDate > today
                        ? watchValue.effectiveStartDate
                        : today
                  }}
                  {...register('effectiveEndDate', {
                    required: !watchValue.isPermanentMenu && 'This is required'
                  })}
                  value={watchValue.effectiveEndDate}
                  error={
                    !isEmpty(errors.effectiveEndDate?.message) &&
                    !watchValue.isPermanentMenu
                  }
                  helperText={
                    !watchValue.isPermanentMenu
                      ? errors.effectiveEndDate?.message
                      : ''
                  }
                />
              </Grid>
            </Grid>
          </Box>
          <Box mb={6}>
            <Grid container spacing={6} columns={4}>
              <Grid item xs={4} md={1}>
                <Autocomplete
                  disabled={
                    disabled ||
                    isEmpty(watchValue.effectiveStartDate) ||
                    (isEmpty(watchValue.effectiveEndDate) &&
                      !watchValue.isPermanentMenu)
                  }
                  value={watchValue.effectivePeriod}
                  fullWidth
                  options={effectiveDateOption}
                  onChange={(_, value) => handleChangePeriod(value)}
                  id="brand"
                  getOptionLabel={option => option.name}
                  isOptionEqualToValue={(option, value) =>
                    option.value === value.value
                  }
                  renderInput={params => (
                    <TextField
                      {...params}
                      label="Show on"
                      {...register('effectivePeriodStr', {
                        required: 'This is required'
                      })}
                      error={
                        !isEmpty(errors.effectivePeriodStr?.message) &&
                        isEmpty(watchValue.effectivePeriod)
                      }
                      helperText={
                        isEmpty(watchValue.effectivePeriod) &&
                        errors.effectivePeriodStr?.message
                      }
                    />
                  )}
                />
              </Grid>
            </Grid>
          </Box>
          {renderShowOn}
        </CardContent>
      </Card>
    ),
    [
      disabled,
      errors.effectiveEndDate?.message,
      errors.effectivePeriodStr?.message,
      errors.effectiveStartDate?.message,
      handleChangePeriod,
      register,
      renderShowOn,
      setValue,
      today,
      watchValue.effectiveEndDate,
      watchValue.effectivePeriod,
      watchValue.effectiveStartDate,
      watchValue.isPermanentMenu
    ]
  );
  return renderSection;
};

export default EffectiveDateSection;
