import EducationItem from './EducationItem';
import Heading from './Heading';

function Education({ educationData }) {
  return (
    <div>
      <Heading>Education</Heading>

      <ul className="space-y-2">
        {educationData.map((item, index) => (
          <EducationItem key={index} educationObj={item} />
        ))}
      </ul>
    </div>
  );
}

export default Education;
