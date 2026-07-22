import React from "react";
import Rating from "@mui/material/Rating";
import styled from "@/UI/styles/styled";
import { Heart } from "@/UI/icons/minimal";

const StyledRating = styled(Rating)(({ theme }) => {
  return {
    "& .MuiRating-iconFilled": {
      color: (theme.vars || theme).palette.info.main,
    },
    "& .MuiRating-iconHover": {
      color: (theme.vars || theme).palette.info.dark,
    },
  };
});

const RatingBasic = () => {
  return (
    <>
      <Rating defaultValue={2} max={5} />
      <Rating defaultValue={2} max={5} readOnly />
      <Rating defaultValue={2} max={5} disabled />
      <Rating defaultValue={2.5} precision={0.5} max={5} />

      <StyledRating
        name="customized-color"
        defaultValue={2}
        getLabelText={(value) => `${value} Heart${value !== 1 ? "s" : ""}`}
        precision={0.2}
        icon={<Heart />}
        emptyIcon={<Heart />}
      />

      <Rating defaultValue={5} max={10} />
    </>
  );
};

export default RatingBasic;
