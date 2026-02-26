import "./home.css";
import dataImg from "../assets/Images/data.png";
import businessImg from "../assets/Images/business.png";
import pythonImg from "../assets/Images/python.png";
import { FiClock, FiGlobe } from "react-icons/fi";   // ✅ added


const courses = [
  {
    title: "Data Analyst",
    hours: "160 hrs",
    trainer: "Aravind",
    desc: "Learn analysis, visualization, Excel, SQL, Python & Power BI",
    image: dataImg
  },
  {
    title: "Business Analyst",
    hours: "90 hrs",
    trainer: "Santhosha",
    desc: "Master business requirements & decision making skills",
    image: businessImg
  },
  {
    title: "Python Full Stack",
    hours: "160 hrs",
    trainer: "Aravind",
    desc: "Frontend + Backend development using Django & React And MySql",
    image: pythonImg
  }
];

function Home() {
  return (
    <div className="home">

      <p className="tag">FEATURED PROGRAMS</p>
      <h1>Journey Through Programs That Elevate You!</h1>

      <div className="card-wrapper">
        {courses.map((c, i) => (
          <div className="course-card" key={i}>

            <div className="image-container">
              <img src={c.image} alt={c.title} />
              <span className="badge">Hybrid</span>

              <div className="hours">
                <FiClock /> {c.hours}
              </div>
            </div>

            <div className="card-content">
              <h3>{c.title}</h3>
              <p>{c.desc}</p>

              <div className="trainer">
                Trainer: <b>{c.trainer}</b>
              </div>

              {/* 🌍 Language Icon */}
              <div className="language">
                <FiGlobe /> Telugu, English
              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Home;