"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation, Mountain, X } from "lucide-react"
import { useState } from "react"

interface Location {
  id: number
  name: string
  description: string
  coordinates: string
  x: number
  y: number
}

const locations: Location[] = [
  {
    id: 1,
    name: "Rumtek",
    description: "Seat of the Karma Kagyu lineage with exquisite thangka galleries.",
    coordinates: "27.333, 88.613",
    x: 45,
    y: 30,
  },
  {
    id: 2,
    name: "Pemayangtse",
    description: "Home to the famed wooden 'Zangdok Palri' model and murals.",
    coordinates: "27.305, 88.236",
    x: 25,
    y: 45,
  },
  {
    id: 3,
    name: "Tashiding",
    description: "Pilgrimage site known for Bumchu's sacred water ritual.",
    coordinates: "27.274, 88.287",
    x: 35,
    y: 65,
  },
]

export function InteractiveMap() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Mountain className="w-8 h-8 text-primary" />
          <h2 className="text-3xl font-bold text-foreground">Interactive Map</h2>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">Pan & zoom around Sikkim. Click a spot to see popups.</p>
      </div>

      <div className="relative">
        <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-0 shadow-lg">
          <div className="relative w-full h-96 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg overflow-hidden">
            {/* Map background with better placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
              <img
                src="/sikkim-mountain-map-with-monasteries-and-valleys.jpg"
                alt="Sikkim Map"
                className="w-full h-full object-cover opacity-60"
              />
            </div>

            {/* Location pins */}
            {locations.map((location) => (
              <div
                key={location.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                style={{ left: `${location.x}%`, top: `${location.y}%` }}
                onClick={() => setSelectedLocation(location)}
              >
                <div className="relative">
                  <div className="bg-primary text-primary-foreground p-2 rounded-full shadow-lg group-hover:scale-110 transition-transform animate-float">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="absolute top-0 left-0 w-full h-full bg-primary/30 rounded-full animate-ping" />
                </div>

                {/* Location label */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Badge className="bg-white text-primary shadow-lg whitespace-nowrap">{location.name}</Badge>
                </div>
              </div>
            ))}

            {/* Floating navigation hint */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Navigation className="w-4 h-4" />
                Click pins to explore
              </div>
            </div>
          </div>
        </Card>

        {/* Location popup */}
        {selectedLocation && (
          <Card className="absolute top-4 left-4 right-4 p-4 bg-white/95 backdrop-blur-sm border-0 shadow-xl animate-fade-in-up z-10">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg text-card-foreground mb-2">{selectedLocation.name}</h3>
                <p className="text-muted-foreground mb-2">{selectedLocation.description}</p>
                <p className="text-sm text-muted-foreground">Coords: {selectedLocation.coordinates}</p>
              </div>
              <button
                onClick={() => setSelectedLocation(null)}
                className="text-muted-foreground hover:text-foreground transition-colors p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
