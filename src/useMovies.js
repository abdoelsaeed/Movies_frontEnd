import { useState, useEffect, useRef } from "react";
const KEY = "18c87661";

export function useMovies(query) {
    const [movies, setMovies] = useState([]);
    const [isloading, setisLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(
        function () {
        // create clean up function to remove the unnessery request
        const controller = new AbortController();
        async function fetchMovies() {
            try {
            setisLoading(true);
            setError("");
            const res = await fetch(
                `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
                { signal: controller.signal }
            );
            if (!res.ok) throw new Error("Somethig went wrong");
            const data = await res.json();
            if (data.Response === "False") throw new Error("Movie not found");
            setMovies(data.Search);
            setError("");
            } catch (err) {
            console.error("Failed to fetch movies:", err);
            if (err.name !== "AbortError") {
                setError(err.message);
            }
            // if (err.name !== "AbortError") {
            //   setError(err.message);
            // } "AbortError" دي اللي هي جايه من الكلين اب بتاعت ان بفضل ابعت ريكوستات علي الفاضي
            } finally {
            setisLoading(false);
            }
        }
        if (query.length < 3) {
            setMovies([]);
            setError("");
            return;
        }
        fetchMovies();

        // clean up function
        return function () {
            controller.abort();
        };
        },
        [query]
    );

    return {movies, isloading, error}
}
