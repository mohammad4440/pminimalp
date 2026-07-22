"use client";

import Stack, { StackProps } from "@mui/material/Stack";
import LinearProgress, {
  LinearProgressProps,
} from "@mui/material/LinearProgress";
import combineSxProps from "@/UI/utils/combineSxProps";
import styled from "@/UI/styles/styled";
import { memoTheme } from "@/UI/material/utils";
import Typography from "@mui/material/Typography";

const StyledStack = styled(Stack)(
  memoTheme(() => ({
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  })),
);

const PageLoader = ({ caption, ...props }: PageLoaderProps) => {
  return (
    <StyledStack {...props}>
      {caption && (
        <Typography mb={1.5}>
          {typeof caption === "boolean" ? "Loading Data" : caption} ...
        </Typography>
      )}

      <LinearProgress
        color="standard"
        {...props?.progressProps}
        sx={combineSxProps(
          { width: { xs: "300px", md: "400px" }, margin: 0 },
          props?.progressProps?.sx,
        )}
      />
    </StyledStack>
  );
};

export interface PageLoaderProps extends StackProps {
  caption?: string | boolean;
  progressProps?: LinearProgressProps;
}

export default PageLoader;
