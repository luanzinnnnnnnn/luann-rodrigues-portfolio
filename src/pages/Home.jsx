import { Link } from 'react-router-dom'

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'PHP', 'MySQL', 'C++', 'Git']

function Home() {
  return (
    <section className="home-page">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot" /> DISPONÍVEL PARA APRENDER E EVOLUIR</div>
        <p className="hero-intro">Olá, eu sou</p>
        <h1>Luann Rodrigues<span className="accent">.</span></h1>
        <h2>Estudante de Análise e Desenvolvimento de Sistemas</h2>
        <p className="hero-description">
          Tenho interesse em tecnologia e desenvolvimento de software. Estou construindo
          minha trajetória na área, desenvolvendo conhecimentos e transformando ideias
          em projetos.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/projetos">Conheça meus projetos <span>↗</span></Link>
          <Link className="button button-secondary" to="/sobre">Mais sobre mim</Link>
        </div>
        <div className="hero-meta">
          <span><strong>01</strong> / Estudante de tecnologia</span>
          <span><strong>02</strong> / Aprendizado contínuo</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="photo-frame">
          <div className="photo-topline"><span>PROFILE.JPG</span><span>01 — 03</span></div>
          <img src="/foto_luann.jpeg" alt="Foto de perfil de Luann Rodrigues" />
          <div className="photo-caption">
            <span>LUANN RODRIGUES</span>
            <span>DESENVOLVIMENTO & TECNOLOGIA</span>
          </div>
        </div>
        <div className="floating-card">
          <span className="floating-icon">✳</span>
          <div><strong>Em constante evolução</strong><small>Um passo de cada vez.</small></div>
        </div>
        <div className="decor decor-one" />
        <div className="decor decor-two" />
      </div>

      <div className="skills-strip">
        <span className="strip-label">TECNOLOGIAS EM ESTUDO</span>
        <div className="skill-list">
          {skills.map((skill) => <span key={skill}>{skill}</span>)}
        </div>
      </div>
    </section>
  )
}

export default Home
