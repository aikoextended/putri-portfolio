export type Experience = {
  id: string;
  categorySlug: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end?: string;
  description: string[];
};

export const experiences: Experience[] = [
  {
    id: "work-001",
    categorySlug: "work",
    role: "ScratchJr Teaching Assistant",
    company: "EduNext",
    location: "Bojonegoro, Indonesia",
    start: "2026-10",
    end: "2026-10",
    description: [
      "Developed age-appropriate ScratchJr learning materials for students in grades 1–3 and 4–6.",
      "Taught approximately 12 students to create short animations and understand the logic of programming blocks.",
    ],
  },
  {
    id: "work-002",
    categorySlug: "work",
    role: "Microsoft Excel Training Assistant",
    company: "ITS Tekno Sains",
    location: "Tuban, Indonesia",
    start: "2026-7",
    end: "2026-8",
    description: [
      "Assisted approximately 80 civil servants (PNS) from Tuban Regency during Microsoft Excel training sessions.",
      "Provided guidance on Excel functions and practical exercises.",
    ],
  },
  {
    id: "work-003",
    categorySlug: "work",
    role: "Human-Computer Interaction Teaching Assistant",
    company: "Department of Informatics Engineering ITS",
    location: "Surabaya, Indonesia",
    start: "2026-2",
    end: "2026-7",
    description: [
      "Assisted the lecturer in delivering the Human-Computer Interaction course to 49 students.",
      "Evaluated assignments, facilitated project demonstrations, and monitored students’ learning progress.",
    ],
  },
  {
    id: "work-004",
    categorySlug: "work",
    role: "Design and Algorithm Analysis Teaching Assistant",
    company: "Department of Informatics Engineering ITS",
    location: "Surabaya, Indonesia",
    start: "2026-2",
    end: "2026-7",
    description: [
      "Assisted the lecturer in delivering the Algorithm Design and Analysis course to 53 students.",
      "Evaluated assignments and monitored students’ learning progress.",
    ],
  },
  {
    id: "work-005",
    categorySlug: "work",
    role: "Layout Editor",
    company: "DRPM ITS",
    location: "Surabaya, Indonesia",
    start: "2025-2",
    end: "2026-6",
    description: [
      "Formatted 200+ academic journals according to the ITS publication template, ensuring consistent layouts and visual elements.",
      "Reviewed citations and reference lists for accuracy and credibility.",
    ],
  },
  {
    id: "work-006",
    categorySlug: "work",
    role: "Web Administrator",
    company: "DRPM ITS",
    location: "Surabaya, Indonesia",
    start: "2025-6",
    end: "2025-7",
    description: [
      "Migrated 350+ academic journals from the old OJS platform to the new platform.",
      "Verified journal structures and ensured publication readiness.",
    ],
  },
  {
    id: "work-007",
    categorySlug: "work",
    role: "IT Support Intern",
    company: "BMKG - Juanda Meteorological Station",
    location: "Sidoarjo, Indonesia",
    start: "2025-7",
    end: "2025-10",
    description: [
      "Conducted temperature forecasting research using a hybrid CNN-BiLSTM with Attention model, achieving an MSE of 0.214, MAE of 0.333, and CORR of 0.864 for a 96-hour forecast.",
      "Developed an attendance log generation application integrated with a Telegram Bot for automated attendance reporting.",
    ],
  },
  {
    id: "work-008",
    categorySlug: "work",
    role: "Network Operations Support Intern",
    company: "Telkom Indonesia",
    location: "Jombang, Indonesia",
    start: "2021-4",
    end: "2021-6",
    description: [
      "Performed data alignment and OLT configuration using Telkom's internal tools, handling approximately 100 data records.",
      "Monitored network data and coordinated issue resolution with field technicians.",
    ],
  },
  {
    id: "organization-001",
    categorySlug: "organization",
    role: "Head of Media and Information Division",
    company: "ITS Robotics",
    location: "Surabaya, Indonesia",
    start: "2024-02",
    end: "2025-02",
    description: [
      "Led Media and Information division members, coordinated responsibilities, and supported team operations.",
      "Managed ITS Robotics social media accounts and website.",
      "Created  visual communication designs and documented team participation in competitions.",
    ],
  },
  {
    id: "organization-002",
    categorySlug: "organization",
    role: "Staff of Media and Information Division",
    company: "ITS Robotics",
    location: "Surabaya, Indonesia",
    start: "2023-03",
    end: "2024-01",
    description: [
      "Managed ITS Robotics social media accounts.",
      "Created  visual communication designs and documented team participation in competitions.",
    ],
  },
  {
    id: "organization-003",
    categorySlug: "organization",
    role: "Staff of Student Resource Development Departement",
    company: "Informatics Engineering Student Association of ITS",
    location: "Surabaya, Indonesia",
    start: "2024-03",
    end: "2025-02",
    description: [
      "Organized leadership training and digital creativity activities to develop members’ leadership and organizational skills.",
      "Supported Basic Media Schooling (BMS), facilitating training in journalism, website management, live streaming, graphic design, photography, and videography.",
    ],
  },
  {
    id: "organization-004",
    categorySlug: "organization",
    role: "Expert Staff of Creative Division",
    company: "ITS Schematics",
    location: "Surabaya, Indonesia",
    start: "2023-12",
    end: "2024-11",
    description: [
      "Managed Schematics social media accounts and content.",
      "Developed visual concepts and branding designs for social media platforms.",
    ],
  },
  {
    id: "organization-005",
    categorySlug: "organization",
    role: "Staff of Data Management Division",
    company: "ITS Schematics",
    location: "Surabaya, Indonesia",
    start: "2023-02",
    end: "2023-11",
    description: [
      "Contacted registrants to resolve registration issues and supported event communication.",
      "Generated participant certificates using standardized templates."
    ],
  },
  {
    id: "organization-006",
    categorySlug: "organization",
    role: "Secretary 1",
    company: "Student Council of SMKN 3 Jombang",
    location: "Jombang, Indonesia",
    start: "2020-12",
    end: "2021-11",
    description: [
      "Assisted the Student Council President in coordinating general organizational activities.",
      "Managed social media communications to share school and Student Council updates.",
      "Assisted in preparing event accountability reports.",
    ],
  },
];

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatMonth(value: string) {
  const [year, month] = value.split("-");
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

// Contoh hasil: "Jan 2025 - Present" atau "Jun 2024 - Dec 2024"
export function formatPeriod(exp: Experience) {
  return `${formatMonth(exp.start)} - ${exp.end ? formatMonth(exp.end) : "Present"}`;
}

// Urut dari yang terbaru: yang masih berlangsung paling atas,
// lalu berdasarkan tanggal selesai, lalu tanggal mulai.
export function getSortedExperiences() {
  const toDateValue = (value: string) => {
    const [year, month = "0"] = value.split("-");
    return Number(year) * 12 + Number(month);
  };

  return [...experiences].sort((a, b) => {
    // Pengalaman yang masih berlangsung ditampilkan paling atas
    const endA = a.end ? toDateValue(a.end) : Infinity;
    const endB = b.end ? toDateValue(b.end) : Infinity;

    if (endA !== endB) return endB - endA;

    // Jika tanggal selesai sama, urutkan berdasarkan tanggal mulai
    return toDateValue(b.start) - toDateValue(a.start);
  });
}