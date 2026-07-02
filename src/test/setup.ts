import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

// jsdom は alert / confirm を実装していないためスタブする
vi.stubGlobal("alert", vi.fn());
vi.stubGlobal("confirm", vi.fn(() => true));

afterEach(() => {
  cleanup();
  localStorage.clear();
});
