import { createSelector } from "reselect";

const selectUsers = (state) => state.users;
const selectPosts = (state) => state.posts;

export const selectUserById = (userId) => 
    createSelector([selectUsers], (users) => users[userId]);

export const selectPostsByUser = (userId) => 
    createSelector([selectUsers, selectPosts], (users, posts) => {
        const user = users[userId];
        if (!user) return [];
        return user.postIds.map((id) => posts[id]);
    });


