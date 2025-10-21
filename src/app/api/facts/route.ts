import { NextResponse } from 'next/server';

const facts = [
  "Honey never spoils. Archaeologists have found 3000-year-old honey in Egyptian tombs that was still edible.",
  "A group of flamingos is called a 'flamboyance'.",
  "Bananas are berries, but strawberries aren't.",
  "The shortest war in history lasted 38 minutes between Britain and Zanzibar in 1896.",
  "Octopuses have three hearts and blue blood.",
  "The Eiffel Tower can be 15 cm taller during the summer due to thermal expansion.",
  "A day on Venus is longer than a year on Venus.",
  "Sharks existed before trees.",
];

export async function GET() {
  const randomFact = facts[Math.floor(Math.random() * facts.length)];
  
  return NextResponse.json({
    fact: randomFact,
    timestamp: new Date().toISOString(),
    id: Math.random().toString(36).substr(2, 9),
  });
}