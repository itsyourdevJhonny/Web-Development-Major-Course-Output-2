import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ActivityCard from "../components/ActivityCard";
import Footer from "../components/Footer";

import "../styles/home.css";

function Home() {
  const activities = [
    {
      id: 1,
      title: "Activity 1",
      desc: "Interactive Todo List Application with dynamic state management.",
      link: "/activity1",
    },
    {
      id: 2,
      title: "Activity 2",
      desc: "Data collection form system with real-time display functionality.",
      link: "/activity2",
    },
    {
      id: 3,
      title: "Activity 3",
      desc: "Data fetching from JSON file with dynamic interactive cards.",
      link: "/activity3",
    },
    {
      id: 4,
      title: "Activity 4",
      desc: "Advanced API integration project using React architecture.",
      link: "/activity4",
    },
  ];

  return (
    <div className="home">
      <Navbar />

      <Hero />

      <section className="activities-section" id="activities">
        <div className="section-header">
          <span>OUR PROJECTS</span>

          <h2>Compilation of Activities</h2>

          <p>
            Organized course outputs showcasing completed activities and project
            implementations.
          </p>
        </div>

        <div className="activities-grid">
          {activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-content">
          <span>ABOUT US</span>

          <h2>ReactJS Developers</h2>

          <p>
            We create modern, interactive, and visually engaging web
            applications using ReactJS, Framer Motion, and modern frontend
            technologies.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
