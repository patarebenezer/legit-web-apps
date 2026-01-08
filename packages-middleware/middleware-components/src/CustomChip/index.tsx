import { Chip } from '@mui/material';
import React from 'react';

type CustomChipProps = {
  label: string;
  customColor?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info',
  onDelete?: () => void;
};

type ColorsProps = {
  color?: string;
  backgroundColor?: string;
};

const CustomChip = (props: CustomChipProps) => {
  const { label, customColor, onDelete } = props;

  let colors: ColorsProps = {};

  switch (customColor) {
  case 'primary':
    colors = { color: '#666CFF', backgroundColor: '#ECEDFF' };
    break;
  case 'secondary':
    colors = { color: '#616376', backgroundColor: '#F0EFF0' };
    break;
  case 'success':
    colors = { color: '#6AD125', backgroundColor: '#EEFBE5' };
    break;
  case 'error':
    colors = { color: '#FF4D49', backgroundColor: '#FFE9E9' };
    break;
  case 'warning':
    colors = { color: '#EDA925', backgroundColor: '#FFF6E5' };
    break;
  case 'info':
    colors = { color: '#26C6F9', backgroundColor: '#E5F8FE' };
    break;
  default:
    colors = {};
  }

  return (
    <Chip label={label} sx={{ ...colors }} onDelete={onDelete} color={customColor} variant='outlined' />
  );
};

export default CustomChip;