// Sample fleet and prices — replace with CityCruz's real inventory.

export const CATEGORIES = ["Hatchback", "Sedan", "SUV", "MUV", "Electric", "Luxury"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Car = {
  id: string;
  name: string;
  category: Category;
  seats: number;
  transmission: "Manual" | "Automatic";
  fuel: "Petrol" | "Diesel" | "Electric" | "CNG";
  pricePerDay: number;
  hubPin: string;
  color: string;
};

const c = (
  id: string, name: string, category: Category, seats: number, transmission: Car["transmission"],
  fuel: Car["fuel"], pricePerDay: number, hubPin: string, color: string,
): Car => ({ id, name, category, seats, transmission, fuel, pricePerDay, hubPin, color });

export const CARS: Car[] = [
  c("swift", "Maruti Suzuki Swift", "Hatchback", 5, "Manual", "Petrol", 1599, "500081", "#C6FF33"),
  c("i20", "Hyundai i20", "Hatchback", 5, "Automatic", "Petrol", 1899, "500072", "#7D39EB"),
  c("baleno", "Maruti Suzuki Baleno", "Hatchback", 5, "Automatic", "Petrol", 1799, "500060", "#ffffff"),
  c("wagonr", "Maruti Suzuki WagonR", "Hatchback", 5, "Manual", "CNG", 1299, "500059", "#c9ccd6"),
  c("dzire", "Maruti Suzuki Dzire", "Sedan", 5, "Manual", "Petrol", 1799, "500003", "#ffffff"),
  c("city", "Honda City", "Sedan", 5, "Automatic", "Petrol", 2799, "500034", "#7D39EB"),
  c("verna", "Hyundai Verna", "Sedan", 5, "Automatic", "Petrol", 2699, "500016", "#2b2b33"),
  c("nexon", "Tata Nexon", "SUV", 5, "Manual", "Diesel", 2399, "500085", "#C6FF33"),
  c("creta", "Hyundai Creta", "SUV", 5, "Automatic", "Diesel", 3299, "500032", "#ffffff"),
  c("thar", "Mahindra Thar", "SUV", 4, "Manual", "Diesel", 3999, "500033", "#2b2b33"),
  c("xuv700", "Mahindra XUV700", "SUV", 7, "Automatic", "Diesel", 4499, "501218", "#7D39EB"),
  c("ertiga", "Maruti Suzuki Ertiga", "MUV", 7, "Manual", "CNG", 2599, "500062", "#c9ccd6"),
  c("innova", "Toyota Innova Crysta", "MUV", 7, "Manual", "Diesel", 3999, "500409", "#ffffff"),
  c("carens", "Kia Carens", "MUV", 7, "Automatic", "Petrol", 3199, "500055", "#2b2b33"),
  c("nexonev", "Tata Nexon EV", "Electric", 5, "Automatic", "Electric", 2999, "500084", "#C6FF33"),
  c("zsev", "MG ZS EV", "Electric", 5, "Automatic", "Electric", 3799, "500048", "#ffffff"),
  c("bmw3", "BMW 3 Series", "Luxury", 5, "Automatic", "Petrol", 9999, "500033", "#c9ccd6"),
  c("fortuner", "Toyota Fortuner", "Luxury", 7, "Automatic", "Diesel", 7499, "500034", "#2b2b33"),
];
