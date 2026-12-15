export const IMG = {
  logo: "https://static.wixstatic.com/media/2139b1_7ae8a5e47ad64316b6934fecf97e76f0~mv2.webp",
  hero: "https://static.wixstatic.com/media/2139b1_41dfabf11a3d4f0cbec521ee2787fba1~mv2.jpg",
  classroom: "https://static.wixstatic.com/media/2139b1_4419dc51e9ca4e8d8f509fd8bd14dfee~mv2.jpg",
  founder: "https://static.wixstatic.com/media/2139b1_73614733dd0e449693c83c15d14f0e01~mv2.jpg",
  admission: "https://static.wixstatic.com/media/2139b1_ac7235cab9134eeb9386ca6bd7d811dc~mv2.jpg",
  contact: "https://static.wixstatic.com/media/2139b1_2968168dd87643eb8ecca9a8d019e955~mv2.jpg",
  gallery1: "https://static.wixstatic.com/media/2139b1_316c7839df424503abbf5f8383d29638~mv2.jpg",
  gallery2: "https://static.wixstatic.com/media/2139b1_4f3353fa33b5434f9dd1da149efd4285~mv2.jpg",
  gallery3: "https://static.wixstatic.com/media/2139b1_85afa7d3e7584dcab4d68ec5f09e91b1~mv2.jpg",
  gallery4: "https://static.wixstatic.com/media/2139b1_5cc51b27301745889f188b0fa554115c~mv2.jpg",
  gallery5: "https://static.wixstatic.com/media/2139b1_2968168dd87643eb8ecca9a8d019e955~mv2.jpg",
  gallery6: "https://static.wixstatic.com/media/2139b1_36008d0682ea4a8caa5287a36214e368~mv2.jpg",
  rajini: "https://static.wixstatic.com/media/494201_17c75e4eaacf4903abd50658be6c538c~mv2.jpg",
  sandeep: "https://static.wixstatic.com/media/494201_05504185a51048d488e63421f7014ce0~mv2.jpg",
} as const;

export const MENU_PREVIEWS = [
  { src: IMG.hero, position: undefined },
  { src: IMG.classroom, position: undefined },
  { src: IMG.founder, position: "50% 25%" },
  { src: IMG.admission, position: undefined },
  { src: IMG.contact, position: undefined },
] as const;

export const GALLERY = [
  { src: IMG.gallery1, label: "Celebrate", no: "01" },
  { src: IMG.gallery2, label: "Explore", no: "02" },
  { src: IMG.gallery3, label: "Create", no: "03" },
  { src: IMG.gallery4, label: "Play", no: "04" },
  { src: IMG.gallery5, label: "Discover", no: "05" },
  { src: IMG.gallery6, label: "Belong", no: "06" },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home", page: "home" },
  { href: "/about", label: "About", page: "about" },
  { href: "/leadership", label: "Leadership", page: "leadership" },
  { href: "/admission", label: "Admission", page: "admission" },
  { href: "/contact", label: "Contact", page: "contact" },
] as const;

export const BRANCHES = [
  {
    no: "01",
    name: "Dwaraka Nagar",
    address:
      "2nd Ln, Sagar Nagar, Dwaraka Nagar, Visakhapatnam, Andhra Pradesh 530016",
  },
  {
    no: "02",
    name: "Madhura Nagar",
    address: "Madhuranagar, Dwaraka Nagar, Visakhapatnam, Andhra Pradesh 530016",
  },
  {
    no: "03",
    name: "BVK Colony",
    address:
      "1-77-1, Plot, D.No 10/3, MVP Double Rd, MVP Sector 3, MVP Colony, Visakhapatnam 530017",
  },
  {
    no: "04",
    name: "Railway New Colony",
    address:
      "Railway New Colony Rd, nearby Main Road, Sri Siddi Enclave, Visakhapatnam 530016",
  },
  {
    no: "05",
    name: "Madhurawada",
    address:
      "6-98/B, NH16, Chandrampalem, Srinivasa Nagar, Madhurawada, Visakhapatnam 530041",
  },
  {
    no: "06",
    name: "MVP",
    address:
      "1-77-1, Plot, D.No 10/3, MVP Double Rd, MVP Sector 3 & 4, MVP Colony, Visakhapatnam 530017",
  },
] as const;

export const FOOTER_BRANCHES = [
  "Madhurawada",
  "Madhura Nagar",
  "MVP",
  "Railway New Colony",
  "Dwaraka Nagar",
] as const;

export const GRADES = [
  "Pre-Nursery",
  "Nursery",
  "LKG / UKG",
  "Class 1–5",
  "Class 6–8",
  "Class 9–10",
] as const;

export const BRANCH_OPTIONS = [
  "Madhurawada",
  "Madhura Nagar",
  "MVP",
  "BVK Colony",
  "Marikavalasa",
  "Railway New Colony",
  "Dwaraka Nagar",
] as const;
