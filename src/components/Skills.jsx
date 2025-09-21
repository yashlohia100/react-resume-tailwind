import { HiMiniChevronRight } from 'react-icons/hi2';
import Heading from './Heading';

function Skills() {
  const skills = [
    'React',
    'NodeJS',
    'Express',
    'MongoDB',
    'Mongoose',
    'Tailwind',
    'MySQL',
    'C/C++, Java',
    'Python, JavaScript',
  ];

  return (
    <div>
      <Heading>Skills</Heading>

      <ul className="space-y-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="flex items-center gap-3 text-base font-medium tracking-wider"
          >
            <HiMiniChevronRight />
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Skills;
