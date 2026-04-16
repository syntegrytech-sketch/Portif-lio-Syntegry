import styles from './Footer.module.css'

export default function Footer() {
  const ano = new Date().getFullYear()

  return (
    <footer id="contato" className={styles.footer}>
      <div className={`container ${styles.inner}`}>

        <div className={styles.cta}>
          <span className="section-label">Contato</span>
          <h2 className={styles.ctaTitle}>
            Tem um projeto<br />em mente?
          </h2>
          <a href="mailto:syntegrytech@gmail.com" className={styles.email}>
            syntegrytech@gmail.com
          </a>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>© {ano} Syntegry. Todos os direitos reservados.</span>
        </div>

      </div>
    </footer>
  )
}
