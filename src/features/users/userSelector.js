import { createSelector } from "@reduxjs/toolkit";

export const selectUsersState = (state) => state.users;

export const selectUsers = createSelector(
  selectUsersState,
  (users) => users.data
);

export const selectUserLoading = createSelector(
  selectUsersState,
  (users) => users.loading
);

export const selectUsersError = createSelector(
  selectUsersState,
  (users) => users.error
);
