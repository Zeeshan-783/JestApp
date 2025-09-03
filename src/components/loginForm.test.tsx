import { render, screen, fireEvent } from "@testing-library/react";
import LoginForm from "./loginForm";

test("shows error if email is empty", () => {
  render(<LoginForm onLogin={() => {}} />);
  fireEvent.click(screen.getByRole("button", { name: "Login" }));
  expect(screen.getByRole("alert")).toHaveTextContent("All fields are required");
});

test("calls onLogin when email is entered", () => {
  const handleLogin = jest.fn();
  render(<LoginForm onLogin={handleLogin} />);

  fireEvent.change(screen.getByPlaceholderText("Enter your email"), {
    target: { value: "zeeshan@test.com" },
  });
  fireEvent.change(screen.getByPlaceholderText("Enter your password"), {
    target: { value: "12345" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Login" }));

  expect(handleLogin).toHaveBeenCalledWith({
    email: "zeeshan@test.com",
    password: "12345",
  });
});
