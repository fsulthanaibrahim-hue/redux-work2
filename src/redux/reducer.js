const initialState = {
    loading: false,
    joke: "",
    error: "",
};

export const jokeReducer = (state = initialState, action) => {
    switch (action.type) {
        case "FETCH_JOKE_LOADING":
            return { ...state, loading: true, error: "" };
        case "FETCH_JOKE_SUCCESS":
            return { loading: false, joke: action.payload, error: "" };
        case "FETCH_JOKE_ERROR":
            return { loading: false, joke: "", error: action.payload };
        default:
            return state;
    }
};

