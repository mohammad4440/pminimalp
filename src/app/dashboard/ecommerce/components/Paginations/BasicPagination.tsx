import * as React from "react";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { componentColors, componentVariants } from "@/UI/styles/theme";
import { paginationItemVariants } from "@/UI/styles/customizations";

export default function BasicPagination() {
  return (
    <Stack gap={4} flexDirection="row" flexWrap="wrap">
      {paginationItemVariants.map((variant, i) => (
        <Stack gap={2} my={2} width="auto" key={i}>
          {componentColors.map((color, i) => (
            <Pagination count={10} color={color} variant={variant} key={i} />
          ))}
          <Pagination count={10} disabled variant={variant} />
        </Stack>
      ))}
    </Stack>
  );
}
