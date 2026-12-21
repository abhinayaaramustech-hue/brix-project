import React from "react";
import "./App.css";

const teamMembers = [
  {
    id: 1,
    name: "Shashwat Panigrahi",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYRpwry8l_anNnG5uxJTGrxGOBj9dZrR1ILcqY5xThzw&s=10",
    description:
      "Building cutting-edge AI solutions for the real estate industry.",
    linkedin: "https://www.linkedin.com/",
    twitter: "https://x.com/",
  },
  {
    id: 2,
    name: "Samuel E Katsaros",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYAf6BuPm0XMnrN2ib9O3EfgK0OL1m3DprwIkiJSGw5A&s=10",
    description:
      "Managing financial operations and driving sustainable growth.",
    linkedin: "https://www.linkedin.com/",
    twitter: "https://x.com/",
  },
  {
    id: 3,
    name: "Yusuf Fakhriddinov",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
    description:
      "Leading the vision and strategy for revolutionizing real estate with AI.",
    linkedin: "https://www.linkedin.com/",
    twitter: "https://x.com/",
  },
];

function Header() {
  return (
    <header className="navbar">
      <div className="logo">BRIX</div>

      <nav className="nav-links">
        <a href="#team">What We Do</a>
        <a href="#team">Pricing</a>
        <a href="#team">Our Team</a>
      </nav>

      <button
        className="demo-btn"
        onClick={() => alert("Welcome to BRIX!")}
      >
        Try Demo ↗
      </button>
    </header>
  );
}

function TeamCard({ member }) {
  return (
    <div className="team-card">

      <img
        src={member.image}
        alt={member.name}
        className="profile-image"
      />

      <h3>{member.name}</h3>

      <p className="description">
        {member.description}
      </p>

      <div className="social-links">
        <a
          href={member.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          in
        </a>

        <a
          href={member.twitter}
          target="_blank"
          rel="noreferrer"
          aria-label="X"
        >
          𝕏
        </a>
      </div>

      <button
        className="call-btn"
        onClick={() => alert("Book a call with " + member.name)}
      >
        Book a call
      </button>

    </div>
  );
}

function App() {
  return (
    <div className="main-container">

      <Header />

      <section className="team-section" id="team">

        <h1>Team</h1>

        <div className="team-container">

          {teamMembers.map((member) => (
            <TeamCard
              key={member.id}
              member={member}
            />
          ))}

        </div>

      </section>

    </div>
  );
}

export default App;
