import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/about.css';

export default function About() {
  const features = [
    { title: 'Anonymous Posting', description: 'Share your thoughts without revealing your identity.' },
    { title: 'Secure Communication', description: 'End-to-end encryption ensures your messages stay private.' },
    { title: 'Verified Access', description: 'Only verified students and teachers can join the network.' },
    { title: 'Community Driven', description: 'Built for the campus community to foster open dialogue.' },
    { title: 'User-Friendly Interface', description: 'Easy to navigate and use for all tech skill levels.' },
    { title: 'Pre-Moderation', description: 'All posts are reviewed to maintain a respectful environment.' }
];

  return (
    <>
      <Navbar />
      <div className="about-container">
        <div className="about-content">
          <section className="info-section">
            <h2>About IntraPing</h2>
            <p>
              IntraPing is a revolutionary campus communication platform designed to bridge the gap between students and faculty. 
              We believe in the power of open, honest, and secure dialogue. By providing a safe space for anonymous interaction, 
              we empower every voice on campus to be heard without fear of judgment or repercussion.
            </p>
          </section>

          <section className="info-section">
            <h2>Meet the Developers</h2>
            <p>
              We are a team of passionate students dedicated to improving campus life through technology. 
              Our diverse backgrounds in software engineering, design, and cybersecurity have come together to build IntraPing. 
              We are committed to maintaining a platform that serves the needs of our university community.
            </p>
          </section>

          <section className="features-section">
            <h2>Key Features</h2>
            <div className="feature-cards">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      <Footer />
      <style>{`
        @media (max-width: 768px) {
          .about-content {
            padding: 1rem;
          }
          .feature-cards {
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }
        }
        @media (min-width: 769px) {
          .feature-cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
          }
        }
      `}</style>
    </>
  );
}