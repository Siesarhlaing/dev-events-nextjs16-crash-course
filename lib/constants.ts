export interface FullEvent {
    image: string;
    title: string;
    slug: string;
    location: string;
    date: string;
    time: string;
  }
  
  export interface SimpleEvent {
    image: string;
    title: string;
    slug?: undefined;
    location?: undefined;
    date?: undefined;
    time?: undefined;
  }
  
  export type EventItem = FullEvent | SimpleEvent;
  
  export const events: EventItem[] = [
    {
      image: "/images/event1.png",
      title: "Next.js Conf 2026",
      slug: "nextjs-conf-2026",
      location: "San Francisco, CA & Virtual",
      date: "October 22, 2026",
      time: "09:00 AM - 05:00 PM PST",
    },
    {
      image: "/images/event2.png",
      title: "Global AI Hackathon",
      slug: "global-ai-hackathon-2026",
      location: "London, UK & Online",
      date: "July 15-17, 2026",
      time: "10:00 AM - 05:00 PM PST",
    },
    {
      image: "/images/event3.png",
      title: "React & TypeScript Monthly Meetup",
      slug: "react-ts-monthly-meetup",
      location: "Tech Hub NYC & Zoom",
      date: "August 12, 2026",
      time: "06:30 PM - 09:00 PM EST",
    },
    {
      image: "/images/event4.png",
      title: "Mystery Tech Keynote Announcement",
      slug: "global-ai-hackathon-2026",
      location: "London, UK & Online",
      date: "July 15-17, 2026",
      time: "07:30 PM - 10:00 PM EST",
      // This item uses the SimpleEvent structure to test your array's union type!
    },
    {
      image: "/images/event5.png",
      title: "Vue Forge Hackathon",
      slug: "vue-forge-2026",
      location: "Fully Remote",
      date: "September 05, 2026",
      time: "10:00 AM UTC",
    },
    {
      image: "/images/event6.png",
      title: "Join our Community Discord Server",
      slug: "global-ai-hackathon-2026",
      location: "London, UK & Online",
      date: "July 15-17, 2026",
      time: "01:00 PM UTC",
      // Another simple item without event details
    }
  ];