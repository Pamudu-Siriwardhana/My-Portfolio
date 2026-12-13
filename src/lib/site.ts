/** The sections of the one-page home, in order. Drives the nav and the side rail. */
export const sections = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "certifications", label: "Certifications" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
