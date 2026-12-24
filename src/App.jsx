import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import TeamMemberCard from "./components/TeamMemberCard";
import Footer from "./components/Footer";

const devTeam = [
  {
    id: 1,
    name: "Manar Ali",
    role: "Front-End Developer",
    image: "/team/member1.jpg",
    bio: "React & UI specialist.",
    social: "https://www.linkedin.com",
  },
  {
    id: 2,
    name: "Sara Mahmoud",
    role: "Back-End Developer",
    image: "/team/member2.jpg",
    bio: "APIs, databases & system architecture.",
    social: "https://www.linkedin.com",
  },
];

const designTeam = [
  {
    id: 3,
    name: "Omar Hassan",
    role: "UI/UX Designer",
    image: "/team/member3.jpg",
    bio: "Design systems & interactive prototypes.",
    social: "https://www.linkedin.com",
  },
  {
    id: 4,
    name: "Nour Khaled",
    role: "Brand Designer",
    image: "/team/member4.webp",
    bio: "Visual identity & dark-mode layouts.",
    social: "https://www.linkedin.com",
  },
];

function App() {
  const devTeamCentered = devTeam.length < 4 ? true : false;
  const designTeamCentered = designTeam.length < 4 ? true : false;
  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar />
      <main className="flex-grow-1">
        <Hero title="Meet Our Team" subtitle="The people behind our products" />
        <Section title="Development" centered={devTeamCentered}>
          {devTeam.map((member) => (
            <TeamMemberCard key={member.id} {...member} />
          ))}
        </Section>
        <Section title="Design" centered={designTeamCentered}>
          {designTeam.map((member) => (
            <TeamMemberCard key={member.id} {...member} />
          ))}
        </Section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
