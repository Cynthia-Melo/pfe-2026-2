export default function Profile() {
  const cardStyle = {
    backgroundColor: '#ffffff',
    padding: '24px 32px',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
  };

  const imgStyle = {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    objectFit: 'cover',
  };

  const nameStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#222',
    margin: 0,
  };

  return (
    <div style={cardStyle}>
      <img
        src="/perfil.jpg"
        alt="Foto de perfil de Cynthia Melo"
        style={imgStyle}
      />
      <h2 style={nameStyle}>Cynthia Melo</h2>
    </div>
  );
}
