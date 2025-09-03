// src/components/Navbar.test.tsx
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "./navbar";

test("renders all navigation links", () => {
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

  // check if links exist
  expect(screen.getByText("Home")).toBeInTheDocument();
  expect(screen.getByText("Todos")).toBeInTheDocument();
  expect(screen.getByText("Login")).toBeInTheDocument();
  expect(screen.getByText("About")).toBeInTheDocument();
  expect(screen.getByText("Contact")).toBeInTheDocument();
});

test("renders signup button", () => {
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

  const button = screen.getByRole("button", { name: "Sign Up" });
  expect(button).toBeInTheDocument();
});

test("highlights active link", () => {
  render(
    <MemoryRouter initialEntries={["/todos"]}>
      <Navbar />
    </MemoryRouter>
  );

  const activeLink = screen.getByText("Todos");
  expect(activeLink).toHaveClass("text-blue-600");
});
