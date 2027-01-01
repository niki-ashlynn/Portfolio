const projects = [
    {
        "id": "skincare-analytics",
        "title": "Skincare Sales Analytics",
        "category": "analytics",
        "label": "Data Analytics",
        "year": "2026",
        "icon": "▥",
        "description": "Cleaning messy retail data to explore sales trends, revenue and product performance.",
        "tools": [
            "Excel",
            "Data Cleaning",
            "PivotTables"
        ],
        "overview": "A data analytics portfolio project focused on preparing skincare store transactions for meaningful reporting. The dataset includes orders, products, sales and order statuses.",
        "problem": "Inconsistent order statuses, categories and data formats make retail reporting less reliable.",
        "process": [
            "Imported and reviewed the raw dataset in Excel.",
            "Preserved original values while creating cleaned columns.",
            "Standardised inconsistent labels and order statuses.",
            "Prepared the data for PivotTables and trend analysis."
        ],
        "features": [
            "Structured data cleaning",
            "Consistent categories and order statuses",
            "Analysis-ready sales records"
        ],
        "outcome": "An ongoing project demonstrating how to turn messy transaction data into a structured dataset. Final revenue insights and dashboard results are still being developed.",
        "github": "",
        "image": "assets/images/Skincare Sales analysis Dashboard.png"
    },
    {
        "id": "smart-inventory",
        "title": "Smart Skincare Inventory",
        "category": "iot",
        "label": "IoT & Cloud",
        "year": "2026",
        "icon": "✿",
        "description": "A beauty-clinic inventory prototype with usage simulation, stock monitoring and expiry alerts.",
        "tools": [
            "Python",
            "Tkinter",
            "Azure",
            "Cosmos DB"
        ],
        "overview": "An IoT-inspired inventory management prototype designed for beauty clinics, aligned with SDG 12: Responsible Consumption and Production.",
        "problem": "Manual monitoring of skincare product quantities, batches and expiry dates can lead to missed replenishment needs and unnecessary waste.",
        "process": [
            "Designed records for products, barcodes, batches, weights and expiry dates.",
            "Built a desktop interface using Python and Tkinter.",
            "Implemented simulated product consumption and inventory statuses.",
            "Explored an Azure Cosmos DB data layer and IoT architecture."
        ],
        "features": [
            "Barcode and batch tracking",
            "Simulated product usage",
            "Low-stock and expiry status indicators",
            "Replacement record logic",
            "Inventory visualisation"
        ],
        "outcome": "Demonstrates automated monitoring concepts in a software prototype. Physical sensors and production-scale cloud deployment are future extensions.",
        "github": "",
        "image": ""
    },
    {
        "id": "codex",
        "title": "Codex Library Management",
        "category": "software",
        "label": "Software & Database",
        "year": "2025–2026",
        "icon": "▤",
        "description": "A library system for managing books, members, borrowing, returns, reviews and fines.",
        "tools": [
            "PHP",
            "MySQL",
            "HTML",
            "CSS"
        ],
        "overview": "Codex is a database-driven library management system with administrator and member functionality.",
        "problem": "Manual library records make it harder to manage books, borrowing activity and fines in one place.",
        "process": [
            "Planned library and member workflows.",
            "Developed PHP-based web application functionality.",
            "Used MySQL for relational data storage.",
            "Implemented book discovery, borrowing and administrative workflows."
        ],
        "features": [
            "Administrator and member roles",
            "Book categories and search",
            "Borrowing and returning",
            "Fine management",
            "Book reviews"
        ],
        "outcome": "Applied backend programming and relational database concepts to a practical management application.",
        "github": "",
        "image": ""
    },
    {
        "id": "movie-recommendation",
        "title": "Movie Recommendation",
        "category": "software",
        "label": "Web Application",
        "year": "2026",
        "icon": "▷",
        "description": "Personalised movie suggestions based on selected genre, rating and mood.",
        "tools": [
            "Web Development",
            "Recommendation Logic"
        ],
        "overview": "A web application that helps users choose movies by entering preferences for genre, rating and mood.",
        "problem": "Finding something to watch can take time when there are too many choices.",
        "process": [
            "Identified useful movie preference criteria.",
            "Designed the input and results interface.",
            "Implemented preference-matching recommendation logic.",
            "Tested different preference combinations."
        ],
        "features": [
            "Genre preferences",
            "Rating-based selection",
            "Mood-based suggestions",
            "Interactive recommendations"
        ],
        "outcome": "Demonstrates preference-based recommendation logic and interactive web application design; it does not claim machine-learning recommendations.",
        "github": "",
        "image": ""
    },
    {
        "id": "grade-calculator",
        "title": "Grade Calculator",
        "category": "software",
        "label": "Web Application",
        "year": "2026",
        "icon": "∑",
        "description": "A weighted grade calculator for coursework, exams and other assessments.",
        "tools": [
            "Web Development",
            "Mathematical Logic"
        ],
        "overview": "A web-based calculator for combining assessment marks using their contribution percentages.",
        "problem": "Manually calculating weighted assessment grades can be confusing when assignments have different weightings.",
        "process": [
            "Identified the required assessment marks and weights.",
            "Designed the calculator inputs.",
            "Applied weighted-grade calculation logic.",
            "Displayed the combined result."
        ],
        "features": [
            "Assessment mark inputs",
            "Custom weightings",
            "Weighted grade calculations",
            "Overall result display"
        ],
        "outcome": "A practical academic tool demonstrating mathematical reasoning and interactive application logic.",
        "github": "",
        "image": ""
    },
    {
        "id": "university-website",
        "title": "University Website",
        "category": "software",
        "label": "Web Development",
        "year": "2025",
        "icon": "⌂",
        "description": "A university portal with club information, events, registration and student management.",
        "tools": [
            "HTML",
            "CSS",
            "Hack",
            "PHP"
        ],
        "overview": "A university website featuring campus information, clubs, events, student registration and administrative management.",
        "problem": "Students need one place to find activities and register, while administrators need to manage student records.",
        "process": [
            "Designed the site map and initial mockups.",
            "Developed university information, club and event pages.",
            "Created registration and login functionality.",
            "Implemented an admin dashboard for student record management."
        ],
        "features": [
            "University information pages",
            "Clubs and events",
            "Student registration",
            "Admin dashboard",
            "Record search, edit and delete"
        ],
        "outcome": "Strengthened skills in web development, form processing and database-backed administration.",
        "github": "https://github.com/niki-ashlynn/UniversityWebsite",
        "image": ""
    },
    {
        "id": "todo-app",
        "title": "To-Do List Mobile App",
        "category": "software",
        "label": "Mobile Development",
        "year": "2025",
        "icon": "✓",
        "description": "An Android task management app for organising and updating everyday tasks.",
        "tools": [
            "Java",
            "Android",
            "SQLite"
        ],
        "overview": "An Android app developed to help users create, update and organise daily tasks.",
        "problem": "Daily activities are easier to manage when tasks can be stored and updated in one accessible app.",
        "process": [
            "Designed the task management workflow.",
            "Built an Android interface in Java.",
            "Used SQLite for local storage.",
            "Implemented task creation and updates."
        ],
        "features": [
            "Create and update tasks",
            "Organise daily activities",
            "Local database storage"
        ],
        "outcome": "Hands-on experience with Java, Android development and local data persistence.",
        "github": "",
        "image": ""
    },
    {
        "id": "gym-management",
        "title": "Gym Management Website",
        "category": "software",
        "label": "Software Development",
        "year": "2025",
        "icon": "◇",
        "description": "A C# project for organising gym members and membership records.",
        "tools": [
            "C#",
            "OOP",
            "Web Development"
        ],
        "overview": "A gym management application focused on member registration and membership tracking.",
        "problem": "Membership information needs to be organised for straightforward record management.",
        "process": [
            "Analysed gym management requirements.",
            "Designed the application using object-oriented concepts.",
            "Implemented member registration and membership tracking.",
            "Tested core interactions."
        ],
        "features": [
            "Member registration",
            "Membership tracking",
            "Structured records"
        ],
        "outcome": "Demonstrated C# development and object-oriented application design.",
        "github": "",
        "image": ""
    }
];
