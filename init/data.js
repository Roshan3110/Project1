const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description:
      "Escape to this charming beachfront cottage with stunning ocean views. Perfect for a romantic getaway.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60", // replaced Google redirect with Unsplash
    },
    price: 1500,
    location: "Malibu",
    country: "United States",
  },
  {
    title: "Modern Loft in Downtown",
    description:
      "Experience city living in this stylish loft with panoramic skyline views. Close to restaurants and entertainment.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507038164005-2d4e8c1e7a0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "New York",
    country: "United States",
  },
  {
    title: "Mountain Retreat with Hot Tub",
    description:
      "Unwind in this secluded mountain cabin featuring a private hot tub and breathtaking forest views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1549887754-07e3240e9d6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Aspen",
    country: "United States",
  },
  {
    title: "Historic City Center Apartment",
    description:
      "Stay in the heart of history in this charming apartment located in a historic city center. Walk to all major attractions.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1540541338287-f8754884f1f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 950,
    location: "Rome",
    country: "Italy",
  },
  {
    title: "Desert Oasis with Pool",
    description:
      "Relax by the pool in this unique desert oasis. Enjoy stargazing and peaceful surroundings.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520286820063-4560d2e8e0d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Sedona",
    country: "United States",
  },
  {
    title: "Lakefront Cabin with Kayaks",
    description:
      "Enjoy direct lake access and complimentary kayaks at this cozy cabin. Perfect for water enthusiasts.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1549887754-07e3240e9d6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1300,
    location: "Lake Tahoe",
    country: "United States",
  },
  {
    title: "Charming Parisian Studio",
    description:
      "Experience the romance of Paris from this quaint studio apartment, steps away from iconic landmarks.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1560969188-df3d7195c65b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1100,
    location: "Paris",
    country: "France",
  },
  {
    title: "Tropical Villa with Infinity Pool",
    description:
      "Indulge in luxury at this stunning tropical villa with an infinity pool overlooking the ocean.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507038164005-2d4e8c1e7a0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Bali",
    country: "Indonesia",
  },
  {
    title: "Rustic Farmhouse in Tuscany",
    description:
      "Enjoy the serene Italian countryside in this beautiful rustic farmhouse. Perfect for a family vacation.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1549887754-07e3240e9d6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Florence",
    country: "Italy",
  },
  {
    title: "Ski Chalet with Mountain Views",
    description:
      "Hit the slopes from this cozy ski chalet with stunning mountain vistas. Fireplace and hot tub included.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1552733407-5d5c464632d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1900,
    location: "Whistler",
    country: "Canada",
  },
];

module.exports = { data: sampleListings };
