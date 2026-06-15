// Pipeline demo fix for KAN-5
import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";

import App from "./components/App";
import "./styles/index.sass";
import EmailsStoreService from "./services/emailsStore-service";
import { EmailsStoreServiceProvider } from "./components/emailsStore-service-context";
import store from "./store";

const emailsStoreService = new EmailsStoreService();
const root = createRoot(document.getElementById("root"));

root.render(
  <Provider store={store}>
    <EmailsStoreServiceProvider value={emailsStoreService}>
      <App />
    </EmailsStoreServiceProvider>
  </Provider>,
);
