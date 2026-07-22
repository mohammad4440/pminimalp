import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

export default function ColorTabs() {
  const [value, setValue] = React.useState("one");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Tabs
        value={value}
        onChange={handleChange}
        textColor="inherit"
        visibleScrollbar
      >
        <Tab value="one" label="Item one" />
        <Tab value="two" label="Item two" />
        <Tab value="three" label="Item three" />
      </Tabs>
    </Box>
  );
}
