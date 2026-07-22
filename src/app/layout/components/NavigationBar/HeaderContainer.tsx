"use client";

import * as React from "react";
import { useNavigationBarApi } from "@/UI/material/NavigationBar";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import { MenuDuoTone } from "@/UI/icons/minimal";

const NavigationBarHeaderContainer = React.memo(() => {
  const navApiRef = useNavigationBarApi();

  return (
    <>
      <Stack
        sx={{
          height: 50,
          justifyContent: "flex-start",
          alignItems: "flex-start",
          position: "sticky",
          top: 0,
          left: 0,
        }}
      >
        <IconButton onClick={() => navApiRef.current.setMenuOpen(true)}>
          <MenuDuoTone />
        </IconButton>
      </Stack>
    </>
  );
});

export default NavigationBarHeaderContainer;
