const axios = require('axios');

const testContactForm = async () => {
  try {
    console.log('Testing Contact Form API...\n');
    
    const response = await axios.post('http://localhost:5000/api/contacts', {
      name: 'Test User',
      email: 'testuser@example.com',
      subject: 'Testing Contact Form',
      message: 'This is a test message to verify the contact form is saving to MongoDB database.'
    });
    
    console.log('✅ SUCCESS!');
    console.log('Status:', response.status);
    console.log('Response:', JSON.stringify(response.data, null, 2));
    console.log('\n📝 Message saved to MongoDB!');
    console.log('Check your MongoDB Atlas → technova → contacts collection');
    
  } catch (error) {
    console.log('❌ ERROR!');
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Error:', error.response.data);
    } else {
      console.log('Error:', error.message);
    }
  }
};

testContactForm();
