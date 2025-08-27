import React from "react";
import { TranslationWorkaroundWrapper } from "components/translation-workaround-wrapper";
import ToastContainer from "components/v2/ToastContainer";
import "react-modern-drawer/dist/index.css";
import { RecoilRoot } from "recoil";
import { DialogModalProvider } from "./components/dialogModal";

export const Providers = ({ children }) => {
  return (
    <TranslationWorkaroundWrapper>
      <RecoilRoot>
        <DialogModalProvider>{children}</DialogModalProvider>
      </RecoilRoot>
      <ToastContainer />
    </TranslationWorkaroundWrapper>
  );
};
