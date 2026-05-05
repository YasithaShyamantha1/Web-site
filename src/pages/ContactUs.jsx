import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
import './ContactUs.css'

function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: 'Email',
      details: ['formypaypal67@gmail.com', 'support@fashionai.edu'],
    },
    {
      icon: <Phone size={24} />,
      title: 'Phone',
      details: ['+94 11 234 5678', '+94 77 123 4567'],
    },
    {
      icon: <MapPin size={24} />,
      title: 'Address',
      details: ['Faculty of Computing', 'SLIIT, New Kandy Road', 'Malabe, Sri Lanka'],
    },
    {
      icon: <Clock size={24} />,
      title: 'Office Hours',
      details: ['Monday - Friday', '9:00 AM - 5:00 PM'],
    },
  ]

  return (
    <div className="contact">
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Have questions about our research? Get in touch with our team and we will respond as soon as possible.
          </p>
        </div>
      </section>

      <section className="contact-content section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p className="contact-intro">
                We welcome inquiries about our research, collaboration opportunities, and general questions about AI in fashion design.
              </p>

              <div className="info-cards">
                {contactInfo.map((info, index) => (
                  <div className="info-card" key={index}>
                    <div className="info-icon">{info.icon}</div>
                    <div className="info-details">
                      <h3>{info.title}</h3>
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex}>{detail}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-form-wrapper card">
              <h2>Send a Message</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="research">Research Inquiry</option>
                    <option value="collaboration">Collaboration Opportunity</option>
                    <option value="technical">Technical Question</option>
                    <option value="media">Media/Press</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Enter your message"
                    rows={5}
                    required
                  />
                </div>

                <button type="submit" className="submit-btn">
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="map-section">
        <div className="map-placeholder">
          <MapPin size={48} />
          <p>SLIIT Campus, Malabe, Sri Lanka</p>
        </div>
      </section>
    </div>
  )
}

export default ContactUs
