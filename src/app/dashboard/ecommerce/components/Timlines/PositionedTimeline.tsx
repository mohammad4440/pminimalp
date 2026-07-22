import * as React from "react";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import { componentColors } from "@/UI/styles/theme";
import capitalize from "@/UI/utils/capitalize";

// position="left"
// position="alternate-reverse"

export default function PositionedTimeline() {
  const timelineColors = [
    "grey",
    "primary",
    "primaryMain",
    "secondary",
    "info",
    "success",
    "warning",
    "error",
  ] as const;

  return (
    <>
      <Timeline position="alternate-reverse">
        {timelineColors.map((color, i) => (
          <TimelineItem key={color}>
            <TimelineSeparator>
              <TimelineDot variant={"filled"} color={color} />

              {i !== timelineColors.length - 1 && <TimelineConnector />}
            </TimelineSeparator>

            <TimelineContent>{capitalize(color)}</TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>

      <Timeline position="alternate-reverse">
        {timelineColors.map((color, i) => (
          <TimelineItem key={color}>
            <TimelineSeparator>
              <TimelineDot variant={"outlined"} color={color} />

              {i !== timelineColors.length - 1 && <TimelineConnector />}
            </TimelineSeparator>

            <TimelineContent>{capitalize(color)}</TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </>
  );
}
