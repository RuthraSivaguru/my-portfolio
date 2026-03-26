import { RouterProvider } from "@tanstack/react-router";
import { Toaster } from "react-hot-toast";
import { router } from "./app/router";
import { ThemeProvider } from "./components/theme/ThemeProvider";

export default function App() {
  return (
    <ThemeProvider>
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#111', color: '#fff', border: '1px solid #333' } }} />
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
