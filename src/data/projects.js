import polymerPreview from "../assets/projects/polymer-site-preview.jpg";
import polymerDetail from "../assets/projects/polymer-hero-photo.jpg";
import swimPreview from "../assets/projects/swim-site-preview.jpg";
import swimDetail from "../assets/projects/swim-gallery-swimmer.jpg";
import bakeryPreview from "../assets/projects/bakery-site-preview.jpg";
import bakeryDetail from "../assets/projects/bakery-detail.jpg";

// Add new case studies here — each entry renders as a full showcase block
// in the "Selected Work" section, in the order listed. `previewImage` is
// the large site screenshot; `detailImage` is the smaller overlapping photo.
export const projects = [
  {
    id: "polymerconnect",
    name: "PolymerConnect",
    category: "Business Website",
    status: "live",
    statusLabel: "Live Project",
    description: "A modern business website for showcasing products and the company online.",
    tech: ["React", "Vite", "Tailwind CSS"],
    cta: "View Project",
    link: "/showcase/polymerconnect/",
    previewImage: polymerPreview,
    detailImage: polymerDetail,
    tilt: -2,
  },
  {
    id: "swim-institute",
    name: "Swimming Institute",
    category: "Sports & Booking Website",
    status: "concept",
    statusLabel: "Demo / Concept",
    description: "A booking-driven concept site for memberships, slots and customer accounts.",
    tech: ["React", "Vite", "Tailwind CSS"],
    cta: "View Demo",
    link: "/showcase/swimming-institute/",
    previewImage: swimPreview,
    detailImage: swimDetail,
    tilt: 2,
  },
  {
    id: "hearth-and-crumb",
    name: "Hearth & Crumb",
    category: "Bakery Website",
    status: "concept",
    statusLabel: "Demo / Concept",
    description: "An editorial bakery brand built around real photography, craft and story.",
    tech: ["React", "Vite", "Tailwind CSS"],
    cta: "View Demo",
    link: "/showcase/hearth-and-crumb/",
    previewImage: bakeryPreview,
    detailImage: bakeryDetail,
    tilt: -2,
  },
];
