"use client";

import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { useDemoData } from "@mui/x-data-grid-generator";
import Paper from "@mui/material/Paper";
import { GridCustomToolbar } from "@/UI/styles/muiXCustomizations";
import { Pagination } from "@mui/material";
import { DataGridPremium } from "@mui/x-data-grid-premium";
// import { GridCustomToolbar } from "@/UI/styles/muiXCustomizations";

export default function DataGridDemo() {
  const { data, loading } = useDemoData({
    dataSet: "Commodity",
    rowLength: 20,
    editable: true,
  });

  return (
    <Paper variant="outlined" sx={{ height: 640, width: "100%" }}>
      <DataGrid
        {...data}
        checkboxSelection
        disableRowSelectionOnClick
        showToolbar
        pagination
        density="compact"
        slots={{ toolbar: GridCustomToolbar }}
      />
    </Paper>
  );
}
