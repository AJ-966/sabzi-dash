export interface Testimonial {
  id: string;
  name: string;
  city: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Ayesha K.",
    city: "Lahore",
    quote:
      "The mangoes arrived colder and fresher than anything from my local market. Dinner was sorted in minutes.",
  },
  {
    id: "t2",
    name: "Hamza R.",
    city: "Karachi",
    quote:
      "I order the weekly sabzi and milk every Sunday. The rider is always on time and the packing is neat.",
  },
  {
    id: "t3",
    name: "Sana M.",
    city: "Islamabad",
    quote:
      "Clear prices, easy checkout, and the eggs were all intact. This is exactly the app I wanted.",
  },
];
