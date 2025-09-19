/*
 * Copyright (c) 2024 Omnie solutions Pvt Ltd
 *
 * Author: Omnie solutions Pvt Ltd
 *
 * ---------- --- ----------------------------------------------------------
 */

import React from 'react';
import {Box, Button, CircularProgress, SxProps} from '@mui/material';
import {Theme} from '@emotion/react';
import { ThemeColors } from './colors';

// LoaderButton Is Use To Render Button Component With A Loading Spinner On The Basis Of IsLoading
export interface LoaderButtonProps {
  spinner?: boolean;
  onClick?: () => void;
  circularSize?: string | number;
  circularStyle?: React.CSSProperties;
  buttonType?: 'button' | 'reset' | 'submit';
  buttonVariant?: 'text' | 'contained' | 'outlined';
  buttonColor?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
  fullWidth?: boolean;
  buttonSX?: SxProps<Theme>;
  children?: React.ReactNode;
  buttonId?: string;
  className?: string;
  disabled?: boolean;
}

export const LoaderButton: React.FC<LoaderButtonProps> = ({
  spinner = false,
  onClick,
  circularSize = '1rem',
  circularStyle = {color: ThemeColors.white, marginLeft: '8px'},
  buttonType = 'submit',
  buttonVariant = 'contained',
  buttonColor = 'primary',
  fullWidth = true,
  buttonSX,
  children,
  buttonId,
  className,
  disabled
}) => {
  return (
    <Box>
      <Button
        id={buttonId}
        onClick={onClick}
        sx={buttonSX}
        type={buttonType}
        variant={buttonVariant}
        color={buttonColor}
        fullWidth={fullWidth}
        className={className}
        disabled={disabled}
      >
        {children}
        {spinner && <CircularProgress size={circularSize} style={circularStyle} />}
      </Button>
    </Box>
  );
};
