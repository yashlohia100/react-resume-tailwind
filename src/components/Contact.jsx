import { HiOutlineEnvelope, HiOutlinePhone } from 'react-icons/hi2';
import Heading from './Heading';

function Contact() {
  return (
    <div>
      <Heading>Contact</Heading>

      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <HiOutlineEnvelope />
          <span>yashlohia105@gmail.com</span>
        </div>

        <div className="flex items-center gap-3">
          <HiOutlinePhone />
          <span>+91 9958785256</span>
        </div>
      </div>
    </div>
  );
}

export default Contact;
