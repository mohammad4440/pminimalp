"use client";

import * as React from "react";
import { GridCustomOverlay, GridCustomOverlayProps } from "./GridCustomOverlay";
import Typography from "@mui/material/Typography";
import { NoResult } from "@/UI/logos/minimal";
import { useGridApiContext } from "@mui/x-data-grid";

export function GridCustomNoResultsOverlay(props: GridCustomOverlayProps) {
  const apiRef = useGridApiContext();
  const { slotProps, ...other } = props;

  return (
    <GridCustomOverlay {...other}>
      <NoResult color="standard" {...slotProps?.icon} />
      <Typography variant="h6" color="textDisabled" {...slotProps?.typography}>
        {apiRef.current.getLocaleText("noResultsOverlayLabel").split(".")[0]}
      </Typography>
    </GridCustomOverlay>
  );
}
