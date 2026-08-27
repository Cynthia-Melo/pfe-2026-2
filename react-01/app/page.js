import MiniBio from "../components/MiniBio";

export default function Home() {
  const mainStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    fontFamily: 'system-ui, sans-serif',
    backgroundColor: '#f1f5f9',
    padding: '24px',
  };

  const titleStyle = {
    fontSize: '2.2rem',
    fontWeight: 'bold',
    marginBottom: '20px',
    color: '#0f172a',
  };

  return (
    <main style={mainStyle}>
      <h1 style={titleStyle}>Mini Bio</h1>
      <MiniBio />
    </main>
  );
}
