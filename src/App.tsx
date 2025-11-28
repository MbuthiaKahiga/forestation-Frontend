import './App.css'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/home";
import Header from "./Components/header";
import Footer from "./Components/footer";
import ReportsPage from "./Pages/Reports/report";

function App() {

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/report" element={<ReportsPage/>} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
