export default function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0f172a',
        color: 'white',
        fontFamily: 'Arial',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
      }}
    >
      <h1 style={{ fontSize: '50px' }}>Mopeli & Co Attorneys</h1>

      <p style={{ color: '#94a3b8', marginTop: '10px' }}>
        Precision in Practice
      </p>

      <div
        style={{
          marginTop: '40px',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 200px)',
          gap: '20px',
        }}
      >
        <div
          style={{
            background: '#1e293b',
            padding: '20px',
            borderRadius: '12px',
          }}
        >
          Clients
        </div>

        <div
          style={{
            background: '#1e293b',
            padding: '20px',
            borderRadius: '12px',
          }}
        >
          Cases
        </div>

        <div
          style={{
            background: '#1e293b',
            padding: '20px',
            borderRadius: '12px',
          }}
        >
          Billing
        </div>

        <div
          style={{
            background: '#1e293b',
            padding: '20px',
            borderRadius: '12px',
          }}
        >
          Appointments
        </div>
      </div>
    </div>
  );
}