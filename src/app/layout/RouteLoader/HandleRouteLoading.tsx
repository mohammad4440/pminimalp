"use client";

import * as React from "react";
import { useDbApi, useDbSelector } from "../hooks/db/useDbApi";
import { routeLoaderIsLoadingSelector } from "../hooks/features/routeLoader";
import PageLoader, { PageLoaderProps } from "./PageLoader";

const HandleRouteLoading = ({
  children,
  caption,
}: { children: React.ReactNode } & Pick<PageLoaderProps, "caption">) => {
  const dbApi = useDbApi();
  const isLoading = useDbSelector(dbApi, routeLoaderIsLoadingSelector);

  React.useEffect(() => {
    if (isLoading) {
      dbApi.current.stopRouteLoading();
    }
  }, []);

  if (isLoading) return <PageLoader caption={caption} />;

  return (
    <React.Suspense fallback={<PageLoader caption={caption} />}>
      {children}
    </React.Suspense>
  );
};

export default HandleRouteLoading;
