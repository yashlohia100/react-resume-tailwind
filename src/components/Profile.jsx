function Profile() {
  return (
    <div className="flex flex-col items-center">
      <img
        src="profile-photo.jpg"
        alt="profile-photo"
        className="w-44 rounded-full"
      />

      <h2 className="mt-2 text-base font-medium uppercase tracking-widest">
        Yash Lohia
      </h2>
    </div>
  );
}

export default Profile;
