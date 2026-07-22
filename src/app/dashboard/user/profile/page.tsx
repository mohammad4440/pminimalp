"use client";

import { HandleRouteLoading } from "@/app/layout/RouteLoader";
import mergeProps from "@/UI/utils/mergeProps";

const UserProfilePage = () => {
  // const merged = mergeProps([
  //   {
  //     className: "root",
  //     slotProps: {
  //       root: {
  //         style: { color: "red" },
  //         data: 3,
  //       },
  //     },
  //   },
  //   {
  //     className: "sub",
  //     slotProps: {
  //       root: (ownerState: { backgroundColor: string }) => ({
  //         style: { backgroundColor: ownerState.background ?? "green" },
  //       }),
  //     },
  //   },
  // ]);

  return (
    <HandleRouteLoading>
      <h1>Welcome to UserProfilePage Page</h1>
    </HandleRouteLoading>
  );
};

export default UserProfilePage;
