"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

// Mock data for demonstration
const galleryData: Record<string, { image: string; studio: string }[]> = {
  "bridal-lehenga": [
    { image: "/placeholder.svg?height=300&width=300", studio: "Rajesh Kumar Studio" },
    { image: "/placeholder.svg?height=300&width=300", studio: "Priya Wedding Studios" },
    { image: "/placeholder.svg?height=300&width=300", studio: "Meera Photography" },
    { image: "/placeholder.svg?height=300&width=300", studio: "Vikram Visual Arts" },
  ],
  "outfits": [
    { image: "/placeholder.svg?height=300&width=300", studio: "Arjun Captures" },
    { image: "/placeholder.svg?height=300&width=300", studio: "Sanjana Studios" },
  ],
  "blouse-designs": [
    { image: "/placeholder.svg?height=300&width=300", studio: "Kavya Photography" },
    { image: "/placeholder.svg?height=300&width=300", studio: "Amit Creative Studio" },
  ],
  "wedding-sarees": [
    { image: "/placeholder.svg?height=300&width=300", studio: "Meera Photography" },
    { image: "/placeholder.svg?height=300&width=300", studio: "Priya Wedding Studios" },
  ],
  "mehndi-designs": [
    { image: "/placeholder.svg?height=300&width=300", studio: "Rajesh Kumar Studio" },
    { image: "/placeholder.svg?height=300&width=300", studio: "Vikram Visual Arts" },
  ],
};

export default function GalleryCategoryPage() {
  const params = useParams();
  const category = params.category as string;
  const images = galleryData[category] || [];
  const displayName = category
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 text-center">
          {displayName} Gallery
        </h1>
        {images.length === 0 ? (
          <p className="text-center text-gray-500">No images found for this category.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {images.map((img, idx) => (
              <Card key={idx} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-0">
                  <div className="relative h-64">
                    <Image
                      src={img.image}
                      alt={displayName}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-md font-semibold text-gray-900 mb-1">{img.studio}</h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 