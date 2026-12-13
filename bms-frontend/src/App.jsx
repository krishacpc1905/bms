import { Route, Routes } from "react-router-dom"
import Headers from "./components/shared/header"
import Footer from "./components/shared/footer"
import Home from "./pages/Home"
import Movies from "./pages/Movies"
import MovieDetails from "./pages/MovieDetails"
import Profile from "./pages/Profiles"
import Discovery from "./pages/Discovery"
function App() {

  return (
    <>
  <div className="flex flex-col min-h-screen">
    <main  className="flex-grow">
      <Headers /> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/stream" element={<Discovery key="stream" category="stream" />} />
        <Route path="/events" element={<Discovery key="events" category="events" />} />
        <Route path="/plays" element={<Discovery key="plays" category="plays" />} />
        <Route path="/sports" element={<Discovery key="sports" category="sports" />} />
        <Route path="/activities" element={<Discovery key="activities" category="activities" />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <Footer />
    </main>
  </div>
  
    </>
  )
}

export default App
