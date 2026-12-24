import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SubmitComplaint from "./pages/SubmitComplaint.jsx";
import Complaints from "./pages/Complaints.jsx";
import ComplaintDetails from "./pages/ComplaintDetails.jsx";

function Layout() {
  const name = import.meta.env.VITE_STUDENT_NAME || "Abhishek Kumar";
  const roll = import.meta.env.VITE_STUDENT_ROLL_NUMBER || "2500320100044";

  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-wrap">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/submit" element={<SubmitComplaint />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/complaints/:id" element={<ComplaintDetails />} />
          <Route
            path="*"
            element={
              <section className="panel">
                <h1>Page not found</h1>
                <a href="/">Go to dashboard</a>
              </section>
            }
          />
        </Routes>
      </main>
      <footer className="site-footer">
        CampusCare · {name} · Roll No. {roll}
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
