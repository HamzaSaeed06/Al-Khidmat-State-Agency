/**
 * PARTNERS INFORMATION
 * 
 * Information about Al-Khidmat Real Estate Agency partners.
 * 
 * Note: Muhammad Talha's photograph is pending - placeholder used temporarily.
 */

const partners = [
  {
    id: 1,
    name: "Yasir Ale Mughal",
    role: "Co-Founder & Partner",
    photo: "assets/images/partners/yasir-ale-mughal.jpeg",
    bio: "With extensive experience in the real estate industry, Yasir Ale Mughal brings deep market knowledge and a commitment to helping clients find their ideal properties. His expertise spans residential, commercial, and investment properties across multiple sectors.",
    specialization: "Residential & Commercial Properties",
    email: "alkhidmatstate@gmail.com",
    whatsapp: "03102158718"
  },
  {
    id: 2,
    name: "Muhammad Talha",
    role: "Co-Founder & Partner",
    photo: "assets/images/partners/placeholder-talha.jpg", // Placeholder - to be replaced
    bio: "Muhammad Talha brings valuable expertise and dedication to Al-Khidmat Real Estate Agency. His commitment to client satisfaction and market insight make him an invaluable partner in helping clients achieve their real estate goals.",
    specialization: "Property Investment & Development",
    email: "alkhidmatstate@gmail.com",
    whatsapp: "03102158718"
  }
];

/**
 * Get all partners
 */
function getPartners() {
  return partners;
}

/**
 * Get partner by ID
 */
function getPartnerById(id) {
  return partners.find(partner => partner.id === id);
}

/**
 * Get partner by name
 */
function getPartnerByName(name) {
  return partners.find(partner => partner.name.toLowerCase() === name.toLowerCase());
}
