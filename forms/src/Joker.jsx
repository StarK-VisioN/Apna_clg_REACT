import { useState, useEffect } from "react";   // imported useEffect along with useState

export default function Joker() {
    let [joke, setJoke] = useState({})          // setting joke in empty object
    const URL = "https://official-joke-api.appspot.com/random_joke";

    const getNewJoke = async () => {
        let response = await fetch(URL);
        let jsonResponse = await response.json();
        console.log(jsonResponse);
        setJoke({ setup: jsonResponse.setup, punchline: jsonResponse.punchline });        // to add punchline & setup in {} object
    }

    useEffect(() => {
        getNewJoke();          // fetch joke when component mounts
    }, []);                    // empty dependency array ensures it runs only once

    return (
        <div>
            <h3>Joker!</h3>
            <h2>{joke.setup}</h2>
            <h2>{joke.punchline}</h2>
            <button onClick={getNewJoke}>Get New Joke</button>
        </div>
    )
}
