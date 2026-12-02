import { useEffect } from 'react'
import Footer from './Footer'
import { CaseRail, ReadingProgress, CaseTop, CaseHero, ProjectIndex } from './CaseStudy'
import { getProject } from '../data/projects'
import { yooogaCaseStudy } from '../data/yooogaCaseStudy'
import '../styles/case-study-yoga.css'

/* ---------- 1. 页面目录 ---------- */
const RAILS_YOOGA = [
  { id: 'y-hero', label: 'Hero' },
  { id: 'y-display', label: 'Display' },
  { id: 'y-process', label: 'Process' },
  { id: 'y-design', label: 'Design' },
  { id: 'y-colors', label: 'Colors and Fonts' },
]

/* ---------- 2. 视觉原子 ---------- */
function Pill({ children }) {
  return <span className="yoooga-chip">{children}</span>
}

/* ---------- 3. 页面区块 ---------- */

/* Hero */
function CaseHero({ data }) {
  return (
    <section className="yoooga-sec" id="n-problems">
      <div className="yoooga-inner">
        <Pill>{data.chip}</Pill>

        <div className="yoooga-bg-top">
          <figure className="yoooga-subhealth">
            <img src={data.stat.src} alt={data.stat.alt} />
          </figure>
          <p className="yoooga-italic yoooga-bg-intro">{data.intro}</p>
        </div>

        <div className="yoooga-diary">
          <h2 className="yoooga-h2">{data.diary.title}</h2>
          <p className="yoooga-italic">{data.diary.lead}</p>
          <p className="yoooga-italic yoooga-diary-follow">{data.diary.follow}</p>
        </div>
      </div>
    </section>
  )
}

/* Display */
function YooogaDisplay({ data }) {
  return (
    <section className="yoooga-sec" id="y-display">

        <figure className="yoooga-display-img">
          <img src={data.frustration.src} alt={data.frustration.alt} loading="lazy" />
        </figure>
      
    </section>
  )
}

/* Process */
function YooogaProcess({ data }) {
  return (
    <section className="yoooga-sec" id="y-process">

        <figure className="yoooga-process-img">
          <img src={data.frustration.src} alt={data.frustration.alt} loading="lazy" />
        </figure>
      
    </section>
  )
}

/* Design */
function YooogaDesign({ data }) {
  return (
    function YooogaProcess({ data }) {
  return (
    <section className="yoooga-sec" id="y-process">

        <figure className="yoooga-process-img">
          <img src={data.frustration.src} alt={data.frustration.alt} loading="lazy" />
        </figure>
        <figure className="yoooga-process-img">
          <img src={data.frustration.src} alt={data.frustration.alt} loading="lazy" />
        </figure>
        <figure className="yoooga-process-img">
          <img src={data.frustration.src} alt={data.frustration.alt} loading="lazy" />
        </figure>
        <figure className="yoooga-process-img">
          <img src={data.frustration.src} alt={data.frustration.alt} loading="lazy" />
        </figure>
        <figure className="yoooga-process-img">
          <img src={data.frustration.src} alt={data.frustration.alt} loading="lazy" />
        </figure>
        <figure className="yoooga-process-img">
          <img src={data.frustration.src} alt={data.frustration.alt} loading="lazy" />
        </figure>
        <figure className="yoooga-process-img">
          <img src={data.frustration.src} alt={data.frustration.alt} loading="lazy" />
        </figure>
      
    </section>
  )
}
  )
}

/* colors and fonts */
function YooogaColor({ items }) {
  return (
        <figure className="yoooga-process-img">
          <img src={data.frustration.src} alt={data.frustration.alt} loading="lazy" />
        </figure>
      
  )
}


/* ---------- 6. 内容主体 ---------- */
function YooogaBody({ study }) {
  return (
    <>
      <CaseHero study={study} />
      <YooogaDisplay data={study.display} />
      <YooogaProcess data={study.process} />
      <YooogaDesign data={study.design} />
      <YooogaColor data={study.color} />
    </>
  )
}

/* ---------- 6. 主入口 ---------- */
export default function YooogaCaseStudy() {
  const slug = 'yoooga'
  const project = getProject(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (project) document.title = `${project.title} — Jessie Guan`
    return () => {
      document.title = 'Jessie Guan'
    }
  }, [project])

  return (
    <div className="case yoooga">
      <ReadingProgress />
      <CaseTop title={project ? project.title : 'Case study'} />

      <YooogaBody study={yooogaCaseStudy} />

      <CaseRail sections={RAILS_YOOGA} />

      <ProjectIndex current={slug} />
      <Footer />
    </div>
  )
}
