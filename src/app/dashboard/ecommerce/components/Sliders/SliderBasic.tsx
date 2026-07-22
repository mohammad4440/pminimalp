import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import Typography from "@mui/material/Typography";
import React from "react";
import Stack from "@mui/material/Stack";
import { componentColors } from "@/UI/styles/theme";

const SliderBasic = () => {
  return (
    <Stack gap={4}>
      <Box>
        <Typography variant="subtitle1">Volume</Typography>
        <Slider defaultValue={30} color="primaryMain" size="small" />
      </Box>

      <Box>
        <Typography variant="subtitle1">Disabled</Typography>
        <Slider defaultValue={30} disabled color="primaryMain" size="small" />
      </Box>

      <Box>
        <Typography variant="subtitle1">Temperature</Typography>
        <Slider
          step={10}
          marks
          defaultValue={20}
          valueLabelDisplay="auto"
          color="primaryMain"
          size="small"
        />
      </Box>

      <Box>
        <Typography variant="subtitle1">Sizes</Typography>
        <Slider
          step={10}
          marks
          defaultValue={20}
          size="small"
          color="primaryMain"
          valueLabelDisplay="auto"
        />
        <Slider
          step={10}
          marks
          defaultValue={20}
          size="medium"
          color="primaryMain"
          valueLabelDisplay="auto"
        />
      </Box>

      <Box>
        <Typography variant="subtitle1">Small Steps</Typography>
        <Slider
          step={5}
          marks
          defaultValue={20}
          valueLabelDisplay="auto"
          color="primaryMain"
          size="small"
        />
      </Box>

      <Box>
        <Typography variant="subtitle1">Custome Marks</Typography>
        <Slider
          marks={[
            { value: 0, label: "0°C" },
            { value: 20, label: "20°C" },
            { value: 37, label: "37°C" },
            { value: 100, label: "100°C" },
          ]}
          defaultValue={20}
          valueLabelDisplay="auto"
          color="primaryMain"
          size="small"
        />
      </Box>

      <Box>
        <Typography variant="subtitle1">Restricted values</Typography>
        <Slider
          marks={[
            { value: 1, label: "0°C" },
            { value: 2, label: "20°C" },
            { value: 3, label: "37°C" },
            { value: 4, label: "100°C" },
          ]}
          defaultValue={2}
          min={1}
          max={4}
          valueLabelDisplay="auto"
          color="primaryMain"
          size="small"
        />
      </Box>

      <Box>
        <Typography variant="subtitle1">Range</Typography>
        <Slider
          defaultValue={[200, 370]}
          valueLabelDisplay="on"
          getAriaLabel={(index) =>
            index === 0 ? "Minimum price" : "Maximum price"
          }
          min={0}
          max={1000}
          marks={[
            { value: 0, label: "0" },
            { value: 250, label: "250" },
            { value: 500, label: "500" },
            { value: 750, label: "750" },
            { value: 1000, label: "1000" },
          ]}
          valueLabelFormat={(value) => `$${value}`}
          color="primaryMain"
          size="small"
        />
      </Box>

      <Box mt={5}>
        <Typography variant="subtitle1">Vertical</Typography>
        <Stack
          gap={10}
          sx={{
            width: "100%",
            display: "flex",
            flexWrap: "wrap",
            position: "relative",
            alignItems: "center",
            borderRadius: "inherit",
            justifyContent: "center",
            padding: "calc(6 * var(--spacing)) calc(3 * var(--spacing))",
            height: "360px",
            gap: "calc(10 * var(--spacing))",
          }}
        >
          <Slider
            marks={[
              { value: 0, label: "0°C" },
              { value: 20, label: "20°C" },
              { value: 37, label: "37°C" },
              { value: 100, label: "100°C" },
            ]}
            defaultValue={20}
            valueLabelDisplay="auto"
            color="standard"
            orientation="vertical"
          />
          <Slider
            marks={[
              { value: 0, label: "0°C" },
              { value: 20, label: "20°C" },
              { value: 37, label: "37°C" },
              { value: 100, label: "100°C" },
            ]}
            defaultValue={20}
            valueLabelDisplay="auto"
            orientation="vertical"
            size="medium"
            color="primaryMain"
          />
        </Stack>
      </Box>

      <Box>
        <Typography variant="subtitle1">Colors</Typography>

        <Stack gap={3.5} mt={4}>
          {componentColors.map((color, i) => (
            <Slider
              key={i}
              step={10}
              marks
              defaultValue={20 + i + 2}
              size="small"
              valueLabelDisplay="auto"
              color={color}
              valueLabelFormat={(value) => `${value}, ${color}`}
            />
          ))}
        </Stack>
      </Box>
    </Stack>
  );
};

export default SliderBasic;
