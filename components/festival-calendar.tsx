"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Info } from "lucide-react"

interface Festival {
  name: string
  date: string
  location: string
  description: string
  type: "ritual" | "dance" | "ceremony"
}

const festivals: Festival[] = [
  {
    name: "Losar (Tibetan New Year)",
    date: "Feb 28, 2026",
    location: "Rumtek",
    description: "Monk rituals, butter lamps, community feasts",
    type: "ritual",
  },
  {
    name: "Bumchu Festival",
    date: "Mar 21, 2026",
    location: "Tashiding",
    description: "Sacred water ceremony, mask dances",
    type: "ceremony",
  },
  {
    name: "Kagyed Dance",
    date: "Dec 15, 2025",
    location: "Phodong",
    description: "Year-end ritual dance with masks",
    type: "dance",
  },
]

const typeColors = {
  ritual: "bg-primary/10 text-primary",
  dance: "bg-secondary/10 text-secondary",
  ceremony: "bg-accent/10 text-accent",
}

export function FestivalCalendar() {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-4">Festival Calendar</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Add to your itinerary and learn the cultural significance.
        </p>
      </div>

      <div className="grid gap-6">
        {festivals.map((festival, index) => (
          <Card
            key={index}
            className="p-6 bg-card border-0 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up group"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-card-foreground group-hover:text-primary transition-colors">
                      {festival.name}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                      <span className="font-medium">{festival.date}</span>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {festival.location}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground mb-3">{festival.description}</p>

                <Badge className={typeColors[festival.type]}>{festival.type}</Badge>
              </div>

              <div className="flex items-center gap-2">
                <div className="bg-secondary/10 p-2 rounded-lg hover:bg-secondary/20 transition-colors cursor-pointer">
                  <Info className="w-5 h-5 text-secondary" />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
