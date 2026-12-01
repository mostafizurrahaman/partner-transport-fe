// Rev 19 (2026-12-01): claims, activity log, digital evidence and table fixes
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./Routes/Routes";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { Toaster } from "sonner";
import { ConfigProvider } from "antd";
import GoogleMapLoad from "./Components/GoogleMapLoad/GoogleMapLoad";
import { installImageFallback } from "./utils/imageFallback";

// Placeholder for every missing or broken image in the app
installImageFallback();

// One design system for every antd component (buttons, tables, inputs, modals...)
const theme = {
  token: {
    fontFamily:
      "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    colorPrimary: "#2563EB",
    colorInfo: "#2563EB",
    colorSuccess: "#16A34A",
    colorWarning: "#D97706",
    colorError: "#DC2626",
    colorText: "#0F172A",
    colorTextSecondary: "#64748B",
    colorBorder: "#E2E8F0",
    colorBorderSecondary: "#EEF2F6",
    colorBgLayout: "#F4F6FA",
    borderRadius: 10,
    borderRadiusLG: 14,
    controlHeight: 38,
    fontSize: 14,
    motionDurationMid: "0.2s",
    boxShadowSecondary: "0 12px 32px rgba(15, 23, 42, 0.12)",
  },
  components: {
    Table: {
      headerBg: "#F8FAFC",
      headerColor: "#475569",
      headerSplitColor: "transparent",
      rowHoverBg: "#F5F8FF",
      borderColor: "#EEF2F6",
      cellPaddingBlock: 14,
    },
    Button: { fontWeight: 500, primaryShadow: "0 4px 12px rgba(37, 99, 235, 0.25)" },
    Card: { borderRadiusLG: 14 },
    Modal: { borderRadiusLG: 16 },
    Select: { optionSelectedBg: "#EFF6FF" },
    Pagination: { itemActiveBg: "#EFF6FF" },
    Tag: { borderRadiusSM: 999 },
  },
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ConfigProvider theme={theme}>
      <Provider store={store}>
        <GoogleMapLoad>
          <RouterProvider router={router} />
        </GoogleMapLoad>
      </Provider>
    </ConfigProvider>
    <Toaster
      position="top-right"
      richColors
      closeButton
      toastOptions={{
        duration: 2500,
      }}
    />
  </React.StrictMode>
);
