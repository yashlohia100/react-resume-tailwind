import Heading from './Heading';

function PersonalDetails() {
  return (
    <div>
      <Heading>Personal Details</Heading>

      <p>
        <span className="font-medium">Gender: </span>
        <span>Male</span>
      </p>

      <p>
        <span className="font-medium">Address: </span>
        <span>Govindpuram, Ghaziabad</span>
      </p>

      <p>
        <span className="font-medium">Date of Birth: </span>
        <span>10 Jan, 2001</span>
      </p>
    </div>
  );
}

export default PersonalDetails;
