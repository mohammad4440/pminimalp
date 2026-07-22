"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import StepContent from "@mui/material/StepContent";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { Stack } from "@mui/material";
import { CheckCircle } from "@/UI/icons/minimal";
import { varAlpha } from "@/UI/styles/colorManipulator";
import TextMobileStepper from "./TextMobileStepper";

const steps = [
  {
    label: "Select campaign settings",
    description: `For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and geographical locations you want your ads to show on, and more.`,
  },
  {
    label: "Create an ad group",
    description:
      "An ad group contains one or more ads which target a shared set of keywords.",
  },
  {
    label: "Create an ad",
    description: `Try out different ad text to see what brings in the most customers,
              and learn how to enhance your ads using features like ad extensions.
              If you run into any problems with your ads, find out how to tell if
              they're running and how to resolve approval issues.`,
  },
];

export default function VerticalLinearStepper() {
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  return (
    <Box maxWidth={"100%"} mt={4} mb={4}>
      <Stepper
        activeStep={activeStep}
        orientation="horizontal"
        alternativeLabel
      >
        {steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabel
              optional={
                index === 1 ? (
                  <Typography variant="caption">Optional</Typography>
                ) : null
              }
            >
              {step.label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>

      <Paper
        style={{ "--Paper-shadow": "none" } as any}
        sx={(theme) => ({
          mx: 8,
          mt: 5,
          padding: 3,
          backgroundColor: varAlpha(
            theme.vars.palette.grey["500Channel"],
            "12%",
          ),
          minHeight: 120,
        })}
      >
        {steps.length === activeStep
          ? "All Steps have been finished"
          : steps[activeStep].description}
      </Paper>

      <Stack
        flexDirection={"row"}
        justifyContent={"space-between"}
        mx={8}
        mt={4}
      >
        <Button
          onClick={handleBack}
          color="standard"
          variant="text"
          disabled={activeStep <= 0}
        >
          Back
        </Button>
        <Button
          onClick={steps.length === activeStep ? handleReset : handleNext}
          color="standard"
        >
          {steps.length === activeStep ? "Finish" : "Next"}
        </Button>
      </Stack>

      <TextMobileStepper />
    </Box>
  );
}
