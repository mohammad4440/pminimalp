"use client";

import * as React from "react";
import Avatar from "@mui/material/Avatar";
import CardMedia from "@mui/material/CardMedia";
import { createMinimalAssetsUrls } from "@/UI/styles/theme";

const NavigationBarHeaderSection = React.memo(() => {
  const minimalAssets = createMinimalAssetsUrls();

  return (
    <>
      <Avatar sx={{ backgroundColor: "transparent" }}>
        <CardMedia component={"img"} src={minimalAssets.logo} loading="lazy" />
      </Avatar>
    </>
  );
});

export default NavigationBarHeaderSection;
