
/**
 * src\main.tsx
 */
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import QueryProvider from "@/app/providers/QueryProvider";
import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")!).render(

    <QueryProvider>
        <App />
        <Toaster
            position="top-right"
            toastOptions={{
                duration: 3000,
            }}
        />
    </QueryProvider>
);
