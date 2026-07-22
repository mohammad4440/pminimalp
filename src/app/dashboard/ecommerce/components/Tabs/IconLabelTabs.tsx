import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { Stack } from "@mui/material";
import { HeadphonesRounded, Heart, Phone } from "@/UI/icons/minimal";

export default function IconLabelTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: any, newValue: any) => {
    setValue(newValue);
  };

  return (
    <Stack gap={4}>
      <Tabs
        textColor="inherit"
        variant="scrollable"
        scrollButtons="auto"
        value={value}
        onChange={handleChange}
        aria-label="icon label tabs example"
      >
        <Tab icon={<Phone />} />
        <Tab icon={<Heart />} />
        <Tab icon={<HeadphonesRounded />} />
      </Tabs>

      <Tabs
        variant="scrollable"
        scrollButtons="auto"
        value={value}
        onChange={handleChange}
        aria-label="icon label tabs example"
        textColor="primary"
      >
        <Tab icon={<Phone />} />
        <Tab icon={<Heart />} />
        <Tab icon={<HeadphonesRounded />} />
      </Tabs>

      <Tabs
        textColor="inherit"
        variant="scrollable"
        scrollButtons="auto"
        value={value}
        onChange={handleChange}
        aria-label="icon label tabs example2"
      >
        <Tab icon={<Phone />} label="Item one" />
        <Tab icon={<Heart />} label="Item two" />
        <Tab icon={<HeadphonesRounded />} label="Item three" disabled />
      </Tabs>

      <Tabs
        textColor="inherit"
        variant="scrollable"
        scrollButtons="auto"
        value={value}
        onChange={handleChange}
        aria-label="icon label tabs example2"
      >
        <Tab icon={<Phone />} iconPosition="bottom" label="Item one" />
        <Tab icon={<Heart />} iconPosition="bottom" label="Item two" />
        <Tab
          icon={<HeadphonesRounded />}
          iconPosition="bottom"
          label="Item three"
          disabled
        />
      </Tabs>

      <Tabs
        textColor="inherit"
        variant="scrollable"
        scrollButtons="auto"
        value={value}
        onChange={handleChange}
        aria-label="icon label tabs example2"
      >
        <Tab icon={<Phone />} iconPosition="start" label="Item one" />
        <Tab icon={<Heart />} iconPosition="start" label="Item two" />
        <Tab
          icon={<HeadphonesRounded />}
          iconPosition="start"
          label="Item three"
          disabled
        />
      </Tabs>

      <Tabs
        textColor="inherit"
        value={value}
        onChange={handleChange}
        aria-label="icon label tabs example2"
        variant="scrollable"
        scrollButtons="auto"
      >
        <Tab icon={<Phone />} iconPosition="end" label="Item one" />
        <Tab icon={<Heart />} iconPosition="end" label="Item two" />
        <Tab
          icon={<HeadphonesRounded />}
          iconPosition="end"
          label="Item three"
          disabled
        />
      </Tabs>
    </Stack>
  );
}
