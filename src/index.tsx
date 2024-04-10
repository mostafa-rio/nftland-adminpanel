import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { CssBaseline } from "@mui/material";
import {
  StyledEngineProvider,
  ThemeProvider,
  createTheme,
} from "@mui/material/styles";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { Provider as ReduxToolkitProvider } from "react-redux";
import App from "./App";
import "./index.css";
import MUIRTLProvider from "./providers/MUIRTLProvider";

import { store } from "./store";
const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement as HTMLElement);
const cache = createCache({
  key: "css",
  prepend: true,
});

const queryClient = new QueryClient();

const theme = createTheme({
  typography: {
    fontFamily: "Baloo Bhaijaan 2",
  },
  components: {
    MuiPopover: {
      defaultProps: {
        container: rootElement,
      },
    },
    MuiPopper: {
      defaultProps: {
        container: rootElement,
      },
    },
    MuiDialog: {
      defaultProps: {
        container: rootElement,
      },
    },
    MuiModal: {
      defaultProps: {
        container: rootElement,
      },
    },
  },
});

root.render(
  <React.StrictMode>
    <CacheProvider value={cache}>
      <StyledEngineProvider injectFirst>
        <MUIRTLProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <QueryClientProvider client={queryClient}>
              <ReduxToolkitProvider store={store}>
                <LocalizationProvider dateAdapter={AdapterMoment}>
                  <App />
                </LocalizationProvider>
              </ReduxToolkitProvider>
              <Toaster />
            </QueryClientProvider>
          </ThemeProvider>
        </MUIRTLProvider>
      </StyledEngineProvider>
      {/* </ThemeProvider> */}
    </CacheProvider>
  </React.StrictMode>
);
