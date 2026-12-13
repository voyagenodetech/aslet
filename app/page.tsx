import Image from "next/image";
import "./home.css";

const programs = [
  {
    age: "Ages 2–5",
    title: "Early years",
    description: "Wonder is where it all begins.",
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=80",
    alt: "Young learner exploring a new activity",
  },
  {
    age: "Ages 6–11",
    title: "Primary school",
    description: "Strong roots for big ideas.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    alt: "Primary school students learning together",
  },
  {
    age: "Ages 12–18",
    title: "Senior school",
    description: "Ready for what comes next.",
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=80",
    alt: "Secondary students working together",
  },
];

const stories = [
  {
    category: "Learning beyond class",
    title: "Our little naturalists take learning outside",
    description:
      "A morning walk turned into a week of questions, sketches and discoveries in the garden.",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80",
    alt: "Students exploring nature outdoors",
  },
  {
    category: "Student life",
    title: "Meet this term’s young makers",
    description:
      "Great ideas, teamwork and a lot of cardboard came together in our maker studio.",
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=750&q=80",
    alt: "Students collaborating on a classroom project",
  },
  {
    category: "Our community",
    title: "A welcome morning to remember",
    description:
      "New families found familiar faces at our annual community breakfast.",
    image:
      "https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=750&q=80",
    alt: "Students sharing a happy moment",
  },
];

export default function HomePage() {
  return (
    <>
      <div className="announcement">
        A few places are still open for September
        <a href="#visit">Come and meet us →</a>
      </div>

      <header className="site-header">
        <a href="#top" className="brand" aria-label="Aurelia Academy home">
          <span className="brand-mark">a</span>
          Aurelia Academy
        </a>

        <details className="mobile-menu">
          <summary aria-label="Open navigation">☰</summary>
          <nav className="mobile-links" aria-label="Mobile navigation">
            <a href="#about">Our school</a>
            <a href="#learning">Learning</a>
            <a href="#news">News</a>
            <a href="#visit">Book a visit ↗</a>
          </nav>
        </details>

        <nav className="desktop-links" aria-label="Main navigation">
          <a href="#about">Our school</a>
          <a href="#learning">Learning</a>
          <a href="#stories">School life</a>
          <a href="#news">News</a>
          <a className="nav-button" href="#visit">
            Book a visit ↗
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero page-width">
          <div className="hero-copy">
            <div className="eyebrow">Curious minds. Kind hearts.</div>
            <h1>
              A bright place
              <br />
              to <em>begin.</em>
            </h1>
            <p className="intro">
              Big ideas start with feeling at home. At Aurelia, every child is
              known, encouraged and given the room to discover who they can
              become.
            </p>
            <div className="hero-actions">
              <a className="button" href="#visit">
                Discover Aurelia ↗
              </a>
              <a className="text-link" href="#learning">
                Explore learning →
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <Image
              width={50}
              height={50}
              className="hero-image"
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=85"
              alt="Students working together in a bright classroom"
            />
            <div className="image-note">
              <span className="note-icon">✳</span>
              <span>
                <strong>Room to grow</strong>
                <small>Every day, in every way</small>
              </span>
            </div>
            <span className="sunburst" aria-hidden="true">
              ✳
            </span>
          </div>
        </section>

        <section className="values">
          <div className="value-row page-width">
            <div className="value">
              <span className="value-icon">♡</span>
              <span>
                <strong>Known by name</strong>
                <small>Small classes, thoughtful teachers</small>
              </span>
            </div>
            <div className="value">
              <span className="value-icon">✦</span>
              <span>
                <strong>Learning with purpose</strong>
                <small>Curiosity beyond the classroom</small>
              </span>
            </div>
            <div className="value">
              <span className="value-icon">☀</span>
              <span>
                <strong>A community that cares</strong>
                <small>Kindness is part of the curriculum</small>
              </span>
            </div>
          </div>
        </section>

        <section className="section page-width" id="learning">
          <div className="section-heading">
            <div>
              <div className="eyebrow">A path for every age</div>
              <h2>Growing up, beautifully.</h2>
            </div>
            <p>
              From first questions to bold next steps, each stage gives students
              the confidence and care to keep reaching.
            </p>
          </div>

          <div className="program-grid">
            {programs.map((program) => (
              <a className="program-card" href="#visit" key={program.title}>
                <Image
                  width={50}
                  height={50}
                  src={program.image}
                  alt={program.alt}
                />
                <div className="program-caption">
                  <small>{program.age}</small>
                  <h3>{program.title}</h3>
                  <p>{program.description} ↗</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="story-section page-width" id="about">
          <div className="story-photo">
            <Image
              width={50}
              height={50}
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=85"
              alt="Teacher helping a student at their desk"
            />
            <div className="story-tag">
              <strong>1:12</strong>
              <small>teacher to student ratio</small>
            </div>
          </div>
          <div className="story-copy">
            <div className="eyebrow">The Aurelia difference</div>
            <h2>Small enough to know you. Big enough to help you fly.</h2>
            <p>
              We believe school should feel like a place where you belong. Our
              teachers pay attention to the little things, make space for
              different ways of learning, and cheer loudly for every kind of
              progress.
            </p>
            <blockquote>
              “For the first time, our daughter comes home talking about what
              she might do, not what she got wrong.”
              <cite>— Amina O., Aurelia parent</cite>
            </blockquote>
          </div>
        </section>

        <section className="section page-width" id="news">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Around campus</div>
              <h2>Good things are growing.</h2>
            </div>
            <a className="text-link" href="#visit">
              More school stories →
            </a>
          </div>

          <div className="news-grid">
            {stories.map((story) => (
              <article className="news-card" key={story.title}>
                <Image
                  src={story.image}
                  alt={story.alt}
                  width={50}
                  height={50}
                />
                <div className="news-copy">
                  <small>{story.category}</small>
                  <h3>{story.title}</h3>
                  <p>{story.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="visit" id="visit">
          <div className="visit-inner page-width">
            <div>
              <div className="eyebrow">Come see for yourself</div>
              <h2>Your next chapter could start here.</h2>
              <p>
                Walk the campus, meet our teachers and picture what’s possible.
              </p>
            </div>
            <a
              className="button button-light"
              href="mailto:hello@aureliaacademy.example?subject=Book%20a%20school%20visit"
            >
              Book a school visit ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner page-width">
          <a href="#top" className="brand footer-brand">
            <span className="brand-mark">a</span>
            Aurelia Academy
          </a>
          <span className="footer-copy">
            A school for curious minds and kind hearts.
          </span>
          <nav aria-label="Footer navigation">
            <a href="#about">Our school</a>
            <a href="#learning">Learning</a>
            <a href="#visit">Contact</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
