import './App.css';
import Header from './header';
import Footer from './Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <section className="showcase">
          <video src="/videofont.mp4" autoPlay muted loop></video>
          <h1 className="title">PORTFOLIO</h1>
        </section>

        <section className="about-me"> 
          <h2>ABOUT ME</h2>
          <p>As a junior interface designer and visual artist, I enjoy exploring the connections between art, society, and accessibility. With a human-centered approach, I aim for my work to balance utility and aesthetics, creating visual experiences that assist, support, and tell stories.</p>
        </section>

        <section className="core-skills">
          <h2>CORE SKILLS</h2>
          <div className="core-skills-content">
            <div className="bloc1">
              Interface Design (web & mobile)<br />
              Design system creation<br />
              Visual Identity & Branding<br />
              Digital Painting / Illustration<br />
              Visual Storytelling<br />
              Basic HTML/CSS/JS Understanding
            </div>
            <div className="bloc2">
              Teamwork & Adaptability<br />
              Creative Problem-Solving<br />
              Project Documentation<br />
              Sociocultural Research<br />
              Communication & Pedagogy<br />
              Autonomous Learning
            </div>
          </div>
        </section>

        <section className="software-skills">
          <h2>SOFTWARE SKILLS</h2>
          <div className="software-logos">
            <img src="/logo notion.png" alt="Notion Logo" />
            <img src="/logo procreate.png" alt="Procreate Logo" />
            <img src="/logo figma.png" alt="Figma Logo" />  
            <img src="/logo vscode.png" alt="VSCode Logo" />
            <img src="/logo android studio.png" alt="Android Studio Logo" />
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
