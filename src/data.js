// Site-wide content. Edit here to update every page that uses it.

export const LINKS = {
  play: "https://play.google.com/store/apps/details?id=com.georgify.beeasy",
  appStore: "https://apps.apple.com/app/georgify/id6762257616",
  webApp: "https://sagvis4xk78cp27xjsb9.share.dreamflow.app/",
  exam: "https://exam.be-easy.org/",
  pjcInterest: "https://forms.gle/zu1sjFDvKCUbfSvf8",
  pjcCertificate: "https://drive.google.com/file/d/10mWk9hAupde4Tdg0VqJexpE6ALRIflV2/view?usp=sharing",
};

export const CONTACT = {
  email: "beeasycooperation@be-easy.org",
  phones: [
    { label: "(+995) 557 977 696", tel: "+995557977696" },
    { label: "(+995) 510 100 176", tel: "+995510100176" },
  ],
  addressLines: ["St. Severian Achareli Street 55/24, Apartment 22", "Batumi, Adjara, Georgia 6004"],
  mapQuery: "Severian Achareli Street 55, Batumi, Georgia",
};

export const SOCIALS = [
  { name: "Facebook", href: "https://www.facebook.com/Beeasy.Co" },
  { name: "Instagram", href: "https://www.instagram.com/beeasyllc/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/beeasy-llc/" },
  { name: "TikTok", href: "https://www.tiktok.com/@beeasy224" },
];

export const PARTNERS = [
  {
    mono: "GPF", name: "Georgian Police Fund", main: "https://policefund.ge",
    text: "A non-commercial charitable fund that supports police officers and their families in Georgia.",
    links: [["Website", "https://policefund.ge"], ["Facebook", "https://www.facebook.com/GEORGIANPOLICEFUND"]],
  },
  {
    mono: "BMA", name: "Batumi Medical Academy", main: "https://bmeda.edu.ge/ka",
    text: "Training healthcare professionals since 1992.",
    links: [["Website", "https://bmeda.edu.ge/ka"], ["Facebook", "https://www.facebook.com/profile.php?id=61565893652679"]],
  },
  {
    mono: "WP", name: "White Perla", main: "https://www.instagram.com/whiteperla_",
    text: "Cultural travel and authentic local experiences.",
    links: [
      ["Facebook", "https://www.facebook.com/profile.php?id=61579069846479"],
      ["Instagram", "https://www.instagram.com/whiteperla_"],
      ["TikTok", "https://www.tiktok.com/@hellowhiteperla_"],
    ],
  },
  {
    mono: "EQ", name: "Equilibrium", main: "https://www.facebook.com/equilibrium.echelon",
    text: "A BEEASY partner organization.",
    links: [["Facebook", "https://www.facebook.com/equilibrium.echelon"]],
  },
  {
    mono: "PJC", name: "Certify Co. LTD", main: "https://www.sikaku.gr.jp/",
    text: "Business-skills certification exams and study guides, including the Practical Japanese Communication Proficiency Test (PJC).",
    links: [
      ["Website", "https://www.sikaku.gr.jp/"],
      ["Facebook", "https://www.facebook.com/PracticalJapaneseCommunicationExam.PJC.official"],
      ["LinkedIn", "https://www.linkedin.com/showcase/pjcbridge/"],
    ],
  },
];

export const WORDS = [
  ["გამარჯობა", "gamarjoba", "hello"],
  ["მადლობა", "madloba", "thank you"],
  ["ნახვამდის", "nakhvamdis", "goodbye"],
  ["ფუტკარი", "p'ut'k'ari", "bee"],
  ["მეგობარი", "megobari", "friend"],
  ["სიყვარული", "siq'varuli", "love"],
  ["ზღვა", "zghva", "sea"],
  ["წყალი", "ts'q'ali", "water"],
  ["პური", "p'uri", "bread"],
  ["ღვინო", "ghvino", "wine"],
  ["სახლი", "sakhli", "house"],
  ["გემრიელი", "gemrieli", "delicious"],
  ["დიახ", "diakh", "yes"],
  ["არა", "ara", "no"],
];

export const PLANS = [
  { id: "basic", name: "Basic", price: "Free", blurb: "Start learning today.", features: ["Core lessons", "Basic lessons", "Ad-supported", "Limited hints"] },
  { id: "standard", name: "Standard", price: "$19.99", per: " /month", blurb: "For steady progress.", featured: true, features: ["Standard course", "Cultural content", "Ad-free", "More hints"] },
  { id: "premium", name: "Premium", price: "$49.99", per: " /month", blurb: "The full immersion.", features: ["AI feedback & chatbot", "Full course with advanced lessons", "Cultural immersion", "Personalized feedback"] },
];

// The 33 letters of the modern Georgian alphabet (Mkhedruli) with their sounds
export const ALPHABET = [
  ["ა", "a"], ["ბ", "b"], ["გ", "g"], ["დ", "d"], ["ე", "e"], ["ვ", "v"], ["ზ", "z"],
  ["თ", "t"], ["ი", "i"], ["კ", "k'"], ["ლ", "l"], ["მ", "m"], ["ნ", "n"], ["ო", "o"],
  ["პ", "p'"], ["ჟ", "zh"], ["რ", "r"], ["ს", "s"], ["ტ", "t'"], ["უ", "u"], ["ფ", "p"],
  ["ქ", "k"], ["ღ", "gh"], ["ყ", "q'"], ["შ", "sh"], ["ჩ", "ch"], ["ც", "ts"], ["ძ", "dz"],
  ["წ", "ts'"], ["ჭ", "ch'"], ["ხ", "kh"], ["ჯ", "j"], ["ჰ", "h"],
];
