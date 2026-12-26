// Keep the public business contact details in one place for easy future updates.
export const business = {
  name: "Keshav InfoTech", // Public business name.
  phone: "9426483329", // Indian number without country prefix.
  email: "sonichirag075@gmail.com", // Updates every email link.
  city: "Surat, Gujarat", // Service area.
  hours: "Monday – Sunday · 9:00 AM – 10:00 PM", // Displayed local schedule.
};

// Create a WhatsApp URL with a prefilled, professional enquiry message.
export const whatsappUrl = (message = "Hello Keshav InfoTech, I would like to enquire about your IT services.") =>
  `https://wa.me/91${business.phone}?text=${encodeURIComponent(message)}`;

// Store service content separately so cards remain consistent across pages.
export const services = [
  { title: "IT Support & Troubleshooting", text: "Professional diagnosis and support for desktops, laptops, operating systems, software, and everyday workplace IT issues.", icon: "monitor" }, // Searchable service and matching icon key.
  { title: "Network Design & Setup", text: "Structured network planning, router and switch configuration, LAN setup, connectivity, and secure resource sharing.", icon: "network" }, // Searchable service and matching icon key.
  { title: "Server Setup & Management", text: "Server installation, configuration, user access, shared resources, and dependable small-business infrastructure.", icon: "server" }, // Searchable service and matching icon key.
  { title: "Data Recovery & Backup", text: "Assessment and recovery assistance for accessible storage media, along with practical backup and data protection guidance.", icon: "database" }, // Searchable service and matching icon key.
  { title: "Windows & Account Recovery", text: "Authorized Windows password reset, account recovery, system access troubleshooting, and operating-system support.", icon: "shield" }, // Searchable service and matching icon key.
  { title: "File Sharing & Permissions", text: "PC-to-PC file sharing, shared folders, access permissions, and office network resource configuration.", icon: "folder" }, // Searchable service and matching icon key.
];

// Define the service categories shown in the Buy & Sell page.
export const hardwareCategories = [
  { title: "Business Laptops", text: "New and pre-owned laptops for office work, study, and professional use.", image: "./laptop.jpg" }, // Local image for this enquiry category.
  { title: "Desktop Computers", text: "Desktop systems for home, office, business operations, and custom requirements.", image: "./tower.jpg" }, // Local image for this enquiry category.
  { title: "Workstations & Upgrades", text: "Performance-focused systems, component upgrades, and tailored hardware recommendations.", image: "./cpu.jpg" }, // Local image for this enquiry category.
];
