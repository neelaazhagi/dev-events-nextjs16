export type EventItem = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "Cloud & DevOps Summit",
    slug: "cloud-devops-summit-2025",
    location: "Mumbai, India",
    date: "2025-11-22",
    time: "10:00 AM",
  },

  {
    image: "/images/event2.png",
    title: "Next.js Conf 2025",
    slug: "nextjs-conf-2025",
    location: "Austin, TX, USA",
    date: "2025-10-15",
    time: "10:00 AM",

  },
  {
    image: "/images/event3.png",
    title: "JavaScript Global Summit",
    slug: "javascript-global-summit",
    location: "London, UK",
    date: "2025-09-21",
    time: "11:00 AM",
  },
  {
    image: "/images/event4.png",
    title: "Frontend Developers Meetup",
    slug: "frontend-developers-meetup",
    location: "Berlin, Germany",
    date: "2025-08-12",
    time: "02:00 PM",
  },
  {
    image: "/images/event5.png",
    title: "Full Stack Conference 2025",
    slug: "fullstack-conference-2025",
    location: "Bangalore, India",
    date: "2025-12-05",
    time: "09:30 AM",
  },
  {
    image: "/images/event6.png",
    title: "AI & Web Development Conference",
    slug: "ai-web-development-conference",
    location: "Hyderabad, India",
    date: "2026-01-18",
    time: "10:30 AM",
  },
  {
    image:"/images/event-full.png",
    title:"open source Summit North America 2026",
    slug:"oss-na-2026",
    location:"vancouver, Canada",
    date:"2026-06-22",
    time:"09:00 PM",
  },

]