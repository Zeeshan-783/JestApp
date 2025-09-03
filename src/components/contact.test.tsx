// src/components/contact.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import Contact from "./contact";
import { sendMessage } from "../utils/contactApi";
import * as validators from "../utils/validator";

jest.mock("../utils/contactApi");
const mockedSendMessage = sendMessage as jest.Mock;

describe("Contact Page", () => {
  test("renders contact form correctly", () => {
    render(<Contact />);

    // Heading
    expect(screen.getByText(/contact us/i)).toBeInTheDocument();

    // Inputs
    expect(screen.getByPlaceholderText(/your name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/your email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/your message/i)).toBeInTheDocument();

    // Submit button
    expect(screen.getByRole("button", { name: /send message/i })).toBeInTheDocument();
  });

  test("shows error for invalid email", async () => {
    render(<Contact />);

    fireEvent.change(screen.getByPlaceholderText(/your name/i), { target: { value: "Ali" } });
    fireEvent.change(screen.getByPlaceholderText(/your email/i), { target: { value: "invalid-email" } });
    fireEvent.change(screen.getByPlaceholderText(/your message/i), { target: { value: "Hello" } });

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByTestId("status")).toHaveTextContent("Invalid email!");
  });

  test("submits form with valid email (mocked API)", async () => {
    mockedSendMessage.mockResolvedValue({ success: true, message: "Message sent!" });

    render(<Contact />);
    fireEvent.change(screen.getByPlaceholderText(/your name/i), { target: { value: "Ali" } });
    fireEvent.change(screen.getByPlaceholderText(/your email/i), { target: { value: "ali@test.com" } });
    fireEvent.change(screen.getByPlaceholderText(/your message/i), { target: { value: "Hello" } });

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByTestId("status")).toHaveTextContent("Message sent!");
  });

  test("calls validator function via spy", async () => {
    mockedSendMessage.mockResolvedValue({ success: true, message: "Message sent!" });
    const spy = jest.spyOn(validators, "isValidEmail");

    render(<Contact />);
    fireEvent.change(screen.getByPlaceholderText(/your email/i), { target: { value: "ali@test.com" } });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    await screen.findByTestId("status");
    expect(spy).toHaveBeenCalledWith("ali@test.com");

    spy.mockRestore();
  });
});
