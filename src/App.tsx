import './App.css'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/home";
import Header from "./Components/header";
import Footer from "./Components/footer";
import ReportsPage from "./Pages/Reports/report";
import ProjectsPage from "./Pages/Project/ProjectsPage";
import AboutPage from './Pages/About/about';

function App() {

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/report" element={<ReportsPage/>} />
        <Route path="/projects" element={<ProjectsPage/>} />
        <Route path="/about" element={<AboutPage/>} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
