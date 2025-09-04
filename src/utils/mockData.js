// frontend/src/utils/mockData.js

/**
 * This file contains mock data to simulate a backend API.
 * It helps in building and testing the UI components without
 * needing a live database connection.
 */

// Mock data for grants, loans, and training opportunities
export const mockOpportunities = [
  {
    id: "opp1",
    type: "Grant",
    title: "Youth Startup Grant 2025",
    organization: "Innovation Hub Uganda",
    description:
      "A grant for early-stage tech startups led by young entrepreneurs. Up to $5,000 in equity-free funding.",
    deadline: "2025-10-15T23:59:59Z",
    tags: ["Tech", "Funding", "Youth"],
  },
  {
    id: "opp2",
    type: "Training",
    title: "Digital Marketing Masterclass",
    organization: "Hive Colab",
    description:
      "A 4-week intensive training program covering SEO, social media marketing, and content strategy.",
    deadline: "2025-09-20T23:59:59Z",
    tags: ["Skilling", "Marketing", "Workshop"],
  },
  {
    id: "opp3",
    type: "Loan",
    title: "AgriBusiness Loan for Youth",
    organization: "Centenary Bank",
    description:
      "Low-interest loans specifically for young Ugandans starting or scaling a business in the agriculture sector.",
    deadline: "2025-12-31T23:59:59Z",
    tags: ["Agriculture", "Finance", "SME"],
  },
];

// Mock data for the digital skills marketplace
export const mockSkills = [
  {
    id: "skill1",
    userName: "Susan Nabatanzi",
    userAvatar: "/images/avatars/avatar-1.png", // Assumes you have placeholder images
    skill: "Professional Tailoring & Design",
    location: "Paidha, Zombo",
    description:
      "Custom-made modern and traditional outfits for all occasions. Available for bulk orders.",
    rating: 4.8,
  },
  {
    id: "skill2",
    userName: "Jacob Okello",
    userAvatar: "/images/avatars/avatar-2.png",
    skill: "Welding and Metal Fabrication",
    location: "Nebbi Town",
    description:
      "High-quality metal doors, windows, and gates. On-site welding services also available.",
    rating: 4.9,
  },
  {
    id: "skill3",
    userName: "Alice Achan",
    userAvatar: "/images/avatars/avatar-3.png",
    skill: "Graphic Design & Branding",
    location: "Madi Okollo",
    description:
      "Logo design, business cards, and social media branding packages for small businesses.",
    rating: 5.0,
  },
];

// Mock data for job listings
export const mockJobs = [
  {
    id: "job1",
    title: "Sales Agent for Solar Products",
    company: "SunPower Uganda",
    location: "Zombo District (Remote)",
    type: "Commission-based",
    description:
      "We are looking for motivated sales agents to distribute our solar lanterns in rural communities. Training provided.",
  },
  {
    id: "job2",
    title: "Motorcycle Mechanic (Bodaboda)",
    company: "Local Garage",
    location: "Nebbi Town",
    type: "Full-time",
    description:
      "Experienced motorcycle mechanic needed for a busy garage. Must have own tools.",
  },
];
export const mockMentors = [
  {
    id: 1,
    name: "Douglas Kings Kato",
    title: "Software Engineer & Tech Entrepreneur",
    image: "/images/avatars/mentor-1.jpg",
    rating: 4.9,
    location: "Kampala",
    experience: 5,
    specialties: ["Web Development", "Tech Leadership", "Startup Strategy"],
    reviews: 28,
  },
  {
    id: 2,
    name: "Damien Kigenyi",
    title: "Marketing Director & Business Coach",
    image: "/images/avatars/mentor-2.jpg",
    rating: 4.8,
    location: "Entebbe",
    experience: 7,
    specialties: ["Digital Marketing", "Business Strategy", "Brand Building"],
    reviews: 35,
  },
  {
    id: 3,
    name: "Florence Namatovu",
    title: "Financial Analyst & Investment Advisor",
    image: "/images/avatars/mentor-3.jpg",
    rating: 4.9,
    location: "Kampala",
    experience: 6,
    specialties: ["Finance", "Investment Planning", "SME Funding"],
    reviews: 22,
  },
];

export const mockTestimonials = [
  {
    id: 1,
    name: "Emmanuel Kigozi",
    title: "Founder, EcoFarm Solutions",
    image: null,
    quote:
      "YouthConnect connected me with the perfect mentor who helped me secure my first major funding.",
  },
  {
    id: 2,
    name: "Priscilla Namukasa",
    title: "CEO, TechHer Uganda",
    image: null,
    quote:
      "The community support and learning resources have been transformational. I went from just an idea to a profitable business in 8 months.",
  },
  {
    id: 3,
    name: "Joseph Ssemakula",
    title: "Founder, Green Energy Co.",
    image: null,
    quote:
      "The mentorship program opened doors to partnerships I never thought possible.",
  },
];
