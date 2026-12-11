/**
 * FEATURED PROPERTIES
 * 
 * Initial featured property showcases for the home page.
 * These are static examples to demonstrate the layout.
 * 
 * IMPORTANT: When actual property photographs and information are available,
 * update this file with real property data.
 * 
 * DO NOT use stock photos as actual property listings.
 */

const properties = [
  {
    id: 1,
    title: "Residential Plot - Sector 12",
    type: "plot",
    area: "Sector 12",
    size: "5 Marla",
    description: "Prime residential plot in Sector 12 with excellent location and development potential.",
    image: "assets/images/properties/property-placeholder-1.jpg",
    status: "available",
    featured: true,
    // Actual property details to be added when available
  },
  {
    id: 2,
    title: "Commercial Shop - Sector 17",
    type: "shop",
    area: "Sector 17",
    size: "250 sq ft",
    description: "Well-located commercial shop in busy Sector 17 market area.",
    image: "assets/images/properties/property-placeholder-2.jpg",
    status: "available",
    featured: true,
    // Actual property details to be added when available
  },
  {
    id: 3,
    title: "Residential House - Gulshan Mazoor",
    type: "house",
    area: "Gulshan Mazoor",
    size: "10 Marla",
    description: "Beautiful residential house in prime Gulshan Mazoor location.",
    image: "assets/images/properties/property-placeholder-3.jpg",
    status: "available",
    featured: true,
    // Actual property details to be added when available
  },
  {
    id: 4,
    title: "Commercial Plot - Sector 24",
    type: "plot",
    area: "Sector 24",
    size: "1 Kanal",
    description: "Excellent commercial plot in Sector 24 with high investment potential.",
    image: "assets/images/properties/property-placeholder-4.jpg",
    status: "available",
    featured: true,
    // Actual property details to be added when available
  }
];

/**
 * Get all properties
 */
function getProperties() {
  return properties;
}

/**
 * Get featured properties
 */
function getFeaturedProperties() {
  return properties.filter(property => property.featured);
}

/**
 * Get properties by type
 */
function getPropertiesByType(type) {
  return properties.filter(property => property.type === type);
}

/**
 * Get properties by area
 */
function getPropertiesByArea(area) {
  return properties.filter(property => property.area === area);
}

/**
 * Get property by ID
 */
function getPropertyById(id) {
  return properties.find(property => property.id === id);
}

/**
 * Get available properties
 */
function getAvailableProperties() {
  return properties.filter(property => property.status === 'available');
}
