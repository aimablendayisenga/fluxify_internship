import Avatar from "./Avatar";
import Badge from "./Badge";
import Bio from "./Bio";

function ProfileCard({ name, role, bio, image }) {
  return (
    <div className="card">
      <Avatar image={image} name={name} />

      <h2>{name}</h2>

      <Badge role={role} />

      <Bio bio={bio} />
    </div>
  );
}

export default ProfileCard;