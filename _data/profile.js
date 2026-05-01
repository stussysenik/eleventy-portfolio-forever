export const profile = {
  name: "Stüssy Senik",
  taglines: [
    { lang: "de", text: "Design Engineer · Creative" },
    { lang: "ja", text: "クリエイティブ・テクノロジスト" },
  ],
  shortBio:
    "Building at the intersection of engineering, science, creativity, filmmaking, and design. Focused on design experiences + details, things that perform, minimalism, simplicity.",
  longBio: `I'm a formally trained Software Engineer turned Artist & self-taught Designer with over 8 years of experience crafting delight through impactful interfaces, experiences & artifacts.

My practice focuses on the application of computational techniques as a tool to augment the design & art direction process. I'm a creator at heart & I'm deeply passionate about:

a) Building platforms & systems that enable creation, encourage tinkering while empowering businesses and individual creators

b) Designing novel, effective interactive experiences that challenge the status quo`,
  location: "NYC / PRAGUE",
  available: true,
  email: "itsmxzou@gmail.com",
  edition: "01",
  createdDate: "January 2026",
};

export const siteConfig = {
  name: profile.name,
  title: profile.name,
  tagline: profile.taglines[0].text,
};
