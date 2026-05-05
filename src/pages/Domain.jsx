import { BookOpen, Search, Target, Lightbulb, Settings, Code } from 'lucide-react'
import './Domain.css'

function Domain() {
  const sections = [
    {
      icon: <BookOpen size={28} />,
      title: 'Literature Survey',
      content: `The study reviews existing research in four main areas:

Fashion Recommendation Systems:
Earlier systems used content-based and collaborative filtering. Advanced models like Siamese networks and graph neural networks improved compatibility prediction. However, most systems treat user preferences as static and do not capture changes over time.

Body Measurement Technologies:
Traditional methods (manual measurement, 3D scanners) are either inaccurate or expensive. Computer vision methods improved this but still face accuracy issues, especially with single-view images.

Accessory Recommendation:
Limited research exists. Most systems focus only on visual compatibility and ignore context like occasion and culture.

Grooming Technologies:
Current apps focus on isolated features like skincare or hairstyles without integration. AI-based medical detection exists but lacks a unified grooming system.`,
    },
    {
      icon: <Search size={28} />,
      title: 'Research Gap',
      content: `The literature highlights several missing areas:

• No integrated system combining fashion, body measurement, accessories, and grooming
• Lack of temporal modeling (user style changes over time)
• No occasion-aware and culturally sensitive recommendations
• Limited privacy-preserving AI systems
• Grooming solutions are fragmented and not holistic`,
    },
    {
      icon: <Target size={28} />,
      title: 'Research Problem',
      content: `Current fashion and grooming technologies are:

• Fragmented (separate apps for each function)
• Inaccurate in sizing → high return rates (25–40%)
• Not personalized enough
• Not adaptive to user behavior over time
• Lacking cultural and contextual understanding

This leads to decision fatigue, poor user experience, and unsustainable consumption.`,
    },
    {
      icon: <Lightbulb size={28} />,
      title: 'Research Objectives',
      content: `Main Objective:
To develop a comprehensive AI-powered system that integrates fashion, sizing, accessories, and grooming into one platform.

Specific Objectives:
• Model temporal fashion preferences using AI
• Provide accurate body measurements from images
• Generate occasion-aware accessory recommendations
• Deliver holistic grooming advice
• Ensure privacy and scalability using modern AI techniques`,
    },
    {
      icon: <Settings size={28} />,
      title: 'Methodology',
      content: `The system uses a modular AI architecture with 4 components:

Temporal Wardrobe Intelligence:
• Uses Bi-LSTM + attention
• Tracks user fashion trends over time

Dual-View Body Measurement System:
• Uses EfficientNet-B3
• Extracts accurate measurements from front + side images

Accessory Recommendation System:
• Uses ResNet-50 + Transformer + Reinforcement Learning
• Provides context-aware suggestions

Grooming Recommendation System:
• Uses multiple CNN models
• Analyzes face, skin, hair, dental, and nails

System Architecture (3 layers):
• Data Layer
• Intelligence Layer
• Application Layer`,
    },
    {
      icon: <Code size={28} />,
      title: 'Technologies Used',
      content: `AI / ML Technologies:
• Convolutional Neural Networks (CNNs)
• Bi-LSTM (Temporal Modeling)
• Transformers (Multimodal Fusion)
• Reinforcement Learning (DQN)

Frameworks & Tools:
• PyTorch (ML models)
• FastAPI (image processing)
• Node.js (backend services)
• React Native (frontend)
• Docker (containerization)
• GitHub (version control)
• React Native (frontend)
• Flask (Backend)`
,
    },
  ]

  return (
    <div className="domain">
      <section className="domain-hero">
        <div className="container">
          <h1>Research Domain</h1>
          <p>
            Comprehensive overview of our research methodology, literature review, and technological approach to AI-powered sustainable fashion design.
          </p>
        </div>
      </section>

      <section className="domain-content section">
        <div className="container">
          <div className="domain-grid">
            {sections.map((section, index) => (
              <div className="domain-card card" key={index}>
                <div className="domain-card-header">
                  <div className="domain-icon">{section.icon}</div>
                  <h2>{section.title}</h2>
                </div>
                <div className="domain-card-content">
                  {section.content.split('\n\n').map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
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

export default Domain
