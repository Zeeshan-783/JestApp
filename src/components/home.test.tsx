// src/pages/Home.test.tsx
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Home from "./home";

// 🛠️ Mock fetch globally
const mockProducts = [
  {
    id: 1,
    title: "Men's T-Shirt",
    price: 20,
    image: "https://fakestoreapi.com/img/mens-shirt.jpg",
    category: "men's clothing",
  },
  {
    id: 2,
    title: "Women's Dress",
    price: 35,
    image: "https://fakestoreapi.com/img/womens-dress.jpg",
    category: "women's clothing",
  },
];

beforeEach(() => {
  // mock global fetch
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(mockProducts),
    } as Response)
  ) as jest.Mock;
});

afterEach(() => {
  jest.clearAllMocks();
});

test("shows loading text initially", () => {
  render(<Home />);
  expect(screen.getByText(/Loading products/i)).toBeInTheDocument();
});

test("renders products after fetch", async () => {
  render(<Home />);

  // wait for product title to appear
  expect(await screen.findByText("Men's T-Shirt")).toBeInTheDocument();
  expect(screen.getByText("Women's Dress")).toBeInTheDocument();
});

test("filters products using search", async () => {
  render(<Home />);

  await screen.findByText("Men's T-Shirt"); // wait for load

  const searchInput = screen.getByPlaceholderText("Search products...");
  fireEvent.change(searchInput, { target: { value: "dress" } });

  expect(screen.queryByText("Men's T-Shirt")).not.toBeInTheDocument();
  expect(screen.getByText("Women's Dress")).toBeInTheDocument();
});

test("filters products using category dropdown", async () => {
  render(<Home />);

  await screen.findByText("Men's T-Shirt"); // wait for load

  const dropdown = screen.getByDisplayValue("All");
  fireEvent.change(dropdown, { target: { value: "women's clothing" } });

  expect(screen.queryByText("Men's T-Shirt")).not.toBeInTheDocument();
  expect(screen.getByText("Women's Dress")).toBeInTheDocument();
});
