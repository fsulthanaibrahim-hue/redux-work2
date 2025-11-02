export const fetchJoke = () => {
    return async (dispatch) => {
        dispatch({ type: "FETCH_JOKE_LOADING" });

        try {
            const res = await fetch ("https://official-joke-api.appspot.com/random_joke");
            const data = await res.json();
            const jokeText = `${data.setup} 😂 ${data.punchline}`;

            dispatch({ type: "FETCH_JOKE_SUCCESS", payload: jokeText });
        } catch (error) {
            dispatch({ type: "FETCH_JOKE_ERROR", payload: error.message });
        }
    };
};