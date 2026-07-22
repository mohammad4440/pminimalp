import * as React from "react";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

export default function PaginationSize() {
  return (
    <>
      <Stack spacing={2} sx={{ alignItmes: "center" }}>
        <Pagination count={10} size="small" />
        <Pagination count={10} />
        <Pagination count={10} size="large" />
      </Stack>

      <Stack spacing={2} sx={{ alignItmes: "center" }}>
        <Pagination count={10} showLastButton showFirstButton />
        <Pagination count={10} hideNextButton hidePrevButton />
      </Stack>

      <Stack spacing={2} sx={{ alignItmes: "center" }}>
        <Pagination count={11} defaultPage={6} siblingCount={0} />
        <Pagination count={11} defaultPage={6} />
        <Pagination
          count={11}
          defaultPage={6}
          siblingCount={0}
          boundaryCount={2}
        />
        <Pagination count={11} defaultPage={6} boundaryCount={2} />
      </Stack>
    </>
  );
}
