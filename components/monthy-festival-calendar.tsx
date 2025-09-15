"use client";

import type Value from 'react-calendar';
import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip } from "@/components/ui/tooltip";
import { motion, AnimatePresence } from "framer-motion";

// Festival types
export type FestivalType = "religious" | "cultural" | "music";

// Festival interface
export interface Festival {
  id: number;
  name: string;
  startDate: string;
  endDate?: string;
  location: string;
  description: string;
  type: FestivalType;
  img?: string;
}

// Sample festival data
export const festivals: Festival[] = [
  {
    id: 1,
    name: "Losar Festival",
    startDate: "2025-02-08",
    endDate: "2025-02-10",
    location: "Gangtok",
    description:
      "Tibetan New Year celebrated with prayer dances and local feasts.",
    type: "religious",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/35/Losar_festival.jpg",
  },
  {
    id: 2,
    name: "Sikkim International Flower Festival",
    startDate: "2025-03-10",
    endDate: "2025-03-15",
    location: "Gangtok",
    description:
      "Showcases Sikkim's rich biodiversity, floriculture and cultural programs.",
    type: "cultural",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/21/Sikkim_flower_festival.jpg",
  },
  {
    id: 3,
    name: "Pang Lhabsol",
    startDate: "2025-09-15",
    location: "Pelling",
    description: "Honoring Mount Kanchenjunga with rituals and mask dances.",
    type: "religious",
    img: "https://upload.wikimedia.org/wikipedia/commons/1/14/Pang_Lhabsol.jpg",
  },
  {
    id: 4,
    name: "Sikkim Music Festival",
    startDate: "2025-06-20",
    endDate: "2025-06-22",
    location: "Gangtok",
    description: "Celebration of local and international music performances.",
    type: "music",
    img: "https://upload.wikimedia.org/wikipedia/commons/8/82/Music_festival.jpg",
  },
];

// Color mapping for festival types
const typeColors: Record<FestivalType, string> = {
  religious: "bg-red-400",
  cultural: "bg-green-400",
  music: "bg-blue-400",
};

export default function FestivalCalendar() {
  // Use Date | Date[] to match possible Calendar values
  const [date, setDate] = useState<Date | Date[]>(new Date());
  const [selectedFestivals, setSelectedFestivals] = useState<Festival[]>([]);

  // Find festivals on the selected day
  const festivalsOnDay = (day: Date) =>
    festivals.filter((f) => {
      const start = new Date(f.startDate);
      const end = f.endDate ? new Date(f.endDate) : start;
      // Only compare dates, not time - set hours to 0
      const d = new Date(day);
      d.setHours(0, 0, 0, 0);
      start.setHours(0, 0, 0, 0);
      end.setHours(0, 0, 0, 0);
      return d >= start && d <= end;
    });

  // Handle date clicks
  const handleDateClick = (d: Date) => {
    const dayFests = festivalsOnDay(d);
    setSelectedFestivals(dayFests);
  };

  return (
    <div className="space-y-6">
      <Calendar
        // Handle both Date and Date[] (when range selection is enabled)
        onChange={(d: Date | Date[]) => {
          setDate(d);
          if (d instanceof Date) {
            handleDateClick(d);
          } else if (Array.isArray(d) && d.length > 0 && d instanceof Date) {
            handleDateClick(d); // Use the start of the range
          }
        }}
        value={date}

        // Correct usage of tileContent props
        tileContent={({ date, view }) => {
          if (view !== "month") return null;
          const dayFests = festivalsOnDay(date);
          return dayFests.length > 0 ? (
            <div className="flex flex-wrap justify-center mt-1 gap-1">
              {dayFests.map((f) => (
                <Tooltip key={f.id} content={f.name}>
                  <motion.span
                    className={`w-3 h-3 rounded-full ${typeColors[f.type]}`}
                    layout
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </Tooltip>
              ))}
            </div>
          ) : null;
        }}

      />

      {/* AnimatePresence wrapped around both possible states */}
      <AnimatePresence mode="wait">
        {selectedFestivals.length > 0 ? (
          <motion.div
            key="festival-list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="grid md:grid-cols-2 gap-6 mt-4"
          >
            {selectedFestivals.map((f) => (
              <Card
                key={f.id}
                className="p-4 bg-white/95 shadow-lg border-0 hover:shadow-xl transition-all"
              >
                <h3 className="font-bold text-lg mb-1">{f.name}</h3>
                <p className="text-sm text-muted-foreground mb-1">{f.location}</p>
                <p className="text-muted-foreground mb-2">{f.description}</p>
                {f.img && (
                  <motion.img
                    src={f.img}
                    alt={f.name}
                    className="w-full h-40 object-cover rounded-lg mt-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                )}
                <Badge className={`${typeColors[f.type]} mt-2`}>{f.type}</Badge>
                <p className="text-xs text-muted-foreground mt-2">
                  {f.startDate} {f.endDate ? `– ${f.endDate}` : ""}
                </p>
              </Card>
            ))}
          </motion.div>
        ) : (
          <motion.p
            key="no-festivals"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center text-muted-foreground mt-4"
          >
            No festivals on this date.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
