import LeftColumn from './LeftColumn';
import RightColumn from './RightColumn';

function Resume() {
  return (
    <div className="mx-auto grid h-[297mm] w-[210mm] grid-cols-[1fr_2fr] divide-x-2">
      <LeftColumn />
      <RightColumn />
    </div>
  );
}

export default Resume;
