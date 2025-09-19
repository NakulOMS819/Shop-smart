'use client';

import React, {useState} from 'react';
import {Box, TextField, Typography} from '@mui/material';
import { CustomDialog } from '../customDialog';

// ImpactedDialogContainer Is Use To Render The Confimation Dailog

export const ImpactedDialogContainer: React.FC<{
  setOpenDialog: React.Dispatch<React.SetStateAction<boolean>>;
  isDialogOpen?: boolean;
  onSubmit?: () => void;
  onCancel?: () => void;
}> = ({isDialogOpen, setOpenDialog, onSubmit, onCancel}) => {
  const [textVal, setTextVal] = useState('');
  const [errorText, setErrorText] = useState<string | undefined>();

  const onClose = () => {
    setTextVal('');
    setErrorText(undefined);
    setOpenDialog(false);
    onCancel && onCancel();
  };

  const handleSubmit = () => {
    if (textVal === 'Confirm' && onSubmit) {
      onSubmit();
    } else {
      setErrorText('Please enter Confirm to continue.');
    }
  };

  return (
    <>
      <CustomDialog
        handleConfirm={handleSubmit}
        isDialogOpen={isDialogOpen}
        handleClose={onClose}
        cancelbuttonText="Cancel"
        confirmbuttonText="Confirm"
        title="Confirmation"
        dialogContent={
          <>
            {errorText && (
              <Typography variant="body1" color="error" mb={1}>
                {errorText}
              </Typography>
            )}
            <Typography variant="body1">
              Are you sure you want to continue with these changes? If yes then please type &#34;Confirm&#34; in below
              field.
            </Typography>
            <Box
              mt={2}
              sx={{
                '.MuiFormControl-root': {
                  width: '100%',
                  '.MuiInputBase-input': {
                    padding: '10px 14px !important'
                  }
                }
              }}
            >
              <TextField
                id="outlined-basic"
                onChange={(e) => {
                  setErrorText(undefined);
                  setTextVal(e?.target?.value);
                }}
                error={!!errorText}
                variant="outlined"
              />
            </Box>
          </>
        }
      />
    </>
  );
};
