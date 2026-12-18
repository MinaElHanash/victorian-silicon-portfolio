export interface ProjectCard {
  numeral: string;
  title: string;
  line: string;
  meta: string;
  href: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
}

export const PROJECTS: ProjectCard[] = [
  {
    numeral: "i",
    title: "Kanban Studio",
    line: "Full-stack board with multi-user sign-in, drag-and-drop stages, and an AI assistant that edits the board for you.",
    meta: "Next.js · FastAPI · Postgres",
    href: "https://kanban-studio-orcin.vercel.app",
    linkLabel: "Open the live app",
    image: "/media/projects/kanban-studio.jpg",
    imageAlt:
      "Kanban Studio board showing five stages and eight project cards",
  },
  {
    numeral: "ii",
    title: "Gemstone Classification",
    line: "68-class gemstone classifier built on a blind, label-free segmentation pipeline and an unfrozen CNN ensemble.",
    meta: "Computer vision · ECE465",
    href: "https://minaelhanash.github.io/gemstone-classification-cv/",
    linkLabel: "Open the live deck",
    image: "/media/projects/gemstone-deck.jpg",
    imageAlt:
      "Title slide of the automatic gemstone classification presentation",
  },
  {
    numeral: "iii",
    title: "AXI4_UVM",
    line: "SystemVerilog/UVM verification environment for a parameterized AXI4 memory slave, with scoreboard, assertions and coverage.",
    meta: "SystemVerilog · UVM",
    href: "https://github.com/MinaElHanash/AXI4_UVM",
    linkLabel: "View the repository",
    image: "/media/projects/axi4-uvm.jpg",
    imageAlt: "AXI4_UVM repository page on GitHub",
  },
];
