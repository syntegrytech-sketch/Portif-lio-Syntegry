import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={`section-label ${styles.eyebrow}`}>Tecnologia & Inovação</p>
        <h1 className={styles.headline}>
          Soluções e integrações<br />
          tecnológicas <em>via IA.</em>
        </h1>
        <p className={styles.sub}>
          Desenvolvemos software que escala negócios, conecta pessoas<br />
          e gera resultados mensuráveis.
        </p>
        <a href="#projetos" className={styles.cta}>
          Ver Projetos
          <span className={styles.arrow}>↓</span>
        </a>
      </div>

      <div className={styles.scrollIndicator}>
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>scroll</span>
      </div>
    </section>
  )
}
