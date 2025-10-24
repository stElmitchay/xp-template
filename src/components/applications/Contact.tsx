export default function Contact() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Tahoma, Arial, sans-serif' }}>
      <h2 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 'bold' }}>Contact Me</h2>
      <p style={{ marginBottom: '20px', lineHeight: '1.6' }}>
        I'd love to hear from you! Feel free to reach out through any of these channels:
      </p>

      <div style={{ display: 'grid', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontWeight: 'bold', minWidth: '80px' }}>Email:</span>
          <a
            href="mailto:mitchellivin@gmail.com"
            style={{ color: '#0066cc', textDecoration: 'underline' }}
          >
            mitchellivin@gmail.com
          </a>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontWeight: 'bold', minWidth: '80px' }}>LinkedIn:</span>
          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#0066cc', textDecoration: 'underline' }}
          >
            linkedin.com/in/yourprofile
          </a>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontWeight: 'bold', minWidth: '80px' }}>GitHub:</span>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#0066cc', textDecoration: 'underline' }}
          >
            github.com/yourusername
          </a>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontWeight: 'bold', minWidth: '80px' }}>Instagram:</span>
          <a
            href="https://instagram.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#0066cc', textDecoration: 'underline' }}
          >
            @yourusername
          </a>
        </div>
      </div>

      <div style={{ marginTop: '24px', padding: '12px', background: '#e8f4ff', borderRadius: '4px' }}>
        <p style={{ fontSize: '11px', lineHeight: '1.6' }}>
          <strong>Note:</strong> This is a demonstration portfolio. Update the contact information
          with your actual details!
        </p>
      </div>
    </div>
  );
}
