import React, { createContext, useContext, useState, useEffect } from "react";
import whiteLabelTokens from "../data/whitelabel_tokens?.json";

const WhiteLabelContext = createContext();

export const useWhiteLabelContext = () => {
  const context = useContext(WhiteLabelContext);
  if (!context) {
    throw new Error(
      "useWhiteLabelContext must be used within a WhiteLabelProvider"
    );
  }
  return context;
};

export const WhiteLabelProvider = ({ children }) => {
  const [tokens, setTokens] = useState({
    PRIMARY_COLOR_LIGHT: "",
    PRIMARY_COLOR_PURE: "",
    PRIMARY_COLOR_DARK: "",
    PRIMARY_COLOR_CONTRAST: "",
    SECONDARY_COLOR_LIGHT: "",
    SECONDARY_COLOR_PURE: "",
    SECONDARY_COLOR_DARK: "",
    NEW_PRIMARY_COLOR_PURE: "",
    WHITELABEL_SLUG: "",
    BRAND_NAME: "",
  });

  const [isWhiteLabel, setIsWhiteLabel] = useState(false);
  const [whiteLabelSlug, setWhiteLabelSlug] = useState("");

  useEffect(() => {
    const envIsWhiteLabel = !!Number(import.meta.env.VITE_IS_WHITELABEL);
    const envWhiteLabelSlug = String(
      import.meta.env.VITE_WHITELABEL_SLUG || ""
    );

    setIsWhiteLabel(envIsWhiteLabel);
    setWhiteLabelSlug(envWhiteLabelSlug);
    setTokens(whiteLabelTokens[envWhiteLabelSlug]);
  }, []);

  useEffect(() => {
    if (tokens?.PRIMARY_COLOR_PURE) {
      document.documentElement.style.setProperty(
        "--primary-color-light",
        tokens?.PRIMARY_COLOR_LIGHT
      );
      document.documentElement.style.setProperty(
        "--primary-color-pure",
        tokens?.PRIMARY_COLOR_PURE
      );
      document.documentElement.style.setProperty(
        "--primary-color-dark",
        tokens?.PRIMARY_COLOR_DARK
      );
      document.documentElement.style.setProperty(
        "--primary-color-contrast",
        tokens?.PRIMARY_COLOR_CONTRAST
      );
      document.documentElement.style.setProperty(
        "--secondary-color-light",
        tokens?.SECONDARY_COLOR_LIGHT
      );
      document.documentElement.style.setProperty(
        "--secondary-color-pure",
        tokens?.SECONDARY_COLOR_PURE
      );
      document.documentElement.style.setProperty(
        "--secondary-color-dark",
        tokens?.SECONDARY_COLOR_DARK
      );
      document.documentElement.style.setProperty(
        "--new-primary-color-pure",
        tokens?.NEW_PRIMARY_COLOR_PURE
      );
    }
  }, [tokens]);

  const value = {
    tokens,
    isWhiteLabel,
    whiteLabelSlug,
  };

  return (
    <WhiteLabelContext.Provider value={value}>
      {children}
    </WhiteLabelContext.Provider>
  );
};
