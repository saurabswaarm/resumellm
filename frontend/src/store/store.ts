import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/user/userSlice";
import experienceReducer from "./features/experience/experienceSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    experience: experienceReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
