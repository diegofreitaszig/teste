import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Providers } from "providers";
import { Suspense } from "react";
import "react-datepicker/dist/react-datepicker.css";
import ReactDOM from "react-dom";
import App from "./App";
import "./i18n";
import "./index.css";

ReactDOM.render(
  <Suspense fallback={<></>}>
    <Providers>
      <App />
    </Providers>
  </Suspense>,
  document.getElementById("root")
);
