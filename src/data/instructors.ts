export type Instructor = {
  id: string;
  name: string;
  role: string;
  specialty?: string;
  /** Path in public/, e.g. "/instruktorer/rickard.jpg" */
  image?: string;
};

export const INSTRUCTORS: Instructor[] = [
  {
    id: "rickard-åhl",
    name: "Rickard Åhl",
    role: "Instruktör tornerspel",
    specialty: "Vapenhantering",
    // Same photo as his knight card, Storman Åhl
    image: "/stormanåhl.jpg",
  },
  {
    id: "camilla-åhl",
    name: "Camilla Åhl",
    role: "Ridlärare",
    specialty: "Skill at arms",
    // Same photo as her knight card, Riddaren af Apalle
    image: "/riddareapalle.jpg",
  },
  { id: "sandra-åhl", name: "Sandra Åhl", role: "Ridlärare" },
];
