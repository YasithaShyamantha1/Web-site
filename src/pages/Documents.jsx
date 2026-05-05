import { FileText, Download, ExternalLink, CheckCircle, Clock } from 'lucide-react'
import './Documents.css'

function Documents() {
  const documents = [
    {
      category: 'Project Charter',
      items: [
        {
          title: 'Project Charter Document',
          description: 'Comprehensive project charter outlining scope, objectives, stakeholders, and deliverables.',
          status: 'available',
          date: 'January 20, 2024',
          size: '2.4 MB',
        },
      ],
    },
    {
      category: 'Proposal Documents',
      items: [
        {
          title: 'Research Proposal',
          description: 'Detailed research proposal including literature review, methodology, and expected outcomes.',
          status: 'available',
          date: 'February 10, 2024',
          size: '3.8 MB',
        },
      ],
    },
    {
      category: 'Progress Reports',
      items: [
        {
          title: 'Progress Report 1',
          description: 'First quarterly progress report documenting initial research findings and development progress.',
          status: 'available',
          date: 'April 15, 2024',
          size: '2.1 MB',
        },
        {
          title: 'Progress Report 2',
          description: 'Second quarterly report showcasing AI model development and preliminary testing results.',
          status: 'available',
          date: 'July 20, 2024',
          size: '3.2 MB',
        },
        {
          title: 'Progress Report 3',
          description: 'Final progress report before final assessment, including validation results.',
          status: 'pending',
          date: 'October 2024',
          size: 'TBD',
        },
      ],
    },
    {
      category: 'Technical Documentation',
      items: [
        {
          title: 'System Architecture Document',
          description: 'Detailed technical architecture of the AI-powered fashion design platform.',
          status: 'available',
          date: 'May 5, 2024',
          size: '4.5 MB',
        },
        {
          title: 'API Documentation',
          description: 'REST API documentation for the fashion trend prediction and recommendation services.',
          status: 'available',
          date: 'June 10, 2024',
          size: '1.8 MB',
        },
        {
          title: 'Database Schema Documentation',
          description: 'Complete database schema design and data dictionary.',
          status: 'available',
          date: 'May 15, 2024',
          size: '890 KB',
        },
      ],
    },
    {
      category: 'Final Documents',
      items: [
        {
          title: 'Final Research Paper',
          description: 'Complete research paper documenting methodology, results, and conclusions.',
          status: 'pending',
          date: 'November 2024',
          size: 'TBD',
        },
        {
          title: 'User Manual',
          description: 'End-user documentation for the AI fashion design platform.',
          status: 'pending',
          date: 'November 2024',
          size: 'TBD',
        },
        {
          title: 'Final Project Report',
          description: 'Comprehensive final report combining all research findings and project outcomes.',
          status: 'pending',
          date: 'December 2024',
          size: 'TBD',
        },
        {
          title: 'Individual Reports (x4)',
          description: 'Individual contribution reports from each team member.',
          status: 'pending',
          date: 'December 2024',
          size: 'TBD',
        },
      ],
    },
  ]

  return (
    <div className="documents">
      <section className="documents-hero">
        <div className="container">
          <h1>Project Documents</h1>
          <p>
            Access all project documentation including proposals, progress reports, and technical specifications.
          </p>
        </div>
      </section>

      <section className="documents-content section">
        <div className="container">
          <div className="documents-stats">
            <div className="stat-item">
              <FileText size={24} />
              <span className="stat-value">14</span>
              <span className="stat-label">Total Documents</span>
            </div>
            <div className="stat-item">
              <CheckCircle size={24} />
              <span className="stat-value">9</span>
              <span className="stat-label">Available</span>
            </div>
            <div className="stat-item">
              <Clock size={24} />
              <span className="stat-value">5</span>
              <span className="stat-label">Pending</span>
            </div>
          </div>

          <div className="documents-list">
            {documents.map((category, catIndex) => (
              <div className="document-category" key={catIndex}>
                <h2 className="category-title">{category.category}</h2>
                <div className="category-items">
                  {category.items.map((doc, docIndex) => (
                    <div className="document-card card" key={docIndex}>
                      <div className="document-icon">
                        <FileText size={28} />
                      </div>
                      <div className="document-info">
                        <h3>{doc.title}</h3>
                        <p>{doc.description}</p>
                        <div className="document-meta">
                          <span className="document-date">{doc.date}</span>
                          <span className="document-size">{doc.size}</span>
                        </div>
                      </div>
                      <div className="document-actions">
                        <span className={`document-status ${doc.status}`}>
                          {doc.status === 'available' ? (
                            <>
                              <CheckCircle size={14} /> Available
                            </>
                          ) : (
                            <>
                              <Clock size={14} /> Pending
                            </>
                          )}
                        </span>
                        {doc.status === 'available' && (
                          <div className="document-buttons">
                            <button className="doc-btn">
                              <Download size={16} />
                              Download
                            </button>
                            <button className="doc-btn secondary">
                              <ExternalLink size={16} />
                              View
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Documents
