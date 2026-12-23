import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../../components/Icons'
import type { Project } from '../../types/project'
import { formatDate } from '../../utils/formatDate'

interface ProjectCardProps {
  project: Project
  isOwner: boolean
}

/** One line of the project directory; the whole row is the link. */
export function ProjectCard({ project, isOwner }: ProjectCardProps) {
  return (
    <li>
      <Link to={`/projects/${project.id}`} className="project-row">
        <h2 className="project-row-name">{project.name}</h2>
        <p className="project-row-description">{project.description || 'No description yet.'}</p>
        <span className="project-row-role">{isOwner ? 'Owner' : 'Member'}</span>
        <time className="project-row-updated" dateTime={project.updated_at}>
          {formatDate(project.updated_at)}
        </time>
        <span className="project-row-arrow">
          <ArrowRightIcon />
        </span>
      </Link>
    </li>
  )
}
