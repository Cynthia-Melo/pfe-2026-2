import Profile from "./Profile";

export default function MiniBio() {
  const containerStyle = {
    backgroundColor: '#fafafa',
    border: '1px solid #e2e8f0',
    borderRadius: '20px',
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    maxWidth: '400px',
    width: '100%',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
  };

  const textStyle = {
    fontStyle: 'italic',
    color: '#555',
    fontSize: '0.95rem',
    margin: 0,
    textAlign: 'center',
    lineHeight: '1.4',
  };

  return (
    <div style={containerStyle}>
      <Profile />
      <p style={textStyle}>Estudante de Front-End com grande interesse por tecnologia, desenvolvimento web e aprendizado contínuo.</p>
    </div>
  );
}
