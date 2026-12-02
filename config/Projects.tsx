import { Project } from "@/types/project";

export const projects: Project[] = [
  {
  "title": "Rentra",
  "description": "A booking platform with owner operations, availability controls, and payment processing.",
  "ownership": "personal",
  "platforms": [
    "Web",
    "Backend"
  ],
  "featured": true,
  "role": "Full Stack Developer",
  "contribution": "I built booking and owner workflows across Next.js, Express, and PostgreSQL.",
  "challenges": [
      "Preventing overlapping reservations when multiple requests compete for the same availability.",
      "Reconciling asynchronous payment events safely when providers retry delivery or workers restart.",
      "Keeping per-request Next.js state isolated while preserving cookies, redirects, and revalidation behavior."
    ],
  "learnings": [
      "Using database constraints and transaction locks as the final protection for booking availability.",
      "Designing deduplicated webhook processing and leased jobs for recoverable background work.",
      "Separating server-rendered state initialization from long-lived client state."
    ],
  "technologies": [
    {
      "name": "Next.js",
      "href": "https://nextjs.org",
      "icon": null
    },
    {
      "name": "TypeScript",
      "href": "https://typescriptlang.org",
      "icon": null
    },
    {
      "name": "React",
      "href": "https://react.dev",
      "icon": null
    },
    {
      "name": "Redux Toolkit",
      "href": "https://redux-toolkit.js.org",
      "icon": null
    },
    {
      "name": "Express",
      "href": "https://expressjs.com",
      "icon": null
    },
    {
      "name": "PostgreSQL",
      "href": "https://postgresql.org",
      "icon": null
    },
    {
      "name": "Drizzle",
      "href": "https://orm.drizzle.team",
      "icon": null
    },
    {
      "name": "Razorpay",
      "href": "https://razorpay.com",
      "icon": null
    }
  ],
  "content": [
      {
        "type": "heading",
        "level": 2,
        "text": "Overview"
      },
      {
        "type": "paragraph",
        "text": "Rentra is my personal booking platform connecting booking journeys with owner operations, availability management, and administrative workflows. I built its Next.js frontend, Express backend, and PostgreSQL data layer, including booking controls and payment-processing infrastructure."
      },
      {
        "type": "highlight",
        "variant": "info",
        "text": "Booking correctness is enforced at the database layer. The Razorpay integration in the supplied implementation uses test mode; the case study does not imply live payment volume or production payout results."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Key Features"
      },
      {
        "type": "features",
        "items": [
          {
            "title": "Booking and Availability",
            "description": "Connect booking requests to inventory and availability checks, protecting reservations against conflicting date ranges."
          },
          {
            "title": "Owner Workspace",
            "description": "Provide owner dashboards, availability calendar interactions, and operational guidance, including narrow-screen workflows."
          },
          {
            "title": "Scoped Operations",
            "description": "Separate administrator, client, and staff capabilities so booking and operational actions use the appropriate permissions."
          },
          {
            "title": "Payment Event Processing",
            "description": "Verify raw-body webhook signatures and deduplicate events before applying payment-related state changes."
          },
          {
            "title": "Recoverable Background Jobs",
            "description": "Use leased work and retries to recover pending processing when a worker fails or a provider response is delayed."
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Technical Implementation"
      },
      {
        "type": "paragraph",
        "text": "The frontend uses Next.js, React, TypeScript, and Redux Toolkit. Express coordinates API operations, while PostgreSQL and Drizzle support relational persistence and explicit SQL where transactional behavior matters."
      },
      {
        "type": "list",
        "items": [
          "**Concurrency control:** Row locks protect shared inventory during booking operations.",
          "**Overlap protection:** PostgreSQL exclusion constraints reject conflicting reservation ranges even when application requests race.",
          "**Consistent reads:** Repeatable-read snapshots support operations that need a stable view of related records.",
          "**Payment integrity:** Raw-body signature verification and event deduplication handle provider callbacks.",
          "**Job recovery:** Leased jobs, SKIP LOCKED, and retries coordinate pending work without requiring each worker to claim the same job.",
          "**SSR state:** Per-render Redux stores prevent state from leaking between server requests."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Architecture and Tradeoffs"
      },
      {
        "type": "paragraph",
        "text": "Availability shown in the browser is useful feedback, but it cannot be the final guard against conflicting requests. Database locks and overlap constraints protect the booking invariant at commit time. Payment callbacks are similarly asynchronous: delivery can repeat or arrive after another operation, so event identity and recoverable processing matter more than assuming a single successful request."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Next.js Integration Boundaries"
      },
      {
        "type": "paragraph",
        "text": "Compatibility adapters preserve cookies, redirects, and revalidation while backend modules evolve. Per-render stores initialize request-specific state without sharing it across visitors; the client then manages its own ongoing interactions."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Owner Workflow Evidence"
      },
      {
        "type": "paragraph",
        "text": "The gallery contains actual development captures of the owner dashboard, calendar dialog, and mobile owner guidance. The records are demonstration data, and the images can be opened to inspect the full workflow captures."
      }
    ],
  "image": "/project/rentra-ai.webp",
  "projectDetailsPageSlug": "/projects/rentra",
  "live": "https://rentrafarm.vercel.app/",
  "details": true,
  "status": "in-progress",
  "isPublished": true,
  "gallery": [
    {
      "src": "/project/screens/rentra-dashboard.webp",
      "alt": "Rentra owner dashboard with demonstration bookings",
      "caption": "Owner dashboard: development screenshot with demo data.",
      "width": 1280,
      "height": 3776
    },
    {
      "src": "/project/screens/rentra-calendar.webp",
      "alt": "Rentra availability calendar dialog",
      "caption": "Availability calendar: development screenshot.",
      "width": 1280,
      "height": 900
    },
    {
      "src": "/project/screens/rentra-mobile.webp",
      "alt": "Rentra owner guidance at a mobile viewport",
      "caption": "Mobile owner guidance: development screenshot.",
      "width": 360,
      "height": 3067
    }
  ]
},

  {
  "title": "CineVault",
  "description": "An entertainment and social product for tracking media and sharing collections.",
  "ownership": "personal",
  "platforms": [
    "Web",
    "Backend"
  ],
  "featured": true,
  "role": "Full Stack Developer",
  "contribution": "I built CineVault across its Next.js frontend and modular Express backend, including authentication, media tracking, collections, and social relationships.",
  "challenges": [
      "Modeling collections, follows, saved content, and collaboration without duplicating externally sourced media metadata.",
      "Coordinating cached remote data, local interaction state, and live social notifications.",
      "Persisting drag-and-drop collection order while keeping membership and ownership rules in the backend."
    ],
  "learnings": [
      "Separating product-owned relational data from third-party discovery metadata.",
      "Using server-state caching and client-state stores for different responsibilities.",
      "Connecting refresh-token sessions, Redis-backed infrastructure, and user-specific real-time events."
    ],
  "technologies": [
    {
      "name": "Next.js",
      "href": "https://nextjs.org",
      "icon": null
    },
    {
      "name": "TypeScript",
      "href": "https://typescriptlang.org",
      "icon": null
    },
    {
      "name": "React",
      "href": "https://react.dev",
      "icon": null
    },
    {
      "name": "Express",
      "href": "https://expressjs.com",
      "icon": null
    },
    {
      "name": "PostgreSQL",
      "href": "https://postgresql.org",
      "icon": null
    },
    {
      "name": "Prisma",
      "href": "https://prisma.io",
      "icon": null
    },
    {
      "name": "Redis",
      "href": "https://redis.io",
      "icon": null
    },
    {
      "name": "TanStack Query",
      "href": "https://tanstack.com/query",
      "icon": null
    },
    {
      "name": "Zustand",
      "href": "https://zustand.docs.pmnd.rs",
      "icon": null
    },
    {
      "name": "Socket.IO",
      "href": "https://socket.io",
      "icon": null
    }
  ],
  "content": [
      {
        "type": "heading",
        "level": 2,
        "text": "Overview"
      },
      {
        "type": "paragraph",
        "text": "CineVault is my personal entertainment and social product for discovering media, maintaining a personal library, and sharing collections. I built the Next.js frontend and modular Express backend, including authentication, media tracking, collection management, social relationships, and collaboration."
      },
      {
        "type": "highlight",
        "variant": "info",
        "text": "TMDB supplies discovery metadata. PostgreSQL stores the product-specific relationships: what a user tracks, saves, organizes, and shares with other people."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Key Features"
      },
      {
        "type": "features",
        "items": [
          {
            "title": "Media Discovery and Tracking",
            "description": "Connect external media discovery to user-owned media entries and a personal entertainment library."
          },
          {
            "title": "Collections and Ordering",
            "description": "Organize media into collections, manage collection items, and use drag-and-drop interactions to persist their order."
          },
          {
            "title": "Social Relationships",
            "description": "Follow other users and connect social activity to saved content and notifications."
          },
          {
            "title": "Collection Collaboration",
            "description": "Model collaborative collections and their participants separately from personal library entries."
          },
          {
            "title": "Personal Notifications",
            "description": "Use authenticated Socket.IO rooms to deliver events to the relevant user rather than broadcasting all activity to every client."
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Technical Implementation"
      },
      {
        "type": "paragraph",
        "text": "The Next.js/React frontend uses TypeScript, TanStack Query for server data, and Zustand for local interaction state. A modular Express API handles product operations; Prisma maps the PostgreSQL schema for users, media entries, collections, follows, saved content, and collaboration."
      },
      {
        "type": "list",
        "items": [
          "**Relational persistence:** Collection items and social relationships are product-owned database records, distinct from TMDB metadata.",
          "**Remote data:** TanStack Query coordinates fetching and cache updates for API-backed screens.",
          "**Client state:** Zustand keeps transient UI state separate from persisted server records.",
          "**Interactions:** Drag-and-drop collection management connects UI ordering to backend persistence.",
          "**Authentication:** JWT refresh flows support authenticated sessions.",
          "**Infrastructure:** Redis supports caching and the Socket.IO adapter; Cloudinary handles media uploads."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Architecture and Tradeoffs"
      },
      {
        "type": "paragraph",
        "text": "External media lookup and local social state change for different reasons. Keeping them separate prevents a third-party catalog response from becoming the authority for user-created collection membership or collaboration. Server-data caching and local UI state also have different lifecycles, so they use separate tools."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Real-Time Updates and Session Handling"
      },
      {
        "type": "paragraph",
        "text": "Personal Socket.IO rooms target notifications to the intended recipient. The Redis adapter coordinates socket events, while session and cache handling remain backend responsibilities. Client events complement persisted API state rather than replacing authorization or database records."
      }
    ],
  "image": "/project/cinevault-ai.webp",
  "projectDetailsPageSlug": "/projects/cinevault",
  "live": "https://cinevault-entertain.netlify.app/",
  "details": true,
  "status": "in-progress",
  "isPublished": true
},

  {
    title: "Org-X",
    description:
      "An organization workspace for scoped teams, task boards, and collaboration.",
    image: "/project/org-x-ai.webp",
    // github:
    //   "https://github.com/Arth-02/Organizational-Grievance-Support-System",
    technologies: [
  {
    "name": "React",
    "href": "https://react.dev",
    "icon": null
  },
  {
    "name": "Redux Toolkit",
    "href": "https://redux-toolkit.js.org",
    "icon": null
  },
  {
    "name": "Express",
    "href": "https://expressjs.com",
    "icon": null
  },
  {
    "name": "MongoDB",
    "href": "https://mongodb.com",
    "icon": null
  },
  {
    "name": "Socket.IO",
    "href": "https://socket.io",
    "icon": null
  },
  {
    "name": "Jest",
    "href": "https://jestjs.io",
    "icon": null
  },
  {
    "name": "fast-check",
    "href": "https://fast-check.dev",
    "icon": null
  }
],
    link: "https://org-x.vercel.app",
    live: "https://org-x.vercel.app",
    details: true,
    projectDetailsPageSlug: "/projects/organization-management-system",
    isWorking: false,
    role: "Full Stack Developer",
    status: "completed",
    featured: false,
    challenges: [
      "Building real-time collaboration features with Socket.io",
      "Designing a scalable department hierarchy system",
      "Implementing role-based access control for different user types",
      "Preserving task ordering across moves while enforcing organization-scoped access."
    ],
    learnings: [
      "Architecting complex organizational data structures",
      "Real-time WebSocket communication patterns",
      "Building scalable grievance management workflows",
      "Using property-based tests to exercise ordering invariants beyond individual examples."
    ],
    isPublished: true,
    content: [
      {
        "type": "heading",
        "level": 2,
        "text": "Overview"
      },
      {
        "type": "paragraph",
        "text": "Org-X is a **comprehensive internal platform** designed to streamline organizational workflows. It enables efficient management of departments, teams, projects, tasks, and employee grievances with real-time collaboration features."
      },
      {
        "type": "highlight",
        "variant": "info",
        "text": "This project was built to solve real-world organizational challenges, focusing on **scalability** and **real-time updates**."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Key Features"
      },
      {
        "type": "features",
        "items": [
          {
            "title": "Department Management",
            "description": "Create and manage organizational hierarchy with nested departments"
          },
          {
            "title": "Team Collaboration",
            "description": "Assign team members to projects with role-based permissions"
          },
          {
            "title": "Task Tracking",
            "description": "Create, assign, and track tasks with status updates and deadlines"
          },
          {
            "title": "Grievance System",
            "description": "Anonymous grievance submission with tracking and resolution workflow"
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Technical Implementation"
      },
      {
        "type": "paragraph",
        "text": "The system uses a React frontend with `shadcn/ui` components for a modern, accessible interface. The backend is built with **Node.js** and **Express.js**, with MongoDB for flexible document storage."
      },
      {
        "type": "highlight",
        "variant": "success",
        "text": "**Socket.io** enables real-time communication across all connected clients, ensuring instant updates for collaborative features."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Architecture Highlights"
      },
      {
        "type": "list",
        "items": [
          "**RESTful API** design with proper error handling and validation",
          "Real-time event broadcasting using **Socket.io rooms**",
          "MongoDB with Mongoose for **schema validation** and indexing",
          "JWT-based authentication with **role-based access control**"
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Task Boards and Ordering"
      },
      {
        "type": "paragraph",
        "text": "Task boards connect assignments, comments, and attachments to organization-scoped membership. LexoRank-style ranks support reordering tasks without renumbering an entire board. Backend authorization checks organization and role scope rather than relying on client-side visibility."
      },
      {
        "type": "list",
        "items": [
          "**Validation:** Joi schemas validate task, board, project, department, and grievance operations.",
          "**Testing:** Jest and fast-check exercise task ordering properties and edge cases.",
          "**Collaboration:** Socket.IO rooms deliver notifications and workspace updates to the relevant participants."
        ]
      }
    ],
  ownership: "personal",
platforms: [
  "Web",
  "Backend"
],
contribution: "I created Org-X, including the React workspace, Express API, MongoDB models, and collaboration workflows.",
},

  {
    title: "DineFlow",
    description:
      "A restaurant management product centered on outlets and structured digital menus.",
    image: "/project/dineflow-ai.webp",
    // link: 'https://github.com/yourusername/dineflow',
    technologies: [
  {
    "name": "React",
    "href": "https://react.dev",
    "icon": null
  },
  {
    "name": "TypeScript",
    "href": "https://typescriptlang.org",
    "icon": null
  },
  {
    "name": "Redux Toolkit",
    "href": "https://redux-toolkit.js.org",
    "icon": null
  },
  {
    "name": "Express",
    "href": "https://expressjs.com",
    "icon": null
  },
  {
    "name": "MongoDB",
    "href": "https://mongodb.com",
    "icon": null
  },
  {
    "name": "dnd-kit",
    "href": "https://dndkit.com",
    "icon": null
  },
  {
    "name": "Joi",
    "href": "https://joi.dev",
    "icon": null
  }
],
    // live: 'https://dineflow.app',
    details: true,
    projectDetailsPageSlug: "/projects/dineflow",
    isWorking: false,
    role: "Full Stack Developer",
    status: "in-progress",
    featured: false,
    challenges: [
      "Building a hierarchical drag-and-drop menu builder supporting nested sections, categories, and dishes with dynamic reordering and display order management using dnd-kit",
      "Designing a multi-tenant architecture supporting restaurant chains with multiple outlets, each with independent menus, tables, and staff while sharing common resources",
      "Implementing granular role-based access control (RBAC) with Admin, Owner, and Manager roles, each with different permissions across restaurants and outlets",
      "Managing complex state synchronization between local UI state and server data, handling optimistic updates with pending changes tracking and bulk save operations"
    ],
    learnings: [
      "Gained deep expertise in dnd-kit library for implementing complex nested drag-and-drop interfaces with custom collision detection algorithms",
      "Learned effective patterns for RTK Query with automatic cache invalidation, optimistic updates, and efficient data fetching strategies",
      "Developed skills in building scalable multi-tenant SaaS architectures with MongoDB, handling data isolation and shared resources",
      "Improved understanding of form validation patterns using Zod schemas with React Hook Form for type-safe, reusable validation logic"
    ],
    isPublished: true,
    content: [
      {
        "type": "heading",
        "level": 2,
        "text": "Overview"
      },
      {
        "type": "paragraph",
        "text": "DineFlow is my personal full-stack restaurant management product for restaurant and multi-outlet operations. Its dashboard connects restaurants, outlets, staff, menus, dishes, addons, and tables, with role-based access for administrators, owners, and managers. I built the application frontend, marketing frontend, and Express/MongoDB backend."
      },
      {
        "type": "highlight",
        "variant": "info",
        "text": "Built with a modern tech stack featuring React 19, TypeScript, Express 5, and MongoDB, DineFlow demonstrates advanced patterns in state management, real-time UI interactions, and multi-tenant architecture design."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Key Features"
      },
      {
        "type": "features",
        "items": [
          {
            "title": "Outlet Table Management",
            "description": "Create, update, and manage tables for restaurant outlets, with searchable table lists and outlet-aware views."
          },
          {
            "title": "Drag-and-Drop Menu Builder",
            "description": "Hierarchical menu construction with sections, categories, and dishes. Supports nested drag-and-drop reordering, custom pricing per menu, and dynamic display order management using dnd-kit."
          },
          {
            "title": "Multi-Tenant Restaurant Management",
            "description": "Support for restaurant chains with multiple outlets. Each outlet has independent menus, tables, and staff while sharing dishes, categories, and addons at the restaurant level."
          },
          {
            "title": "Role-Based Access Control",
            "description": "Granular permissions system with Admin, Owner, and Manager roles. Route-level guards and API-level authorization ensure secure access to features based on user roles and organizational hierarchy."
          },
          {
            "title": "Comprehensive Dish & Addon Management",
            "description": "Full CRUD operations for dishes with support for dietary types (veg, non-veg, egg), preparation time, serving size, pricing, and customizable addons that can be attached to multiple dishes."
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Technical Implementation"
      },
      {
        "type": "paragraph",
        "text": "The application follows a **clean architecture pattern** with separate frontend (React + Vite), marketing frontend (React + Vite), and backend (Express + MongoDB) applications. State management leverages **Redux Toolkit with RTK Query** for efficient API caching and automatic refetching."
      },
      {
        "type": "list",
        "items": [
          "**Frontend Architecture**: React 19 with TypeScript, Vite for fast HMR, shadcn/ui components built on Radix primitives, and Tailwind CSS for styling",
          "**State Management**: Redux Toolkit with RTK Query for API state, custom slices for UI state, and optimistic updates with rollback support",
          "**Backend Design**: Express 5 with service-layer architecture, Mongoose ODM for MongoDB, JWT authentication, and Joi validation",
          "**Drag-and-Drop**: dnd-kit library with custom collision detection, sortable contexts, and drag overlays for visual feedback",
          "**Form Handling**: React Hook Form with Zod schema validation for type-safe forms with reusable validators across frontend and backend",
          "**Theming**: next-themes integration with system preference detection and persistent theme storage"
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Menu Data Model and Outlet Boundaries"
      },
      {
        "type": "paragraph",
        "text": "Menu placement is represented by a flat collection of items with parent IDs and display order. The service builds an ordered tree and populates section, category, and dish references, separating reusable dish data from where it appears in a particular menu."
      },
      {
        "type": "paragraph",
        "text": "Role checks assign different restaurant and outlet scopes to administrators, owners, and managers. Joi validates backend menu operations, while the frontend uses React Hook Form and Zod. This case study focuses on the implemented management flows rather than treating order models as a complete live ordering system."
      }
    ],
  ownership: "personal",
platforms: [
  "Web",
  "Backend"
],
contribution: "I created DineFlow across its React application, marketing frontend, Express API, and MongoDB models.",
},

  {
    title: "Runner Spikes",
    description:
      "A footwear storefront with catalog administration, checkout, and shipment tracking.",
    image: "/project/runner-spikes-ai.webp",
    link: "https://www.runnerspikes.in",
    technologies: [
  {
    "name": "React",
    "href": "https://react.dev",
    "icon": null
  },
  {
    "name": "Redux Toolkit",
    "href": "https://redux-toolkit.js.org",
    "icon": null
  },
  {
    "name": "Express",
    "href": "https://expressjs.com",
    "icon": null
  },
  {
    "name": "MongoDB",
    "href": "https://mongodb.com",
    "icon": null
  },
  {
    "name": "Razorpay",
    "href": "https://razorpay.com",
    "icon": null
  },
  {
    "name": "Cloudinary",
    "href": "https://cloudinary.com",
    "icon": null
  }
],
    live: "https://www.runnerspikes.in",
    details: true,
    projectDetailsPageSlug: "/projects/runner-spikes",
    isWorking: true,
    role: "Full Stack Developer",
    status: "completed",
    featured: false,
    challenges: [
      "Building a scalable product variant system with size-color dependencies",
      "Implementing secure Razorpay payment integration with order verification",
      "Creating responsive mobile-first UI with swipeable product galleries",
      "Managing complex filter state with URL synchronization for shareable product searches",
      "Optimizing image delivery with Cloudinary and AWS S3 integration"
    ],
    learnings: [
      "Deep understanding of e-commerce payment flows and order lifecycle management",
      "Building role-based access control for admin dashboards",
      "Implementing infinite scroll with intersection observers",
      "Managing complex Redux state with RTK Query caching strategies",
      "SEO optimization with dynamic Open Graph meta tags for product sharing"
    ],
    isPublished: true,
    content: [
      {
        "type": "heading",
        "level": 2,
        "text": "Overview"
      },
      {
        "type": "paragraph",
        "text": "Runner Spikes is a **full-featured e-commerce platform** built specifically for India's track and field athletes. This freelance project connects a footwear catalog, product variants, checkout, and administration for the store."
      },
      {
        "type": "highlight",
        "variant": "info",
        "text": "This project delivers a complete shopping experience with advanced filtering, cart management, secure Razorpay payments, and order tracking."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Key Features"
      },
      {
        "type": "features",
        "items": [
          {
            "title": "Product Filtering",
            "description": "Browse products by category, brand, tags, size, color, and price range with real-time filtering"
          },
          {
            "title": "Size Charts",
            "description": "Brand-specific size charts for Nike, Adidas, Puma, and General sizing"
          },
          {
            "title": "Secure Payments",
            "description": "Complete purchases securely through Razorpay payment gateway"
          },
          {
            "title": "Order Tracking",
            "description": "Track orders and view order history with delivery status updates"
          },
          {
            "title": "Admin Dashboard",
            "description": "Manage products, categories, brands, orders, users, coupons, and reviews"
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Technical Implementation"
      },
      {
        "type": "paragraph",
        "text": "Built with **React 19 + Vite** for fast frontend development. **Redux Toolkit with RTK Query** handles state management and API caching. Backend uses **Express 5 + MongoDB** for a scalable REST API."
      },
      {
        "type": "list",
        "items": [
          "**Razorpay** for secure Indian payment processing",
          "**Cloudinary + AWS S3** for optimized image storage and delivery",
          "**Twilio** for OTP-based phone authentication",
          "**JWT + Helmet** for authentication and API security"
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Checkout and Inventory Decisions"
      },
      {
        "type": "paragraph",
        "text": "Cart operations check the selected variant and its stock quantity before adding or increasing items. The backend creates Razorpay orders and verifies the payment signature before recording payment completion, keeping client checkout results separate from server-side payment validation."
      },
      {
        "type": "paragraph",
        "text": "Address, coupon, order, and shipment modules connect the purchase workflow to fulfillment. Product media and catalog administration support the customer storefront without requiring catalog content to be hardcoded in the frontend."
      }
    ],
  ownership: "freelance",
platforms: [
  "Web",
  "Backend"
],
contribution: "I built the storefront and backend for this freelance project, including products, variants, categories, addresses, coupons, carts, and orders.",
},

  {
    "title": "Total Liquor",
    "description": "A B2B commerce platform for ordering and business operations.",
    "image": "/project/total-liquor-ai.webp",
    "technologies": [
      {
        "name": "React",
        "href": "https://react.dev",
        "icon": null
      },
      {
        "name": "Node.js",
        "href": "https://nodejs.org",
        "icon": null
      },
      {
        "name": "Express",
        "href": "https://expressjs.com",
        "icon": null
      },
      {
        "name": "PostgreSQL",
        "href": "https://postgresql.org",
        "icon": null
      }
    ],
    "details": true,
    "projectDetailsPageSlug": "/projects/total-liquor",
    "role": "Full Stack Developer",
    "ownership": "company",
    "platforms": [
      "Web",
      "Backend"
    ],
    "status": "in-progress",
    "featured": true,
    "isPublished": true,
    "contribution": "Contributed to buyer, seller and admin interfaces, backend APIs and payment integrations.",
    "content": [
      { "type": "heading", "level": 2, "text": "About the project" },
      { "type": "paragraph", "text": "Total Liquor is a B2B marketplace connecting licensed liquor stores with restaurants, bars and hospitality businesses. Buyers can browse products and place orders, while sellers manage their catalog and fulfillment. An administrator workspace supports day-to-day platform operations." },
      {
        "type": "heading",
        "level": 2,
        "text": "My contribution"
      },
      {
        "type": "list",
        "items": [
          "Developed React interfaces for buyer, seller and administrator workflows.",
          "Built Express APIs and PostgreSQL-backed functionality for ordering and catalog operations.",
          "Contributed to checkout, payment integrations and order-status updates."
        ]
      }
    ]
  },

  {
    "title": "AOG",
    "description": "A rewards platform with web and mobile applications.",
    "image": "/project/aog-ai.webp",
    "technologies": [
      {
        "name": "React",
        "href": "https://react.dev",
        "icon": null
      },
      {
        "name": "React Native",
        "href": "https://reactnative.dev",
        "icon": null
      },
      {
        "name": "Expo",
        "href": "https://expo.dev",
        "icon": null
      },
      {
        "name": "Node.js",
        "href": "https://nodejs.org",
        "icon": null
      },
      {
        "name": "Express",
        "href": "https://expressjs.com",
        "icon": null
      },
      {
        "name": "MySQL",
        "href": "https://mysql.com",
        "icon": null
      }
    ],
    "details": true,
    "projectDetailsPageSlug": "/projects/aog-coin",
    "status": "in-progress",
    "role": "Full Stack Developer",
    "ownership": "company",
    "platforms": [
      "Web",
      "Mobile",
      "Backend"
    ],
    "featured": true,
    "isPublished": true,
    "contribution": "Contributed to web dashboards, backend APIs and mobile application workflows.",
    "content": [
      { "type": "heading", "level": 2, "text": "About the project" },
      { "type": "paragraph", "text": "AOG is a rewards and gaming platform available through web and mobile applications. It brings together game access, account activity and rewards-related features, with separate dashboards for users and platform operators." },
      {
        "type": "heading",
        "level": 2,
        "text": "My contribution"
      },
      {
        "type": "list",
        "items": [
          "Developed React dashboards and Express APIs for user and operator workflows.",
          "Contributed to MySQL-backed account and rewards functionality.",
          "Built React Native and Expo workflows, including navigation and in-app game experiences."
        ]
      }
    ]
  },

  {
    "title": "Game Admin Portal",
    "description": "An administration platform for gaming operations.",
    "image": "/project/game-admin-portal-ai.webp",
    "technologies": [
      {
        "name": "React",
        "href": "https://react.dev",
        "icon": null
      },
      {
        "name": "Node.js",
        "href": "https://nodejs.org",
        "icon": null
      },
      {
        "name": "Express",
        "href": "https://expressjs.com",
        "icon": null
      },
      {
        "name": "Parse Server",
        "href": "https://parseplatform.org",
        "icon": null
      }
    ],
    "details": true,
    "projectDetailsPageSlug": "/projects/game-admin-portal",
    "role": "Full Stack Developer",
    "ownership": "company",
    "platforms": [
      "Web",
      "Backend"
    ],
    "status": "in-progress",
    "featured": true,
    "isPublished": true,
    "contribution": "Contributed to administrative interfaces, backend services and reporting features.",
    "content": [
      { "type": "heading", "level": 2, "text": "About the project" },
      { "type": "paragraph", "text": "Game Admin Portal gives gaming operations teams a central workspace for managing users, reviewing account activity and accessing operational reports. It brings administrative tasks and reporting together so teams can oversee the platform from one interface." },
      {
        "type": "heading",
        "level": 2,
        "text": "My contribution"
      },
      {
        "type": "list",
        "items": [
          "Developed React administrative screens for user management and operational tasks.",
          "Contributed to backend services using Node.js, Express and Parse Server.",
          "Built reporting interfaces and connected dashboards to backend data."
        ]
      }
    ]
  },

  {
    "title": "Getways",
    "description": "A payment management platform with user and admin workspaces.",
    "image": "/project/getways-ai.webp",
    "technologies": [
      {
        "name": "React",
        "href": "https://react.dev",
        "icon": null
      },
      {
        "name": "Express",
        "href": "https://expressjs.com",
        "icon": null
      },
      {
        "name": "Parse Server",
        "href": "https://parseplatform.org",
        "icon": null
      }
    ],
    "details": true,
    "projectDetailsPageSlug": "/projects/getways",
    "role": "Full Stack Developer",
    "ownership": "company",
    "platforms": [
      "Web",
      "Backend"
    ],
    "status": "in-progress",
    "featured": true,
    "isPublished": true,
    "contribution": "Contributed to payment integrations, transaction interfaces and administrative workflows.",
    "content": [
      { "type": "heading", "level": 2, "text": "About the project" },
      { "type": "paragraph", "text": "Getways is a payment management platform with workspaces for users and administrators. Users can access payment-related account features and transaction history, while administrators review transactions and manage operational tasks through a central dashboard." },
      {
        "type": "heading",
        "level": 2,
        "text": "My contribution"
      },
      {
        "type": "list",
        "items": [
          "Developed React interfaces for user transactions and administrative workflows.",
          "Contributed to payment-provider integrations and backend services using Express and Parse Server.",
          "Connected transaction views and reporting screens to backend APIs."
        ]
      }
    ]
  },

  {
    "title": "HRMS",
    "description": "An HR platform for employee and organization management.",
    "image": "/project/hrms-ai.webp",
    "technologies": [
      {
        "name": "React",
        "href": "https://react.dev",
        "icon": null
      },
      {
        "name": "Node.js",
        "href": "https://nodejs.org",
        "icon": null
      },
      {
        "name": "Express",
        "href": "https://expressjs.com",
        "icon": null
      },
      {
        "name": "MongoDB",
        "href": "https://mongodb.com",
        "icon": null
      }
    ],
    "details": true,
    "projectDetailsPageSlug": "/projects/hrms",
    "role": "Full Stack Developer",
    "ownership": "company",
    "platforms": [
      "Web",
      "Backend"
    ],
    "status": "completed",
    "featured": false,
    "isPublished": true,
    "contribution": "Contributed to employee interfaces, backend APIs, attendance and payroll features.",
    "content": [
      { "type": "heading", "level": 2, "text": "About the project" },
      { "type": "paragraph", "text": "HRMS is a human resource management platform that brings employee records, attendance, leave and payroll workflows into one workspace. It supports employees and HR teams with tools for managing routine requests, maintaining organization information and reviewing workforce activity." },
      {
        "type": "heading",
        "level": 2,
        "text": "My contribution"
      },
      {
        "type": "list",
        "items": [
          "Developed React interfaces for employee records and organization management.",
          "Built Express APIs and MongoDB-backed functionality for HR workflows.",
          "Contributed to attendance, leave and payroll features, along with document integrations."
        ]
      }
    ]
  },

  {
    "title": "Winbid",
    "description": "A procurement platform connecting requirement documents with Ollama/Llama-powered proposal generation.",
    "image": "/project/winbid-cover-ai.webp",
    "technologies": [
      {
        "name": "React",
        "href": "https://react.dev",
        "icon": null
      },
      {
        "name": "Node.js",
        "href": "https://nodejs.org",
        "icon": null
      },
      {
        "name": "Express",
        "href": "https://expressjs.com",
        "icon": null
      },
      {
        "name": "MongoDB",
        "href": "https://mongodb.com",
        "icon": null
      }
    ],
    "details": true,
    "projectDetailsPageSlug": "/projects/winbid-ai",
    "role": "Full Stack Developer",
    "ownership": "company",
    "platforms": [
      "Web",
      "Backend"
    ],
    "status": "in-progress",
    "featured": false,
    "isPublished": true,
    "contribution": "Connected React interfaces and Express APIs to document processing, Ollama/Llama generation, progress updates and DOCX export.",
    "content": [
      { "type": "heading", "level": 2, "text": "About the project" },
      { "type": "paragraph", "text": "Winbid is a procurement platform that helps teams discover opportunities and prepare proposals. It combines opportunity information, requirement documents and AI-assisted drafting in one workspace, where users can review proposal sections and export a formatted document." },
      {
        "type": "heading",
        "level": 2,
        "text": "My contribution"
      },
      {
        "type": "list",
        "items": [
          "Developed React interfaces and backend APIs for procurement discovery and proposal preparation.",
          "Integrated Ollama/Llama chat calls with system/user prompts and procurement context for staged proposal generation and section improvements.",
          "Implemented progress updates, cancellation and document-export features."
        ]
      },
      { "type": "heading", "level": 2, "text": "Generation workflow" },
      { "type": "paragraph", "text": "The workflow connects parsed requirement documents and procurement context to scope, solution and proposal-generation stages. Users can improve individual sections, follow progress, cancel work and export a formatted DOCX document." },
      { "type": "heading", "level": 2, "text": "Technical Implementation" },
      { "type": "paragraph", "text": "React interfaces call Express services backed by MongoDB. The generation service calls the Ollama chat API with system and user prompts and configurable model settings. Progress and cancellation connect long-running generation work back to the interface. This is LLM application integration rather than model training." }
    ]
  },
];
