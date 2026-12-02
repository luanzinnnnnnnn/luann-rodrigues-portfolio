const skills = [
  { name: 'HTML e CSS', level: 'Estudando e praticando', value: '01' },
  { name: 'JavaScript e React', level: 'Em desenvolvimento', value: '02' },
  { name: 'PHP e MySQL', level: 'Conhecimentos acadêmicos', value: '03' },
  { name: 'C++ e Git', level: 'Em aprendizado', value: '04' },
]

function Sobre() {
  return (
    <section className="content-page">
      <div className="section-heading">
        <span className="eyebrow">01 / SOBRE MIM</span>
        <h1>Conheça um pouco<br />da minha <span className="accent">trajetória.</span></h1>
        <p>Um pouco sobre minha formação, meus interesses e o caminho que estou construindo na tecnologia.</p>
      </div>

      <div className="about-grid">
        <article className="panel about-text">
          <span className="panel-kicker">QUEM SOU</span>
          <h2>Aprender, praticar<br />e <span className="accent">evoluir.</span></h2>
          <p>
            Meu nome é Luann Rodrigues da Fonseca e sou estudante de Análise e
            Desenvolvimento de Sistemas na Unilago. Tenho interesse pela área de
            tecnologia, especialmente pelo desenvolvimento de sistemas e aplicações.
          </p>
          <p>
            Também possuo experiências profissionais na área administrativa, que
            contribuíram para desenvolver minha organização, responsabilidade e
            comunicação no ambiente de trabalho.
          </p>
          <p>
            Meu objetivo é ampliar meus conhecimentos, ganhar experiência prática e
            construir uma carreira na área de desenvolvimento de software.
          </p>
        </article>

        <aside className="panel education-card">
          <span className="panel-kicker">FORMAÇÃO</span>
          <div className="timeline-item">
            <span className="timeline-dot" />
            <div><small>ENSINO SUPERIOR</small><h3>Análise e Desenvolvimento de Sistemas</h3><p>Unilago · Cursando</p></div>
          </div>
          <div className="timeline-item">
            <span className="timeline-dot" />
            <div><small>FORMAÇÃO COMPLETA</small><h3>Ensino Médio</h3><p>Concluído</p></div>
          </div>
          <div className="timeline-item">
            <span className="timeline-dot" />
            <div><small>CURSO COMPLEMENTAR</small><h3>Microsoft Office</h3><p>Prepara Cursos</p></div>
          </div>
        </aside>
      </div>

      <div className="skills-section">
        <div className="subheading"><span className="eyebrow">02 / CONHECIMENTOS</span><h2>Habilidades em desenvolvimento</h2></div>
        <div className="knowledge-grid">
          {skills.map((skill) => (
            <article className="knowledge-card" key={skill.name}>
              <span>{skill.value}</span><h3>{skill.name}</h3><p>{skill.level}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Sobre
