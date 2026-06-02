import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

const API_URL = 'http://localhost:5000/api';

const Dashboard = () => {
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentClient, setCurrentClient] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Web Development'
  });
  const [formErrors, setFormErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const services = ['Web Development', 'Mobile App Development', 'UI/UX Design', 'Digital Marketing'];

  // Fetch clients on component mount
  useEffect(() => {
    fetchClients();
  }, []);

  // Filter clients based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredClients(clients);
    } else {
      const filtered = clients.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.service.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredClients(filtered);
    }
  }, [searchTerm, clients]);

  // Fetch all clients
  const fetchClients = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_URL}/clients`);
      setClients(response.data.data);
      setFilteredClients(response.data.data);
    } catch (err) {
      setError('Failed to fetch clients. Please ensure the server is running.');
      console.error('Error fetching clients:', err);
    } finally {
      setLoading(false);
    }
  };

  // Open modal for adding new client
  const handleAddNew = () => {
    setEditMode(false);
    setCurrentClient(null);
    setFormData({
      name: '',
      email: '',
      company: '',
      service: 'Web Development'
    });
    setFormErrors({});
    setShowModal(true);
  };

  // Open modal for editing client
  const handleEdit = (client) => {
    setEditMode(true);
    setCurrentClient(client);
    setFormData({
      name: client.name,
      email: client.email,
      company: client.company,
      service: client.service
    });
    setFormErrors({});
    setShowModal(true);
  };

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Invalid email format';
    }

    if (!formData.company.trim()) {
      errors.company = 'Company is required';
    }

    if (!formData.service) {
      errors.service = 'Service is required';
    }

    return errors;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (editMode) {
        // Update existing client
        await axios.put(`${API_URL}/clients/${currentClient.id}`, formData);
        showSuccess('Client updated successfully!');
      } else {
        // Create new client
        await axios.post(`${API_URL}/clients`, formData);
        showSuccess('Client added successfully!');
      }
      
      setShowModal(false);
      fetchClients();
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed. Please try again.');
      console.error('Error saving client:', err);
    } finally {
      setLoading(false);
    }
  };

  // Delete client
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this client?')) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await axios.delete(`${API_URL}/clients/${id}`);
      showSuccess('Client deleted successfully!');
      fetchClients();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete client.');
      console.error('Error deleting client:', err);
    } finally {
      setLoading(false);
    }
  };

  // Show success message
  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setFormErrors({});
  };

  return (
    <main className="dashboard-main">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1>Client Management Dashboard</h1>
            <p>Manage your clients efficiently</p>
          </div>
          <button className="btn btn-primary" onClick={handleAddNew}>
            + Add New Client
          </button>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="alert alert-success">
            ✓ {successMessage}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="alert alert-error">
            ✕ {error}
          </div>
        )}

        {/* Search Bar */}
        <div className="search-section">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by name, email, company, or service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="client-count">
            {filteredClients.length} {filteredClients.length === 1 ? 'Client' : 'Clients'}
          </div>
        </div>

        {/* Clients Table */}
        <div className="table-container">
          {loading && !showModal ? (
            <div className="loading">Loading...</div>
          ) : filteredClients.length === 0 ? (
            <div className="no-data">
              {searchTerm ? 'No clients found matching your search.' : 'No clients yet. Add your first client!'}
            </div>
          ) : (
            <table className="clients-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Company</th>
                  <th>Service</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredClients.map((client) => (
                  <tr key={client.id}>
                    <td data-label="Name">{client.name}</td>
                    <td data-label="Email">{client.email}</td>
                    <td data-label="Company">{client.company}</td>
                    <td data-label="Service">
                      <span className="service-badge">{client.service}</span>
                    </td>
                    <td data-label="Actions">
                      <div className="action-buttons">
                        <button 
                          className="btn-action btn-edit" 
                          onClick={() => handleEdit(client)}
                          title="Edit"
                        >
                          ✎ Edit
                        </button>
                        <button 
                          className="btn-action btn-delete" 
                          onClick={() => handleDelete(client.id)}
                          title="Delete"
                        >
                          🗑 Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{editMode ? 'Edit Client' : 'Add New Client'}</h2>
                <button className="modal-close" onClick={closeModal}>×</button>
              </div>

              <form onSubmit={handleSubmit} className="client-form">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={formErrors.name ? 'error' : ''}
                    placeholder="Enter client name"
                  />
                  {formErrors.name && <span className="error-message">{formErrors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={formErrors.email ? 'error' : ''}
                    placeholder="Enter email address"
                  />
                  {formErrors.email && <span className="error-message">{formErrors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company *</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className={formErrors.company ? 'error' : ''}
                    placeholder="Enter company name"
                  />
                  {formErrors.company && <span className="error-message">{formErrors.company}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service *</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className={formErrors.service ? 'error' : ''}
                  >
                    {services.map((service) => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                  {formErrors.service && <span className="error-message">{formErrors.service}</span>}
                </div>

                <div className="modal-actions">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={closeModal}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : (editMode ? 'Update Client' : 'Add Client')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default Dashboard;
