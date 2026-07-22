"use client";

import { HandleRouteLoading } from "@/app/layout/RouteLoader";
import Grid from "@mui/material/Grid";

import AlignItemsList from "./components/Lists/AlignItemsList";
import SimpleList from "./components/Lists/SimpleList";
import NestedListItem from "./components/Lists/NestedListItem";
import ControlsList from "./components/Lists/ControlsList";
import SwitchListSecondary from "./components/Lists/SwitchListSecondary";
import SimpleDialogDemo from "./components/Dialogs/SimpleDialogDemo";
import AlertDialog from "./components/Dialogs/AlertDialog";
import FormDialog from "./components/Dialogs/FormDialog";
import TransitionAlertDialogSlide from "./components/Dialogs/TransitionAlertDialogSlide";
import FullScreenDialog from "./components/Dialogs/FullScreenDialog";
import MaxWidthDialog from "./components/Dialogs/MaxWidthDialog";
import CustomizedDialog from "./components/Dialogs/CustomizedDialog";
import SwipeableTemporaryDrawer from "./components/Drawers/SwipeableTemporaryDrawer";
import Stack from "@mui/material/Stack";
import SwitchBasic from "./components/Switchs/SwitchBasic";
import SwitchColors from "./components/Switchs/SwitchColors";
import AccountMenu from "./components/Menus/AccountMenu";
import CustomizedMenus from "./components/Menus/CustomizedMenus";
import FadeMenu from "./components/Menus/FadeMenu";
import LongMenu from "./components/Menus/LongMenu";
import BasicPagination from "./components/Paginations/BasicPagination";
import PaginationRounded from "./components/Paginations/PaginationRounded";
import PaginationSize from "./components/Paginations/PaginationSize";
import TablePaginationDemo from "./components/Paginations/TablePaginationDemo";
import PopoverDemo from "./components/PopoverDemo";
import AccordionUsage from "./components/Accordions/AccordionSimple";
import AccordionStandalone from "./components/Accordions/AccordionStandalone";
import CircularProgresses from "./components/Progress/CircularProgresses";
import LinearProgresses from "./components/Progress/LinearProgresses";
import RadioButtonsBasic from "./components/RadioButtons/RadioButtonsBasic";
import RadioButtonsSizes from "./components/RadioButtons/RadioButtonsSizes";
import RadioButtonsPlaceMent from "./components/RadioButtons/RadioButtonsPlaceMent";
import RadioButtonsColors from "./components/RadioButtons/RadioButtonsColors";
import RatingBasic from "./components/Ratings/RatingBasic";
import RadioGroupRating from "./components/Ratings/RadioGroupRating";
import SliderBasic from "./components/Sliders/SliderBasic";
import TooltipBasic from "./components/Tooltip/TooltipBasic";
import LinkBasic from "./components/Links/LinkBasic";
import FormHelperText from "@mui/material/FormHelperText";
import VerticalLinearStepper from "./components/Steppers/VerticalLinearStepper";
import CustomizedSteppers from "./components/Steppers/CustomizedSteppers";
import ColorTabs from "./components/Tabs/ColorTabs";
import FloatingActionButtonZoom from "./components/Tabs/FloatingActionButtonZoom";
import IconLabelTabs from "./components/Tabs/IconLabelTabs";
import ScrollableTabsButtonAuto from "./components/Tabs/ScrollableTabsButtonAuto";
import CustomTabs from "./components/Tabs/CustomTabs";
import VerticalTabs from "./components/Tabs/VerticalTabs";
import TextFieldsBasic from "./components/TextFields/TextFieldsBasic";
import TextFieldsAdroments from "./components/TextFields/TextFieldsAdroments";
import TextFieldsHelperText from "./components/TextFields/TextFieldsHelperText";
import TextFieldsColors from "./components/TextFields/TextFieldsColors";
import TextFieldsMultiLine from "./components/TextFields/TextFieldsMultiLine";
import PositionedTimeline from "./components/Timlines/PositionedTimeline";
import OppositeContentTimeline from "./components/Timlines/OppositeContentTimeline";
import CustomizedTimeline from "./components/Timlines/CustomizedTimeline";
import SelectAllTransferList from "./components/Lists/SelectAllTransferList";

const EcommercePage = () => {
  return (
    <HandleRouteLoading>
      <Stack gap={4} padding={2}>
        <AccordionUsage />
        <AccordionStandalone />
      </Stack>

      <SimpleList />
      <NestedListItem />
      <AlignItemsList />
      <ControlsList />
      <SwitchListSecondary />
      <SelectAllTransferList />

      <Stack flexDirection="column" gap={2}>
        <SimpleDialogDemo />
        <AlertDialog />
        <TransitionAlertDialogSlide />
        <FormDialog />
        <FullScreenDialog />
        <MaxWidthDialog />
        <CustomizedDialog />

        <SwipeableTemporaryDrawer />
      </Stack>

      <Stack gap={2}>
        <SwitchBasic />
        <SwitchColors />
      </Stack>

      <Stack gap={2}>
        <AccountMenu />
        <CustomizedMenus />
        <FadeMenu />
        <LongMenu />
      </Stack>

      <Stack gap={10} width="100%" sx={{ alignItmes: "center" }}>
        <BasicPagination />
        <PaginationRounded />
        <PaginationSize />
        <TablePaginationDemo />
      </Stack>

      <PopoverDemo />

      <Grid container>
        <CircularProgresses />
        <LinearProgresses />
      </Grid>

      <Stack gap={2}>
        <RadioButtonsBasic />
        <RadioButtonsSizes />
        <RadioButtonsPlaceMent />
        <RadioButtonsColors />
      </Stack>

      <Stack gap={2}>
        <RatingBasic />
        <RadioGroupRating />
      </Stack>

      <Grid container flexDirection={"column"} gap={2}>
        <Stack gap={2}>
          <SliderBasic />
        </Stack>

        <Stack gap={2}>
          <TooltipBasic />
        </Stack>

        <Stack gap={2}>
          <LinkBasic />
        </Stack>

        <FormHelperText color="red">Welcome </FormHelperText>

        <Stack gap={2} width={"100%"}>
          <VerticalLinearStepper />
          <CustomizedSteppers />
        </Stack>

        <Stack width="100%" gap={8}>
          <ColorTabs />
          <FloatingActionButtonZoom />
          <IconLabelTabs />
          <ScrollableTabsButtonAuto />

          <CustomTabs />
          <VerticalTabs />
        </Stack>

        <Grid size={12} container mt={6}>
          <TextFieldsBasic />
          <TextFieldsAdroments />
          <TextFieldsHelperText />
          <TextFieldsColors />
          <TextFieldsMultiLine />
        </Grid>

        <Grid size={12} container mt={6}>
          <PositionedTimeline />
          <OppositeContentTimeline />
          <CustomizedTimeline />
        </Grid>
      </Grid>
    </HandleRouteLoading>
  );
};

export default EcommercePage;
