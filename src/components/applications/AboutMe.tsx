export default function AboutMe() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Tahoma, Arial, sans-serif' }}>
      <h2 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 'bold' }}>About Me</h2>
      <p style={{ lineHeight: '1.6', marginBottom: '12px' }}>
        Welcome to my Windows XP-style portfolio! I'm a Visual Designer passionate about creating
        unique digital experiences.
      </p>
      <p style={{ lineHeight: '1.6', marginBottom: '12px' }}>
        This portfolio showcases my work in a nostalgic Windows XP interface, demonstrating both
        design skills and technical implementation.
      </p>
      <h3 style={{ marginTop: '20px', marginBottom: '12px', fontSize: '14px', fontWeight: 'bold' }}>
        Skills
      </h3>
      <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
        <li>UI/UX Design</li>
        <li>Visual Design</li>
        <li>Web Development</li>
        <li>Interaction Design</li>
      </ul>
    </div>
  );
}
