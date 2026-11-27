/*
  BLOG POSTS — the single list the blog home page reads.
  Every essay currently lives on Medium (https://medium.com/@amir.shahcheraghian);
  cards open the essay there in a new tab.

  To add a new essay: put a new entry at the TOP of POSTS.

  Fields
    title     essay title
    excerpt   one or two sentences shown on cards
    category  one of the names in CATEGORIES
    date      "YYYY-MM-DD"
    read      reading time in minutes (optional; leave out if unknown)
    image     cover image URL
    url       link to the essay (Medium URL). Leave out and set slug instead
              to host a post on this site at posts/<slug>.html (see posts/_template.html).
    featured  true → appears in the big tiles at the top and in "Start here"
*/

window.MEDIUM_PROFILE = "https://medium.com/@amir.shahcheraghian";

window.CATEGORIES = [
  { name: "AI Industry",       color: "#A991F5" },
  { name: "AI Engineering",    color: "#2AF5C0" },
  { name: "RAG & Chatbots",    color: "#6FA8FF" },
  { name: "Backend & APIs",    color: "#F5B82A" }
];

window.POSTS = [
  {
    title: "Is AI a Bubble? And How to Survive It",
    excerpt: "People keep asking me if AI is a bubble. I build AI systems for clients for a living, so I hear the question a lot.",
    category: "AI Industry",
    date: "2026-11-01",
    image: "https://cdn-images-1.medium.com/max/1376/1*Dq2DD9izAiIRcgDkJjTiqA.jpeg",
    url: "https://medium.com/@amir.shahcheraghian/ai-a-bubble-and-how-to-survive-it-9f41c2ab1643",
    featured: true
  },
  {
    title: "How I Use Claude Code to Ship Production Code",
    excerpt: "The workflow I use with Claude Code to take changes all the way to production.",
    category: "AI Engineering",
    date: "2026-10-28",
    image: "https://cdn-images-1.medium.com/max/2000/1*i6tq3BZirLUV0Wj_EmT0ug.png",
    url: "https://medium.com/@amir.shahcheraghian/how-i-use-claude-code-to-ship-production-code-a2ba7b8dfbd9",
    featured: true
  },
  {
    title: "Why Software Engineering Skills Are Still Gold in the AI Era",
    excerpt: "AI can write a function in seconds. It still can’t own a system in production. That gap is where software engineers earn their keep.",
    category: "AI Engineering",
    date: "2026-10-28",
    image: "https://cdn-images-1.medium.com/max/1408/1*c79qV2h-yJfF_v5RKgBbxA.jpeg",
    url: "https://medium.com/@amir.shahcheraghian/why-software-engineering-skills-are-still-gold-in-the-ai-era-e436e24cad7d",
    featured: true
  },
  {
    title: "The AI Dream Factory: Why Most ‘Make Money with AI’ Gurus Are Selling You a Mirage",
    excerpt: "In the Gold Rush, the people who got rich sold shovels. Today’s AI gurus have found something more profitable: selling the idea of the mine itself.",
    category: "AI Industry",
    date: "2026-03-19",
    read: 7,
    image: "https://cdn-images-1.medium.com/max/1024/1*p8DUeFXMQe6zbz7KuBKETA.png",
    url: "https://medium.com/@amir.shahcheraghian/the-ai-dream-factory-why-most-make-money-with-ai-gurus-are-selling-you-a-mirage-2780f0e5518f",
    featured: true
  },
  {
    title: "Building a Personal Chatbot: Architecture and Foundation (Part 1/10)",
    excerpt: "How to build an enterprise-grade personal assistant using FastAPI, Clean Architecture, and Hugging Face LLMs.",
    category: "RAG & Chatbots",
    date: "2025-12-28",
    read: 5,
    image: "https://cdn-images-1.medium.com/max/1024/1*LSduKPIM4J-861CSJoIBnA.png",
    url: "https://medium.com/@amir.shahcheraghian/building-a-personal-chatbot-architecture-and-foundation-part-1-10-5e5985cb0fd9"
  },
  {
    title: "Why You Don’t Need DTOs If You’re Using SDKs for API Calls",
    excerpt: "Do we need DTOs if we’re already using an SDK? When an SDK is available, much of that work is already done for you.",
    category: "Backend & APIs",
    date: "2025-09-25",
    read: 4,
    image: "https://cdn-images-1.medium.com/max/1024/1*_tku6qPGHtC9X2hnzgpXKA.png",
    url: "https://medium.com/@amir.shahcheraghian/why-you-dont-need-dtos-if-you-re-using-sdks-for-api-calls-7f1ab7320693"
  },
  {
    title: "A Beginner’s Guide: How Web APIs & Backend Services Work Like a Restaurant Kitchen",
    excerpt: "API, controller, server, DTO: the words feel overwhelming at first. But you already understand this — you just don’t know it yet.",
    category: "Backend & APIs",
    date: "2025-09-18",
    read: 4,
    image: "https://cdn-images-1.medium.com/max/1024/1*-UosdnvoKAgoZ_fUhT0vwg.png",
    url: "https://medium.com/@amir.shahcheraghian/a-beginners-guide-how-web-apis-backend-services-work-like-a-restaurant-kitchen-4f6a6dad4de5"
  },
  {
    title: "How I Built a RAG-Based Chatbot: Part 2, Preprocessing and Storing Vectors with process_pdfs",
    excerpt: "Turning raw PDF files into structured embeddings stored in a vector database, so they can be searched and retrieved efficiently.",
    category: "RAG & Chatbots",
    date: "2025-08-19",
    read: 3,
    image: "https://cdn-images-1.medium.com/max/1024/1*4tdWTF-YMi958Vd0QPtaxA.png",
    url: "https://medium.com/@amir.shahcheraghian/how-i-built-a-rag-based-chatbot-part-2-preprocessing-and-storing-vectors-with-process-pdfs-bc8bf5c8af76"
  },
  {
    title: "How I Built a RAG-Based Chatbot: Part 1, Introduction",
    excerpt: "An introduction to naive RAG: grounding an LLM’s answers in real, user-provided documents instead of pretrained knowledge alone.",
    category: "RAG & Chatbots",
    date: "2025-08-05",
    read: 1,
    image: "https://cdn-images-1.medium.com/max/1024/1*Xfw-5cw7QGiKb4GLMn4k5g.png",
    url: "https://medium.com/@amir.shahcheraghian/building-a-naive-rag-system-from-scratch-a-10-part-guide-part1-introduction-63821a53efb4"
  },
  {
    title: "How I Built a RAG-Based Chatbot That Understands Your PDFs",
    excerpt: "From vectorizing PDF documents to querying them with OpenAI and Gradio: building a full-stack document understanding assistant.",
    category: "RAG & Chatbots",
    date: "2025-08-04",
    read: 3,
    image: "https://cdn-images-1.medium.com/max/1024/1*-NhbBmp7MMw_Hulz5DCV-g.png",
    url: "https://medium.com/@amir.shahcheraghian/how-i-built-a-rag-based-chatbot-that-understands-your-pdfs-8229e6ce9b9d"
  }
];
