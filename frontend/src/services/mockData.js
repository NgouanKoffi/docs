// Mock data for MongoDB Explorer
export const MOCK_DATA = {
  // Mock databases with collections
  databases: [
    {
      name: "ecommerce_store",
      collections: [
        {
          name: "products",
          documentCount: 1250
        },
        {
          name: "customers",
          documentCount: 8500
        },
        {
          name: "orders",
          documentCount: 15600
        },
        {
          name: "categories",
          documentCount: 45
        },
        {
          name: "reviews",
          documentCount: 3200
        }
      ]
    },
    {
      name: "analytics_platform",
      collections: [
        {
          name: "user_events",
          documentCount: 245000
        },
        {
          name: "page_views",
          documentCount: 890000
        },
        {
          name: "user_sessions",
          documentCount: 125000
        },
        {
          name: "conversion_metrics",
          documentCount: 12500
        }
      ]
    },
    {
      name: "social_network",
      collections: [
        {
          name: "users",
          documentCount: 25000
        },
        {
          name: "posts",
          documentCount: 125000
        },
        {
          name: "comments",
          documentCount: 450000
        },
        {
          name: "likes",
          documentCount: 2100000
        },
        {
          name: "followers",
          documentCount: 85000
        }
      ]
    },
    {
      name: "content_management",
      collections: [
        {
          name: "articles",
          documentCount: 850
        },
        {
          name: "authors",
          documentCount: 125
        },
        {
          name: "tags",
          documentCount: 200
        },
        {
          name: "media_files",
          documentCount: 1800
        }
      ]
    }
  ],

  // Mock query results based on collection
  queryResults: {
    products: [
      {
        _id: "prod_001",
        name: "MacBook Pro 16-inch",
        category: "Laptops",
        price: 2499.99,
        stock: 25,
        brand: "Apple",
        ratings: 4.8,
        createdAt: "2024-01-15T10:30:00Z",
        specifications: {
          processor: "M3 Pro",
          memory: "18GB",
          storage: "512GB SSD",
          display: "16-inch Retina"
        }
      },
      {
        _id: "prod_002",
        name: "iPhone 15 Pro",
        category: "Smartphones",
        price: 999.99,
        stock: 150,
        brand: "Apple",
        ratings: 4.7,
        createdAt: "2024-02-01T14:20:00Z",
        specifications: {
          processor: "A17 Pro",
          memory: "8GB",
          storage: "256GB",
          display: "6.1-inch Super Retina XDR"
        }
      },
      {
        _id: "prod_003",
        name: "Sony WH-1000XM5",
        category: "Audio",
        price: 399.99,
        stock: 75,
        brand: "Sony",
        ratings: 4.6,
        createdAt: "2024-01-20T09:15:00Z",
        specifications: {
          type: "Wireless Noise-Canceling",
          batteryLife: "30 hours",
          connectivity: "Bluetooth 5.2",
          weight: "250g"
        }
      }
    ],
    customers: [
      {
        _id: "cust_001",
        firstName: "Alice",
        lastName: "Johnson",
        email: "alice.johnson@email.com",
        phone: "+1-555-0123",
        address: {
          street: "123 Main St",
          city: "New York",
          state: "NY",
          zipCode: "10001",
          country: "USA"
        },
        registeredAt: "2023-06-15T08:30:00Z",
        totalOrders: 12,
        totalSpent: 3456.78,
        status: "premium"
      },
      {
        _id: "cust_002",
        firstName: "Bob",
        lastName: "Smith",
        email: "bob.smith@email.com",
        phone: "+1-555-0124",
        address: {
          street: "456 Oak Ave",
          city: "Los Angeles",
          state: "CA",
          zipCode: "90210",
          country: "USA"
        },
        registeredAt: "2023-08-22T14:45:00Z",
        totalOrders: 7,
        totalSpent: 1234.56,
        status: "regular"
      }
    ],
    orders: [
      {
        _id: "order_001",
        customerId: "cust_001",
        orderNumber: "ORD-2024-001",
        items: [
          {
            productId: "prod_001",
            productName: "MacBook Pro 16-inch",
            quantity: 1,
            price: 2499.99
          },
          {
            productId: "prod_003",
            productName: "Sony WH-1000XM5",
            quantity: 1,
            price: 399.99
          }
        ],
        totalAmount: 2899.98,
        status: "delivered",
        orderDate: "2024-03-01T10:30:00Z",
        deliveryDate: "2024-03-05T16:20:00Z",
        shippingAddress: {
          street: "123 Main St",
          city: "New York",
          state: "NY",
          zipCode: "10001",
          country: "USA"
        }
      }
    ],
    user_events: [
      {
        _id: "event_001",
        userId: "user_12345",
        eventType: "page_view",
        page: "/products/macbook-pro",
        timestamp: "2024-03-10T15:30:00Z",
        sessionId: "sess_abc123",
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
        ip: "192.168.1.100",
        referrer: "https://google.com",
        metadata: {
          loadTime: 1250,
          scrollDepth: 85,
          timeOnPage: 120
        }
      },
      {
        _id: "event_002",
        userId: "user_67890",
        eventType: "purchase",
        page: "/checkout/success",
        timestamp: "2024-03-10T16:45:00Z",
        sessionId: "sess_def456",
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        ip: "192.168.1.101",
        metadata: {
          orderId: "order_001",
          amount: 2899.98,
          currency: "USD"
        }
      }
    ],
    users: [
      {
        _id: "user_001",
        username: "alice_wonder",
        email: "alice@example.com",
        firstName: "Alice",
        lastName: "Wonder",
        profilePicture: "https://images.unsplash.com/photo-1494790108755-2616b612b8bd?w=150",
        bio: "Software developer passionate about technology and innovation",
        followers: 1250,
        following: 890,
        postsCount: 156,
        joinedAt: "2023-01-15T10:30:00Z",
        isVerified: true,
        location: "San Francisco, CA"
      },
      {
        _id: "user_002",
        username: "bob_creator",
        email: "bob@example.com",
        firstName: "Bob",
        lastName: "Creator",
        profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
        bio: "Digital artist and content creator",
        followers: 2340,
        following: 567,
        postsCount: 89,
        joinedAt: "2023-03-22T14:20:00Z",
        isVerified: false,
        location: "New York, NY"
      }
    ],
    posts: [
      {
        _id: "post_001",
        userId: "user_001",
        content: "Just launched my new web application! Excited to share it with the community. Built with React and Node.js 🚀",
        imageUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600",
        likes: 245,
        comments: 32,
        shares: 18,
        createdAt: "2024-03-10T09:30:00Z",
        hashtags: ["#webdev", "#react", "#nodejs", "#coding"]
      },
      {
        _id: "post_002",
        userId: "user_002",
        content: "Beautiful sunset from my studio today. Nature always inspires the best art 🌅",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
        likes: 891,
        comments: 67,
        shares: 43,
        createdAt: "2024-03-09T18:45:00Z",
        hashtags: ["#sunset", "#art", "#inspiration", "#nature"]
      }
    ],
    articles: [
      {
        _id: "article_001",
        title: "The Future of Web Development: Trends to Watch in 2024",
        slug: "future-web-development-2024",
        authorId: "author_001",
        content: "Web development continues to evolve at a rapid pace. In this article, we explore the key trends shaping the industry...",
        excerpt: "Explore the cutting-edge trends and technologies that are transforming web development in 2024.",
        featuredImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
        category: "Technology",
        tags: ["web development", "trends", "2024", "javascript"],
        status: "published",
        publishedAt: "2024-03-08T10:00:00Z",
        views: 12500,
        readTime: 8
      },
      {
        _id: "article_002",
        title: "Building Scalable APIs with Node.js and MongoDB",
        slug: "scalable-apis-nodejs-mongodb",
        authorId: "author_002",
        content: "Learn how to build robust and scalable APIs using Node.js and MongoDB. This comprehensive guide covers best practices...",
        excerpt: "A complete guide to creating performant and scalable backend APIs.",
        featuredImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800",
        category: "Backend Development",
        tags: ["nodejs", "mongodb", "api", "backend"],
        status: "published",
        publishedAt: "2024-03-05T14:30:00Z",
        views: 8900,
        readTime: 12
      }
    ]
  }
};

// Mock connection simulation
export const createMockConnection = () => {
  return {
    success: true,
    session_id: `mock_session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    message: "Successfully connected to MongoDB (Mock Data)",
    connection_info: {
      host: "localhost",
      port: "27017",
      database_count: MOCK_DATA.databases.length
    }
  };
};

// Get mock query result based on collection
export const getMockQueryResult = (database, collection, query = {}) => {
  const collectionKey = collection;
  const data = MOCK_DATA.queryResults[collectionKey] || [];
  
  return {
    success: true,
    results: data,
    count: data.length,
    execution_time: Math.random() * 100 + 50, // Random execution time between 50-150ms
    query_info: {
      database,
      collection,
      query: query || {},
      operation: "find"
    }
  };
};

// Generate example queries for different collections
export const getExampleQueries = (collection) => {
  const queries = {
    products: [
      '{"category": "Laptops"}',
      '{"price": {"$lt": 1000}}',
      '{"brand": "Apple", "stock": {"$gt": 0}}',
      '{"ratings": {"$gte": 4.5}}'
    ],
    customers: [
      '{"status": "premium"}',
      '{"totalOrders": {"$gte": 10}}',
      '{"address.city": "New York"}',
      '{"registeredAt": {"$gte": "2024-01-01"}}'
    ],
    orders: [
      '{"status": "delivered"}',
      '{"totalAmount": {"$gt": 1000}}',
      '{"orderDate": {"$gte": "2024-03-01"}}',
      '{"customerId": "cust_001"}'
    ],
    user_events: [
      '{"eventType": "page_view"}',
      '{"userId": "user_12345"}',
      '{"timestamp": {"$gte": "2024-03-10"}}',
      '{"metadata.loadTime": {"$lt": 2000}}'
    ],
    users: [
      '{"isVerified": true}',
      '{"followers": {"$gte": 1000}}',
      '{"location": {"$regex": "San Francisco"}}',
      '{"joinedAt": {"$gte": "2023-01-01"}}'
    ],
    posts: [
      '{"likes": {"$gte": 500}}',
      '{"hashtags": {"$in": ["#webdev"]}}',
      '{"createdAt": {"$gte": "2024-03-01"}}',
      '{"userId": "user_001"}'
    ],
    articles: [
      '{"status": "published"}',
      '{"category": "Technology"}',
      '{"views": {"$gte": 10000}}',
      '{"tags": {"$in": ["javascript"]}}'
    ]
  };

  return queries[collection] || ['{}'];
};