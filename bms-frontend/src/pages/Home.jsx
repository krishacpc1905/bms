import React from "react";
import BannerSlide from "../components/shared/BannerSlide";
import RecommendedMovies from "../components/shared/RecommendedMovies";
import LiveEvents from "../components/shared/LiveEvents";
import "./css/home.css";

const Home = () => {
  return (
    <div className="home-page">
        <h1 className="home-page__heading">Welcome to the Home Page</h1>

        <BannerSlide />
        <RecommendedMovies />
        <LiveEvents />
    </div>
  );
}
export default Home;
