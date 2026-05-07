import "./styles/globals.css";

import React from "react";

import ReactDOM
from "react-dom/client";

import {
  GoogleOAuthProvider
}
from "@react-oauth/google";

import App from "./App";

import Providers
from "./app/providers";


ReactDOM.createRoot(
  document.getElementById("root")!
).render(

  <React.StrictMode>

    <GoogleOAuthProvider

      clientId={
        import.meta.env
          .VITE_GOOGLE_CLIENT_ID
      }

    >

      <Providers>

        <App />

      </Providers>

    </GoogleOAuthProvider>

  </React.StrictMode>

);
