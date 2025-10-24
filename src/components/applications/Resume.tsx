export default function Resume() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Tahoma, Arial, sans-serif' }}>
      <h2 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 'bold' }}>My Resume</h2>

      <section style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>Experience</h3>
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontWeight: 'bold' }}>Senior Visual Designer</div>
          <div style={{ fontSize: '10px', color: '#666', marginBottom: '4px' }}>
            Design Studio | 2020 - Present
          </div>
          <p style={{ fontSize: '11px', lineHeight: '1.6' }}>
            Leading design projects and creating innovative visual solutions for clients.
          </p>
        </div>
      </section>

      <section style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>Education</h3>
        <div>
          <div style={{ fontWeight: 'bold' }}>Bachelor of Design</div>
          <div style={{ fontSize: '10px', color: '#666' }}>Design University | 2016 - 2020</div>
        </div>
      </section>

      <section>
        <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>Skills</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'HTML/CSS', 'React'].map((skill) => (
            <span
              key={skill}
              style={{
                padding: '4px 8px',
                background: '#e0e0e0',
                borderRadius: '3px',
                fontSize: '10px',
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
