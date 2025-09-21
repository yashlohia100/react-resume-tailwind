import Contact from './Contact';
import PersonalDetails from './PersonalDetails';
import Profile from './Profile';
import Skills from './Skills';

function LeftColumn() {
  return (
    // <div className="space-y-8 bg-cyan-700 px-8 pt-16 text-cyan-50">
    <div className="space-y-8 px-8 pt-16">
      <Profile />
      <Contact />
      <Skills />
      <PersonalDetails />
    </div>
  );
}

export default LeftColumn;
