import './App.css'

function App() {
  return (
    <main className="portfolio">
      <header className="hero">
        <p className="tag">IT Education | Nepal</p>
        <h1>Bishal Rijal</h1>
        <p className="summary">
          A prominent Nepalese computer science teacher, educational consultant,
          and digital content creator dedicated to school-level IT education and
          SEE preparation.
        </p>
      </header>

      <section className="panel">
        <h2>Key Professional Roles</h2>
        <div className="grid">
          <article className="card">
            <h3>Academic Teacher</h3>
            <p>Secondary-Level IT Teacher at Green Society Public School.</p>
          </article>
          <article className="card">
            <h3>Coding Instructor</h3>
            <p>
              Senior Coding Instructor at Mero Coding Class, helping students
              build strong software foundations.
            </p>
          </article>
          <article className="card">
            <h3>Workshop Mentor</h3>
            <p>
              Digital Marketing &amp; Prompt Engineering Instructor at Digital
              Pathshala and mentor for DEV Community Nepal.
            </p>
          </article>
        </div>
      </section>

      <section className="panel">
        <h2>Educational Content & Platforms</h2>
        <ul className="highlights">
          <li>
            Operates the educational portal <strong>Bishal Rijal Computer Notes</strong>
            , offering solved exercises, model questions, and summaries for
            Class 6 to Class 10 IT curricula.
          </li>
          <li>
            Builds learning resources for Class 3 to Class 12 with practical,
            exam-focused explanations.
          </li>
          <li>
            Publishes step-by-step video tutorials and digital literacy tips on
            YouTube and Facebook channels.
          </li>
        </ul>
      </section>

      <section className="panel">
        <h2>Programming Focus</h2>
        <div className="pill-row">
          <span className="pill">QBASIC</span>
          <span className="pill">Modular Programming</span>
          <span className="pill">File Handling</span>
          <span className="pill">C Programming</span>
          <span className="pill">SEE Preparation</span>
        </div>
      </section>

      <footer className="footnote panel">
        <p>
          Note: Other professionals in Nepal share this name, but this
          portfolio represents the educator profile with dedicated school-level
          IT education platforms.
        </p>
      </footer>
    </main>
  )
}

export default App
