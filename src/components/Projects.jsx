import Heading from './Heading';
import ProjectItem from './ProjectItem';

function Projects({ projectsData }) {
  return (
    <div>
      <Heading>Projects</Heading>

      <ul className="space-y-2">
        {projectsData.map((project) => (
          <ProjectItem key={project.title} projectObj={project} />
        ))}
      </ul>
    </div>
  );
}

export default Projects;
