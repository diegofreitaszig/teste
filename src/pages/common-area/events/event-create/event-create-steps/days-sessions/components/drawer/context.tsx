import React, { createContext, ReactNode, useContext, useState } from "react";
import { SessionDrawerProps } from "./types";
import { SessionsDrawer } from ".";

type SessionDrawerContextProps = Omit<
  SessionDrawerProps,
  "isOpen" | "handleClose"
>;
type ContextProps = (drawerProps: SessionDrawerContextProps) => void;

const sessionDrawerContext = createContext({} as ContextProps);

export const SessionDrawerContextProvider: React.FC<{
  children: ReactNode;
}> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [drawerOptions, setDrawerOptions] =
    useState<SessionDrawerContextProps>();

  const useDrawer = (drawerProps: SessionDrawerContextProps) => {
    setDrawerOptions(drawerProps);
    setIsOpen(true);
  };

  return (
    <sessionDrawerContext.Provider value={useDrawer}>
      {children}
      <SessionsDrawer
        {...drawerOptions}
        handleClose={() => {
          setIsOpen(false);
          setDrawerOptions(undefined);
        }}
        isOpen={isOpen}
      />
    </sessionDrawerContext.Provider>
  );
};

export const useSessionDrawer = () => {
  return useContext(sessionDrawerContext);
};
