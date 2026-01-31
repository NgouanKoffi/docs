export const mockData = {
  databases: [
    {
      name: "ecommerce",
      collections: [
        { name: "users", documentCount: 1250 },
        { name: "products", documentCount: 850 },
        { name: "orders", documentCount: 3420 },
        { name: "categories", documentCount: 45 },
      ]
    },
    {
      name: "analytics",
      collections: [
        { name: "events", documentCount: 15680 },
        { name: "sessions", documentCount: 2340 },
        { name: "page_views", documentCount: 8920 },
      ]
    },
    {
      name: "blog",
      collections: [
        { name: "posts", documentCount: 125 },
        { name: "comments", documentCount: 890 },
        { name: "authors", documentCount: 15 },
      ]
    }
  ],
  
  queryResults: {
    users: [
      {
        _id: "507f1f77bcf86cd799439011",
        name: "John Doe",
        email: "john@example.com",
        age: 28,
        status: "active",
        createdAt: "2025-01-15T10:30:00Z",
        address: {
          street: "123 Main St",
          city: "New York",
          zip: "10001"
        }
      },
      {
        _id: "507f1f77bcf86cd799439012",
        name: "Jane Smith",
        email: "jane@example.com", 
        age: 32,
        status: "active",
        createdAt: "2025-01-14T15:45:00Z",
        address: {
          street: "456 Oak Ave",
          city: "Los Angeles",
          zip: "90210"
        }
      },
      {
        _id: "507f1f77bcf86cd799439013",
        name: "Bob Johnson",
        email: "bob@example.com",
        age: 45,
        status: "inactive",
        createdAt: "2025-01-13T09:20:00Z",
        address: {
          street: "789 Pine Rd",
          city: "Chicago",
          zip: "60601"
        }
      }
    ],
    
    products: [
      {
        _id: "507f1f77bcf86cd799439014",
        name: "Wireless Headphones",
        price: 199.99,
        category: "Electronics",
        inStock: true,
        quantity: 50,
        description: "High-quality wireless headphones with noise cancellation",
        tags: ["audio", "wireless", "bluetooth"]
      },
      {
        _id: "507f1f77bcf86cd799439015",
        name: "Running Shoes",
        price: 129.99,
        category: "Sports",
        inStock: true,
        quantity: 25,
        description: "Comfortable running shoes for all terrains",
        tags: ["shoes", "running", "sports"]
      }
    ],
    
    orders: [
      {
        _id: "507f1f77bcf86cd799439016",
        userId: "507f1f77bcf86cd799439011",
        items: [
          { productId: "507f1f77bcf86cd799439014", quantity: 1, price: 199.99 }
        ],
        total: 199.99,
        status: "delivered",
        orderDate: "2025-01-16T12:00:00Z",
        shippingAddress: {
          street: "123 Main St",
          city: "New York",
          zip: "10001"
        }
      }
    ],
    
    events: [
      {
        _id: "507f1f77bcf86cd799439017",
        eventType: "page_view",
        userId: "507f1f77bcf86cd799439011",
        page: "/products",
        timestamp: "2025-01-16T14:30:00Z",
        sessionId: "sess_abc123",
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      }
    ],
    
    posts: [
      {
        _id: "507f1f77bcf86cd799439018",
        title: "Getting Started with MongoDB",
        content: "MongoDB is a powerful NoSQL database...",
        author: "507f1f77bcf86cd799439011",
        publishedAt: "2025-01-15T08:00:00Z",
        tags: ["mongodb", "database", "tutorial"],
        status: "published"
      }
    ]
  },
  
  geminiResponses: [
    {
      originalQuery: "db.users.find({})",
      suggestion: "db.users.find({status: 'active'})",
      explanation: "This query filters for only active users instead of returning all users."
    },
    {
      originalQuery: "db.products.find()",
      suggestion: "db.products.find({inStock: true}).sort({price: 1})",
      explanation: "This query finds only products that are in stock and sorts them by price in ascending order."
    }
  ]
};