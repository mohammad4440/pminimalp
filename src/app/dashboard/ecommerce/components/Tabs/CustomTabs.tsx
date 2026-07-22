import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

export default function CustomTabs() {
  const [value, setValue] = React.useState("one");

  const handleChange = (event: any, newValue: any) => {
    setValue(newValue);
  };

  return (
    <>
      <Box sx={{ width: "100%", display: "flex" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          textColor="inherit"
          visibleScrollbar
          variant="scrollable"
          data-custom={true}
        >
          <Tab value="one" label="Item one" />
          <Tab value="two" label="Item two" />
          <Tab value="three" label="Item three" />
          <Tab value="four" label="Item four" />
        </Tabs>
      </Box>

      <Box sx={{ width: "100%" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          textColor="secondary"
          visibleScrollbar
          data-custom={true}
          variant="fullWidth"
        >
          <Tab value="one" label="Item one" />
          <Tab value="two" label="Item two" />
          <Tab value="three" label="Item three" />
          <Tab value="four" label="Item four" />
        </Tabs>
      </Box>
    </>
  );
}
