export const categories = [
  { id: 1, name: "Home Services", icon: "🏠", description: "Repairs, maintenance, and home improvements" },
  { id: 2, name: "Technology", icon: "💻", description: "Web, mobile, and software development" },
  { id: 3, name: "Design & Creative", icon: "🎨", description: "Branding, UI/UX, and creative assets" },
  { id: 4, name: "Education", icon: "📚", description: "Tutoring, coaching, and workshops" },
  { id: 5, name: "Health & Wellness", icon: "💪", description: "Training, nutrition, and well-being" },
  { id: 6, name: "Business", icon: "💼", description: "Consulting, operations, and growth support" }
];

export const professionals = [
  {
    id: 1,
    name: "John Doe",
    title: "Master Electrician",
    rating: 4.8,
    reviews: 127,
    category: "Home Services",
    bio: "Certified electrician with 15 years of experience.",
    price: 75,
    location: "New York, NY",
    verified: true,
    avatar: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    id: 2,
    name: "Sarah Smith",
    title: "Full Stack Developer",
    rating: 4.9,
    reviews: 89,
    category: "Technology",
    bio: "Experienced developer specializing in React and Node.js.",
    price: 120,
    location: "San Francisco, CA",
    verified: true,
    avatar: "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    id: 3,
    name: "Mike Wilson",
    title: "Professional Plumber",
    rating: 4.7,
    reviews: 203,
    category: "Home Services",
    bio: "Licensed plumber available 24/7 for emergencies.",
    price: 85,
    location: "Chicago, IL",
    verified: true,
    avatar: "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    id: 4,
    name: "Emily Chen",
    title: "UX/UI Designer",
    rating: 5.0,
    reviews: 64,
    category: "Design & Creative",
    bio: "Award-winning designer for web and mobile apps.",
    price: 95,
    location: "Los Angeles, CA",
    verified: true,
    avatar: "https://randomuser.me/api/portraits/women/4.jpg"
  },
  {
    id: 5,
    name: "David Brown",
    title: "Personal Trainer",
    rating: 4.9,
    reviews: 156,
    category: "Health & Wellness",
    bio: "Certified trainer specializing in strength and weight loss.",
    price: 60,
    location: "Miami, FL",
    verified: true,
    avatar: "https://randomuser.me/api/portraits/men/5.jpg"
  },
  {
    id: 6,
    name: "Lisa Johnson",
    title: "Math Tutor",
    rating: 4.8,
    reviews: 92,
    category: "Education",
    bio: "PhD in Mathematics with 8 years of teaching experience.",
    price: 50,
    location: "Boston, MA",
    verified: false,
    avatar: "https://randomuser.me/api/portraits/women/6.jpg"
  }
];

export const services = [
  {
    id: 1,
    name: "Electrical Inspection & Repair",
    category: "Home Services",
    description: "Complete electrical system inspection and repair.",
    duration: "2-3 hours",
    professionalId: 1,
    price: 150
  },
  {
    id: 2,
    name: "Web Application Development",
    category: "Technology",
    description: "Custom web app development using React and Node.",
    duration: "2-4 weeks",
    professionalId: 2,
    price: 5000
  },
  {
    id: 3,
    name: "Plumbing Emergency Service",
    category: "Home Services",
    description: "24/7 emergency plumbing services.",
    duration: "1-2 hours",
    professionalId: 3,
    price: 200
  },
  {
    id: 4,
    name: "UI/UX Design Package",
    category: "Design & Creative",
    description: "Complete UI/UX design solution.",
    duration: "2-3 weeks",
    professionalId: 4,
    price: 2500
  },
  {
    id: 5,
    name: "Personal Training Session",
    category: "Health & Wellness",
    description: "One-on-one personalized training.",
    duration: "1 hour",
    professionalId: 5,
    price: 75
  },
  {
    id: 6,
    name: "Mathematics Tutoring",
    category: "Education",
    description: "Personalized math tutoring for all levels.",
    duration: "1 hour",
    professionalId: 6,
    price: 60
  }
];

export const platformMetrics = [
  { id: 1, label: "Professionals", value: "10,000+" },
  { id: 2, label: "Services", value: "50,000+" },
  { id: 3, label: "Happy Clients", value: "100,000+" }
];

export const supportTickets = [
  { id: "SUP-1382", user: "Aarav K", issue: "Payment pending after booking", priority: "High", status: "Open" },
  { id: "SUP-1383", user: "Mia T", issue: "Need reschedule support", priority: "Medium", status: "In Progress" },
  { id: "SUP-1384", user: "Leo P", issue: "Professional did not arrive", priority: "High", status: "Escalated" }
];