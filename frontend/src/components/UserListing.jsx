import React, { useEffect, useState } from 'react'
import useUserStore from '../store/userStore'
import './UserListing.css'

const UserListing = () => {
  const {
    users,
    loading,
    error,
    searchTerm,
    fetchUsers,
    createUser,
    setSearchTerm,
    getFilteredUsers,
  } = useUserStore()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    website: '',
    company: '',
    city: '',
    street: '',
    zipcode: ''
  })

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Get filtered users
  const filteredUsers = getFilteredUsers()

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const userData = {
        name: formData.name,
        username: formData.username,
        email: formData.email,
        phone: formData.phone,
        website: formData.website,
        address: {
          street: formData.street,
          city: formData.city,
          zipcode: formData.zipcode
        },
        company: formData.company
      }

      await createUser(userData)

      // Reset form and close modal
      setFormData({
        name: '',
        username: '',
        email: '',
        phone: '',
        website: '',
        company: '',
        city: '',
        street: '',
        zipcode: ''
      })
      setIsModalOpen(false)
    } catch (error) {
      // Error is handled by the store
      console.error('Failed to create user:', error)
    }
  }

  // Handle modal close
  const handleCloseModal = () => {
    setIsModalOpen(false)
    setFormData({
      name: '',
      username: '',
      email: '',
      phone: '',
      website: '',
      company: '',
      city: '',
      street: '',
      zipcode: ''
    })
  }

  if (loading && users.length === 0) {
    return (
      <div className="user-listing-container">
        <div className="loading">Loading users...</div>
      </div>
    )
  }

  if (error && users.length === 0) {
    return (
      <div className="user-listing-container">
        <div className="error">Error: {error}</div>
        <button
          onClick={fetchUsers}
          style={{
            marginTop: '1rem',
            padding: '0.5rem 1rem',
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="user-listing-container">
      <div className="header">
        <h1>User Directory</h1>
        <p className="subtitle">Browse and search through our user list</p>
        <button className="add-user-btn" onClick={() => setIsModalOpen(true)}>
          <span className="btn-icon">+</span>
          Add User
        </button>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name, email, or username..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <span className="search-icon">🔍</span>
      </div>

      {error && users.length > 0 && (
        <div className="error" style={{ marginBottom: '1rem', padding: '0.5rem' }}>
          {error}
        </div>
      )}

      <div className="users-grid">
        {filteredUsers.length === 0 ? (
          <div className="no-results">
            <p>No users found matching your search.</p>
          </div>
        ) : (
          filteredUsers.map((user) => (
            <div key={user.id} className="user-card">
              <div className="user-avatar">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="user-info">
                <h2 className="user-name">{user.name}</h2>
                <p className="user-username">@{user.username}</p>
                <div className="user-details">
                  <div className="detail-item">
                    <span className="detail-label">Email:</span>
                    <span className="detail-value">{user.email}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Phone:</span>
                    <span className="detail-value">{user.phone || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Website:</span>
                    <span className="detail-value">{user.website || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Company:</span>
                    <span className="detail-value">{user.company?.name || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">City:</span>
                    <span className="detail-value">{user.address?.city || 'N/A'}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="footer">
        <p>Showing {filteredUsers.length} of {users.length} users</p>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New User</h2>
              <button className="close-btn" onClick={handleCloseModal}>×</button>
            </div>
            <form className="user-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter full name"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="username">Username *</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter username"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter email address"
                  disabled={loading}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="website">Website</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="Enter website"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="company">Company</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="Enter company name"
                  disabled={loading}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="street">Street</label>
                  <input
                    type="text"
                    id="street"
                    name="street"
                    value={formData.street}
                    onChange={handleInputChange}
                    placeholder="Enter street address"
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Enter city"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="zipcode">Zipcode</label>
                <input
                  type="text"
                  id="zipcode"
                  name="zipcode"
                  value={formData.zipcode}
                  onChange={handleInputChange}
                  placeholder="Enter zipcode"
                  disabled={loading}
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCloseModal}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={loading}
                >
                  {loading ? 'Adding...' : 'Add User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserListing
