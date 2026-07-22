"use client";

import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import {
  AccordionStandalone as StyledAccordionStandalone,
  AccordionSummaryStandalone,
} from "@/UI/styles/customizations";
import { Stack } from "@mui/material";
import Typography from "@mui/material/Typography";

export default function AccordionStandalone() {
  return (
    <Stack sx={(theme) => ({ gap: theme.vars.spacing })}>
      <StyledAccordionStandalone disableGutters={false} square>
        <AccordionSummaryStandalone
          // expandIcon={<Speed />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography variant="subtitle1">Accordion 1</Typography>
        </AccordionSummaryStandalone>

        <AccordionDetails>
          Occaecati est et illo quibusdam accusamus qui. Incidunt aut et
          molestiae ut facere aut. Est quidem iusto praesentium excepturi harum
          nihil tenetur facilis. Ut omnis voluptates nihil accusantium doloribus
          eaque debitis.
        </AccordionDetails>
      </StyledAccordionStandalone>

      <StyledAccordionStandalone disableGutters={false}>
        <AccordionSummaryStandalone
          // expandIcon={<KeyboardArrowDown />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography variant="subtitle1">Accordion 2</Typography>
        </AccordionSummaryStandalone>

        <AccordionDetails>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam,
          debitis voluptatem? Voluptatem qui ipsum, voluptates officiis
          consequuntur sapiente. Dicta sunt, iste voluptate recusandae eum
          perspiciatis corporis praesentium.
        </AccordionDetails>
      </StyledAccordionStandalone>

      <StyledAccordionStandalone disabled disableGutters={false}>
        <AccordionSummaryStandalone
          // expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography variant="subtitle1">Accordion 3 (disabled)</Typography>
        </AccordionSummaryStandalone>

        <AccordionDetails>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam,
          debitis voluptatem? Voluptatem qui ipsum, voluptates officiis
          consequuntur sapiente. Dicta sunt, iste voluptate recusandae eum
          perspiciatis corporis praesentium quam.
        </AccordionDetails>
      </StyledAccordionStandalone>

      <StyledAccordionStandalone disableGutters={false}>
        <AccordionSummaryStandalone
          // expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography variant="subtitle1">Accordion 4</Typography>
        </AccordionSummaryStandalone>

        <AccordionDetails>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam,
          debitis voluptatem? Voluptatem qui ipsum, voluptates officiis
          consequuntur sapiente. Dicta sunt, iste voluptate recusandae eum
          perspiciatis corporis praesentium quam quia temporibus? Lorem ipsum,
          dolor sit amet consectetur adipisicing elit.
        </AccordionDetails>
      </StyledAccordionStandalone>

      {/* <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel3-content"
          id="panel3-header"
        >
          Accordion Actions
        </AccordionSummary>

        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>

        <AccordionActions>
          <Button>Cancel</Button>
          <Button>Agree</Button>
        </AccordionActions>
      </Accordion> */}
    </Stack>
  );
}
