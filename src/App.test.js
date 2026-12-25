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

test("renders all 17 projects in order and omits GitHub link on Hibiscus Efsya POS", () => {
  render(<App />);

  expect(screen.getByText("17 projects")).toBeInTheDocument();

  const projectsSection = screen
    .getByRole("heading", { name: /selected projects/i })
    .closest("section");
  expect(projectsSection).not.toBeNull();

  const projectTitles = within(projectsSection)
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);

  expect(projectTitles).toEqual([
    "Thermal Studio",
    "Bank Sampah Desa Sindangheula",
    "Super Camp Banten Merebut Garuda",
    "Hibiscus Efsya Accounting, POS & Inventory App",
    "Hibiscusefsya Landingpage",
    "MBK Hibiscusefsya Katalog",
    "Yulia APP",
    "OneWallet",
    "Finary",
    "Kalender Haid (Pi-Cycle)",
    "STB Label Cable Plant 1",
    "GIS Limbah Jakarta 2023-2025",
    "Office Previewer for Antigravity",
    "Amara Baby Shop",
    "Yoru Vision",
    "Diabetes Early Detection ML",
    "West Java Diabetes Clustering",
  ]);

  expect(
    screen.queryByRole("link", {
      name: /open hibiscus efsya accounting, pos & inventory app external link/i,
    })
  ).not.toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /open super camp banten merebut garuda external link/i })
  ).toHaveAttribute("href", "https://supercamp.prov-banten.id");
  expect(
    screen.getByRole("link", { name: /open office previewer for antigravity external link/i })
  ).toHaveAttribute("href", "https://github.com/Faizpi/officepreviewer-antigravity");
});

test("filters projects by category including AI & ML and Tools & Plugins", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: /ai & ml/i }));
  expect(screen.getByText("3 projects")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Yoru Vision" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Diabetes Early Detection ML" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "West Java Diabetes Clustering" })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /tools & plugins/i }));
  expect(screen.getByText("2 projects")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Thermal Studio" })).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Office Previewer for Antigravity" })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /gis & data/i }));
  expect(screen.getByText("1 project")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "GIS Limbah Jakarta 2023-2025" })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /all/i }));
  expect(screen.getByText("17 projects")).toBeInTheDocument();
});

test("switches between Work, Experience, Skills, and Contact tabs", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("tab", { name: "Experience" }));
  const expPanel = screen.getByRole("tabpanel");
  expect(within(expPanel).getByRole("heading", { name: /internship experience/i })).toBeInTheDocument();
  expect(within(expPanel).getByRole("heading", { name: /freelance experience/i })).toBeInTheDocument();
  expect(within(expPanel).getByText(/PT Krakatau Information Technology/i)).toBeInTheDocument();
  expect(within(expPanel).getByRole("button", { name: /show all 19 certifications/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("tab", { name: "Skills" }));
  expect(screen.getByRole("heading", { name: /technical stack/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /github contributions/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("tab", { name: "Contact" }));
  expect(screen.getByRole("heading", { name: /let's connect/i })).toBeInTheDocument();
});

test("renders Banten Supercamp and Office Previewer detail pages from project hashes", () => {
  window.location.hash = "#project-13";
  const { unmount } = render(<App />);

  expect(
    screen.getByRole("heading", { name: "Super Camp Banten Merebut Garuda" })
  ).toBeInTheDocument();
  expect(screen.getAllByRole("img")).toHaveLength(4);
  unmount();

  window.location.hash = "#project-17";
  const { unmount: unmountThermal } = render(<App />);
  expect(screen.getByRole("heading", { name: "Thermal Studio" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /open live demo/i })).toHaveAttribute(
    "href",
    "https://faizpi.github.io/thermalstudio/"
  );
  expect(screen.getByRole("link", { name: /view github repository/i })).toHaveAttribute(
    "href",
    "https://github.com/Faizpi/thermalstudio"
  );
  expect(screen.getAllByRole("img")).toHaveLength(5);
  unmountThermal();

  window.location.hash = "#project-14";
  render(<App />);
  expect(screen.getByRole("heading", { name: "Yoru Vision" })).toBeInTheDocument();
  expect(screen.getAllByRole("img")).toHaveLength(5);
});

test("defaults to dark theme and toggles cleanly to light theme and Bahasa Indonesia", () => {
  render(<App />);

  expect(document.documentElement.dataset.theme).toBe("dark");
  fireEvent.click(screen.getByRole("button", { name: /switch to light mode/i }));
  expect(document.documentElement.dataset.theme).toBe("light");

  fireEvent.click(screen.getByRole("button", { name: /switch to bahasa indonesia/i }));
  expect(screen.getByRole("tab", { name: "Karya" })).toBeInTheDocument();
});
