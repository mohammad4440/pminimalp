"use client";

import createComponentVariantStyles from "../../createComponentVariantStyles";

export const iconButtonColorAndVariantStyles = createComponentVariantStyles({
  filled: {
    backgroundColorOnHover: "dark",
  },
  outlined: {
    useOutlinedBoxShadowOnHover: true,
  },
  soft: {
    backgroundColorOnHover: "soft",
  },
  waterSoft: {
    backgroundColorOnHover: "light",
  },
  inverted: {
    backgroundColorOnHover: "inverted",
  },
});
