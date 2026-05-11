import './App.css'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/home";
import Header from "./Components/header";
import Footer from "./Components/footer";
import ReportsPage from "./Pages/Reports/reportsPage";
import ProjectsPage from "./Pages/Project/ProjectsPage";
import AboutPage from './Pages/About/about';
import ForestLossVis from './Pages/Maps/forestLossVis';
import RegionalForestMeasuresPage from "./Pages/Project/RegionalForestRehab";

import { Toaster } from "react-hot-toast";

function App() {

  return (
    <Router>
       <Toaster position="top-right" />
      <Header />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/report" element={<ReportsPage/>} />
        <Route path="/projects" element={<ProjectsPage/>} />
        <Route path="/about" element={<AboutPage/>} />
        <Route path="/explore" element={<ForestLossVis />} />

        <Route path="/projects/regional-measures" element={<RegionalForestMeasuresPage />} />


      </Routes>
      <Footer />
    </Router>
  )
}

export default App
