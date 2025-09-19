'use client';
import React from 'react';
import {Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Grid} from '@mui/material';
import {LoaderButton} from '../loaderButton';

// CustomDialog Is Use To Render Popup Dailogs All Over the Project

export const CustomDialog: React.FC<{
  handleConfirm?: () => void;
  isDialogOpen: string | boolean | undefined;
  handleClose: () => void;
  cancelbuttonText?: string;
  confirmbuttonText?: string;
  title?: string;
  isConfirmSpinner?: boolean;
  dialogContent?: string | React.ReactElement;
  maxWidth?: 'sm' | 'lg';
}> = ({
  isDialogOpen,
  handleClose,
  handleConfirm,
  cancelbuttonText,
  confirmbuttonText,
  title,
  isConfirmSpinner,
  dialogContent,
  maxWidth = 'sm'
}) => {
  const ariaText = (title || '')?.replaceAll(' ', '-');
  const width: {[key: string]: string} = {
    sm: '500px',
    lg: '740px'
  };
  return (
    <Dialog
      open={!!isDialogOpen}
      onClose={handleClose}
      sx={{
        '.MuiDialog-paper': {
          width: width[maxWidth]
        },
        '.MuiDialogContent-root': {
          pt: '16px !important'
        }
      }}
      aria-labelledby={`${ariaText}-title`}
      aria-describedby={`${ariaText}-description`}
    >
      <DialogTitle id={`${ariaText}-title`} sx={{padding: '22px 24px 0 24px', fontSize: '20px'}}>
        {title}
      </DialogTitle>
      {dialogContent && (
        <DialogContent>
          <DialogContentText id={`${ariaText}-description`}>{dialogContent}</DialogContentText>
        </DialogContent>
      )}
      {(cancelbuttonText || confirmbuttonText) && (
        <DialogActions sx={{padding: '8px 20px 25px'}}>
          <Grid container spacing={2}>
            <Grid>
              {confirmbuttonText && (
                <LoaderButton buttonVariant="contained" spinner={isConfirmSpinner} fullWidth onClick={handleConfirm}>
                  {confirmbuttonText}
                </LoaderButton>
              )}
            </Grid>
            <Grid>
              {cancelbuttonText && (
                <Button variant="outlined" fullWidth onClick={handleClose}>
                  {cancelbuttonText}
                </Button>
              )}
            </Grid>
          </Grid>
        </DialogActions>
      )}
    </Dialog>
  );
};
