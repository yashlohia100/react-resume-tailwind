import educationData from '../data/educationData';
import projectsData from '../data/projectsData';
import CareerObjective from './CareerObjective';
import Education from './Education';
import Projects from './Projects';

function RightColumn() {
  return (
    <div className="space-y-8 px-8 pt-16">
      <CareerObjective />
      <Education educationData={educationData} />
      <Projects projectsData={projectsData} />
    </div>
  );
}

export default RightColumn;
