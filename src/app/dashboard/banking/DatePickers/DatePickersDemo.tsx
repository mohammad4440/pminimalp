"use client";

import * as React from "react";
import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { CalendarDateDuoTone } from "@/UI/icons/minimal";
import { MobileDatePicker } from "@mui/x-date-pickers/MobileDatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { StaticTimePicker } from "@mui/x-date-pickers/StaticTimePicker";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { StaticDateTimePicker } from "@mui/x-date-pickers/StaticDateTimePicker";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { StaticDatePicker } from "@mui/x-date-pickers/StaticDatePicker";
import { MobileDateTimePicker } from "@mui/x-date-pickers/MobileDateTimePicker";
import { DesktopDateTimePicker } from "@mui/x-date-pickers/DesktopDateTimePicker";
import Grid from "@mui/material/Grid";
import { DesktopTimePicker } from "@mui/x-date-pickers/DesktopTimePicker";
import { MobileTimePicker } from "@mui/x-date-pickers/MobileTimePicker";
import { TimeField } from "@mui/x-date-pickers/TimeField";
import { DateField } from "@mui/x-date-pickers/DateField";
import { Paper } from "@mui/material";

const DatePickersDemo = () => {
  const gridSize = { xs: 12, md: 6, lg: 3 };
  const defaultValue = dayjs("2026-05-25 02:14:AM");
  const slotProps = { textField: { fullWidth: true } };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Grid container size={12} spacing={2}>
        <Grid size={gridSize}>
          <DatePicker
            label="Date picker"
            defaultValue={defaultValue}
            slotProps={slotProps}
          />
        </Grid>

        <Grid size={gridSize}>
          <DesktopDatePicker
            label="Desktop Date Picker"
            defaultValue={defaultValue}
            slotProps={slotProps}
          />
        </Grid>

        <Grid size={gridSize}>
          <MobileDatePicker
            label="Mobile Date picker"
            defaultValue={defaultValue}
            slotProps={slotProps}
          />
        </Grid>

        <Grid size={gridSize}>
          <DateField
            label="Date Field"
            defaultValue={defaultValue}
            slotProps={slotProps}
          />
        </Grid>

        <Grid size={gridSize}>
          <DateTimePicker
            label="Date Time Picker"
            defaultValue={defaultValue}
            slotProps={slotProps}
          />
        </Grid>

        <Grid size={gridSize}>
          <MobileDateTimePicker
            label="Mobile Date Time Picker"
            defaultValue={defaultValue}
            slotProps={slotProps}
          />
        </Grid>

        <Grid size={gridSize}>
          <DesktopDateTimePicker
            label="Desktop Date Time Picker"
            defaultValue={defaultValue}
            slotProps={slotProps}
          />
        </Grid>

        <Grid size={gridSize}>
          <DatePicker
            label="Year, month and day"
            defaultValue={defaultValue}
            views={["year", "month", "day"]}
            slotProps={slotProps}
          />
        </Grid>

        <Grid size={gridSize}>
          <DateTimePicker
            label="Disabled"
            defaultValue={defaultValue}
            slotProps={slotProps}
            disabled
          />
        </Grid>

        <Grid size={gridSize}>
          <DateTimePicker
            label="Error"
            defaultValue={defaultValue}
            slotProps={{ textField: { ...slotProps.textField, error: true } }}
          />
        </Grid>
      </Grid>

      <Paper variant="outlined" sx={{ overflow: "hidden" }}>
        <StaticDatePicker defaultValue={defaultValue} />
      </Paper>

      <Paper variant="outlined" sx={{ overflow: "hidden" }}>
        <StaticDatePicker defaultValue={defaultValue} orientation="landscape" />
      </Paper>

      <Grid container mt={4} spacing={4} size={12}>
        <Grid size={gridSize}>
          <TimePicker
            label="Time Picker"
            defaultValue={defaultValue}
            slotProps={slotProps}
          />
        </Grid>

        <Grid size={gridSize}>
          <DesktopTimePicker
            label="Desktop Time Picker"
            defaultValue={defaultValue}
            slotProps={slotProps}
          />
        </Grid>

        <Grid size={gridSize}>
          <MobileTimePicker
            label="Mobile Time Picker"
            defaultValue={defaultValue}
            slotProps={slotProps}
          />
        </Grid>

        <Grid size={gridSize}>
          <TimeField
            label="Time Field"
            defaultValue={defaultValue}
            slotProps={slotProps}
          />
        </Grid>

        <Grid size={gridSize}>
          <TimePicker
            label="Hours, minutes and seconds"
            views={["hours", "minutes", "seconds"]}
            defaultValue={defaultValue}
            slotProps={slotProps}
          />
        </Grid>
      </Grid>

      <Paper variant="outlined" sx={{ overflow: "hidden" }}>
        <StaticTimePicker defaultValue={defaultValue} />
      </Paper>

      <Paper variant="outlined" sx={{ overflow: "hidden" }}>
        <StaticTimePicker defaultValue={defaultValue} orientation="landscape" />
      </Paper>

      <Paper variant="outlined" sx={{ overflow: "hidden" }}>
        <StaticDateTimePicker defaultValue={defaultValue} />
      </Paper>

      <Paper variant="outlined" sx={{ overflow: "hidden" }}>
        <StaticDateTimePicker
          defaultValue={defaultValue}
          orientation="landscape"
        />
      </Paper>
    </LocalizationProvider>
  );
};

export default DatePickersDemo;
