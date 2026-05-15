import "./styles.css";

import { members } from "./data";
import MemberCard from "./components/MemberCard";

export default function App() {
  return (
    <div className="activity1">

      <div className="activity1-header">
        <h1>
          Meet Our Group
        </h1>

        <p>
          This activity introduces the members of the group,
          their roles, responsibilities, and personal
          information. It showcases collaboration,
          teamwork, and modern ReactJS UI development.
        </p>
      </div>

      <div className="members-grid">
        {members.map((member, index) => (
          <MemberCard
            key={index}
            member={member}
            index={index}
          />
        ))}
      </div>

    </div>
  );
}