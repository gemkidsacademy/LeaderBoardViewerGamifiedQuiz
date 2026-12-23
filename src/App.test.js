import fs from "fs";
import path from "path";
import { render, screen } from "@testing-library/react";
import App, { EXAM_SITE_URL } from "./App";

test("sends teachers to the exam site and asks for no password", () => {
  const { container } = render(<App />);
  expect(screen.getByRole("link")).toHaveAttribute("href", EXAM_SITE_URL);
  expect(container.querySelector("input")).toBeNull();
});

test("the page forwards to the exam site by itself", () => {
  const html = fs.readFileSync(path.join(__dirname, "../public/index.html"), "utf8");
  expect(html).toContain(`content="4; url=${EXAM_SITE_URL}"`);
});
