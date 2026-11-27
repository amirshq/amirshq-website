/*
  BLOG POSTS — the list blog/index.html reads. Every essay is hosted on this site
  at posts/<slug>.html (no links out to Medium).

  To add an essay: copy posts/_template.html to posts/<slug>.html, write it,
  then add an entry at the TOP of POSTS.

  Fields
    slug      file name in posts/ without .html
    title     essay title
    excerpt   one or two sentences (used for search engines / future use)
    category  one of the names in CATEGORIES (used by the Topics filter)
    date      "YYYY-MM-DD"
    read      reading time in minutes
    hidden    true → not listed yet
*/


window.CATEGORIES = [
  { name: "AI Industry" },
  { name: "AI Engineering" },
  { name: "RAG & Chatbots" },
  { name: "Backend & APIs" }
];

window.POSTS = [
  {
    title: "Is AI a Bubble? And How to Survive It",
    excerpt: "People keep asking me if AI is a bubble. I build AI systems for clients for a living, so I hear the question a lot.",
    category: "AI Industry",
    date: "2026-11-01",
    slug: "ai-a-bubble-and-how-to-survive-it",
    hidden: true   // member-only on Medium: add posts/ai-a-bubble-and-how-to-survive-it.html, then delete this line
  },
  {
    title: "How I Use Claude Code to Ship Production Code",
    excerpt: "The workflow I use with Claude Code to take changes all the way to production.",
    category: "AI Engineering",
    date: "2026-10-28",
    slug: "how-i-use-claude-code-to-ship-production-code",
    hidden: true   // member-only on Medium: add posts/how-i-use-claude-code-to-ship-production-code.html, then delete this line
  },
  {
    title: "Why Software Engineering Skills Are Still Gold in the AI Era",
    excerpt: "AI can write a function in seconds. It still can’t own a system in production. That gap is where software engineers earn their keep.",
    category: "AI Engineering",
    date: "2026-10-28",
    slug: "why-software-engineering-skills-are-still-gold-in-the-ai-era",
    hidden: true   // member-only on Medium: add posts/why-software-engineering-skills-are-still-gold-in-the-ai-era.html, then delete this line
  },
  {
    title: "The AI Dream Factory: Why Most ‘Make Money with AI’ Gurus Are Selling You a Mirage",
    excerpt: "In the Gold Rush, the people who got rich sold shovels. Today’s AI gurus have found something more profitable: selling the idea of the mine itself.",
    category: "AI Industry",
    date: "2026-03-19",
    read: 7,
    slug: "the-ai-dream-factory-why-most-make-money-with-ai-gurus-are-selling-you-a-mirage"
  },
  {
    title: "Building a Personal Chatbot: Architecture and Foundation (Part 1/10)",
    excerpt: "How to build an enterprise-grade personal assistant using FastAPI, Clean Architecture, and Hugging Face LLMs.",
    category: "RAG & Chatbots",
    date: "2025-12-28",
    read: 5,
    slug: "building-a-personal-chatbot-architecture-and-foundation-part-1-10"
  },
  {
    title: "Why You Don’t Need DTOs If You’re Using SDKs for API Calls",
    excerpt: "Do we need DTOs if we’re already using an SDK? When an SDK is available, much of that work is already done for you.",
    category: "Backend & APIs",
    date: "2025-09-25",
    read: 4,
    slug: "why-you-dont-need-dtos-if-you-re-using-sdks-for-api-calls"
  },
  {
    title: "A Beginner’s Guide: How Web APIs & Backend Services Work Like a Restaurant Kitchen",
    excerpt: "API, controller, server, DTO: the words feel overwhelming at first. But you already understand this — you just don’t know it yet.",
    category: "Backend & APIs",
    date: "2025-09-18",
    read: 4,
    slug: "a-beginners-guide-how-web-apis-backend-services-work-like-a-restaurant-kitchen"
  },
  {
    title: "How I Built a RAG-Based Chatbot: Part 2, Preprocessing and Storing Vectors with process_pdfs",
    excerpt: "Turning raw PDF files into structured embeddings stored in a vector database, so they can be searched and retrieved efficiently.",
    category: "RAG & Chatbots",
    date: "2025-08-19",
    read: 3,
    slug: "how-i-built-a-rag-based-chatbot-part-2-preprocessing-and-storing-vectors-with-process-pdfs"
  },
  {
    title: "How I Built a RAG-Based Chatbot: Part 1, Introduction",
    excerpt: "An introduction to naive RAG: grounding an LLM’s answers in real, user-provided documents instead of pretrained knowledge alone.",
    category: "RAG & Chatbots",
    date: "2025-08-05",
    read: 1,
    slug: "building-a-naive-rag-system-from-scratch-a-10-part-guide-part1-introduction"
  },
  {
    title: "How I Built a RAG-Based Chatbot That Understands Your PDFs",
    excerpt: "From vectorizing PDF documents to querying them with OpenAI and Gradio: building a full-stack document understanding assistant.",
    category: "RAG & Chatbots",
    date: "2025-08-04",
    read: 3,
    slug: "how-i-built-a-rag-based-chatbot-that-understands-your-pdfs"
  }
];
