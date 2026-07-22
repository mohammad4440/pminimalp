"use client";

import * as React from "react";
import {
  GridLoadingOverlayVariant,
  GridOverlayProps,
  useGridApiContext,
  useGridRootProps,
  useGridSelector,
  gridDimensionsSelector,
  gridRowCountSelector,
  GridOverlay as MuiXGridOverlay,
  GridColDef,
} from "@mui/x-data-grid";
import {
  DataGridProcessedProps,
  GridSkeletonLoadingOverlayInner,
  vars,
} from "@mui/x-data-grid/internals";
import styled from "@/UI/styles/styled";
import { memoTheme } from "@/UI/material/utils";
import { varAlpha } from "@/UI/styles/colorManipulator";

export interface GridSkeletonLoadingOverlayProps
  extends React.ComponentPropsWithRef<"div"> {
  skeletonRowsCount?: number;
  showFirstRowBorder?: boolean;
  visibleColumns?: Set<GridColDef["field"]>;
}
export function GridSkeletonLoadingOverlay(
  props: GridSkeletonLoadingOverlayProps,
) {
  const apiRef = useGridApiContext();
  const dimensions = useGridSelector(apiRef, gridDimensionsSelector);
  const viewportHeight = dimensions?.viewportInnerSize.height ?? 0;
  const skeletonRowsCount = Math.ceil(viewportHeight / dimensions.rowHeight);

  return (
    <GridSkeletonLoadingOverlayInner
      skeletonRowsCount={skeletonRowsCount}
      {...props}
    />
  );
}

const LOADING_VARIANTS: Record<
  GridLoadingOverlayVariant,
  {
    component: (
      rootProps: DataGridProcessedProps,
    ) => React.JSXElementConstructor<any>;
    props: object;
  }
> = {
  "circular-progress": {
    component: (rootProps) => rootProps.slots.baseCircularProgress,
    props: {
      size: 45,
    },
  },
  "linear-progress": {
    component: (rootProps) => rootProps.slots.baseLinearProgress,
    props: {
      sx: { width: { xs: "80%", md: 360 } },
    },
  },
  skeleton: {
    component: () => GridSkeletonLoadingOverlay,
    props: {
      display: "block",
    },
  },
};

const GridOverlayStyled = styled(MuiXGridOverlay)(
  memoTheme(({ theme }) => ({
    backgroundColor: varAlpha(
      (theme.vars || theme).palette.background.paperChannel,
      "85%",
    ),
    height: "100%",
    gap: `calc(0.5 * ${vars.spacingUnit})`,
    padding: `0px calc(3 * ${vars.spacingUnit})`,
  })),
);

export function GridCustomLoadingOverlay(props: GridCustomLoadingOverlayProps) {
  const {
    variant = "linear-progress",
    noRowsVariant = "skeleton",
    children,
    ...other
  } = props;

  const apiRef = useGridApiContext();
  const rootProps = useGridRootProps();
  const rowsCount = useGridSelector(apiRef, gridRowCountSelector);

  const activeVariant =
    LOADING_VARIANTS[rowsCount === 0 ? noRowsVariant : variant];
  const Component = activeVariant.component(rootProps);

  return (
    <GridOverlayStyled {...other}>
      {/* children for extra loading content */}
      {children}
      <Component {...activeVariant.props} />
    </GridOverlayStyled>
  );
}

export interface GridCustomLoadingOverlayProps extends GridOverlayProps {
  /**
   * The variant of the overlay.
   * @default 'linear-progress'
   */
  variant?: GridLoadingOverlayVariant;
  /**
   * The variant of the overlay when no rows are displayed.
   * @default 'skeleton'
   */
  noRowsVariant?: GridLoadingOverlayVariant;
}
