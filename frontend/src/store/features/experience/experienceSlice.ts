import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface BulletPoint {
  id: string;
  text: string;
}

export interface ExperienceItem {
  id: string;
  companyName: string;
  jobTitle: string;
  startDate: string;
  endDate: string;
  location: string;
  bulletPoints: BulletPoint[];
}

interface ExperienceState {
  experiences: ExperienceItem[];
  loading: boolean;
  error: string | null;
}

const initialState: ExperienceState = {
  experiences: [],
  loading: false,
  error: null,
};

const experienceSlice = createSlice({
  name: "experience",
  initialState,
  reducers: {
    // Simplified reducers with basic operations
    addExperience: (state, action: PayloadAction<ExperienceItem>) => {
      state.experiences.push(action.payload);
    },
    // Keeping these action types for API compatibility, but with simplified implementation
    updateExperience: () => {
      // Placeholder implementation
    },
    removeExperience: () => {
      // Placeholder implementation
    },
    addBulletPoint: () => {
      // Placeholder implementation
    },
    updateBulletPoint: () => {
      // Placeholder implementation
    },
    removeBulletPoint: () => {
      // Placeholder implementation
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  addExperience,
  updateExperience,
  removeExperience,
  addBulletPoint,
  updateBulletPoint,
  removeBulletPoint,
  clearError,
} = experienceSlice.actions;

export default experienceSlice.reducer;
