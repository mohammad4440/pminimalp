import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import { Stack } from "@mui/material";

export default function AccordionUsage() {
  return (
    <Stack sx={(theme) => ({ gap: theme.vars.spacing })}>
      <Accordion disableGutters={false}>
        <AccordionSummary
          // expandIcon={<Speed />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          Accordion 1
        </AccordionSummary>

        <AccordionDetails>
          Occaecati est et illo quibusdam accusamus qui. Incidunt aut et
          molestiae ut facere aut. Est quidem iusto praesentium excepturi harum
          nihil tenetur facilis. Ut omnis voluptates nihil accusantium doloribus
          eaque debitis.
        </AccordionDetails>
      </Accordion>

      <Accordion disableGutters={false}>
        <AccordionSummary
          // expandIcon={<KeyboardArrowDown />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          Accordion 2
        </AccordionSummary>

        <AccordionDetails>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam,
          debitis voluptatem? Voluptatem qui ipsum, voluptates officiis
          consequuntur sapiente. Dicta sunt, iste voluptate recusandae eum
          perspiciatis corporis praesentium.
        </AccordionDetails>
      </Accordion>

      <Accordion disabled disableGutters={false}>
        <AccordionSummary
          // expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          Accordion 3 (disabled)
        </AccordionSummary>

        <AccordionDetails>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam,
          debitis voluptatem? Voluptatem qui ipsum, voluptates officiis
          consequuntur sapiente. Dicta sunt, iste voluptate recusandae eum
          perspiciatis corporis praesentium quam.
        </AccordionDetails>
      </Accordion>

      <Accordion disableGutters={false}>
        <AccordionSummary
          // expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          Accordion 4
        </AccordionSummary>

        <AccordionDetails>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam,
          debitis voluptatem? Voluptatem qui ipsum, voluptates officiis
          consequuntur sapiente. Dicta sunt, iste voluptate recusandae eum
          perspiciatis corporis praesentium quam quia temporibus? Lorem ipsum,
          dolor sit amet consectetur adipisicing elit.
        </AccordionDetails>
      </Accordion>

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
