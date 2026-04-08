import { useMemo, useState } from "react";
import { useAuth } from "../context/authState";

const roleProfileContent = {
  user: {
    title: "User Profile",
    subtitle: "Manage account details, hiring preferences, and reviews.",
    fields: ["Full Name", "Email", "Preferred Categories", "Location"],
    highlights: ["4 Active Bookings", "8 Completed Services", "Average Given Rating: 4.8"]
  },
  professional: {
    title: "Professional Profile",
    subtitle: "Showcase your services, pricing, and credentials.",
    fields: ["Display Name", "Service Expertise", "Hourly Rate", "Availability"],
    highlights: ["12 New Leads This Week", "Response Rate: 96%", "Profile Trust Score: 92"]
  },
  admin: {
    title: "Admin Profile",
    subtitle: "Control platform governance and moderation settings.",
    fields: ["Admin Name", "Role Scope", "Notification Rules", "Escalation Contact"],
    highlights: ["User Moderations: 35", "Service Audits: 18", "Policy Updates: 3"]
  },
  support: {
    title: "Support Agent Profile",
    subtitle: "Track inquiry handling and customer satisfaction.",
    fields: ["Agent Name", "Support Queue", "Shift Window", "Escalation Team"],
    highlights: ["Tickets Solved Today: 21", "CSAT: 4.7/5", "Avg Resolution: 14m"]
  }
};

const Profile = () => {
  const { currentUser } = useAuth();
  const activeRole = currentUser?.role || "user";
  const content = roleProfileContent[activeRole] || roleProfileContent.user;
  const initialValues = useMemo(
    () => Object.fromEntries(content.fields.map((field) => [field, ""])),
    [content.fields]
  );
  const [formValues, setFormValues] = useState(initialValues);
  const [saveMessage, setSaveMessage] = useState("");

  const handleFieldUpdate = (field, value) => {
    setFormValues((previous) => ({ ...previous, [field]: value }));
  };

  const handleSave = (event) => {
    event.preventDefault();
    setSaveMessage("Profile updates saved successfully.");
  };

  return (
    <main className="container page-section">
      <section className="section-heading">
        <h2>{content.title}</h2>
        <p>{content.subtitle}</p>
        {currentUser && <p className="profile-user-note">Signed in as {currentUser.name} ({currentUser.email})</p>}
      </section>

      <section className="profile-layout">
        <article className="panel">
          <h3>Profile Details</h3>
          <form className="profile-form" onSubmit={handleSave}>
            {content.fields.map((field) => (
              <label key={field}>
                {field}
                <input
                  placeholder={`Enter ${field.toLowerCase()}`}
                  value={formValues[field] || ""}
                  onChange={(event) => handleFieldUpdate(field, event.target.value)}
                />
              </label>
            ))}

            <button type="submit" className="inline-btn">Save Profile</button>
            {saveMessage && <p className="status-note">{saveMessage}</p>}
          </form>
        </article>

        <article className="panel">
          <h3>Performance Snapshot</h3>
          <ul>
            {content.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
};

export default Profile;