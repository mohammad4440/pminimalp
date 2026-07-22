import { unstable_memoTheme } from "@mui/system";

/**
 * Memoize style function on theme.
 * Intended to be used in styled() calls that only need access to the theme.
 */
export const memoTheme = unstable_memoTheme;
