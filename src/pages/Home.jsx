import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Brain, Leaf, TrendingUp, Palette } from 'lucide-react'
import temporalComponentPhoto from '../Member photos/component photos/1.png'
import cafreComponentPhoto from '../Member photos/component photos/2.png'
import accessoriesComponentPhoto from '../Member photos/component photos/3.png'
import groomingComponentPhoto from '../Member photos/component photos/4.png'
import heroShapePhoto1 from '../Member photos/component photos/5.png'
import heroShapePhoto2 from '../Member photos/component photos/6.png'
import heroShapePhoto3 from '../Member photos/component photos/7.png'
import './Home.css'

const HERO_SHAPE_PHOTOS = [heroShapePhoto1, heroShapePhoto2, heroShapePhoto3]

function Home() {
  const [activeModal, setActiveModal] = useState(null)
  const [heroShapePhotoIndex, setHeroShapePhotoIndex] = useState(0)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setHeroShapePhotoIndex((currentIndex) =>
        (currentIndex + 1) % HERO_SHAPE_PHOTOS.length,
      )
    }, 3500)

    return () => window.clearInterval(intervalId)
  }, [])

  useEffect(() => {
    if (!activeModal) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveModal(null)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [activeModal])

  const temporalWardrobeDescriptionRest =
    ' - Processes wardrobe data (images, names, sizes) through deep learning models (ResNet-152 for feature extraction, LSTM networks for temporal learning) to understand personal style evolution and generate contextually-aware outfit recommendations.'

  const cafreDescription =
    'This component focuses on developing an AI-powered size recommendation system that matches user body measurements with size charts from a variety of brands and sellers. It addresses the common problem of inconsistent sizing by dynamically normalizing and mapping user measurements to both standard brand charts and custom size charts provided by small or informal sellers. The system suggests the best-fitting garment sizes, helping users avoid wrong-size purchases and reducing return rates in online and offline fashion retail.'

  const accessoriesRecommendationDescriptionRest =
    ' - Leverages learned style preferences and occasion context to suggest complementary accessories that align with outfit selections and personal taste evolution.'

  const groomingCoordinationDescriptionRest =
    ' - provides personalized styling recommendationsand coordinated look. It analyzes factors such as outfit type, color combinations, occasion, and basic user features (e.g., face shape or skin tone) to suggest suitable hairstyles, facial grooming, or makeup styles. By combining AI-based insights with simple styling rules, the system ensures that grooming choices complement the overall appearance, delivering a balanced and visually consistent look.'
  const features = [
    {
      icon: <Brain size={32} />,
      title: 'Temporal Wardrobe Learning',
      description: 'Personalized outfit recommendation.',
      creator: 'Raveesha Harshani',
    },
    {
      icon: <Leaf size={32} />,
      title: 'CAFRE',
      description: 'Comprehensive Apparel Fit and Recommendation Engine (CAFRE).',
      creator: 'Navodya Manamendra',
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Personalized Accessories Recommendation',
      description: 'With occasion awareness.',
      creator: 'Pabasara Rajapaksha',
    },
    {
      icon: <Palette size={32} />,
      title: 'Integrated Grooming Recommendations',
      description: 'For complete styling.',
      creator: 'Yasitha Godaarawa',
    },
  ]

  const modalAriaLabel =
    activeModal === 'cafre'
      ? 'CAFRE'
      : activeModal === 'accessories'
        ? 'Personalized Accessories Recommendation'
        : activeModal === 'grooming'
          ? 'Integrated Grooming Recommendations'
          : 'Temporal Wardrobe Learning'

  const modalPhoto =
    activeModal === 'temporal'
      ? temporalComponentPhoto
      : activeModal === 'cafre'
        ? cafreComponentPhoto
        : activeModal === 'accessories'
          ? accessoriesComponentPhoto
          : activeModal === 'grooming'
            ? groomingComponentPhoto
            : null

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">Research Project 2025 - 2026</span>
          <h1 className="hero-title">
            AI-Powered Sustainable Fashion Design Intelligence
          </h1>
          <p className="hero-description">
            An innovative research project exploring the intersection of artificial intelligence and sustainable fashion design. Our system leverages machine learning to predict trends, optimize material usage, and create eco-conscious fashion solutions.
          </p>
          <div className="hero-buttons">
            <Link to="/domain" className="btn btn-primary">
              Explore Research <ArrowRight size={18} />
            </Link>
            <Link to="/about-us" className="btn btn-secondary">
              Meet Our Team
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-shape" aria-hidden="true">
            {HERO_SHAPE_PHOTOS.map((photo, index) => (
              <img
                key={photo}
                className={`hero-shape-image${index === heroShapePhotoIndex ? ' is-active' : ''}`}
                src={photo}
                alt=""
                decoding="async"
              />
            ))}
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">85%</span>
              <span className="stat-label">Trend Accuracy</span>
            </div>
            <div className="stat">
              <span className="stat-number">40%</span>
              <span className="stat-label">Waste Reduction</span>
            </div>
            <div className="stat">
              <span className="stat-number">30K+</span>
              <span className="stat-label">Designs Analyzed</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features section">
        <div className="container">
          <h2 className="section-title">Research Components</h2>
          <p className="section-subtitle">
            Our multi-disciplinary approach combines cutting-edge AI technology with sustainable fashion principles
          </p>
          <div className="features-grid">
            {features.map((feature, index) => {
              const modalId =
                feature.title === 'Temporal Wardrobe Learning'
                  ? 'temporal'
                  : feature.title === 'CAFRE'
                    ? 'cafre'
                    : feature.title === 'Personalized Accessories Recommendation'
                      ? 'accessories'
                      : feature.title === 'Integrated Grooming Recommendations'
                        ? 'grooming'
                    : null

              const isClickable = Boolean(modalId)

              return (
                <div
                  key={index}
                  className={`feature-card card${isClickable ? ' feature-card--clickable' : ''}`}
                  role={isClickable ? 'button' : undefined}
                  tabIndex={isClickable ? 0 : undefined}
                  aria-haspopup={isClickable ? 'dialog' : undefined}
                  onClick={
                    isClickable
                      ? () => setActiveModal(modalId)
                      : undefined
                  }
                  onKeyDown={
                    isClickable
                      ? (event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault()
                            setActiveModal(modalId)
                          }
                        }
                      : undefined
                  }
                >
                  <div className="feature-icon">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <p className="feature-creator">
                    Created by: <strong>{feature.creator}</strong>
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="abstract section">
        <div className="container">
          <div className="abstract-content">
            <h2 className="section-title">Project Abstract</h2>
            <p>
              The rapid growth of e-commerce has reshaped fashion retail but left gaps in personalized sizing, styling, and grooming solutions. This study presents an integrated, AI-powered ecosystem that addresses these challenges through four interoperable, cloud-based modules.
            </p>
            <p>
              First, wardrobe intelligence uses LSTM networks with multi-head attention to track personal style trends over time and recommends sustainable, wardrobe-centric choices, outperforming standard prediction methods. Second, accurate anthropometric measurements are extracted from dual-view images using EfficientNet-B3, enabling privacy-focused and precise body sizing across brands.
            </p>
            <p>
              Third, occasion-based accessory recommendations are generated by combining ResNet-50 for clothing attribute extraction, Transformer-based cultural modeling, and reinforcement learning to adapt to user feedback. Fourth, specialized CNNs offer comprehensive grooming advice—analyzing facial shape, skin, dental, hair, and nail health—validated by expert professionals.
            </p>
            <p>
              The ecosystem leverages large, diverse datasets and federated learning to ensure scalability and user privacy, resulting in notable reductions in return rates, measurable user savings, and high satisfaction across large deployments.
            </p>
            <Link to="/documents" className="btn btn-primary">
              View Full Documentation <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {activeModal && (
        <div
          className="home-modal-overlay"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="home-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modalAriaLabel}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="home-modal-close"
              onClick={() => setActiveModal(null)}
              aria-label="Close"
            >
              ×
            </button>
            <div className="home-modal-body">
              <div className="home-modal-content">
                {activeModal === 'temporal' && (
                  <p>
                    <strong>Temporal Wardrobe Recommendation System</strong>
                    {temporalWardrobeDescriptionRest}
                  </p>
                )}
                {activeModal === 'cafre' && (
                  <p>
                    <strong>CAFRE</strong> {cafreDescription}
                  </p>
                )}
                {activeModal === 'accessories' && (
                  <p>
                    <strong>Personalized Accessories Recommendation</strong>
                    {accessoriesRecommendationDescriptionRest}
                  </p>
                )}
                {activeModal === 'grooming' && (
                  <p>
                    <strong>Grooming Coordination System</strong>
                    {groomingCoordinationDescriptionRest}
                  </p>
                )}
              </div>

              {modalPhoto && (
                <div className="home-modal-photo">
                  <img src={modalPhoto} alt={modalAriaLabel} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
