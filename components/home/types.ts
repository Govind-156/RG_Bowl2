"use client";

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string | null;
  category: string;
  isAvailable: boolean;
  createdAt: string;
};

export type MoodKey = "stressed" | "gaming" | "studying" | "sleepy" | "comfort";

