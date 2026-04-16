import { useState } from 'react'
import styles from './Projetos.module.css'

import crmDashboard from '../../assets/projetos/crm-dashboard.png'
import crmLeads    from '../../assets/projetos/crm-leads.png'
import crmAgenda   from '../../assets/projetos/crm-agenda.png'
import crmBase     from '../../assets/projetos/crm-disparos-base.png'
import crmProsp    from '../../assets/projetos/crm-prospeccao.png'

const projetos = [
  {
    id: '01',
    nome: 'CRM de Automação para Vendas',
    cliente: 'Plataforma SaaS — Brasil',
    ano: '2025',
    descricao:
      'Plataforma completa de CRM com pipeline de leads em Kanban, agenda integrada, disparos automáticos para base de contatos e prospecção inteligente com IA. O sistema centraliza toda a operação comercial do cliente em um único lugar.',
    tags: ['React', 'Node.js', 'IA', 'WhatsApp API', 'SaaS'],
    destaque: true,
    screenshots: [crmDashboard, crmLeads, crmAgenda, crmBase, crmProsp],
    screenshotLabels: ['Dashboard', 'Leads', 'Agenda', 'Disparos para Base', 'Prospecção'],
  },
]

function ScreenshotGallery({ screenshots, labels }) {
  const [active, setActive] = useState(0)

  if (!screenshots || screenshots.length === 0) {
    return (
      <div className={styles.galleryPlaceholder}>
        <span className={styles.placeholderIcon}>◫</span>
        <span className={styles.placeholderText}>Screenshots em breve</span>
      </div>
    )
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.galleryMain}>
        <img
          src={screenshots[active]}
          alt={labels[active]}
          className={styles.galleryImg}
        />
      </div>
      <div className={styles.galleryThumbs}>
        {screenshots.map((src, i) => (
          <button
            key={i}
            className={`${styles.thumb} ${i === active ? styles.thumbActive : ''}`}
            onClick={() => setActive(i)}
          >
            <img src={src} alt={labels[i]} />
            <span>{labels[i]}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Projetos() {
  const [expandido, setExpandido] = useState(null)
  const destaques = projetos.filter((p) => p.destaque)
  const demais = projetos.filter((p) => !p.destaque)

  return (
    <section id="projetos" className={styles.section}>
      <div className={`container ${styles.header}`}>
        <span className="section-label">Projetos</span>
        <h2 className={styles.title}>Trabalhos selecionados.</h2>
      </div>

      {/* ─── Projeto Destaque ─── */}
      {destaques.map((p) => (
        <div key={p.id} className={styles.destaqueWrap}>
          <div className="container">
            <div className={styles.destaqueInner}>
              <div className={styles.destaqueMeta}>
                <span className={styles.destaqueNum}>{p.id}</span>
                <div>
                  <h3 className={styles.destaqueNome}>{p.nome}</h3>
                  <p className={styles.destaqueCliente}>{p.cliente}</p>
                  <p className={styles.destaqueDesc}>{p.descricao}</p>
                  <div className={styles.tags}>
                    {p.tags.map((t) => (
                      <span key={t} className={`${styles.tag} ${styles.tagLight}`}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              <ScreenshotGallery screenshots={p.screenshots} labels={p.screenshotLabels} />
            </div>
          </div>
        </div>
      ))}

      {/* ─── Demais Projetos ─── */}
      <div className={styles.list}>
        {demais.map((p) => (
          <div
            key={p.id}
            className={`${styles.item} ${expandido === p.id ? styles.expanded : ''}`}
            onClick={() => setExpandido(expandido === p.id ? null : p.id)}
          >
            <div className="container">
              <div className={styles.itemInner}>
                <div className={styles.meta}>
                  <span className={styles.metaNum}>{p.id}</span>
                </div>
                <div className={styles.body}>
                  <div className={styles.itemRow}>
                    <div>
                      <h3 className={styles.nome}>{p.nome}</h3>
                      <p className={styles.cliente}>{p.cliente}</p>
                    </div>
                    <span className={styles.expandIcon}>
                      {expandido === p.id ? '−' : '+'}
                    </span>
                  </div>
                  {expandido === p.id && (
                    <div className={styles.expandContent}>
                      <p className={styles.desc}>{p.descricao}</p>
                      <div className={styles.tags}>
                        {p.tags.map((t) => (
                          <span key={t} className={styles.tag}>{t}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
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
