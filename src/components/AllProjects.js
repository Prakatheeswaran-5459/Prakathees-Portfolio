import Footer from "./Footer";
import ViewAllProjects from "./ViewAllProjects";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

function AllProjects() {
  const navigate = useNavigate();

  return (
    <div>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "8px 16px",
            backgroundColor: "#00bcd4",
            border: "none",
            borderRadius: "5px",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          ← Back to Home
        </button>
      </div>

      <ViewAllProjects />
      <Footer />
    </div>
  );
}

export default AllProjects;