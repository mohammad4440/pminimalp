"use client";

import * as React from "react";
import { createDynamic } from "@/app/layout/createDynamic";
import { HandleRouteLoading } from "@/app/layout/RouteLoader";

const AppPageLayout = createDynamic(() => import("./AppPageLayout"));

const AppPage = () => {
  return (
    <HandleRouteLoading>
      <AppPageLayout />
    </HandleRouteLoading>
  );
};

export default AppPage;
