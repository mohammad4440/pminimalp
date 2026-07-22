"use strict";

import * as React from "react";
import fastObjectShallowCompare from "../fastObjectShallowCompare";

export default function fastMemo<P extends object>(
  component: React.FC<P>
): React.FC<P> {
  return React.memo(component, fastObjectShallowCompare);
}
