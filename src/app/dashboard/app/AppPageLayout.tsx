"use client";

import * as React from "react";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import Fab from "@mui/material/Fab";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import { CreateNewFolderRounded } from "@mui/icons-material";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { TbBrandWindowsFilled } from "react-icons/tb";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import { componentColors, componentVariants } from "@/UI/styles/theme";
import Badge from "@mui/material/Badge";
import Grid from "@mui/material/Grid";
import capitalize from "@/UI/utils/capitalize";
import Label from "@/UI/material/Label";
import {
  CheckMark,
  FormatAlignCenterRounded,
  FormatAlignJustifyRounded,
  FormatAlignLeftRounded,
  FormatAlignRightRounded,
  LetterOutlined,
  ViewListRounded,
  ViewModuleRounded,
  ViewQuiltRounded,
} from "@/UI/icons/minimal";
import { alertVariants } from "@/UI/styles/customizations";

const AppPageLayout = () => {
  return (
    <>
      <Grid container size={12}>
        {componentVariants.map((variant, i) => (
          <Stack
            key={i}
            gap={2}
            width={"100%"}
            my={4}
            flexDirection="row"
            flexWrap={"wrap"}
          >
            {componentColors.map((color, i) => (
              <Label color={color} key={i} variant={variant}>
                {capitalize(color)}
              </Label>
            ))}
          </Stack>
        ))}

        <Stack
          flexDirection="row"
          gap={2}
          mt={10}
          alignItems={"center"}
          width="100%"
          mx={5}
        >
          <Chip
            color="info"
            avatar={<Avatar color={"info"}>M</Avatar>}
            label="Normal"
            size="medium"
          />
          <Chip
            color="info"
            avatar={<Avatar color={"info"}>M</Avatar>}
            label="small"
            size="small"
          />
        </Stack>

        {componentVariants.map((variant, i) => {
          const mainVariant = variant === "filled" ? "filled" : variant;

          return (
            <Stack flexDirection="row" gap={2} mx={5} key={i}>
              <Stack
                flexDirection={"column"}
                flexWrap="wrap"
                alignItems={"center"}
                gap={2}
                my={10}
              >
                {componentColors.map((color, i) => (
                  <Chip
                    key={i}
                    avatar={<Avatar color={color}>M</Avatar>}
                    label={"Clickable"}
                    color={color}
                    clickable
                    variant={mainVariant}
                  />
                ))}

                <Chip
                  avatar={<Avatar>M</Avatar>}
                  label={"Clickable"}
                  color={"error"}
                  clickable
                  disabled
                  variant={mainVariant}
                />
              </Stack>

              <Stack
                flexDirection={"column"}
                flexWrap="wrap"
                alignItems={"center"}
                gap={2}
                my={10}
              >
                {componentColors.map((color, i) => (
                  <Chip
                    key={i}
                    avatar={<Avatar color={color}>M</Avatar>}
                    label={"Deletable"}
                    color={color}
                    variant={mainVariant}
                    onDelete={() => null}
                  />
                ))}

                <Chip
                  avatar={<Avatar>M</Avatar>}
                  label={"Clickable"}
                  color={"error"}
                  clickable
                  disabled
                  variant={mainVariant}
                  onDelete={() => null}
                />
              </Stack>
            </Stack>
          );
        })}

        <Stack
          justifyContent={"center"}
          flexDirection={"row"}
          alignItems={"center"}
          flexWrap={"wrap"}
          gap={2}
          margin={10}
          width={"100%"}
        >
          <Checkbox color="primaryMain" />
          <Checkbox defaultChecked color="primaryMain" />
          <Checkbox defaultChecked indeterminate color="primaryMain" />

          <Checkbox disabled />
          <Checkbox defaultChecked disabled color="primaryMain" />
          <Checkbox defaultChecked indeterminate disabled />
        </Stack>

        <Stack
          justifyContent={"center"}
          flexDirection={"row"}
          alignItems={"center"}
          flexWrap={"wrap"}
          gap={2}
          width={"100%"}
        >
          <FormGroup color="default" sx={{ flexDirection: "row" }}>
            <FormControlLabel
              labelPlacement="top"
              control={<Checkbox color="primaryMain" />}
              label="Top"
            />
            <FormControlLabel
              labelPlacement="start"
              control={<Checkbox color="primaryMain" />}
              label="Start"
            />
            <FormControlLabel
              labelPlacement="bottom"
              control={<Checkbox color="primaryMain" />}
              label="Bottom"
            />
            <FormControlLabel
              labelPlacement="end"
              control={<Checkbox color="primaryMain" />}
              label="End"
            />
          </FormGroup>
        </Stack>

        <Stack
          justifyContent={"center"}
          flexDirection={"row"}
          alignItems={"center"}
          flexWrap={"wrap"}
          gap={2}
          margin={10}
        >
          <FormGroup color="default">
            <FormControlLabel
              control={
                <Checkbox defaultChecked color="primaryMain" size="small" />
              }
              label="Small"
            />
            <FormControlLabel
              control={
                <Checkbox defaultChecked color="primaryMain" size="medium" />
              }
              label="Medium"
            />
            <FormControlLabel
              control={
                <Checkbox defaultChecked color="primaryMain" size="large" />
              }
              label="Large"
            />
          </FormGroup>
        </Stack>

        <Stack
          justifyContent={"center"}
          flexDirection={"row"}
          alignItems={"center"}
          flexWrap={"wrap"}
          gap={2}
          margin={10}
        >
          <FormGroup color="default">
            {componentColors.map((color, i) => (
              <FormControlLabel
                key={i}
                control={<Checkbox color={color} defaultChecked />}
                label={capitalize(color)}
              />
            ))}
            <FormControlLabel
              control={<Checkbox color="error" defaultChecked />}
              label="Disabled"
              disabled
            />
          </FormGroup>

          <FormGroup color="default">
            {componentColors.map((color, i) => (
              <FormControlLabel
                key={i}
                control={
                  <Checkbox color={color} defaultChecked indeterminate />
                }
                label={capitalize(color)}
              />
            ))}
            <FormControlLabel
              control={<Checkbox color="error" defaultChecked indeterminate />}
              label="Disabled"
              disabled
            />
          </FormGroup>
        </Stack>

        <Stack
          justifyContent={"center"}
          flexDirection={"row"}
          alignItems={"center"}
          flexWrap={"wrap"}
          gap={2}
          margin={10}
        >
          <ToggleButtonGroup value={["align-left"]} size="large">
            <ToggleButton value={"align-left"}>
              <FormatAlignLeftRounded />
            </ToggleButton>

            <ToggleButton value={"align-center"}>
              <FormatAlignCenterRounded />
            </ToggleButton>

            <ToggleButton value={"align-right"}>
              <FormatAlignRightRounded />
            </ToggleButton>

            <ToggleButton value="align-justify" disabled>
              <FormatAlignJustifyRounded />
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>

        <Stack
          justifyContent={"center"}
          flexDirection={"row"}
          alignItems={"center"}
          flexWrap={"wrap"}
          gap={2}
          margin={10}
        >
          {componentColors.map((color, i) => (
            <ToggleButton
              key={i}
              value="check"
              size="medium"
              selected
              color={color}
            >
              <CheckMark />
            </ToggleButton>
          ))}
        </Stack>

        <Stack
          justifyContent={"center"}
          flexDirection={"row"}
          alignItems={"center"}
          flexWrap={"wrap"}
          gap={2}
          margin={10}
        >
          <ToggleButton value="check" size="small" selected color="error">
            <CheckMark />
          </ToggleButton>
          <ToggleButton value="check" size="medium" selected color="error">
            <CheckMark />
          </ToggleButton>
          <ToggleButton value="check" size="medium" color="error">
            <CheckMark />
          </ToggleButton>
          <ToggleButton value="check" size="large" selected color="error">
            <CheckMark />
          </ToggleButton>

          <ToggleButton
            value="check"
            size="large"
            selected
            color="primary"
            disabled
          >
            <CheckMark />
          </ToggleButton>
        </Stack>

        <Stack
          justifyContent={"center"}
          flexDirection={"row"}
          alignItems={"center"}
          flexWrap={"wrap"}
          gap={2}
          margin={10}
          width={"800px"}
        >
          {componentColors.map((color, i) => (
            <ToggleButtonGroup
              value={["alignLeft"]}
              size="large"
              color={color}
              key={i}
            >
              <ToggleButton value="alignLeft">
                <ViewListRounded />
              </ToggleButton>
              <ToggleButton value="alignCenter">
                <ViewModuleRounded />
              </ToggleButton>
              <ToggleButton value="alignRight">
                <ViewQuiltRounded />
              </ToggleButton>
              <ToggleButton value={"alignJustify"} disabled>
                <TbBrandWindowsFilled />
              </ToggleButton>
            </ToggleButtonGroup>
          ))}
        </Stack>

        {componentVariants.map((variant, i) => (
          <Stack
            justifyContent={"center"}
            flexDirection={"row"}
            flexWrap="wrap"
            alignItems={"center"}
            gap={2}
            mx={10}
            my={2}
            key={i}
          >
            {componentColors.map((color, i) => (
              <ButtonGroup
                variant={variant}
                color={color}
                orientation="horizontal"
                key={i}
              >
                <Button>One</Button>
                <Button>Two</Button>
                <Button>Three</Button>
                <Button>Four</Button>
              </ButtonGroup>
            ))}
          </Stack>
        ))}

        {componentVariants.map((variant, i) => (
          <Stack
            justifyContent={"center"}
            flexDirection={"row"}
            alignItems={"center"}
            flexWrap={"wrap"}
            gap={2}
            mx={10}
            my={2}
            key={i}
          >
            {componentColors.map((color, i) => (
              <Fab key={i} color={color} data-variant={variant}>
                <LetterOutlined />
              </Fab>
            ))}
            <Fab color="error" disabled data-variant={variant}>
              <LetterOutlined />
            </Fab>
          </Stack>
        ))}

        {componentVariants.map((variant, i) => (
          <Stack
            justifyContent={"center"}
            flexDirection={"row"}
            flexWrap={"wrap"}
            alignItems={"center"}
            gap={2}
            mx={10}
            my={5}
            key={i}
          >
            {componentColors.map((color, i) => (
              <Fab
                key={i}
                color={color}
                data-variant={variant}
                variant="extended"
              >
                <LetterOutlined />
                {capitalize(color)}
              </Fab>
            ))}
            <Fab
              color="error"
              disabled
              data-variant={variant}
              variant="extended"
            >
              <LetterOutlined />
              Disabled
            </Fab>
          </Stack>
        ))}

        {componentVariants.map((variant, i) => (
          <Stack
            justifyContent={"center"}
            flexDirection={"row"}
            flexWrap={"wrap"}
            alignItems={"center"}
            gap={3}
            key={i}
            mt={2}
            width={"100%"}
          >
            <Fab color="info" data-variant={variant} size="small">
              <LetterOutlined />
            </Fab>
            <Fab color="info" data-variant={variant} size="medium">
              <LetterOutlined />
            </Fab>
            <Fab color="info" data-variant={variant} size="large">
              <LetterOutlined />
            </Fab>
            <Fab
              color="info"
              data-variant={variant}
              variant="extended"
              size="small"
            >
              <LetterOutlined /> Small
            </Fab>
            <Fab
              color="info"
              data-variant={variant}
              variant="extended"
              size="medium"
            >
              <LetterOutlined /> Medium
            </Fab>
            <Fab
              color="info"
              data-variant={variant}
              variant="extended"
              size="large"
            >
              <LetterOutlined /> Large
            </Fab>
          </Stack>
        ))}

        <Stack
          justifyContent={"center"}
          flexDirection={"row"}
          alignItems={"center"}
          flexWrap={"wrap"}
          gap={2}
          margin={10}
        >
          {componentColors.map((color, i) => (
            <IconButton color={color} key={i}>
              <LetterOutlined />
            </IconButton>
          ))}
          <IconButton color="error" disabled>
            <LetterOutlined />
          </IconButton>
        </Stack>

        <Stack
          justifyContent={"center"}
          flexDirection={"row"}
          alignItems={"center"}
          flexWrap={"wrap"}
          gap={2}
          margin={10}
        >
          <IconButton color="info" size="small">
            <LetterOutlined />
          </IconButton>
          <IconButton color="info" size="medium">
            <LetterOutlined />
          </IconButton>
          <IconButton color="info" size="large">
            <LetterOutlined />
          </IconButton>
        </Stack>

        {componentVariants.map((variant, i) => (
          <Stack flexDirection={"row"} gap={2} mx={10}>
            <Stack
              justifyContent={"center"}
              flexDirection={"row"}
              alignItems={"center"}
              flexWrap={"wrap"}
              gap={2}
              my={5}
            >
              {componentColors.map((color, i) => (
                <Button variant={variant} color={color} key={i}>
                  {capitalize(color)}
                </Button>
              ))}
              <Button variant={variant} color="error" disabled>
                Disabled
              </Button>
              <Button
                variant={variant}
                component="a"
                color="standard"
                href="https://www.google.com"
              >
                Link
              </Button>
            </Stack>

            <Stack
              justifyContent={"center"}
              flexDirection={"row"}
              alignItems={"center"}
              flexWrap={"wrap"}
              gap={2}
            >
              <Button variant={variant} color="info" size="small">
                Small
              </Button>
              <Button variant={variant} color="info" size="medium">
                Medium
              </Button>
              <Button variant={variant} color="info" size="large">
                Large
              </Button>
            </Stack>

            <Stack
              justifyContent={"center"}
              flexDirection={"row"}
              alignItems={"center"}
              flexWrap={"wrap"}
              gap={2}
            >
              <Button
                variant={variant}
                color="error"
                startIcon={<LetterOutlined />}
              >
                Icon left
              </Button>
              <Button
                variant={variant}
                color="error"
                endIcon={<LetterOutlined />}
              >
                Icon right
              </Button>
            </Stack>

            <Stack
              justifyContent={"center"}
              flexDirection={"row"}
              flexWrap={"wrap"}
              alignItems={"center"}
              gap={2}
            >
              <Button variant={variant} color="info" loading>
                Small
              </Button>
              <Button
                variant={variant}
                color="info"
                size="small"
                loading
                loadingPosition="start"
              >
                Small
              </Button>
              <Button
                variant={variant}
                color="info"
                size="medium"
                loading
                loadingPosition="start"
              >
                Medium
              </Button>
              <Button
                variant={variant}
                color="info"
                size="large"
                loading={true}
                loadingPosition="end"
              >
                Large
              </Button>
            </Stack>
          </Stack>
        ))}

        <Stack
          gap={4}
          margin={10}
          width={"100%"}
          flexDirection="row"
          flexWrap={"wrap"}
        >
          {componentColors.map((color, i) => (
            <Badge color={color} key={i} badgeContent={4}>
              <LetterOutlined />
            </Badge>
          ))}
        </Stack>

        <Stack
          gap={4}
          margin={10}
          width={"100%"}
          flexDirection="row"
          flexWrap={"wrap"}
        >
          {componentColors.map((color, i) => (
            <Badge color={color} key={i} badgeContent={4} variant="dot">
              <LetterOutlined />
            </Badge>
          ))}
        </Stack>

        <Stack
          gap={3}
          margin={10}
          width={"100%"}
          flexDirection="row"
          flexWrap={"wrap"}
        >
          {componentColors.map((color, i) => (
            <Badge
              key={i}
              status="always"
              variant="dot"
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
              <Avatar color={color} key={i}>
                <CreateNewFolderRounded />
              </Avatar>
            </Badge>
          ))}
        </Stack>

        {alertVariants.map((variant, i) => (
          <Stack gap={2} margin={10} mt={5} width={"100%"} key={i}>
            <Alert variant={variant} severity="info" onClose={() => null}>
              This is an info alert -- check it out!
            </Alert>
            <Alert variant={variant} severity="success" onClose={() => null}>
              This is an success alert -- check it out!
            </Alert>
            <Alert variant={variant} severity="warning" onClose={() => null}>
              This is an warning alert -- check it out!
            </Alert>
            <Alert variant={variant} severity="error" onClose={() => null}>
              This is an error alert -- check it out!
            </Alert>
          </Stack>
        ))}
      </Grid>
    </>
  );
};

export default AppPageLayout;
