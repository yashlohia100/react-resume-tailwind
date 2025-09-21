import SkillBubble from './SkillBubble';

function ProjectItem({ projectObj: { title, skills, link, description } }) {
  return (
    <li className="space-y-1 rounded-md border px-2 py-1.5 shadow-md">
      <h3 className="text-base font-medium tracking-wider">{title}</h3>

      <div className="flex items-center gap-2">
        <p>Key Skills:</p>
        <ul className="flex items-center gap-2">
          {skills.map((skill) => (
            <SkillBubble key={skill} text={skill} />
          ))}
        </ul>
      </div>

      <p>
        <span>Project Link: </span>
        <a href={link} target="_blank" className="text-blue-500 underline">
          {link}
        </a>
      </p>

      <p className="text-xs text-gray-600">{description}</p>
    </li>
  );
}

export default ProjectItem;
