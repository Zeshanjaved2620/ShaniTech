export interface Article {
  id: string;
  cat: string;
  color: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  read: string;
}
export const articles: Article[] = [
  
   {
  id: "password-is-dead",

  cat: "Cybersecurity",

  color: "#FFB454",

  title: "The Password Is Dead — So Why Are We Still Typing Them?",

  excerpt:
    "Passkeys promised to kill the password years ago. A look at why adoption is finally catching up in 2026.",

  content: `
# The Password Is Dead

Passwords have protected online accounts for decades, but they also create major security risks.

## Why Passkeys Matter

Passkeys remove the need to remember passwords while providing stronger protection against phishing attacks.

## Conclusion

The future of authentication is passwordless, and more companies are adopting passkeys every year.
`,

  author: "Zeshan Ahmed",

  date: "Jun 28",

  read: "7 min",
},
  
  {
    id: "unique-name",
content: `Complete article yahan likho...`,
author: "Zeshan Ahmed",
    cat: "Web Development",
    color: "#6C8CFF",
    title: "Server Components Are Rewriting the Rules of the Frontend",
    excerpt:
      "A practical look at what actually changes in your architecture when you go all-in on server-first rendering.",
    date: "Jun 24",
    read: "9 min",
  },
  {
    id: "unique-name",
content: `Complete article yahan likho...`,
author: "Zeshan Ahmed",
    cat: "Gadgets",
    color: "#59E8C4",
    title: "We Tested Six 'Smart' Home Hubs So You Don't Have To",
    excerpt:
      "Matter was supposed to fix interoperability. Here's how close the ecosystem actually got this year.",
    date: "Jun 20",
    read: "6 min",
  },
  {
    id: "unique-name",
content: `Complete article yahan likho...`,
author: "Zeshan Ahmed",
    cat: "Artificial Intelligence",
    color: "#FF8FA3",
    title: "Small Models, Big Claims: Benchmarking the New Wave of SLMs",
    excerpt:
      "Sub-3B parameter models are catching up fast on narrow tasks. We ran the numbers ourselves.",
    date: "Jun 16",
    read: "11 min",
  },
  {
    id: "unique-name",
content: `Complete article yahan likho...`,
author: "Zeshan Ahmed",
    cat: "Cloud & DevOps",
    color: "#B39CFF",
    title: "Your CI Pipeline Is Probably Wasting 40% of Its Budget",
    excerpt:
      "A teardown of common pipeline anti-patterns, and the caching tricks that actually move the needle.",
    date: "Jun 11",
    read: "8 min",
  },
  {
    id: "unique-name",
content: `Complete article yahan likho...`,
author: "Zeshan Ahmed",
    cat: "Startups",
    color: "#59E8C4",
    title: "Bootstrapped to 7 Figures: One Founder's Unfashionable Playbook",
    excerpt:
      "No funding round, no growth hacks — just a founder who said no to almost everything.",
    date: "Jun 05",
    read: "10 min",
  },
];

