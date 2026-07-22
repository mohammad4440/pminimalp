"use client";

import { HandleRouteLoading } from "@/app/layout/RouteLoader";
import { useParams } from "next/navigation";

const ParamsPage = () => {
  const parmas = useParams();

  return (
    <HandleRouteLoading>
      <h1>Welcome to Param "{parmas.id}" Page</h1>
    </HandleRouteLoading>
  );
};

export default ParamsPage;
