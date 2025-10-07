export type Post = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
};

export const posts: Post[] = [
  {
    id: "welcome",
    title: "welcome to my notes",
    date: "2025-10-07",
    excerpt: "an intro to this site.",
    content:
      "<p>This is a blog built with Next.js app router and Tailwind documenting my brain while I try to land a software engineering job.</p>",
  },
  {
    id: "brain-fog",
    title: "brain fog",
    date: "2025-10-7",
    excerpt: "i cant seem to pass my technical interviews anymore",
    content:
      "<p>recently it feels like i cant have a clear thought process anymore and i get forgetful of what i am implementing in the middle. i think my interviewing techniques didnt change but somethings wrong</p>",
  },
];
