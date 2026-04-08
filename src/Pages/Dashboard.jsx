import { useMemo, useState } from "react";
import { professionals, services, supportTickets } from "../data/mockData";
import { useAuth } from "../context/authState";

const roleLabels = {
  admin: "Admin",
  professional: "Professional",
  user: "User",
  support: "Customer Support"
};

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [activeRole, setActiveRole] = useState(currentUser?.role === "admin" ? "admin" : "user");
  const [serviceListings, setServiceListings] = useState(
    services.map((service, index) => ({
      ...service,
      moderationStatus: index % 2 === 0 ? "Approved" : "Pending"
    }))
  );
  const [tickets, setTickets] = useState(supportTickets);
  const [clientRequests, setClientRequests] = useState([
    { id: 1, title: "Website redesign request for startup", due: "Friday", status: "New" },
    { id: 2, title: "Landing page performance optimization", due: "Monday", status: "In Review" }
  ]);
  const [userFeedback, setUserFeedback] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const adminMetrics = useMemo(
    () => [
      { label: "Total Users", value: "24,280" },
      { label: "Active Professionals", value: `${professionals.length}` },
      { label: "Live Service Listings", value: `${serviceListings.length}` },
      { label: "Open Support Cases", value: `${tickets.filter((ticket) => ticket.status !== "Resolved").length}` }
    ],
    [serviceListings.length, tickets]
  );

  const updateModerationStatus = (serviceId, moderationStatus) => {
    setServiceListings((previous) =>
      previous.map((listing) =>
        listing.id === serviceId ? { ...listing, moderationStatus } : listing
      )
    );
  };

  const resolveTicket = (ticketId) => {
    setTickets((previous) =>
      previous.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, status: "Resolved" } : ticket
      )
    );
  };

  const updateRequest = (requestId, status) => {
    setClientRequests((previous) =>
      previous.map((request) =>
        request.id === requestId ? { ...request, status } : request
      )
    );
  };

  const submitFeedback = (event) => {
    event.preventDefault();
    if (!userFeedback.trim()) {
      setFeedbackMessage("Please enter your feedback before submitting.");
      return;
    }

    setFeedbackMessage("Thank you. Your feedback has been submitted successfully.");
    setUserFeedback("");
  };

  const roleView = {
    admin: (
      <>
        <div className="metrics-grid">
          {adminMetrics.map((item) => (
            <article key={item.label} className="metric-panel">
              <h4>{item.value}</h4>
              <p>{item.label}</p>
            </article>
          ))}
        </div>

        <div className="dashboard-grid">
          <article className="panel">
            <h3>Platform Settings</h3>
            <ul>
              <li>Role access control: Enabled</li>
              <li>Service moderation queue: 12 pending</li>
              <li>Automated fraud checks: Active</li>
            </ul>
          </article>

          <article className="panel">
            <h3>Service Listing Management</h3>
            <ul>
              {serviceListings.map((service) => (
                <li key={service.id}>
                  <div className="row-spread">
                    <span>{service.name} - {service.category}</span>
                    <strong>{service.moderationStatus}</strong>
                  </div>

                  <div className="action-group">
                    <button className="inline-btn" onClick={() => updateModerationStatus(service.id, "Approved")}>
                      Approve
                    </button>
                    <button className="inline-btn secondary" onClick={() => updateModerationStatus(service.id, "Pending")}>
                      Mark Pending
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </>
    ),
    professional: (
      <div className="dashboard-grid">
        <article className="panel">
          <h3>My Profile Completion</h3>
          <p>82% complete. Add portfolio projects and certification to boost trust.</p>
          <button className="inline-btn">Complete Profile</button>
        </article>

        <article className="panel">
          <h3>My Service Listings</h3>
          <ul>
            {services.filter((service) => service.professionalId === 2).map((service) => (
              <li key={service.id}>{service.name} - ${service.price}</li>
            ))}
          </ul>
        </article>

        <article className="panel">
          <h3>Client Requests</h3>
          <ul>
            {clientRequests.map((request) => (
              <li key={request.id}>
                <div className="row-spread">
                  <span>{request.title} - Due {request.due}</span>
                  <strong>{request.status}</strong>
                </div>

                <div className="action-group">
                  <button className="inline-btn" onClick={() => updateRequest(request.id, "Accepted")}>
                    Accept
                  </button>
                  <button className="inline-btn secondary" onClick={() => updateRequest(request.id, "In Review")}>
                    Review
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </article>
      </div>
    ),
    user: (
      <div className="dashboard-grid">
        <article className="panel">
          <h3>Hire Progress</h3>
          <ul>
            <li>Electrical Inspection - Scheduled for Apr 12</li>
            <li>UI/UX Design Package - Proposal received</li>
          </ul>
        </article>

        <article className="panel">
          <h3>Saved Professionals</h3>
          <ul>
            {professionals.slice(0, 3).map((professional) => (
              <li key={professional.id}>{professional.name} - {professional.title}</li>
            ))}
          </ul>
        </article>

        <article className="panel">
          <h3>Feedback</h3>
          <p>Rate your latest completed booking to improve recommendations.</p>
          <form className="compact-form" onSubmit={submitFeedback}>
            <textarea
              rows="3"
              value={userFeedback}
              onChange={(event) => setUserFeedback(event.target.value)}
              placeholder="Share your service experience"
            />
            <button type="submit" className="inline-btn">Submit Feedback</button>
            {feedbackMessage && <p className="status-note">{feedbackMessage}</p>}
          </form>
        </article>
      </div>
    ),
    support: (
      <div className="dashboard-grid">
        <article className="panel">
          <h3>Open Inquiries</h3>
          <ul>
            {tickets.map((ticket) => (
              <li key={ticket.id}>
                <div className="row-spread">
                  <span><strong>{ticket.id}</strong> - {ticket.issue} ({ticket.priority})</span>
                  <strong>{ticket.status}</strong>
                </div>

                <div className="action-group">
                  <button className="inline-btn" onClick={() => resolveTicket(ticket.id)}>
                    Resolve
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </article>

        <article className="panel">
          <h3>Issue Resolution</h3>
          <ul>
            <li>Average first response time: 4m 20s</li>
            <li>Resolution SLA compliance: 97.4%</li>
            <li>Escalation ratio: 6%</li>
          </ul>
        </article>
      </div>
    )
  };

  return (
    <main className="container page-section">
      <section className="section-heading dashboard-head">
        <h2>Operations Dashboard</h2>
        <p>
          Manage platform activities with role-focused workflows{currentUser ? ` for ${currentUser.name}.` : "."}
        </p>
      </section>

      <section className="role-tabs" aria-label="Role selection">
        {Object.entries(roleLabels).map(([value, label]) => (
          <button
            key={value}
            className={activeRole === value ? "tab active" : "tab"}
            onClick={() => setActiveRole(value)}
          >
            {label}
          </button>
        ))}
      </section>

      <section className="role-panel">
        <h3>{roleLabels[activeRole]} View</h3>
        {roleView[activeRole]}
      </section>
    </main>
  );
};

export default Dashboard;