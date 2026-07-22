"use clinet";

import * as React from "react";
import { useDbApiInitialization } from "../hooks/db/useDbApiInitialization";
import { UseDbApiReturnValue } from "../hooks/db/useDbApi";

export const DbApiContext = React.createContext<UseDbApiReturnValue | null>(
  null,
);

const DbApiProvider = ({ children }: { children: React.ReactNode }) => {
  const dbApi = useDbApiInitialization();

  return (
    <DbApiContext.Provider value={dbApi}>{children}</DbApiContext.Provider>
  );
};

export default DbApiProvider;
