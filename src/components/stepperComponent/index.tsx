'use client';

import React, {useState} from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';

import { ImpactedDialogContainer } from './ImpactedDialogContainer';
import { LoaderButton } from '../loaderButton';

//  HorizontalLinearStepper Is Use To Render The Stepper Form With The Property Name (step)
//  step Contains The Label(label), Step Number(stepNumber), Component Which Will Be Render On That step (component)
//  Disable The Procced Button(isProceedDisable), Method Which We Can Run On The Individual Step Procced (handleOnNext)
//  Method Which We Can Run On The Individual Step Back (handleOnBack)

interface Step {
  label: string;
  stepNumber: number;
  component: React.ReactElement;
  isProceedDisable?: boolean;
  isConfirmationRequired?: boolean;
  handleOnNext?: () => void;
  handleOnBack?: () => void;
  nextButtonText?: string;
}

export const HorizontalLinearStepper: React.FC<{
  steps: Step[];
  isProceedDisable?: boolean;
  handleFinish?: () => void;
  isFinishButtonVisible?: boolean;
  isLoading?: boolean;
}> = ({steps, handleFinish, isFinishButtonVisible, isLoading}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);

  const handleNext = (handleOnNext?: () => void) => {
    if (handleOnNext) handleOnNext();
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = (handleOnBack?: () => void) => {
    if (handleOnBack) handleOnBack();
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  return (
    <Box sx={{width: '100%'}}>
      <Stepper
        activeStep={activeStep}
        sx={{
          mb: 3,
          '.MuiStepLabel-labelContainer': {px: 1},
          '.MuiStepLabel-iconContainer': {p: 0},
          '.MuiStepIcon-text': {fontSize: '15px'}
        }}
      >
        {steps.map((step) => {
          return (
            <Step key={step?.label} sx={{p: 0}}>
              <StepLabel>{step?.label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {steps?.map((s, index) => {
        if (s?.stepNumber === activeStep) {
          return (
            <React.Fragment key={`${index}`}>
              <ImpactedDialogContainer
                setOpenDialog={setOpenDialog}
                isDialogOpen={openDialog}
                key={`${index}`}
                onCancel={() => {
                  handleBack(s?.handleOnBack);
                }}
                onSubmit={() => {
                  handleNext(s?.handleOnNext);
                  setOpenDialog(false);
                }}
              />
              <Box>
                <Box>{s?.component || 'No Component'}</Box>
              </Box>
              <Box sx={{display: 'flex', flexDirection: 'row', pt: 2}}>
                <Button
                  variant="contained"
                  disabled={activeStep === 0}
                  onClick={() => handleBack(s?.handleOnBack)}
                  sx={{mr: 1, minWidth: '115px'}}
                >
                  Back
                </Button>
                <Box sx={{flex: '1 1 auto'}} />
                {(isFinishButtonVisible || activeStep !== steps.length - 1) && (
                  <LoaderButton
                    buttonVariant="contained"
                    onClick={() => {
                      if (s?.isConfirmationRequired) {
                        setOpenDialog(true);
                      } else {
                        activeStep === steps.length - 1 ? handleFinish?.() : handleNext(s?.handleOnNext);
                      }
                    }}
                    disabled={s?.isProceedDisable}
                    // sx={{minWidth: '115px'}}
                    spinner={isLoading}
                  >
                    {s?.nextButtonText ? s?.nextButtonText : activeStep === steps.length - 1 ? 'Save' : 'Next'}
                  </LoaderButton>
                )}
              </Box>
            </React.Fragment>
          );
        }
      })}
    </Box>
  );
};
