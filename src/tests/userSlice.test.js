import reducer, { fetchStart, fetchSuccess, fetchError } from "../features/userSlice";

describe("userSlice tests", () => {
    it ("should return initial state", () => {
        expect(reducer(undefined, { type: "" })).toEqual({
            users: [],
            loading: false,
            error: null,
        });
    });

    it("should handle fetchStart", () => {
        const prevState = { users: [], loading: false, error: null };
        const newState = reducer (prevState, fetchStart());
        expect(newState.loading).toBe(true);
    });

    it("should handle fetchSuccess", () => {
        const prevState = { users: [], loading: true, error: null };
        const sampleData = [{ id: 1, name: "John" }];
        const newState = reducer(prevState, fetchSuccess(sampleData));
        expect(newState.users.length).toBe(1);
        expect(newState.loading).toBe(false);
    });

    it("should handle fetchError", () => {
        const prevState = { users: [], loading: true, error: null };
        const newState = reducer(prevState, fetchError("Network error"));
        expect(newState.error).toBe("Network error");
        expect(newState.loading).toBe(false);
    });
});


