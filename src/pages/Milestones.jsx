import { useState } from 'react'
import { Calendar, Award, CheckCircle, Clock, ChevronDown } from 'lucide-react'
import './Milestones.css'

function Milestones() {
  const [openMilestone, setOpenMilestone] = useState(null)

  const milestones = [
    {
      id: 1,
      title: 'Project Proposal',
      date: 'October 08, 2025',
      marks: '6%',
      status: 'completed',
      description: 'Initial project proposal submission outlining research objectives, methodology, and expected outcomes.',
      details: [
        'Research topic identification and justification',
        'Preliminary literature review',
        'Project scope and objectives definition',
        'Resource requirements and timeline estimation',
        'Risk assessment and mitigation strategies',
      ],
    },
    {
      id: 2,
      title: 'Progress Presentation 1',
      date: 'January 05, 2026',
      marks: '6%',
      status: 'completed',
      description: 'First progress presentation demonstrating initial research findings and prototype development.',
      details: [
        'Literature review completion status',
        'Data collection methodology implementation',
        'Initial AI model architecture design',
        'Preliminary experimental results',
        'Updated project timeline',
      ],
    },
    {
      id: 3,
      title: 'Progress Presentation 2',
      date: 'March 08, 2026',
      marks: '18%',
      status: 'completed',
      description: 'Second progress presentation showcasing advanced prototype and validation results.',
      details: [
        'AI model training and optimization results',
        'Platform development progress',
        'User testing preliminary findings',
        'Sustainability metrics implementation',
        'Research paper draft presentation',
      ],
    },
    {
      id: 4,
      title: 'Final Assessment',
      date: 'May 06, 2026',
      marks: '20%',
      status: 'in-progress',
      description: 'Final project assessment including complete system demonstration and research findings.',
      details: [
        'Complete AI system demonstration',
        'Final user study results analysis',
        'Sustainability impact assessment',
        'Technical documentation review',
        'Future work recommendations',
      ],
    },
    {
      id: 5,
      title: 'Research Paper Submission',
      date: 'November 10, 2024',
      marks: '10%',
      status: 'pending',
      description: 'Submission of research paper to peer-reviewed journal or conference.',
      details: [
        'IEEE/ACM conference paper submission',
        'Methodology and results documentation',
        'Statistical analysis and validation',
        'Comparison with existing solutions',
        'Conclusion and future directions',
      ],
    },
    
  ]

  const toggleMilestone = (id) => {
    setOpenMilestone(openMilestone === id ? null : id)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={20} className="status-icon completed" />
      case 'in-progress':
        return <Clock size={20} className="status-icon in-progress" />
      default:
        return <Clock size={20} className="status-icon pending" />
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed':
        return 'Completed'
      case 'in-progress':
        return 'In Progress'
      default:
        return 'Pending'
    }
  }

  return (
    <div className="milestones">
      <section className="milestones-hero">
        <div className="container">
          <h1>Project Milestones</h1>
          <p>
            Track our research progress through key assessments and deliverables throughout the academic year.
          </p>
        </div>
      </section>

      <section className="milestones-content section">
        <div className="container">
          <div className="milestones-summary">
            <div className="summary-card">
              <Award size={32} />
              <div>
                <span className="summary-number">70%</span>
                <span className="summary-label">Total Marks</span>
              </div>
            </div>
            <div className="summary-card">
              <CheckCircle size={32} />
              <div>
                <span className="summary-number">3</span>
                <span className="summary-label">Completed</span>
              </div>
            </div>
            <div className="summary-card">
              <Clock size={32} />
              <div>
                <span className="summary-number">3</span>
                <span className="summary-label">Remaining</span>
              </div>
            </div>
          </div>

          <div className="milestones-list">
            {milestones.map((milestone) => (
              <div
                key={milestone.id}
                className={`milestone-card card ${openMilestone === milestone.id ? 'open' : ''}`}
              >
                <div
                  className="milestone-header"
                  onClick={() => toggleMilestone(milestone.id)}
                >
                  <div className="milestone-info">
                    {getStatusIcon(milestone.status)}
                    <div className="milestone-title-group">
                      <h3>{milestone.title}</h3>
                      <div className="milestone-meta">
                        <span className="milestone-date">
                          <Calendar size={14} />
                          {milestone.date}
                        </span>
                        <span className={`milestone-status ${milestone.status}`}>
                          {getStatusLabel(milestone.status)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="milestone-actions">
                    <span className="milestone-marks">{milestone.marks}</span>
                    <ChevronDown
                      size={20}
                      className={`chevron ${openMilestone === milestone.id ? 'open' : ''}`}
                    />
                  </div>
                </div>
                <div className="milestone-content">
                  <p className="milestone-description">{milestone.description}</p>
                  <ul className="milestone-details">
                    {milestone.details.map((detail, index) => (
                      <li key={index}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Milestones
