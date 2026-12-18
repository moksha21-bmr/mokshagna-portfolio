
import { useState } from 'react'
import './App.css'

const projects = [
  {
    number: '01',
    category: 'TRAVEL / CINEMATIC',
    title: 'Travel Stories',
    image: '/assets/images/travel-cover.jpg',
    video: '/assets/videos/travel-reel.mp4',
  },
  {
    number: '02',
    category: 'CELEBRATIONS / MEMORIES',
    title: 'Birthday Moments',
    image: '/assets/images/birthday-cover.jpg',
    video: '/assets/videos/birthday-reel.mp4',
  },
  {
    number: '03',
    category: 'VISUAL STORYTELLING',
    title: 'Cinematic Edits',
    image: '/assets/images/cinematic-cover.jpg',
    video: '/assets/videos/cinematic-reel.mp4',
  },
  {
    number: '04',
    category: 'LIFESTYLE / EVENTS',
    title: 'Everyday Stories',
    image: '/assets/images/lifestyle-cover.jpg',
    video: '',
  },
]

const navigation = [
  ['Home', '#home'],
  ['About', '#about'],
  ['My Work', '#work'],
  ['Behind the Frame', '#behind-frame'],
  ['Journey', '#journey'],
  ['Skills', '#skills'],
  ['Showreel', '#showreel'],
  ['Contact', '#contact'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="portfolio">
      <nav className="navbar" aria-label="Main navigation">
        <a href="#home" className="brand" onClick={closeMenu} aria-label="Mokshagna home">
          M<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <div
          id="primary-navigation"
          className={`nav-links ${menuOpen ? 'nav-open' : ''}`}
        >
          {navigation.map(([label, link]) => (
            <a key={link} href={link} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <span>↗</span>
        </a>
      </nav>

      {/* HERO SECTION */}

      <section className="hero-section" id="home">
        <div className="hero-background" />
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />

        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            VIDEO EDITOR &amp; CREATIVE STORYTELLER
          </div>

          <p className="intro">HELLO, I'M</p>
          <h1>MOKSHAGNA<span className="name-dot">.</span></h1>

          <h2>
            I turn moments
            <br />
            into <span className="gradient-text">stories.</span>
          </h2>

          <p className="hero-description">
            Crafting cinematic visuals, engaging reels and memorable digital
            experiences through creative editing.
          </p>

          <div className="hero-actions">
            <a href="#work" className="primary-button">
              Explore My Work <span>↗</span>
            </a>
            <a href="#about" className="secondary-button">
              Discover More <span>↓</span>
            </a>
          </div>

          <div className="hero-footer">
            <span>CREATIVITY IN EVERY FRAME.</span>
            <span>BASED IN INDIA · AVAILABLE WORLDWIDE</span>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-core">
            <span className="core-symbol">MK.</span>
            <span className="core-caption"><br />Visual StoryTelling</span>
          </div>
          <div className="floating-tag tag-top">
            <span>✦</span> CREATIVE VISION
          </div>
          <div className="floating-tag tag-bottom">
            <span>◈</span> FRAME BY FRAME
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <span />
          SCROLL TO EXPLORE
        </a>
      </section>

      {/* ABOUT SECTION */}

      <section className="about-section section-padding" id="about">
        <div className="section-heading">
          <span className="section-label">01 / ABOUT ME</span>
          <h2>
            More than editing.
            <br />
            <span className="gradient-text">It's storytelling.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-image-wrapper">
            <div className="about-image-glow" />
            <img
              src="/assets/images/profile.jpg"
              alt="Mokshagna, video editor"
              className="about-image"
              loading="lazy"
            />
            <div className="image-label">
              <span>✦</span> THE CREATOR BEHIND THE FRAME
            </div>
          </div>

          <div className="about-content">
            <p className="about-intro">HELLO THERE! I'M MOKSHAGNA.</p>

            <h3>
              A creative mind with a passion for{' '}
              <span className="gradient-text">visual storytelling.</span>
            </h3>

            <p className="about-description">
              I enjoy turning ordinary moments into engaging visual experiences.
              From travel memories and birthday films to cinematic edits and social
              media reels, I love exploring how visuals, music and timing can tell a story.
            </p>

            <p className="about-description">
              My creative journey started with experimenting on social media.
              Along the way, I built a meme page and an editing page, constantly
              learning, creating and improving my craft.
            </p>

            <div className="about-stats">
              <div>
                <strong>1000+</strong>
                <span>MEME PAGE POSTS</span>
              </div>
              <div>
                <strong>45+</strong>
                <span>EDITING PAGE POSTS</span>
              </div>
              <div>
                <strong>2023</strong>
                <span>CREATIVE JOURNEY</span>
              </div>
            </div>

            <a href="#work" className="primary-button about-button">
              Explore My Creations <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* SELECTED WORKS */}

      <section className="work-section section-padding" id="work">
        <div className="work-heading">
          <div>
            <span className="section-label">02 / SELECTED WORKS</span>
            <h2>
              Visuals that tell
              <br />
              <span className="gradient-text">a story.</span>
            </h2>
          </div>

          <p>
            A collection of moments, memories and stories brought to life
            through creative editing.
          </p>
        </div>

        <div className="work-grid">
          {projects.map((project) => (
            <article className="work-card" key={project.number}>
              <div className="work-video">
                {project.video ? (
                  <video
                    controls
                    preload="metadata"
                    poster={project.image}
                    playsInline
                  >
                    <source src={project.video} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                  />
                )}

                <span className="work-number">{project.number}</span>

                {!project.video && (
                  <span className="coming-soon">MORE WORK COMING SOON</span>
                )}
              </div>

              <div className="work-info">
                <div>
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                </div>

                {project.video ? (
                  <a
                    className="work-arrow"
                    href={project.video}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} video`}
                  >
                    ↗
                  </a>
                ) : (
                  <a
                    className="work-arrow"
                    href="#contact"
                    aria-label="Contact about more work"
                  >
                    ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="work-footer">
          <span>EVERY FRAME HAS A STORY.</span>
          <span>MADE WITH CREATIVITY &amp; PASSION.</span>
        </div>
      </section>

      {/* BEHIND THE FRAME - NEW SECTION */}

      <section
        className="behind-frame-section section-padding"
        id="behind-frame"
      >
        <div className="section-heading">
          <span className="section-label">03 / BEHIND THE FRAME</span>

          <h2>
            A little more about
            <br />
            <span className="gradient-text">my creative world.</span>
          </h2>

          <p className="behind-frame-description">
            Beyond the final edit, there's inspiration, experimentation
            and a creative process behind every frame.
          </p>
        </div>

        <div className="behind-frame-grid">
          <article className="behind-frame-card">
            <div className="behind-frame-image">
              <img
                src="/assets/images/creative-visual.jpg"
                alt="Creative visual inspiration"
                loading="lazy"
              />
              <span>01 / CREATIVE INSPIRATION</span>
            </div>

            <div className="behind-frame-content">
              <h3>Creative Vision</h3>
              <p>
                Exploring visual ideas, colours and compositions
                that inspire the stories I create.
              </p>
            </div>
          </article>

          <article className="behind-frame-card">
            <div className="behind-frame-image">
              <img
                src="/assets/images/editing-workspace.jpg"
                alt="My video editing workspace"
                loading="lazy"
              />
              <span>02 / THE CREATIVE PROCESS</span>
            </div>

            <div className="behind-frame-content">
              <h3>Behind the Edits</h3>
              <p>
                A glimpse into my editing environment and the
                process of turning ideas into visual stories.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* CREATIVE JOURNEY */}

      <section className="journey-section section-padding" id="journey">
        <div className="section-heading">
          <span className="section-label">04 / MY CREATIVE JOURNEY</span>

          <h2>
            Creativity doesn't
            <br />
            <span className="gradient-text">stop at editing.</span>
          </h2>
        </div>

        <p className="journey-description">
          Every post, every experiment and every edit has helped me understand
          the art of creating content people enjoy.
        </p>

        <div className="journey-grid">
          <article className="journey-card">
            <img
              src="/assets/images/editing-page-cover.jpg"
              alt="The Weekend Editor Instagram page"
              loading="lazy"
            />

            <div className="journey-card-content">
              <span>VIDEO EDITING / INSTAGRAM</span>
              <h3>The Weekend Editor</h3>
              <p>
                My creative space for experimenting with reels,
                cinematic edits and visual storytelling.
              </p>

              <a
                href="https://www.instagram.com/the_weekend_editor21/"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Explore Editing Page ↗
              </a>
            </div>
          </article>

          <article className="journey-card">
            <img
              src="/assets/images/meme-page-cover.jpg"
              alt="BTech meme page cover"
              loading="lazy"
            />

            <div className="journey-card-content">
              <span>CONTENT CREATION / COMMUNITY</span>
              <h3>BTech Memories</h3>
              <p>
                A creative experiment that grew into a collection
                of college-life humour, memories and relatable moments.
              </p>

              <a href="#contact" className="text-link">
                Ask me about this page ↗
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* SKILLS */}

      <section className="skills-section section-padding" id="skills">
        <div className="section-heading">
          <span className="section-label">05 / MY CREATIVE TOOLKIT</span>

          <h2>
            Tools meet
            <br />
            <span className="gradient-text">imagination.</span>
          </h2>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <span className="skill-icon">✂</span>
            <h3>CapCut</h3>
            <p>Video editing and reel creation</p>
          </div>

          <div className="skill-card">
            <span className="skill-icon">◈</span>
            <h3>Transitions</h3>
            <p>Smooth cuts and visual transitions</p>
          </div>

          <div className="skill-card">
            <span className="skill-icon">♫</span>
            <h3>Sound &amp; Music</h3>
            <p>Music selection and audio sync</p>
          </div>

          <div className="skill-card">
            <span className="skill-icon">✦</span>
            <h3>Storytelling</h3>
            <p>Creative visual presentation</p>
          </div>

          <div className="skill-card">
            <span className="skill-icon">▣</span>
            <h3>Reels</h3>
            <p>Short-form social media content</p>
          </div>

          <div className="skill-card">
            <span className="skill-icon">◎</span>
            <h3>Content Creation</h3>
            <p>Ideas, concepts and creative experiments</p>
          </div>
        </div>

        <div className="tool-note">
          CURRENTLY EXPLORING · NEW TECHNIQUES · NEW CREATIVE IDEAS
        </div>
      </section>

      {/* SHOWREEL */}

      <section className="showreel-section section-padding" id="showreel">
        <div className="showreel-heading">
          <span className="section-label">06 / FEATURED SHOWREEL</span>

          <h2>
            A glimpse into
            <br />
            <span className="gradient-text">my creative world.</span>
          </h2>

          <p>
            A collection of moments brought together through music,
            movement and storytelling.
          </p>
        </div>

        <div className="showreel-frame">
          <video
            controls
            preload="metadata"
            poster="/assets/images/hero-background.jpg"
            playsInline
          >
            <source src="/assets/videos/showreel.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>

          <span className="showreel-tag">MOKSHAGNA / SHOWREEL</span>
        </div>
      </section>

      {/* CONTACT */}

      <section className="contact-section section-padding" id="contact">
        <div className="contact-glow" />

        <div className="contact-content">
          <span className="section-label">07 / LET'S CREATE SOMETHING</span>

          <h2>
            Have a story?
            <br />
            <span className="gradient-text">Let's bring it to life.</span>
          </h2>

          <p>
            Have a reel idea, a special memory or a creative project in mind?
            I'd love to connect and explore what we can create.
          </p>

          <a
            href="https://www.instagram.com/the_weekend_editor21/"
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            Connect on Instagram <span>↗</span>
          </a>
        </div>

        <div className="contact-bottom">
          <span>LET'S MAKE EVERY FRAME COUNT.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="brand">
          M<span>.</span>
        </a>

        <p>Designed with creativity. Built with passion.</p>

        <span>© {new Date().getFullYear()} MOKSHAGNA</span>
      </footer>
    </main>
  )
}

export default App
