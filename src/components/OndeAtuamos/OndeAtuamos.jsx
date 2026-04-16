import styles from './OndeAtuamos.module.css'

const sectors = [
  { name: 'Finanças & Fintechs', icon: '◈' },
  { name: 'Saúde & Healthtechs', icon: '◈' },
  { name: 'Varejo & E-commerce', icon: '◈' },
  { name: 'Logística & Supply Chain', icon: '◈' },
  { name: 'Educação & Edtechs', icon: '◈' },
  { name: 'Indústria & Manufatura', icon: '◈' },
]

export default function OndeAtuamos() {
  return (
    <section id="onde-atuamos" className={styles.section}>
      <div className={`container ${styles.inner}`}>

        <div className={styles.top}>
          <span className="section-label">Onde Atuamos</span>
          <h2 className={styles.title}>
            Presente onde<br />o negócio acontece.
          </h2>
        </div>

        <div className={styles.content}>
          <div className={styles.sectors}>
            <p className={styles.subLabel}>Setores</p>
            <ul className={styles.sectorList}>
              {sectors.map((s) => (
                <li key={s.name} className={styles.sectorItem}>
                  <span className={styles.sectorIcon}>{s.icon}</span>
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
      <div className="container">
        <div className="divider" />
      </div>
    </section>
  )
}
