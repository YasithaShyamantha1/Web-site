import { Mail, Linkedin, Github, Award } from 'lucide-react'
import './AboutUs.css'
import RaveeshaPhoto from '../Member photos/Raveesha.jpeg'
import PabasaraPhoto from '../Member photos/Pabasara.jpeg'
import NavodyaPhoto from '../Member photos/Navodya.jpeg'
import YasithaPhoto from '../Member photos/Yasitha.jpg'
import BuddikaPhoto from '../Member photos/Buddika-Harshanath-S-M-2.png'

function AboutUs() {
  const teamMembers = [
    {
      name: 'Raveesha Harshani',
      role: 'Leader',
      email: 'it22578464@my.sliit.lk',
      linkedin: 'linkedin.com/in/raveesha-harshani',
      github: 'github.com/raveeshaharshani',
      image: 'RH',
      photo: RaveeshaPhoto,
      bio: 'Department of Information Technology, Sri Lanka Institute of Information Technology, Malabe, Sri Lanka.',
      achievements: ['SLIIT Undergraduate', 'IT Research Contributor'],
    },
    
    {
      name: 'Navodya Manamendra',
      role: 'Team Member',
      email: 'it22608772@my.sliit.lk',
      linkedin: 'linkedin.com/in/navodya-manamendra',
      github: 'github.com/navodyamanamendra',
      image: 'NM',
      photo: NavodyaPhoto,
      bio: 'Department of Information Technology, Sri Lanka Institute of Information Technology, Malabe, Sri Lanka.',
      achievements: ['SLIIT Undergraduate', 'IT Research Contributor'],
    },
    {
      name: 'Pabasara Rajapaksha',
      role: 'Team Member',
      email: 'it22590794@my.sliit.lk',
      linkedin: 'linkedin.com/in/pabasara-rajapaksha',
      github: 'github.com/pabasararajapaksha',
      image: 'PR',
      photo: PabasaraPhoto,
      bio: 'Department of Information Technology, Sri Lanka Institute of Information Technology, Malabe, Sri Lanka.',
      achievements: ['SLIIT Undergraduate', 'IT Research Contributor'],
    },
    {
      name: 'Yasitha Godaarawa',
      role: 'Team Member',
      email: 'it22608604@my.sliit.lk',
      linkedin: 'linkedin.com/in/yasitha-godaarawa',
      github: 'github.com/yasithagodaarawa',
      image: 'YG',
      photo: YasithaPhoto,
      bio: 'Department of Information Technology, Sri Lanka Institute of Information Technology, Malabe, Sri Lanka.',
      achievements: ['SLIIT Undergraduate', 'IT Research Contributor'],
    },
  ]

  const supervisors = [
    {
      name: 'Buddika Harshanath',
      role: 'Project Supervisor',
      email: 'harshanath.s@sliit.lk',
      department: 'Department of Information Technology',
      photo: BuddikaPhoto,
    },
  ]

  return (
    <div className="about">
      <section className="about-hero">
        <div className="container">
          <h1>About Us</h1>
          <p>
            Meet the talented team behind the AI-Powered Fashion Ecosystem project from SLIIT.
          </p>
        </div>
      </section>

      <section className="team-section section">
        <div className="container">
          <h2 className="section-title">Research Team</h2>
          <p className="section-subtitle">
            Undergraduate researchers from the Department of Information Technology, SLIIT
          </p>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div className="team-card card" key={index}>
                <div className="member-avatar">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} loading="lazy" />
                  ) : (
                    <span>{member.image}</span>
                  )}
                </div>
                <h3 className="member-name">{member.name}</h3>
                <span className="member-role">{member.role}</span>
                <p className="member-bio">{member.bio}</p>

                <div className="member-achievements">
                  {member.achievements.map((achievement, achIndex) => (
                    <span key={achIndex} className="achievement-badge">
                      <Award size={12} />
                      {achievement}
                    </span>
                  ))}
                </div>

                <div className="member-links">
                  <a href={`mailto:${member.email}`} title="Email">
                    <Mail size={18} />
                  </a>
                  <a href={`https://${member.linkedin}`} target="_blank" rel="noopener noreferrer" title="LinkedIn">
                    <Linkedin size={18} />
                  </a>
                  <a href={`https://${member.github}`} target="_blank" rel="noopener noreferrer" title="GitHub">
                    <Github size={18} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="supervisors-section section">
        <div className="container">
          <h2 className="section-title">Project Supervisors</h2>
          <p className="section-subtitle">
            Guidance and mentorship from SLIIT faculty
          </p>

          <div className="supervisors-grid">
            {supervisors.map((supervisor, index) => (
              <div className="supervisor-card card" key={index}>
                <div className="supervisor-avatar">
                  {supervisor.photo ? (
                    <img src={supervisor.photo} alt={supervisor.name} loading="lazy" />
                  ) : (
                    <span>{supervisor.name.split(' ').map(n => n[0]).join('')}</span>
                  )}
                </div>
                <div className="supervisor-info">
                  <h3>{supervisor.name}</h3>
                  <span className="supervisor-role">{supervisor.role}</span>
                  <p className="supervisor-dept">{supervisor.department}</p>
                  
                  <a href={`mailto:${supervisor.email}`} className="supervisor-email">
                    <Mail size={14} />
                    {supervisor.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs
