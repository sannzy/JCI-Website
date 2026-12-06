# JCI 

A drone e-commerce and community platform designed to provide an engaging experience for users to explore drone products, discover online stores, and connect with other drone enthusiasts. This project combines a website implementation with an interactive UI/UX prototype created in Figma, focusing on intuitive navigation, user-centered design, and interactive features.

## 🔗 Project Links

- **Live Website:** [JCI Website](https://jci-website-phi.vercel.app/)
- **Figma Prototype:** [JCI UI/UX Design](https://www.figma.com/proto/9kZt2jgfge8FWlZDnq1iu0/Project-LAB-HCI?node-id=2002-1497&p=f&t=0HB8LIYepWAv2Mj5-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2002%3A1497)

## 📖 About the Project

JCI is a web-based platform developed to help users explore drone products and access information related to drones. The website provides several features, including product catalogs, store information, user authentication pages, and a community forum.

This project was developed as an individual final project for the Human-Computer Interaction (HCI) course. The main focus is to apply Human-Computer Interaction principles by creating an intuitive interface, easy navigation, and a consistent user experience.

## ✨ Key Features

- **User Authentication:** Login, registration, forgot password, and create new password pages.
- **Product Catalog:** Browse and explore various drone products.
- **Product Filtering:** Filter products based on available categories.
- **Store Information:** Discover official stores and online marketplaces where users can find drone products.
- **Community Forum:** Create posts, explore discussions, and interact with other users through likes.
- **Search Feature:** Search for drone products and forum content.
- **Contact Us:** View contact information and submit messages through the contact form.
- **Interactive Interface:** Provides interactive elements and navigation to improve the overall user experience.

## 🛠️ Tech Stack

| Technology | Description |
|---|---|
| React.js | Frontend development |
| JavaScript | Website functionality |
| Vite | Development and build tool |
| HTML5 | Website structure |
| CSS3 | Website styling |
| React Router | Page navigation |
| Lucide React | Icons |
| Figma | UI/UX design and prototyping |
| Vercel | Website deployment |

## System Architecture

```text
User
  │
  ▼
JCI Website (React + Vite)
  │
  ├── Pages
  │
  ├── Components
  │
  ├── Data
  │
  └── Styles (CSS)
  │
  ▼
Interactive User Interface
```

## 📁 Project Structure

```text
JCI/
├── public/
│   └── assets/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── SearchResults.jsx
│   │   ├── SearchResultItem.jsx
│   │   ├── OfficialStore.jsx
│   │   ├── MarketplaceStore.jsx
│   │   ├── ContactInfo.jsx
│   │   ├── ContactForm.jsx
│   │   └── ...
│   │
│   ├── data/
│   │   ├── SearchSection.jsx
│   │   ├── TokoSection.jsx
│   │   └── ...
│   │
│   ├── pages/
│   │   ├── Cari.jsx
│   │   ├── Toko.jsx
│   │   ├── HubungiKami.jsx
│   │   ├── ...
│   │
│   ├── styles/
│   │   ├── Cari.css
│   │   ├── Contact.css
│   │   └── ...
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

**Folder Overview**

- **components/** – Contains reusable UI components used across different pages.
- **data/** – Stores structured data and content used by the application.
- **pages/** – Contains the main pages and their respective functionalities.
- **styles/** – Contains CSS files for page layouts and component styling.
- **assets/** – Stores images, icons, and other static resources.
- **App.jsx** – Handles the main application structure and routing.
- **main.jsx** – Serves as the entry point of the React application.

---

## 🚀 Installation

To run this project locally, follow these steps:

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd JCI
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided in the terminal, usually:

   ```text
   http://localhost:5173
   ```

To build the project for production:

```bash
npm run build
```

## 🎯 Project Goals

- Develop a user-friendly website for exploring drone products.
- Provide clear and intuitive navigation between website pages.
- Make it easier for users to discover drone stores and marketplaces.
- Create a platform where drone enthusiasts can interact through a community forum.
- Apply Human-Computer Interaction principles in website design and implementation.

## 🎓 Project Information

| Category | Details |
|---|---|
| **Project Name** | JCI |
| **Project Type** | Individual Project |
| **Course** | Human-Computer Interaction (HCI) |
| **Semester** | 5th Semester |
| **Academic Period** | Odd Semester 2025 |
| **Development** | Individual |
| **Application Type** | Web Application |

---

<p align="center">
  <strong>Explore Innovation. Discover Your Next Drone.</strong>
</p>
