import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

// Troque para o caminho da logo assim que o arquivo for adicionado:
import logo from '../../assets/logo.png'

const navLinks = [
  { label: 'Quem Somos', href: '#quem-somos' },
  { label: 'O Que Fazemos', href: '#o-que-fazemos' },
  { label: 'Onde Atuamos', href: '#onde-atuamos' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href="#" className={styles.logoLink}>
          {logo
            ? <img src={logo} alt="Syntegry" className={styles.logoImg} />
            : <span className={styles.logoText}>SYNTEGRY</span>
          }
        </a>

        <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.navLink}
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className={`${styles.menuBtn} ${menuOpen ? styles.active : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Menu"
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
