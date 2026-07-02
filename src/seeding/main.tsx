import { createRoot } from "react-dom/client";
import "./firebase";
import "../index.css";
import { SeedingPage } from "./pages/SeedingPage";

const root = createRoot(document.getElementById("root")!);
root.render(<SeedingPage />);
