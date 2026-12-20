import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
  window.location.hash = "";
  window.scrollTo = jest.fn();
});

afterEach(() => {
  window.location.hash = "";
});

test("renders portfolio owner name and CV link without Oxford label", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", {
      name: /muhammad faiz bintang pratama/i,
    })
  ).toBeInTheDocument();

  expect(screen.getByRole("link", { name: /^cv$/i })).toHaveAttribute(
    "href",
    "/Muhammad Faiz Bintang Pratama - CV.pdf"
  );
  expect(screen.queryByText(/oxford/i)).not.toBeInTheDocument();
});

test("renders all 11 projects in chronological order on the Work tab", () => {
  render(<App />);

  expect(screen.getByText("11 projects")).toBeInTheDocument();

  const projectsSection = screen
    .getByRole("heading", { name: /selected projects/i })
    .closest("section");
  expect(projectsSection).not.toBeNull();

  const projectTitles = within(projectsSection)
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);

  expect(projectTitles).toEqual([
    "OneWallet",
    "Kalender Haid (Pi-Cycle)",
    "GIS Limbah Jakarta 2023-2025",
    "Finary",
    "Bank Sampah Desa Sindangheula",
    "Yulia APP",
    "Hibiscus Efsya Accounting, POS & Inventory App",
    "Hibiscusefsya Landingpage",
    "MBK Hibiscusefsya Katalog",
    "Amara Baby Shop",
    "STB Label Cable Plant 1",
  ]);
});

test("filters projects by category", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: /gis & data/i }));
  expect(screen.getByText("1 project")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "GIS Limbah Jakarta 2023-2025" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "OneWallet" })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /all/i }));
  expect(screen.getByText("11 projects")).toBeInTheDocument();
});

test("switches between Work, Experience, Skills & Activity, and Contact tabs", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("tab", { name: "Experience" }));
  const expPanel = screen.getByRole("tabpanel");
  expect(within(expPanel).getByRole("heading", { name: /work experience/i })).toBeInTheDocument();
  expect(within(expPanel).getByText(/PT Krakatau Information Technology/i)).toBeInTheDocument();
  expect(within(expPanel).getByRole("button", { name: /show all 19 certifications/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("tab", { name: "Skills" }));
  expect(screen.getByRole("heading", { name: /technical stack/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /github contributions/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("tab", { name: "Contact" }));
  expect(screen.getByRole("heading", { name: /let's connect/i })).toBeInTheDocument();
});

test("renders OneWallet detail page from its project hash", () => {
  window.location.hash = "#project-11";
  render(<App />);

  expect(screen.getByRole("heading", { name: "OneWallet" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /back to projects/i })).toHaveAttribute("href", "#work");
  expect(screen.getByRole("link", { name: /open repository or live site/i })).toHaveAttribute(
    "href",
    "https://github.com/Faizpi/OneWallet"
  );
  expect(screen.getAllByRole("img")).toHaveLength(6);
});

test("renders Finary detail page with all 4 screenshots", () => {
  window.location.hash = "#project-8";
  render(<App />);

  expect(screen.getByRole("heading", { name: "Finary" })).toBeInTheDocument();
  expect(screen.getAllByRole("img")).toHaveLength(4);
});

test("defaults to dark theme and toggles cleanly to light theme and Bahasa Indonesia", () => {
  render(<App />);

  expect(document.documentElement.dataset.theme).toBe("dark");
  fireEvent.click(screen.getByRole("button", { name: /switch to light mode/i }));
  expect(document.documentElement.dataset.theme).toBe("light");

  fireEvent.click(screen.getByRole("button", { name: /switch to bahasa indonesia/i }));
  expect(screen.getByRole("tab", { name: "Karya" })).toBeInTheDocument();
});
