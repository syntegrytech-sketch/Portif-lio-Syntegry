import styles from './OQueFazemos.module.css'

const services = [
  {
    number: '01',
    title: 'Desenvolvimento de Software',
    description:
      'Criamos sistemas web de CRM sob medida: desde MVPs ágeis até plataformas robustas e escaláveis. Stack moderna, código limpo, entrega contínua.',
    tags: ['Web', 'CRM', 'APIs', 'SaaS'],
  },
  {
    number: '02',
    title: 'Consultoria Técnica',
    description:
      'Analisamos a arquitetura do seu produto, identificamos gargalos e damos suporte para o crescimento técnico do seu negócio.',
    tags: ['Arquitetura', 'Code Review', 'Tech Strategy'],
  },
  {
    number: '03',
    title: 'Automação & Inteligência',
    description:
      'Implementamos automações de processos e soluções com IA para eliminar retrabalho, reduzir custos operacionais e acelerar decisões.',
    tags: ['IA', 'Automação', 'Integrações', 'Dados'],
  },
]

export default function OQueFazemos() {
  return (
    <section id="o-que-fazemos" className={styles.section}>
      <div className={`container ${styles.header}`}>
        <span className="section-label">O Que Fazemos</span>
        <h2 className={styles.title}>
          Capacidades que<br />
          <em>impulsionam</em> o seu negócio.
        </h2>
      </div>

      <div className={styles.grid}>
        {services.map((s) => (
          <div key={s.number} className={styles.card}>
            <span className={styles.number}>{s.number}</span>
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardDesc}>{s.description}</p>
              <div className={styles.tags}>
                {s.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="container">
        <div className="divider" />
      </div>
    </section>
  )
}
