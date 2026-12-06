# JCI

<p align="center">
  A drone e-commerce and community platform designed to provide an engaging experience for users to explore drone products, discover online stores, and connect with other drone enthusiasts. This project combines a fully implemented website with an interactive UI/UX prototype designed in Figma, focusing on intuitive navigation, user-centered design, and interactive features.
</p>

---

## 🔗 Project Links

- **Live Website:** [JCI Website (Vercel)](https://jci-website-phi.vercel.app/)
- **Figma Prototype:** [Explore the Interactive Prototype](https://www.figma.com/proto/9kZt2jgfge8FWlZDnq1iu0/Project-LAB-HCI?node-id=2002-1497&p=f&t=0HB8LIYepWAv2Mj5-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2002%3A1497)

---

## About

**JCI** is a web-based platform developed to provide an accessible and user-friendly experience for users interested in exploring drone products and related information.

The platform brings together several features, including a product catalog, store information, user authentication, and a community forum. Users can browse different drone products, explore available purchasing platforms, and interact with other users through the forum.

JCI was developed as an **individual final project for the Human-Computer Interaction (HCI) course** during the **5th semester (Odd Semester 2025)**.

The development focused on applying Human-Computer Interaction principles, particularly in designing an intuitive interface, improving navigation, and creating a consistent user experience.

---

## Key Features

### User Authentication

Provides user authentication interfaces, including:
- Login and registration pages.
- Forgot password functionality.
- Create new password page.
- Password visibility toggle.
- Google sign-in interface.

### Drone Product Catalog

Allows users to explore various drone products through an organized product catalog.

### Product Filtering

Provides filtering functionality to help users discover products based on available categories, including:
- Best Drone
- Falcon
- SkyVision
- BreezeLite

### Online Store Information

Provides information about official stores and marketplace platforms where users can find and purchase drone products.

Supported store categories include:
- Official Stores (App Store and Google Play).
- Marketplace Stores (Shopee, Tokopedia, and Amazon).

### Community Forum

Provides a space for users to share information and interact through community discussions.

Users can explore forum posts and create new discussions through the available interface.

### Global Search

Allows users to search for drone products and forum discussions through a single search interface.

Search results are organized into different categories, making it easier to find relevant information.

### Contact Us

Provides a contact page where users can find contact information and submit inquiries through a contact form.

### Responsive & User-Friendly Interface

Designed with a consistent layout, intuitive navigation, and interactive components to provide a comfortable browsing experience.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React.js** | Frontend library for building user interfaces |
| **JavaScript** | Application logic and interactive functionality |
| **Vite** | Development server and frontend build tool |
| **CSS3** | Styling and layout design |
| **React Router** | Client-side routing and navigation |
| **Lucide React** | Icons and visual elements |
| **HTML5** | Web page structure |
| **Vercel** | Deployment (if deployed) |

---

## System Architecture

JCI follows a frontend-based web application architecture built with React.

The application uses a component-based structure, where pages are divided into reusable components and supported by separate data and styling files.

User
  │
  ▼
JCI Website (React + Vite)
  │
  ├── Pages
  │
  ├── Data
  │
  └── Components
  │
  └── Styles
  │
  ▼
Interactive User Interface

The application primarily handles its functionality on the client side. Forum posts created during a session are stored using `sessionStorage`, while the contact form currently performs client-side validation.

---

## Project Structure

The project follows a modular React structure to keep the code organized and maintainable.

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

## Installation

Follow these steps to run JCI locally.

### 1. Clone the repository

```bash
git clone <repository-url>
cd JCI
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

### 4. Build for production

To generate an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Project Information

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

## Project Goals

JCI was developed with several objectives in mind:

- Create an intuitive platform for exploring drone products.
- Improve the user experience through organized navigation and filtering.
- Provide accessible information about official stores and marketplaces.
- Encourage user interaction through a community forum.
- Implement interactive features to improve website usability.
- Apply Human-Computer Interaction principles in the design and development of a web application.

---

## Future Improvements

Potential improvements for future development include:

- Backend integration for user authentication and account management.
- Database integration for storing user information and forum discussions.
- Functional Google authentication.
- Persistent forum posts across different sessions.
- Backend integration for contact form submissions.
- Enhanced product filtering and search capabilities.
- Personalized product recommendations.
- Further improvements to mobile responsiveness and accessibility.

---

## Developer

**Sanly**

Developed individually as the final project for the Human-Computer Interaction (HCI) course, 5th Semester, Odd Semester 2025.

---

## License

This project was developed for educational purposes as part of the Human-Computer Interaction course at BINUS University.

---

<p align="center">
  <strong>Explore Innovation. Discover Your Next Drone.</strong>
</p>
