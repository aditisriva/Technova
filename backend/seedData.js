require('dotenv').config();
const mongoose = require('mongoose');
const Client = require('./models/clientModel');
const connectDB = require('./config/db');

// Sample data
const sampleClients = [
  {
    name: 'John Smith',
    email: 'john.smith@example.com',
    company: 'Tech Solutions Inc',
    service: 'Web Development'
  },
  {
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    company: 'Marketing Pro',
    service: 'Digital Marketing'
  },
  {
    name: 'Michael Brown',
    email: 'mbrown@example.com',
    company: 'Design Studio',
    service: 'UI/UX Design'
  },
  {
    name: 'Emily Davis',
    email: 'emily.davis@example.com',
    company: 'Mobile Apps Co',
    service: 'Mobile App Development'
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Clear existing data
    await Client.deleteMany({});
    console.log('Existing clients deleted');

    // Insert sample data
    const clients = await Client.insertMany(sampleClients);
    console.log(`${clients.length} sample clients added successfully`);

    console.log('\nSample Clients:');
    clients.forEach(client => {
      console.log(`- ${client.name} (${client.email}) - ${client.service}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
