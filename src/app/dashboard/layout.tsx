"use client";

import * as React from "react";
import { useDbApi } from "../layout/hooks/db/useDbApi";
import { useDbComponent } from "../layout/hooks/db/useDbComponent";
import NavigationBarLayout from "../layout/components/NavigationBar/NavigationBarLayout";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const dbApi = useDbApi();
  useDbComponent(dbApi);

  return <NavigationBarLayout>{children}</NavigationBarLayout>;
};

export default DashboardLayout;
