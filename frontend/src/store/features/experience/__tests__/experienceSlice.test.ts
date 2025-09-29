import { describe, it, expect } from "vitest";
import experienceReducer, { addExperience } from "../experienceSlice";
import { configureStore } from "@reduxjs/toolkit";

describe("experience slice", () => {
  it("should handle initial state", () => {
    expect(experienceReducer(undefined, { type: "unknown" })).toEqual({
      experiences: [],
      loading: false,
      error: null,
    });
  });

  it("should handle addExperience", () => {
    const store = configureStore({
      reducer: {
        experience: experienceReducer,
      },
    });

    const experienceItem = {
      id: "1",
      companyName: "Test Company",
      jobTitle: "Software Engineer",
      startDate: "2020-01",
      endDate: "2022-01",
      location: "Remote",
      bulletPoints: [],
    };

    store.dispatch(addExperience(experienceItem));

    const state = store.getState().experience;
    expect(state.experiences.length).toBe(1);
    expect(state.experiences[0]).toEqual(experienceItem);
  });
});
