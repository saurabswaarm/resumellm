import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import experienceReducer from "@/store/features/experience/experienceSlice";
import ExperienceSection from "../ExperienceSection";

// Setup test store
const renderWithRedux = (
  component: React.ReactNode,
  {
    initialState = {
      experiences: [],
      loading: false,
      error: null,
    },
    store = configureStore({
      reducer: {
        experience: experienceReducer,
      },
      preloadedState: {
        experience: initialState,
      },
    }),
  } = {}
) => {
  return {
    ...render(<Provider store={store}>{component}</Provider>),
    store,
  };
};

describe("ExperienceSection", () => {
  it("renders the simplified component correctly", () => {
    renderWithRedux(<ExperienceSection />);
    expect(screen.getByText("Experience Section")).toBeInTheDocument();
    expect(
      screen.getByText("This section has been simplified")
    ).toBeInTheDocument();

    // Using a more flexible matcher to handle text with line breaks
    const paragraph = screen.getByText((content) =>
      content.includes("Experience section functionality has been removed")
    );
    expect(paragraph).toBeInTheDocument();
    expect(paragraph.textContent).toContain("This is a placeholder component");
  });
});
