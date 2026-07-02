import { createRoot } from "react-dom/client";
import "./firebase";
import "../index.css";
import { ReservationPage } from "./pages/ReservationPage";

const root = createRoot(document.getElementById("root")!);
root.render(<ReservationPage />);
