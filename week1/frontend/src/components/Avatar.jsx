function Avatar({ image, name }) {
  return (
    <img
      src={image}
      alt={name}
      className="avatar"
    />
  );
}

export default Avatar;