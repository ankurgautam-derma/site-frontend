export interface ReviewItem {
  number: string;
  initial: string;
  name: string;
  role: string;
  text: string;
}

export const PATIENT_REVIEWS: ReviewItem[] = [
  {
    number: "01",
    initial: "P",
    name: "Priya",
    role: "Skincare Client",
    text: "The consultation was thoughtful and professional. I really appreciated the personalized skincare advice.",
  },
  {
    number: "02",
    initial: "A",
    name: "Ananya",
    role: "Skincare Client",
    text: "The team explained every step clearly and made me feel comfortable throughout the treatment.",
  },
  {
    number: "03",
    initial: "N",
    name: "Neha",
    role: "Skincare Client",
    text: "I loved the attention to detail and the guidance I received for maintaining my skincare routine.",
  },
  {
    number: "04",
    initial: "S",
    name: "Sneha",
    role: "Skincare Client",
    text: "A welcoming environment and a professional approach made the entire experience reassuring.",
  },
];
