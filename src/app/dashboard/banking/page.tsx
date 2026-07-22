"use client";

import React from "react";
import { HandleRouteLoading } from "@/app/layout/RouteLoader";
import Grid from "@mui/material/Grid";
import { snack } from "@/UI/material/Snackbar";
import DataGridDemo from "./DataGrids/DataGridDemo";
import { Page404 } from "@/UI/logos/minimal";
import { Button, Switch } from "@mui/material";
import Label from "@/UI/material/Label";
import DatePickersDemo from "./DatePickers/DatePickersDemo";
import TextFieldsBasic from "../ecommerce/components/TextFields/TextFieldsBasic";

const BankingPage = () => {
  return (
    <HandleRouteLoading>
      <h1
        onClick={() =>
          snack.success("Event has been created", { position: "bottom-right" })
        }
      >
        Welcome to Banking Page
      </h1>

      <Grid container flexWrap={"wrap"} gap={4}>
        {/* <PopoverDemo /> */}

        {/* <DatePickersDemo /> */}
        {/* <DataGridDemo /> */}
      </Grid>
    </HandleRouteLoading>
  );
};

export default BankingPage;
