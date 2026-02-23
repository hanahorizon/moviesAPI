import { useState, useEffect } from "react";
import Card from "../components/Cards/Card";
import '../Styles/Home.css'

const Home = () => {
  const [movieData, setMovieData] = useState([]);
  const API_KEY = "444b7667be2e5fc8d54f086c79185862";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`,
        );

        const data = await response.json();
        setMovieData(data.results);
      } catch (error) {
        alert("Error fetching data");
      }
    };

    fetchData();
  }, []);

  // console.log(movieData);

  return (
    <>
      <div className="container">
        <h1 className="heading">POPULAR MOVIES</h1>
        <div className="movie-container">
          {movieData.map((items) => (
            <Card
              key={items.id}
              title={items.title}
              imageUrl={`https://image.tmdb.org/t/p/w500${items.poster_path}`}
            />
          ))}
        </div>
      </div>
    </>
  );
};
export default Home;
