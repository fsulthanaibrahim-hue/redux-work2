import { createSelector } from "reselect";

const selectUserState = (state) => state.users;

export const selectActiveUsers = createSelector(
    [selectUserState],
    (usersState) => usersState.users.filter((user) => user.id <= 5)
);

