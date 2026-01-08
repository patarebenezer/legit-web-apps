import { helpers } from '@middleware/utils';
import { Box, SxProps, Theme, Typography } from '@mui/material';
import React from 'react';

type CustomButtonProps = {
  children: React.ReactNode;
  onClick: (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
  disabled?: boolean;
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';
  colorVariant?: 'main' | 'light' | 'dark' | 'contrastText';
  variant?: 'contained' | 'outlined' | 'text';
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
};

const CustomButton = (props: CustomButtonProps) => {
  const {
    children,
    onClick,
    disabled,
    color = props.disabled ? 'secondary' : 'primary',
    colorVariant = 'main',
    variant = 'text',
    startIcon,
    endIcon
  } = props;

  const getBoxStyle = (theme: Theme) => {
    const boxStyle: SxProps = {
      py: '4px',
      px: '12px',
      border: variant === 'outlined' ? 1 : 0,
      borderColor: theme.palette[color].light,
      borderRadius: '8px',
      backgroundColor:
        variant === 'contained'
          ? theme.palette[color][colorVariant]
          : 'transparent',
      display: 'inline-flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 2,
      cursor: 'pointer',
      '&:hover': {
        background:
          variant === 'contained'
            ? theme.palette[color].dark
            : helpers.setColorOpacity(theme.palette[color][colorVariant], 0.05),
        borderColor: theme.palette[color][colorVariant]
      }
    };

    if (disabled) {
      boxStyle['&:hover'] = {};
      boxStyle.opacity = 0.25;
      boxStyle.cursor = 'default';
    }

    return boxStyle;
  };

  const getTextStyle = (theme: Theme) => {
    const textStyle: SxProps = {
      color:
        variant === 'contained' ? '#FFF' : theme.palette[color][colorVariant],
      whiteSpace: 'nowrap'
    };

    return textStyle;
  };

  return (
    <Box sx={getBoxStyle} onClick={disabled ? undefined : onClick}>
      {startIcon}
      <Typography variant="button" sx={getTextStyle}>
        {children}
      </Typography>
      {endIcon}
    </Box>
  );
};

export default CustomButton;
