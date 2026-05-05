import { Presentation, Play, Download, Calendar, Clock, CheckCircle } from 'lucide-react'
import './Presentations.css'
import ProposalPresentationPptx from '../Documents/ProposalPresentation(25-26J-339).pptx?url'
import ProgressPresentation1Pptx from '../Documents/FashionAI_PP1(25-26J-339).pptx?url'

function Presentations() {
  const presentations = [
    {
      title: 'Project Proposal Presentation',
      date: 'October 08, 2025',
      duration: '20 minutes',
      slides: 35,
      status: 'completed',
      description: 'Initial project proposal presentation covering research motivation, objectives, and methodology overview.',
      downloadUrl: ProposalPresentationPptx,
      downloadName: 'ProposalPresentation(25-26J-339).pptx',
      topics: [
        'Introduction to AI in Fashion',
        'Research Problem Statement',
        'Project Objectives',
        'Proposed Methodology',
        'Expected Outcomes',
        'Project Timeline',
      ],
    },
    {
      title: 'Progress Presentation 1',
      date: 'January 05, 2026',
      duration: '25 minutes',
      slides: 42,
      status: 'completed',
      description: 'First progress presentation showcasing literature review findings and initial prototype development.',
      downloadUrl: ProgressPresentation1Pptx,
      downloadName: 'FashionAI_PP1(25-26J-339).pptx',
      topics: [
        'Literature Review Summary',
        'Data Collection Progress',
        'AI Model Architecture',
        'Initial Experiments',
        'Challenges & Solutions',
        'Updated Timeline',
      ],
    },
    {
      title: 'Progress Presentation 2',
      date: 'March 08, 2026',
      duration: '30 minutes',
      slides: 55,
      status: 'completed',
      description: 'Second progress presentation demonstrating advanced AI capabilities and user testing results.',
      topics: [
        'AI Model Training Results',
        'Platform Development Demo',
        'Trend Prediction Accuracy',
        'Sustainability Metrics',
        'User Testing Findings',
        'Research Paper Draft',
      ],
    },
    {
      title: 'Final Presentation',
      date: 'May 06, 2026',
      duration: '40 minutes',
      slides: 'TBD',
      status: 'upcoming',
      description: 'Final project presentation with complete system demonstration and research conclusions.',
      topics: [
        'Project Overview',
        'Complete System Demo',
        'Research Findings',
        'Sustainability Impact',
        'Future Work',
        'Q&A Session',
      ],
    },
    
  ]

  return (
    <div className="presentations">
      <section className="presentations-hero">
        <div className="container">
          <h1>Presentations</h1>
          <p>
            Access slides and materials from past presentations and upcoming project defenses.
          </p>
        </div>
      </section>

      <section className="presentations-content section">
        <div className="container">
          <div className="presentations-grid">
            {presentations.map((presentation, index) => (
              <div className="presentation-card card" key={index}>
                <div className="presentation-header">
                  <div className="presentation-icon">
                    <Presentation size={28} />
                  </div>
                  <span className={`presentation-status ${presentation.status}`}>
                    {presentation.status === 'completed' ? (
                      <>
                        <CheckCircle size={14} /> Completed
                      </>
                    ) : (
                      <>
                        <Clock size={14} /> Upcoming
                      </>
                    )}
                  </span>
                </div>

                <h3 className="presentation-title">{presentation.title}</h3>
                <p className="presentation-description">{presentation.description}</p>

                <div className="presentation-meta">
                  <span>
                    <Calendar size={14} />
                    {presentation.date}
                  </span>
                  <span>
                    <Clock size={14} />
                    {presentation.duration}
                  </span>
                  <span>
                    <Presentation size={14} />
                    {presentation.slides} slides
                  </span>
                </div>

                <div className="presentation-topics">
                  <h4>Topics Covered:</h4>
                  <ul>
                    {presentation.topics.map((topic, topicIndex) => (
                      <li key={topicIndex}>{topic}</li>
                    ))}
                  </ul>
                </div>

                {presentation.status === 'completed' && (
                  <div className="presentation-actions">
                    <button className="pres-btn primary">
                      <Play size={16} />
                      View Slides
                    </button>
                    {presentation.downloadUrl ? (
                      <a
                        className="pres-btn secondary"
                        href={presentation.downloadUrl}
                        download={presentation.downloadName ?? ''}
                      >
                        <Download size={16} />
                        Download
                      </a>
                    ) : (
                      <button className="pres-btn secondary" type="button">
                        <Download size={16} />
                        Download
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Presentations
