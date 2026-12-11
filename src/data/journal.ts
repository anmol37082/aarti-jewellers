export type JournalArticle = {
  slug: string;
  title: string;
  category: string;
  meta: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  action: string;
  readTime: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const journalArticles: JournalArticle[] = [
  {
    slug: "everyday-gold-your-own",
    title: "Making everyday gold feel like your own",
    category: "STYLE NOTES",
    meta: "JEWELLERY & STYLE",
    excerpt: "Simple ideas for choosing gold pieces that feel personal, comfortable and easy to wear.",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Gold jewellery styled for everyday wear",
    action: "Read article",
    readTime: "4 MIN READ",
    sections: [
      {
        heading: "Begin with the way you live",
        paragraphs: [
          "The most-loved pieces are often the ones that feel effortless. Think about the moments that make up your day, the clothes you reach for often and the pieces you already enjoy wearing.",
          "A fine chain, a considered pair of earrings or a simple ring can bring a quiet sense of finish to everyday dressing. Comfort matters as much as appearance: choose proportions and closures that feel easy from morning to evening.",
        ],
      },
      {
        heading: "Build a collection that feels personal",
        paragraphs: [
          "Start with one piece you naturally reach for, then add designs that sit comfortably alongside it. A little contrast in texture or shape can make a combination feel considered without feeling overdone.",
          "There is no single way to wear gold. Let your choices reflect your own rhythm, and give each piece room to become part of your story.",
        ],
      },
    ],
  },
  {
    slug: "notice-jewellery-details",
    title: "What to notice in the details",
    category: "CRAFT & DETAIL",
    meta: "DESIGN DETAILS",
    excerpt: "A closer look at the small choices in shape, finish and setting that give a piece its character.",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Close detail of a jewellery design",
    action: "Read article",
    readTime: "3 MIN READ",
    sections: [
      {
        heading: "Look beyond the first impression",
        paragraphs: [
          "A jewellery design reveals itself gradually. Notice how its lines meet, how light moves across the surface and how the setting frames each stone or detail.",
          "These small decisions shape the character of a piece. A clean silhouette can feel modern and understated, while fine ornamental work can bring depth and a sense of heritage.",
        ],
      },
      {
        heading: "Consider how it feels to wear",
        paragraphs: [
          "Look at the reverse and edges as well as the front. Smooth finishes, balanced proportions and thoughtful construction all contribute to a piece that feels as good as it looks.",
          "Taking a closer look helps you find the details that speak to you—and the designs you will be glad to wear again and again.",
        ],
      },
    ],
  },
  {
    slug: "keepsake-for-every-occasion",
    title: "A keepsake for every occasion",
    category: "THE GIFT EDIT",
    meta: "GIFTING GUIDE",
    excerpt: "Find a thoughtful jewellery gift by starting with the person, the moment and what they love.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "A fine gold ring chosen as a thoughtful gift",
    action: "Read article",
    readTime: "4 MIN READ",
    sections: [
      {
        heading: "Let the person lead",
        paragraphs: [
          "A meaningful gift begins with the person receiving it. Think about the jewellery they already wear, the colours and shapes they gravitate towards, and whether they prefer something subtle or expressive.",
          "A familiar style can feel reassuring; a small new detail can make the gift feel like a discovery. The best choice is one that feels connected to them, rather than to a rule about what an occasion should mean.",
        ],
      },
      {
        heading: "Choose for the moment and beyond",
        paragraphs: [
          "Mark the occasion with a design they can enjoy well after the day has passed. Consider how often they might wear it and how it could fit with pieces they already treasure.",
          "A keepsake does not need to be elaborate to be memorable. Thought, personal meaning and the care behind the choice are what make it last.",
        ],
      },
    ],
  },
];
