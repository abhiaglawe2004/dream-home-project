require('dotenv').config();
const mongoose = require('mongoose');
const CivilEngineer = require('./models/CivilEngineer');
const HardwareShop = require('./models/HardwareShop');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Database connection error:', error.message);
    process.exit(1);
  }
};

const sampleEngineers = [
  {
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    phone: '+91-9876543210',
    experience: 15,
    specialization: ['Structural Engineering', 'Project Management'],
    location: { city: 'Mumbai', state: 'Maharashtra' },
    bio: 'Experienced civil engineer with 15+ years in residential and commercial projects',
    hourlyRate: 1500,
    availability: 'available',
    rating: 4.8,
    reviews: [
      { user: null, rating: 5, comment: 'Excellent work on our apartment project' },
      { user: null, rating: 5, comment: 'Professional and reliable' },
      { user: null, rating: 4, comment: 'Good communication and quality work' }
    ]
  },
  {
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91-9876543211',
    experience: 10,
    specialization: ['Geotechnical Engineering', 'Surveying'],
    location: { city: 'Delhi', state: 'Delhi' },
    bio: 'Specialist in foundation design and soil analysis',
    hourlyRate: 1200,
    availability: 'available',
    rating: 4.6,
    reviews: [
      { user: null, rating: 5, comment: 'Great foundation design work' },
      { user: null, rating: 4, comment: 'Good technical knowledge' }
    ]
  },
  {
    name: 'Amit Verma',
    email: 'amit.verma@example.com',
    phone: '+91-9876543212',
    experience: 8,
    specialization: ['Construction Management', 'Cost Estimation'],
    location: { city: 'Bangalore', state: 'Karnataka' },
    bio: 'Focus on efficient construction management and budget control',
    hourlyRate: 1000,
    availability: 'available',
    rating: 4.4,
    reviews: [
      { user: null, rating: 4, comment: 'Helped keep project on budget' },
      { user: null, rating: 5, comment: 'Excellent project coordination' }
    ]
  }
];

const sampleShops = [
  {
    name: 'Verma Hardware Supplies',
    owner: 'Ravi Verma',
    email: 'ravi.verma@hardware.com',
    phone: '+91-9876543213',
    address: {
      street: 'Andheri West',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400058'
    },
    materials: [
      {
        category: 'Cement',
        items: [
          { name: 'Portland Cement 53 Grade', price: 380, unit: 'bag', stock: 500 },
          { name: 'Portland Cement 43 Grade', price: 360, unit: 'bag', stock: 300 }
        ]
      },
      {
        category: 'Sand & Aggregates',
        items: [
          { name: 'River Sand', price: 48, unit: 'cft', stock: 1000 },
          { name: '20mm Aggregates', price: 52, unit: 'cft', stock: 800 },
          { name: '40mm Aggregates', price: 55, unit: 'cft', stock: 600 }
        ]
      },
      {
        category: 'Steel',
        items: [
          { name: 'TMT Steel Bars (8mm)', price: 58, unit: 'kg', stock: 2000 },
          { name: 'TMT Steel Bars (10mm)', price: 57, unit: 'kg', stock: 1500 },
          { name: 'TMT Steel Bars (12mm)', price: 56, unit: 'kg', stock: 1800 }
        ]
      }
    ],
    description: 'One of the largest hardware suppliers in Mumbai with competitive prices',
    rating: 4.5,
    reviews: [
      { user: null, rating: 5, comment: 'Great prices and fast delivery' },
      { user: null, rating: 4, comment: 'Good quality materials' },
      { user: null, rating: 5, comment: 'Reliable supplier' }
    ]
  },
  {
    name: 'Delhi Building Materials',
    owner: 'Kamal Gupta',
    email: 'kamal.gupta@buildmat.com',
    phone: '+91-9876543214',
    address: {
      street: 'Karol Bagh',
      city: 'Delhi',
      state: 'Delhi',
      zipCode: '110005'
    },
    materials: [
      {
        category: 'Paint & Finishes',
        items: [
          { name: 'Interior Emulsion Paint (Litre)', price: 185, unit: 'litre', stock: 200 },
          { name: 'Exterior Emulsion Paint (Litre)', price: 220, unit: 'litre', stock: 150 },
          { name: 'Wall Putty (Bag)', price: 650, unit: 'bag', stock: 100 }
        ]
      },
      {
        category: 'Tiles',
        items: [
          { name: 'Ceramic Floor Tiles (2x2 ft)', price: 38, unit: 'sqft', stock: 5000 },
          { name: 'Vitrified Tiles (2x2 ft)', price: 65, unit: 'sqft', stock: 3000 },
          { name: 'Bathroom Tiles (1x2 ft)', price: 45, unit: 'sqft', stock: 2000 }
        ]
      },
      {
        category: 'Electrical',
        items: [
          { name: 'Wiring Cable (1.5mm)', price: 85, unit: 'meter', stock: 1000 },
          { name: 'Switch Board (Modular)', price: 250, unit: 'unit', stock: 500 },
          { name: 'LED Tube Light', price: 180, unit: 'unit', stock: 300 }
        ]
      }
    ],
    description: 'Complete range of building materials and home improvement products',
    rating: 4.3,
    reviews: [
      { user: null, rating: 4, comment: 'Wide variety of products' },
      { user: null, rating: 4, comment: 'Competitive pricing' },
      { user: null, rating: 5, comment: 'Knowledgeable staff' }
    ]
  },
  {
    name: 'Bangalore Home Solutions',
    owner: 'Arjun Patel',
    email: 'arjun.patel@homesol.com',
    phone: '+91-9876543215',
    address: {
      street: 'Whitefield',
      city: 'Bangalore',
      state: 'Karnataka',
      zipCode: '560066'
    },
    materials: [
      {
        category: 'Plumbing',
        items: [
          { name: 'CPVC Pipes (2 inch)', price: 95, unit: 'meter', stock: 800 },
          { name: 'Taps & Faucets', price: 850, unit: 'unit', stock: 200 },
          { name: 'Bathroom Fittings Set', price: 2500, unit: 'set', stock: 50 }
        ]
      },
      {
        category: 'Timber & Wood',
        items: [
          { name: 'Teak Wood (per sqft)', price: 1800, unit: 'sqft', stock: 3000 },
          { name: 'Commercial Plywood (8x4 ft)', price: 1850, unit: 'sheet', stock: 100 },
          { name: 'Flush Doors', price: 2800, unit: 'unit', stock: 80 }
        ]
      },
      {
        category: 'Tools',
        items: [
          { name: 'Cordless Drill Machine', price: 4500, unit: 'unit', stock: 25 },
          { name: 'Angle Grinder', price: 3200, unit: 'unit', stock: 15 },
          { name: 'Hammer Set', price: 450, unit: 'set', stock: 50 }
        ]
      }
    ],
    description: 'Specialized in home improvement materials and modern construction tools',
    rating: 4.7,
    reviews: [
      { user: null, rating: 5, comment: 'Excellent plumbing materials' },
      { user: null, rating: 5, comment: 'Modern tools available' },
      { user: null, rating: 4, comment: 'Good customer service' }
    ]
  }
];

const insertSampleData = async () => {
  try {
    // Clear existing data
    await CivilEngineer.deleteMany({});
    await HardwareShop.deleteMany({});

    // Insert sample engineers
    await CivilEngineer.insertMany(sampleEngineers);
    console.log(`${sampleEngineers.length} civil engineers inserted`);

    // Insert sample shops
    await HardwareShop.insertMany(sampleShops);
    console.log(`${sampleShops.length} hardware shops inserted`);

    console.log('Sample data inserted successfully!');
  } catch (error) {
    console.error('Error inserting sample data:', error);
  } finally {
    mongoose.connection.close();
  }
};

const run = async () => {
  await connectDB();
  await insertSampleData();
};

run();
