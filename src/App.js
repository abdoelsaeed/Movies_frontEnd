
/* eslint-disable no-unreachable */
import { useState, useEffect,useRef } from "react";
import StarRating from './StarRating' 
import { useMovies } from "./useMovies";
import { useLocalStorageState } from "./useLocalStorageState";
import { useKey } from "./useKey";

const average = (arr) => {
  const sum = arr.reduce((acc, val) => acc + val, 0);
  return sum / arr.length;
};
const KEY = '18c87661';
  function App() {
    const [query, setQuery] = useState('inception');

    const [selectedId,setSelectedId] = useState(null);
    const [watched, setWatched] = useLocalStorageState([],'watched')  
    function handleSelectMovie(id){
      setSelectedId((selectedId)=>(id===selectedId?null:id));
    }
    
    function handleDeleteWatched(id){
      setWatched((watched)=>watched.filter(movie=>movie.imdbID!==id))
    }

    function hadleCloseMovie(){
      setSelectedId(null);
    }

    function handleAddWatched(movie){
      const isMovieInWatched = watched.some(
        (watchedMovie) => watchedMovie.imdbID === movie.imdbID
      );
      if(!isMovieInWatched){
        setWatched(watched=>[...watched,movie])
        // localStorage.setItem("watched", JSON.stringify([...watched,movie]));
      }
    }


    const {movies, isloading, error} =useMovies(query)

    return (
      <>
        <NavBar>
          <Logo />
          <Search query={query} setQuery={setQuery} />
          <NumResults movies={movies} />
        </NavBar>

        <Main>
          <Box>
            {isloading ? (
              <Loader />
            ) : error ? (
              <ErrorMessage message={error} />
            ) : (
              <MovieList
                movies={movies}
                handleSelectMovie={handleSelectMovie}
              />
            )}
          </Box>
          <Box>
            {selectedId ? (
              <MovieDatils
                selectedId={selectedId}
                hadleCloseMovie={hadleCloseMovie}
                handleAddWatched={handleAddWatched}
                watched={watched}
              />
            ) : (
              <>
                <WatchedSummary watched={watched} />
                <WatchedList
                  watched={watched}
                  handleDeleteWatched={handleDeleteWatched}
                />
              </>
            )}
          </Box>
        </Main>
      </>
    );
  }

function Loader(){
  return(
    <p className="loader">Loading...</p>
  )
}

function ErrorMessage({message}){
  return (
    <p className="error">
      <span>⚠️</span>
      {message}
    </p>
  );
}

function NavBar({ children }) {
  return <nav className="nav-bar">{children}</nav>;
}

function Logo(){
  return (
    <div className="logo">
      <span role="img">🍿</span>
      <h1>UsePopcorn</h1>
    </div>
  );
}

function Search({ query, setQuery }) {
  const inputElement = useRef(null)
  
  useKey('Enter',function(){
    if (document.activeElement === inputElement.current) return;
    inputElement.current.focus();
    setQuery("");
  })

  return (
    <input
      type="text"
      placeholder="Search movies..."
      className="search"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      ref={inputElement}
    />
  );
}

function NumResults({ movies }) {
  return (
    <p className="num-results">
      Found <strong>{movies.length}</strong> results
    </p>
  );
}

function Main({children}){

    return (
      <main className="main">
        {children}
      </main>
    );
}

function Box({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="box">
      <button
        className="btn-toggle"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? "−" : "+"}
      </button>
      {isOpen && children}
    </div>
  );
}


function Movie({movie,handleSelectMovie}){
  return (
    <li key={movie.imdbID} onClick={() => handleSelectMovie(movie.imdbID)}>
      <img src={movie.Poster} alt={movie.Title} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>📝</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}
function MovieList({movies,handleSelectMovie}){

  return(  <ul className="list list-movies">
      {movies?.map((movie) => (
      <Movie movie={movie} handleSelectMovie={handleSelectMovie}/>
      ))}
    </ul>
  )
}

// function WatchedBox() {
  //   const [watched, setWatched] = useState(tempWatchedData);
//   const [isOpen2, setIsOpen2] = useState(true);


//   return (
//     <div className="box">
//       <button
//         className="btn-toggle"
//         onClick={() => setIsOpen2((open) => !open)}
//       >
//         {isOpen2 ? "-" : "+"}
//       </button>
//       {isOpen2 && (
//         <>
//           <WatchedSummary watched={watched}/>
//           <WatchedList watched={watched}/>
//         </>
//       )}
//     </div>
//   );
// }


function MovieDatils({
  selectedId,
  hadleCloseMovie,
  handleAddWatched,
  watched,
}) {
  const [movie, setMovie] = useState({});
  const [isLoading, setisLoading] = useState(false);
  const [userRating, setUserRating] = useState("");

  const countRef = useRef(0)
  useEffect(function(){
    if(userRating)countRef.current = countRef.current + 1;

  },[userRating])
  
  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating, 
    Plot: plot,
    Released: realeased,
    Director: director,
    Genre: genre,
    Actors: actors,
  } = movie;
  const isWatched = watched.some((movie) => movie.imdbID === selectedId);
  const watchedUserRatting = watched?.find((movie)=>movie.imdbID === selectedId)?.userRating;
  
  function handleAdd() {
    const newWatchedMovie = {
      imdbID: selectedId,
      title,
      year,
      poster,
      runtime: Number(runtime.split(" ").at(0)),
      imdbRating: Number(imdbRating),
      userRating,
    };
    handleAddWatched(newWatchedMovie);
    hadleCloseMovie();
  }

  useKey("Escape", hadleCloseMovie);

  useEffect(
    function () {
      async function getMovieDetails() {
        setisLoading(true);
            

        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`
        );
        const data = await res.json();
        setMovie(data);
        setisLoading(false);
        
      }
      getMovieDetails();
    },
    [selectedId]
  );

  useEffect(function (){
    if(!title) return;
    document.title=title
    // clean up
    return function(){
      document.title = 'usePopcorn';
    }
  },[title])


  return (
    <div className="details">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <header>
            <button className="btn-back" onClick={hadleCloseMovie}>
              &larr;
            </button>
            <img src={poster} alt={`Poster of ${movie} movie`} />
            <div className="details-overview">
              <h2>{title}</h2>
              <p>
                {realeased} &bull; {runtime}
              </p>
              <p>
                {genre}
                <span>⭐</span>
                {imdbRating} IMDb rating
              </p>
            </div>
          </header>
          <section>
            <div className="rating">
              {!isWatched ? (
                <>
                  <StarRating
                    maxRating={10}
                    size={24}
                    onSetRating={setUserRating}
                  />
                  {userRating > 0 && (
                    <button className="btn-add" onClick={handleAdd}>
                      Add to list
                    </button>
                  )}
                </>
              ) : (
                <p>
                  You rated with movie {watchedUserRatting}
                  <span>⭐️</span>
                </p>
              )}
            </div>
            {/* ...rest of the code... */}
          </section>
        </>
      )}
    </div>
  );
}

function WatchedSummary({ watched }) {
  const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
  const avgUserRating = average(watched.map((movie) => movie.userRating));
  const avgRuntime = average(watched.map((movie) => movie.runtime));

  return (
    <div className="summary">
      <h2>Movies you watched</h2>
      <div>
        <p>
          <span>#️⃣</span>
          <span>{watched.length} movies</span>
        </p>

        <p>
          <span>⭐️</span>
          <span>{isNaN(avgImdbRating.toFixed(2)) ? "N/A" : avgImdbRating.toFixed(1)}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{isNaN(avgUserRating.toFixed(2)) ? "N/A" : avgUserRating.toFixed(1)}</span>
        </p>

        <p>
          <span>⏳</span>
          <span>{avgRuntime} min</span>
        </p>
      </div>
    </div>
  );
}

function WatchedList({ watched, handleDeleteWatched }) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMovie
          movie={movie}
          key={movie.imdbID}
          handleDeleteWatched={handleDeleteWatched}
        />
      ))}
    </ul>
  );
}

function WatchedMovie({ movie, handleDeleteWatched }) {
  return (
    <li key={movie.imdbID}>
      <img src={movie.poster} alt={`${movie.title} poster`} />
      <h3>{movie.title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.runtime} min</span>
        </p>
        <button
          className="btn-delete"
          onClick={() => handleDeleteWatched(movie.imdbID)}
        >
          X
        </button>
      </div>
    </li>
  );
}


export default App;
