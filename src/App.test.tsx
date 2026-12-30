import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("Allenki.SYS Portfolio", () => {
  it("renders hero headline, capabilities, expertise, and featured deck", () => {
    render(<App />);
    expect(
      screen.getByText(/I engineer AI-powered applications and intelligent systems/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Building intelligent systems\. Engineering meaningful solutions\./i),
    ).toBeInTheDocument();
    expect(screen.getByText(/What I Can Build/i)).toBeInTheDocument();
    expect(screen.getByText(/Core Engineering & AI Stack/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "SafeWatch" })).toBeInTheDocument();
  });

  it("cycles cards in the shuffle deck and opens case study modal", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /Next project card/i }));
    expect(screen.getByText(/CARD 02 \/ 06/i)).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: /Case Study/i })[0]);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("runs commands in the interactive terminal", () => {
    render(<App />);

    const input = screen.getByLabelText(/Terminal command input/i);
    fireEvent.change(input, { target: { value: "whoami" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });
    expect(screen.getByText(/@allenkisairakesh/i)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "unknowncmd" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });
    expect(screen.getByText(/Unknown command:/i)).toBeInTheDocument();
  });

  it("opens command palette and switches between deck and grid project views", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /^Open command palette$/i }));
    expect(screen.getByRole("dialog", { name: /Command Palette/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Close command palette/i }));

    fireEvent.click(screen.getByRole("button", { name: /^Grid$/i }));
    expect(screen.getByRole("heading", { name: "StrataForge" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "MEDADAPT" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "AksharaAI" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "RAKSHA-Edge" })).toBeInTheDocument();
  });

  it("renders floating dock and opens resume and admin modals", () => {
    render(<App />);
    expect(screen.getByRole("navigation", { name: /Quick Floating Dock/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /LinkedIn profile/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /View Resume/i }));
    expect(screen.getByRole("dialog", { name: /Allenki Sai Rakesh/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Close resume preview/i }));

    fireEvent.click(screen.getByRole("button", { name: /^Admin$/i }));
    expect(screen.getByRole("dialog", { name: /Admin Panel/i })).toBeInTheDocument();
  });
});
