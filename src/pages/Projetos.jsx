import { useState } from 'react'

const projects = [
  {
    id: 1,
    category: 'Acadêmico',
    title: 'Banco de dados empresarial',
    description: 'Modelagem e implementação de um banco de dados relacional utilizando MySQL, com tabelas, relacionamentos e consultas SQL.',
    tags: ['MySQL', 'SQL', 'Banco de dados'],
    detail: 'Projeto acadêmico para praticar criação de tabelas, chaves primárias e estrangeiras, relacionamentos e consultas.',
  },
  {
    id: 2,
    category: 'Acadêmico',
    title: 'Loja simples',
    description: 'Projeto de estudo voltado ao controle de produtos, explorando a organização de uma aplicação web.',
    tags: ['PHP', 'HTML', 'CSS'],
    detail: 'Exercício de desenvolvimento para compreender a estrutura de uma aplicação e a integração com banco de dados.',
  },
  {
    id: 3,
    category: 'Pessoal',
    title: 'Central Haxball',
    description: 'Projeto de criação de conteúdo e divulgação de notícias, partidas e informações sobre campeonatos de Haxball.',
    tags: ['Criação de conteúdo', 'Edição', 'Comunicação'],
    detail: 'Projeto pessoal que envolve produção de vídeos curtos, organização de informações e comunicação com a comunidade.',
  },
]

function Projetos() {
  const [filter, setFilter] = useState('Todos')
  const [expanded, setExpanded] = useState(null)
  const categories = ['Todos', 'Acadêmico', 'Pessoal']
  const visibleProjects = filter === 'Todos'
    ? projects
    : projects.filter((project) => project.category === filter)

  return (
    <section className="content-page">
      <div className="section-heading">
        <span className="eyebrow">02 / PORTFÓLIO</span>
        <h1>Projetos e <span className="accent">experiências.</span></h1>
        <p>Algumas atividades e experiências que fazem parte da minha jornada de aprendizado.</p>
      </div>

      <div className="project-toolbar">
        <span className="panel-kicker">EXPLORAR PROJETOS</span>
        <div className="filter-group" aria-label="Filtrar projetos">
          {categories.map((category) => (
            <button
              key={category}
              className={filter === category ? 'filter-button active' : 'filter-button'}
              onClick={() => { setFilter(category); setExpanded(null) }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project, index) => (
          <article className="project-card" key={project.id}>
            <div className="project-card-top"><span>0{index + 1} / {project.category.toUpperCase()}</span><span className="project-arrow">↗</span></div>
            <div className="project-symbol">{project.id === 1 ? '▤' : project.id === 2 ? '⌘' : '◉'}</div>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <button className="details-button" onClick={() => setExpanded(expanded === project.id ? null : project.id)}>
              {expanded === project.id ? 'Ocultar detalhes' : 'Ver detalhes'} <span>{expanded === project.id ? '−' : '+'}</span>
            </button>
            {expanded === project.id && <div className="project-detail">{project.detail}</div>}
          </article>
        ))}
      </div>
      <p className="project-note">Os projetos e descrições podem ser atualizados conforme novos trabalhos forem desenvolvidos.</p>
    </section>
  )
}

export default Projetos
