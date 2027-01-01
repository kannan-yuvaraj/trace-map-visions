import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it, vi } from "vitest";
import Dashboard from "@/pages/Dashboard";

vi.mock("@/components/tracetruth/DashboardTabs", () => ({ default: () => null }));

it("never presents the sample report as a check of what the visitor typed", async () => {
  render(
    <MemoryRouter initialEntries={[{ pathname: "/dashboard", state: { query: "my neighbour's claim" } }]}>
      <Dashboard />
    </MemoryRouter>,
  );
  const note = await screen.findByRole("note", {}, { timeout: 9000 });
  expect(note).toHaveTextContent("made-up example");
  expect(note).toHaveTextContent('didn\'t check "my neighbour\'s claim"');
}, 10000);
