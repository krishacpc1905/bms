import { Route, Routes } from "react-router-dom"
import Headers from "./components/shared/header"
import Footer from "./components/shared/footer"
function App() {

  return (
    <>
  <div className="flex flex-col min-h-screen">
    <main  className="flex-grow">
      <Headers /> 
      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/profile/:id" element={<h1>About Page</h1>} />
        <Route path="/movies" element={<h1>Movies Page</h1>} />
        {/* Add more routes here. */}
      </Routes>
      <Footer />
    </main>
  </div>
  
    </>
  )
}

export default App
