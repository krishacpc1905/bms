import { Route, Routes } from "react-router-dom"
import Headers from "./components/shared/header"
import Footer from "./components/shared/footer"
import Home from "./pages/Home"
import About from "./pages/About"
import Movies from "./pages/Movies"
import MovieDetails from "./pages/MovieDetails"
function App() {

  return (
    <>
  <div className="flex flex-col min-h-screen">
    <main  className="flex-grow">
      <Headers /> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile/:id" element={<About />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        {/* Add more routes here. */}
      </Routes>
      <Footer />
    </main>
  </div>
  
    </>
  )
}

export default App
