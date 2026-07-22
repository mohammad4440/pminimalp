"use client";

import { Typography } from "@mui/material";
import { HandleRouteLoading } from "../layout/RouteLoader";

const Dashboard = () => {
  return (
    <HandleRouteLoading>
      <Typography variant="h3">What is Lorem Ipsum?</Typography>

      <Typography component={"p"} mt={4}>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Mollitia
        obcaecati cumque omnis autem perferendis dolorem deserunt in, voluptates
        vitae, modi cum vero ipsam quas eos consequatur et earum minus
        recusandae doloremque repellat delectus illum esse voluptate?
        Voluptatem, iure? Expedita culpa ipsa perspiciatis numquam commodi id et
        rem unde atque, voluptatum, minima aperiam animi rerum eveniet sunt,
        accusamus reprehenderit aliquid illum voluptates accusantium possimus?
        Ex id error quia eaque architecto fuga accusamus neque dicta tenetur,
        nam delectus hic, earum voluptate expedita, animi optio dolorum quis
        voluptatem autem. Repellendus sed ad a totam autem minus quam excepturi
        eveniet pariatur sit! Corporis, doloremque.
      </Typography>
    </HandleRouteLoading>
  );
};

export default Dashboard;
