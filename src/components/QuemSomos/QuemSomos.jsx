import styles from './QuemSomos.module.css'

export default function QuemSomos() {
  return (
    <section id="quem-somos" className={styles.section}>
      <div className={`container ${styles.inner}`}>

        <div className={styles.left}>
          <span className="section-label">Quem Somos</span>
        </div>

        <div className={styles.right}>
          <h2 className={styles.title}>
            Uma empresa de tecnologia focada em construir o futuro dos negócios.
          </h2>

          <p className={styles.body}>
            A Syntegry nasceu da crença de que tecnologia bem aplicada transforma realidades.
            Somos um time de desenvolvedores e estrategistas unidos por um propósito
            comum: criar soluções digitais que fazem diferença de verdade.
          </p>

          <p className={styles.body}>
            Trabalhamos lado a lado com nossos clientes — desde startups em crescimento
            até grandes corporações — para identificar problemas, desenhar soluções
            e executar com excelência técnica e visão de negócio.
          </p>

        </div>

      </div>
      <div className="container">
        <div className="divider" />
      </div>
    </section>
  )
}
