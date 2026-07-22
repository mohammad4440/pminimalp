import React from "react";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import capitalize from "@/UI/utils/capitalize";

const LinkBasic = () => {
  return (
    <Stack flexDirection={"row"} gap={2}>
      <Typography>Links</Typography>

      {/* {componentColors.map((color) => (
        <Link color={color}>Home</Link>
      ))} */}
      {[
        "textDisabled",
        "textPrimary",
        "textSecondary",
        "primaryMain",
        "primary",
        "secondary",
        "info",
        "success",
        "warning",
        "error",
      ].map((color, i) => (
        <Link color={color} key={i}>
          {capitalize(color)}
        </Link>
      ))}
    </Stack>
  );
};

export default LinkBasic;
