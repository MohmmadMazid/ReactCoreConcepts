import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "./index.css";
import App from "./App.jsx";
import { Auth0Provider } from "@auth0/auth0-react";

import { Provider } from "react-redux";
import store from "./redux-toolkit_with_AsynkThunk/store/store.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Auth0Provider>
      <Provider store={store}>
        <App />
      </Provider>
    </Auth0Provider>
  </StrictMode>
);
