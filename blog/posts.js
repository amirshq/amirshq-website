/*
  BLOG POSTS — the single list the blog home page reads.

  To publish a new post:
    1. Copy posts/_template.html to posts/<your-slug>.html and write the post there.
    2. Add an entry to the TOP of the POSTS array below.

  Fields
    slug      file name in posts/ without .html
    title     post title
    excerpt   one or two sentences shown on cards
    category  one of the names in CATEGORIES
    date      "YYYY-MM-DD"
    read      reading time in minutes
    image     path relative to the blog folder (e.g. "../photography/photos/x.jpg")
    featured  true → appears in the big tiles at the top and in "Start here"
    soon      true → shown as "Coming soon" and not clickable (an idea you plan to write)
*/

window.CATEGORIES = [
  { name: "AI Engineering", color: "#2AF5C0" },
  { name: "Ideas",          color: "#A991F5" },
  { name: "Experiences",    color: "#F5B82A" },
  { name: "Night Sky",      color: "#6FA8FF" },
  { name: "Travel",         color: "#FF7A8A" },
  { name: "Career",         color: "#7CE0FF" }
];

window.POSTS = [
  {
    slug: "welcome",
    title: "Why I'm starting this blog",
    excerpt: "A place for the ideas, technical lessons and stories that don't fit in a guide or a photo caption.",
    category: "Ideas",
    date: "2026-11-26",
    read: 2,
    image: "../photography/banner/Main%20Banner.jpg",
    featured: true
  },
  {
    slug: "cortex-twice",
    title: "Building the same RAG chatbot twice: plain Python vs LangGraph",
    excerpt: "What I learned writing Cortex by hand first, then rebuilding it with LangChain and LangGraph.",
    category: "AI Engineering",
    date: "2026-12-01",
    read: 8,
    image: "../photography/banner/AI.jpg",
    featured: true,
    soon: true
  },
  {
    slug: "eclipse-2024",
    title: "Chasing totality: the April 2024 solar eclipse in Canada",
    excerpt: "Planning, weather gambles and the few minutes of the diamond ring.",
    category: "Night Sky",
    date: "2026-12-05",
    read: 6,
    image: "../photography/photos/Diamon%20Ring%20duing%20Canada%20solar%20eclipse%208%20april%202024.png",
    featured: true,
    soon: true
  },
  {
    slug: "phd-to-consulting",
    title: "From a PhD at ÉTS to AI consulting",
    excerpt: "What carried over from research into client work, and what I had to unlearn.",
    category: "Career",
    date: "2026-12-10",
    read: 7,
    image: "../photography/banner/Career.jpg",
    featured: true,
    soon: true
  },
  {
    slug: "pulsar-bot",
    title: "Running an AI-news Telegram bot on a small VPS",
    excerpt: "Notes from deploying and maintaining Pulsar: scheduling, costs and what broke.",
    category: "Experiences",
    date: "2026-12-15",
    read: 5,
    image: "../assets/hero/hero-4.jpg",
    soon: true
  },
  {
    slug: "mont-megantic",
    title: "A night at Mont Mégantic Observatory",
    excerpt: "Dark-sky reserve, cold hands and a sky full of stars.",
    category: "Night Sky",
    date: "2026-12-20",
    read: 4,
    image: "../photography/photos/Mont%20Megantic%20Observatory.JPG",
    soon: true
  },
  {
    slug: "pasargadae",
    title: "Pasargadae under the moonlight",
    excerpt: "Photographing a World Heritage Site at night.",
    category: "Travel",
    date: "2026-12-28",
    read: 4,
    image: "../assets/hero/hero-5.jpg",
    soon: true
  },
  {
    slug: "reviewing-ai-code",
    title: "How much AI-written code should you actually read?",
    excerpt: "Thoughts on trust, proof and review when agents write most of the diff.",
    category: "Ideas",
    date: "2027-01-05",
    read: 6,
    image: "../assets/hero/hero-3.jpg",
    soon: true
  }
];
