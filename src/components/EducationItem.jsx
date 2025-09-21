function EducationItem({
  educationObj: { institution, year, course, percentage, cgpa },
}) {
  return (
    <li className="rounded-md border px-2 py-1.5 shadow-md">
      <div className="mb-0.5 flex items-center justify-between">
        <p className="font-medium">
          {course}
          {institution.startsWith('CH') ? (
            <>
              <span className="mx-2">|</span>
              <span>CBSE</span>
            </>
          ) : null}
        </p>
        <p>{year}</p>
      </div>

      <p>
        <span className="text-xs text-gray-600">{institution}</span>

        {/* {institution.startsWith('CH') ? (
          <>
            <span className="mx-2">|</span>
            <span>CBSE</span>
          </>
        ) : null} */}

        <span className="mx-2">|</span>

        {percentage ? (
          <span>
            Percentage: <span className="font-medium">{percentage}%</span>
          </span>
        ) : (
          <span>
            CGPA: <span className="font-medium">{cgpa}</span>
          </span>
        )}
      </p>
    </li>
  );
}

export default EducationItem;
