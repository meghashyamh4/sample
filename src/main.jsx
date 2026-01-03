import { ClerkProvider } from "@clerk/clerk-react";
import ReactDOM from "react-dom/client";
import App from "./App";

const publishableKey = import.meta.env.local.VITE_CLERK_PUBLISHABLE_KEY;
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ClerkProvider publishableKey={publishableKey}>
      <App />
    </ClerkProvider>
  </React.StrictMode>
);
