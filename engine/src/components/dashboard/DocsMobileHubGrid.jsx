import SectionCard from './SectionCard'
import { docsMobileHubSections } from '../../data/docsMobileHubSections'

/** Сетка карточек хаба MC Mobile (аналог {@link DocsDashboardGrid} на `/documentation/cloud`). */
export default function DocsMobileHubGrid() {
  return (
    <div className="docs-dashboard-grid">
      {docsMobileHubSections.map((section) => (
        <SectionCard key={section.sectionPath} {...section} />
      ))}
    </div>
  )
}
