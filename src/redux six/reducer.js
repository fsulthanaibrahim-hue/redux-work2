const initialState = {
    users: {
        1: { id: 1, name: "Aisha", postIds: [1, 2] },
    },
    posts: {
        1: { id: 1, title: "Redux Basics" },
        2: { id: 2, title: "Redux Thunk" },
    },
};
export const appReducer = (state = initialState, action) => state;
