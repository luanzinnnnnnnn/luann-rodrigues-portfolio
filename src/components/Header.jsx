import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <NavLink to="/" className="brand" aria-label="Página inicial">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>luann<span className="brand-dot">.</span></span>
        </NavLink>

        <nav className="main-nav" aria-label="Navegação principal">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/sobre">Sobre mim</NavLink>
          <NavLink to="/projetos">Projetos</NavLink>
        </nav>

        <a className="nav-contact" href="mailto:luannrodrigues194@gmail.com">
          Contato <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}

export default Header
