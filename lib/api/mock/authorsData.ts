import type { Author, Review } from "@/types";
import { allBooks } from "./booksData";

// ─── Authors Pool ──────────────────────────────────────────────────────────────

export const allAuthors: Author[] = [
  {
    id: "1",
    slug: "jk-rowling",
    name: "J.K. Rowling",
    photo: "https://picsum.photos/seed/author-jk-rowling/400/400",
    bio: "British author best known for creating the Harry Potter series, one of the most popular and influential fantasy stories in the world. Rowling's books have sold more than 500 million copies worldwide, making her the best-selling living author. Her writing spans children's fiction, young adult novels, crime fiction, and screenplays.",
    genreTags: ["Fantasy", "Fiction", "Young Adult", "Classic"],
    newReleases: allBooks.filter((b) =>
      ["harry-potter-sorcerers-stone", "harry-potter-chamber-of-secrets", "death-before-breakfast"].includes(b.slug)
    ),
  },
  {
    id: "2",
    slug: "chetan-bhagat",
    name: "Chetan Bhagat",
    photo: "https://picsum.photos/seed/author-chetan-bhagat/400/400",
    bio: "Chetan Bhagat is an Indian author, columnist, and screenwriter. His novels focus on young urban middle-class Indians and have been bestsellers in India for over two decades. He is widely credited with getting an entire generation of Indians to read English fiction.",
    genreTags: ["Fiction", "Indian Literature", "Campus Fiction"],
    newReleases: allBooks.filter((b) => b.slug === "five-point-someone"),
  },
  {
    id: "3",
    slug: "arundhati-roy",
    name: "Arundhati Roy",
    photo: "https://picsum.photos/seed/author-arundhati-roy/400/400",
    bio: "Arundhati Roy is an Indian author and political activist whose debut novel, The God of Small Things, won the Booker Prize in 1997. Known for her passionate involvement in environmental and human rights causes, she is one of India's most celebrated contemporary writers.",
    genreTags: ["Fiction", "Indian Literature", "Political Fiction"],
    newReleases: allBooks.filter((b) => b.slug === "the-god-of-small-things"),
  },
  {
    id: "4",
    slug: "ashwin-sanghi",
    name: "Ashwin Sanghi",
    photo: "https://picsum.photos/seed/author-ashwin-sanghi/400/400",
    bio: "Ashwin Sanghi is one of India's leading English thriller writers. He is the author of the Bharat Series of mythological thrillers. He is listed as one of Forbes India Celebrity 100 and has won several prestigious awards for his work.",
    genreTags: ["Historical Fiction", "Thriller", "Indian Literature"],
    newReleases: allBooks.filter((b) => b.slug === "chanakya-chant"),
  },
  {
    id: "5",
    slug: "morgan-housel",
    name: "Morgan Housel",
    photo: "https://picsum.photos/seed/author-morgan-housel/400/400",
    bio: "Morgan Housel is a partner at The Collaborative Fund and a former columnist at The Motley Fool and The Wall Street Journal. He is a two-time winner of the Best in Business award from the Society of American Business Editors and Writers.",
    genreTags: ["Finance", "Business", "Non Fiction"],
    newReleases: allBooks.filter((b) =>
      ["the-psychology-of-money", "the-richest-man-in-babylon"].includes(b.slug)
    ),
  },
  {
    id: "6",
    slug: "james-clear",
    name: "James Clear",
    photo: "https://picsum.photos/seed/author-james-clear/400/400",
    bio: "James Clear is an author, speaker, and expert on habits and decision-making. His website, JamesClear.com, receives millions of visitors each month, and hundreds of thousands subscribe to his weekly email newsletter. Atomic Habits has sold over 15 million copies.",
    genreTags: ["Self Help", "Productivity", "Psychology"],
    newReleases: allBooks.filter((b) => b.slug === "atomic-habits"),
  },
  {
    id: "7",
    slug: "yuval-noah-harari",
    name: "Yuval Noah Harari",
    photo: "https://picsum.photos/seed/author-yuval-harari/400/400",
    bio: "Yuval Noah Harari is an Israeli public intellectual, historian, and professor at the Department of History at the Hebrew University of Jerusalem. He is the author of the bestselling books Sapiens, Homo Deus, and 21 Lessons for the 21st Century.",
    genreTags: ["Non Fiction", "History", "Philosophy"],
    newReleases: allBooks.filter((b) => b.slug === "sapiens"),
  },
  {
    id: "8",
    slug: "paulo-coelho",
    name: "Paulo Coelho",
    photo: "https://picsum.photos/seed/author-paulo-coelho/400/400",
    bio: "Paulo Coelho is the author of The Alchemist, which has become one of the best-selling books in history. Born in 1947 in Rio de Janeiro, Brazil, Paulo Coelho is one of the most widely read authors in the world today, having sold more than 225 million books worldwide.",
    genreTags: ["Fiction", "Philosophy", "Spirituality"],
    newReleases: allBooks.filter((b) => b.slug === "the-alchemist"),
  },
  {
    id: "9",
    slug: "gillian-flynn",
    name: "Gillian Flynn",
    photo: "https://picsum.photos/seed/author-gillian-flynn/400/400",
    bio: "Gillian Flynn is an American novelist, screenwriter, and former television critic. Her works include Sharp Objects, Dark Places, and Gone Girl. Gone Girl debuted at number one on the New York Times bestseller list and remained on the list for over eight years.",
    genreTags: ["Crime Fiction", "Thriller", "Mystery"],
    newReleases: allBooks.filter((b) =>
      ["gone-girl", "the-silent-patient"].includes(b.slug)
    ),
  },
  {
    id: "10",
    slug: "alex-michaelides",
    name: "Alex Michaelides",
    photo: "https://picsum.photos/seed/author-alex-michaelides/400/400",
    bio: "Alex Michaelides is a British-Cypriot author and screenwriter. He is best known for his debut thriller novel, The Silent Patient, which became an instant #1 New York Times bestseller and sold over seven million copies worldwide.",
    genreTags: ["Crime Fiction", "Psychological Thriller", "Mystery"],
    newReleases: allBooks.filter((b) => b.slug === "the-silent-patient"),
  },
];

export const authorsBySlug = new Map(allAuthors.map((a) => [a.slug, a]));

// ─── Famous Authors (avatar row on Home) ──────────────────────────────────────
export const famousAuthorSlugs = [
  "jk-rowling",
  "chetan-bhagat",
  "arundhati-roy",
  "ashwin-sanghi",
  "paulo-coelho",
  "morgan-housel",
  "james-clear",
  "yuval-noah-harari",
];

// ─── "Speak with Authors" Shelf Authors ───────────────────────────────────────
export const speakWithAuthorSlugs = [
  "jk-rowling",
  "chetan-bhagat",
  "morgan-housel",
  "james-clear",
  "gillian-flynn",
  "paulo-coelho",
];

// ─── Reviews ──────────────────────────────────────────────────────────────────

export const reviewsByBookSlug: Record<string, Review[]> = {
  "death-before-breakfast": [
    {
      id: "r1",
      user: "Vinujo",
      avatar: "https://picsum.photos/seed/reviewer-vinujo/80/80",
      rating: 5,
      body: "An absolute page-turner. The mystery unfolds beautifully, and Inspector Merritt is one of the most compelling fictional detectives I have encountered in years. The Victorian atmosphere is so perfectly rendered.",
      date: "2026-01-15",
    },
    {
      id: "r2",
      user: "Priya Nair",
      avatar: "https://picsum.photos/seed/reviewer-priya/80/80",
      rating: 4,
      body: "Loved the period detail and the characterisation of the manor's household. The poisoning plot felt fresh, and the resolution genuinely surprised me. Would have liked a slightly shorter middle section, but overall highly recommended.",
      date: "2026-02-03",
    },
    {
      id: "r3",
      user: "ArjunReads",
      avatar: "https://picsum.photos/seed/reviewer-arjun/80/80",
      rating: 4,
      body: "A delightful homage to the golden age of detective fiction. The clues are fairly planted and the final reveal is satisfying. The AI chat feature made re-reading the clues so much more fun!",
      date: "2026-02-20",
    },
    {
      id: "r4",
      user: "Kavitha S.",
      avatar: "https://picsum.photos/seed/reviewer-kavitha/80/80",
      rating: 5,
      body: "I read this in one sitting. The opening chapter sets the tone brilliantly — foggy Victorian morning, a dead patriarch, and a dozen suspects. Cannot wait for the sequel.",
      date: "2026-03-08",
    },
    {
      id: "r5",
      user: "Rajan Kumar",
      avatar: "https://picsum.photos/seed/reviewer-rajan/80/80",
      rating: 3,
      body: "Good but not great. The mystery is well-plotted but some of the secondary characters felt underdeveloped. Still worth reading for the atmosphere alone.",
      date: "2026-03-22",
    },
  ],
};
