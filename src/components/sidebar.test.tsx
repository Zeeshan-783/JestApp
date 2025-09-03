// src/components/Sidebar.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Sidebar from "./sidebar";

describe("Sidebar Component", () => {
  test("renders logo and toggle button", () => {
    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>
    );

    // Logo text should appear
    expect(screen.getByText("MyApp")).toBeInTheDocument();

    // Toggle button exists
    expect(screen.getByRole("button", { name: /close sidebar/i })).toBeInTheDocument();
  });

  test("renders all navigation links with icons", () => {
    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>
    );

    // Navigation labels
    const navLabels = ["Home", "Todos", "Login", "About", "Contact"];
    navLabels.forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });

    // Navigation icons using data-testid
    const navIcons = ["Home-icon", "Todos-icon", "Login-icon", "About-icon", "Contact-icon"];
    navIcons.forEach((testId) => {
      expect(screen.getByTestId(testId)).toBeInTheDocument();
    });
  });

  test("toggle sidebar open/close", () => {
    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>
    );

    const toggleButton = screen.getByRole("button", { name: /close sidebar/i });

    // Initially sidebar open => logo visible
    expect(screen.getByText("MyApp")).toBeInTheDocument();

    // Click toggle button => sidebar should close
    fireEvent.click(toggleButton);

    // After closing, logo should NOT be visible
    expect(screen.queryByText("MyApp")).not.toBeInTheDocument();

    // Toggle button should now have 'Open Sidebar' label
    expect(screen.getByRole("button", { name: /open sidebar/i })).toBeInTheDocument();
  });

  test("Sign Up button exists and shows icon and text when open", () => {
    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>
    );

    const signUpButton = screen.getByRole("button", { name: /sign up/i });
    expect(signUpButton).toBeInTheDocument();

    // Sign Up icon and text
    expect(screen.getByTestId("Login-icon")).toBeInTheDocument(); // Icon inside Sign Up
    expect(screen.getByText("Sign Up")).toBeInTheDocument();
  });

  test("sidebar shows only icons when closed", () => {
    render(
      <MemoryRouter>
        <Sidebar />
      </MemoryRouter>
    );

    const toggleButton = screen.getByRole("button", { name: /close sidebar/i });
    fireEvent.click(toggleButton); // Close sidebar

    // Text labels should be hidden
    const navLabels = ["Home", "Todos", "Login", "About", "Contact"];
    navLabels.forEach((label) => {
      expect(screen.queryByText(label)).not.toBeInTheDocument();
    });

    // Icons should still be visible
    const navIcons = ["Home-icon", "Todos-icon", "Login-icon", "About-icon", "Contact-icon"];
    navIcons.forEach((testId) => {
      expect(screen.getByTestId(testId)).toBeInTheDocument();
    });
  });
});
