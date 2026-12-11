/**
 * AREAS WE SERVE
 * 
 * Areas taken directly from the Al-Khidmat Real Estate Agency office signboard.
 * These represent the actual service areas of the business.
 * 
 * DO NOT invent or add fictional areas.
 */

const areas = [
  {
    id: 1,
    name: "Sector 8",
    type: "sector",
    description: "Residential and commercial properties"
  },
  {
    id: 2,
    name: "Sector 9",
    type: "sector",
    description: "Residential and commercial properties"
  },
  {
    id: 3,
    name: "Sector 12",
    type: "sector",
    description: "Residential and commercial properties"
  },
  {
    id: 4,
    name: "Sector 14",
    type: "sector",
    description: "Residential and commercial properties"
  },
  {
    id: 5,
    name: "Sector 17",
    type: "sector",
    description: "Residential and commercial properties"
  },
  {
    id: 6,
    name: "Sector 19",
    type: "sector",
    description: "Residential and commercial properties"
  },
  {
    id: 7,
    name: "Sector 21",
    type: "sector",
    description: "Residential and commercial properties"
  },
  {
    id: 8,
    name: "Sector 24",
    type: "sector",
    description: "Residential and commercial properties"
  },
  {
    id: 9,
    name: "Gulshan Mazoor",
    type: "area",
    description: "Prime residential area"
  },
  {
    id: 10,
    name: "Baldia Town",
    type: "area",
    description: "Established residential and commercial zone"
  }
];

/**
 * Get all service areas
 */
function getAreas() {
  return areas;
}

/**
 * Get areas by type
 */
function getAreasByType(type) {
  return areas.filter(area => area.type === type);
}

/**
 * Get area by ID
 */
function getAreaById(id) {
  return areas.find(area => area.id === id);
}
