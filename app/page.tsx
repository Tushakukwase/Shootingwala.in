"use client"

import NextImage from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Facebook, Instagram, Twitter, Youtube, Apple, Play, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect, useRef } from "react"

export default function HomePage() {
  const [categoriesScroll, setCategoriesScroll] = useState(0)
  const [citiesScroll, setCitiesScroll] = useState(0)
  const [imgError, setImgError] = useState(false)
  const [categories, setCategories] = useState<{ name: string; image: string }[]>([])
  const [cities, setCities] = useState<{ name: string; image: string }[]>([])
  const categoriesContainerRef = useRef<HTMLDivElement>(null);
  const citiesContainerRef = useRef<HTMLDivElement>(null);
  const [heroImg, setHeroImg] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/hero-image')
      .then(res => res.json())
      .then(data => {
        if (data.image) setHeroImg(data.image);
      });
    // Fetch categories from API (MongoDB)
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => {
        const allCategories = data.categories || [];
        // Show selected categories first, then fallback to all categories if none are selected
        const selectedCategories = allCategories.filter((cat: any) => cat.selected);
        setCategories(selectedCategories.length > 0 ? selectedCategories : allCategories);
      });
    // Fetch cities from API (MongoDB)
    fetch('/api/cities')
      .then(res => res.json())
      .then(data => {
        const allCities = data.cities || [];
        // Show selected cities first, then fallback to all cities if none are selected
        const selectedCities = allCities.filter((city: any) => city.selected);
        setCities(selectedCities.length > 0 ? selectedCities : allCities);
      });
  }, []);

  const weddingStories = [
    {
      title: "Vinay and Sahil",
      subtitle: "Patiala, Mohali, Pre-Wedding Shoot & A Bride Who Slayed in Chandigarh",
      date: "February 2019",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      title: "Tanushree and Uday",
      subtitle: "This Glamorous Sikh Couple Wedding in West Marredpally, Hyderabad",
      date: "February 2019",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      title: "Divya and Rohini",
      subtitle: "A Cross-Cultural Hyderabadi Wedding That Redefined Grand Celebrations",
      date: "January 2019",
      image: "/placeholder.svg?height=300&width=400",
    },
  ]

  const galleryItems = [
    { name: "Bridal Lehenga", image: "/placeholder.svg?height=200&width=200" },
    { name: "Outfits", image: "/placeholder.svg?height=200&width=200" },
    { name: "Blouse Designs", image: "/placeholder.svg?height=200&width=200" },
    { name: "Wedding Sarees", image: "/placeholder.svg?height=200&width=200" },
    { name: "Mehndi Designs", image: "/placeholder.svg?height=200&width=200" },
  ]

  const scrollCategories = (direction: "left" | "right") => {
    const container = categoriesContainerRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const scrollCities = (direction: "left" | "right") => {
    const container = citiesContainerRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0">
          {heroImg && !imgError ? (
            <img
              src={heroImg}
              alt="Wedding couple"
              className="object-cover w-full h-full"
              style={{ position: "absolute", inset: 0 }}
              onError={() => setImgError(true)}
            />
          ) : (
            <NextImage
              src="/front%20img.jpg"
              alt="Wedding couple"
              fill
              className="object-cover"
              priority
            />
          )}
          <div className="absolute inset-0 bg-black bg-opacity-50" />
        </div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Make Your Moment Very Special</h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">Find Best Photographers With Trusted Values</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-gray-900 bg-transparent"
            >
              Search By Category
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-gray-900 bg-transparent"
            >
              Search By City
            </Button>
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white">
              Get Started
            </Button>
          </div>
        </div>
      </section>

      {/* Popular Searches Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Popular Searches Categories</h2>
          <div className="relative">
            {/* Scroll Buttons */}
            <button
              type="button"
              onClick={() => scrollCategories("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 border border-gray-200 hover:bg-gray-100 transition hidden md:block"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={() => scrollCategories("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 border border-gray-200 hover:bg-gray-100 transition hidden md:block"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <div
              ref={categoriesContainerRef}
              className="flex overflow-x-auto whitespace-nowrap space-x-6 pb-4 scrollbar-hide"
            >
              {categories.length === 0 ? (
                <div className="text-gray-500 text-center w-full">No categories added yet.</div>
              ) : (
                categories.map((category, index) => (
                  <Link
                    key={index}
                    href={`/wedding-photographers?category=${encodeURIComponent(category.name)}`}
                    className="inline-block align-top"
                  >
                    <Card className="flex-shrink-0 w-64 shadow-lg hover:shadow-xl transition-shadow inline-block align-top cursor-pointer">
                      <CardContent className="p-0">
                        <div className="relative h-48">
                          {category.image ? (
                            <img
                              src={category.image}
                              alt={category.name}
                              className="object-cover rounded-t-lg w-full h-full"
                            />
                          ) : (
                            <NextImage
                              src="/placeholder.svg"
                              alt={category.name}
                              fill
                              className="object-cover rounded-t-lg"
                            />
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="text-lg font-semibold text-center text-gray-900">{category.name}</h3>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Searches Cities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Popular Searches Cities</h2>
          <div className="relative">
            {/* Scroll Buttons (desktop only) */}
            <button
              type="button"
              onClick={() => scrollCities("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 border border-gray-200 hover:bg-gray-100 transition hidden md:block"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={() => scrollCities("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-2 border border-gray-200 hover:bg-gray-100 transition hidden md:block"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <div
              ref={citiesContainerRef}
              className="flex overflow-x-auto space-x-6 pb-4 scrollbar-hide"
            >
              {cities.length === 0 ? (
                <div className="text-gray-500 text-center w-full">No cities added yet.</div>
              ) : (
                cities.map((city) => (
                  <Link
                    key={city._id || city.name}
                    href={`/wedding-photographers?city=${encodeURIComponent(city.name)}`}
                    className="inline-block align-top"
                  >
                    <Card className="flex-shrink-0 w-64 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                      <CardContent className="p-0">
                        <div className="relative h-48">
                                          {city.image ? (
                  <NextImage
                    src={city.image}
                    alt={city.name}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                ) : (
                  <NextImage
                    src="/placeholder.svg"
                    alt={city.name}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                )}
                        </div>
                        <div className="p-4">
                          <h3 className="text-lg font-semibold text-center text-gray-900">{city.name}</h3>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">ShootingWala Other Services</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-0">
                <div className="relative h-64">
                  <NextImage
                    src="/placeholder.svg?height=300&width=400"
                    alt="Digital Album"
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">Digital Album</h3>
                  <Button
                    variant="outline"
                    className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white bg-transparent"
                  >
                    Know More
                  </Button>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-0">
                <div className="relative h-64">
                  <NextImage
                    src="/placeholder.svg?height=300&width=400"
                    alt="Digital Invitation"
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">Digital Invitation</h3>
                  <Button
                    variant="outline"
                    className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white bg-transparent"
                  >
                    Know More
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Real Wedding Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-gray-900">Real Wedding Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {weddingStories.map((story, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-0">
                  <div className="relative h-48">
                    <NextImage
                      src={story.image || "/placeholder.svg"}
                      alt={story.title}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg mb-2 text-gray-900">{story.title}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{story.subtitle}</p>
                    <p className="text-gray-500 text-xs">{story.date}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery to Look for */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Gallery to Look for</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {galleryItems.map((item, index) => (
              <Link
                key={index}
                href={`/gallery/${item.name.toLowerCase().replace(/ /g, "-")}`}
                className="inline-block align-top"
              >
                <Card className="shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                  <CardContent className="p-0">
                    <div className="relative h-32">
                      <NextImage
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover rounded-t-lg"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold text-sm text-center text-gray-900">{item.name}</h3>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
