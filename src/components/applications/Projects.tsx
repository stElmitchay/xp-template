export default function Projects() {
  const projects = [
    { title: 'E-Commerce Redesign', description: 'Complete UI/UX overhaul for online store' },
    { title: 'Mobile App Design', description: 'iOS and Android app design for startup' },
    { title: 'Brand Identity', description: 'Logo and brand guidelines for tech company' },
    { title: 'Dashboard UI', description: 'Analytics dashboard with data visualization' },
  ];

  return (
    <div style={{ padding: '20px', fontFamily: 'Tahoma, Arial, sans-serif' }}>
      <h2 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 'bold' }}>My Projects</h2>
      <p style={{ marginBottom: '20px', lineHeight: '1.6' }}>
        Here are some of my recent design projects and case studies.
      </p>

      <div style={{ display: 'grid', gap: '16px' }}>
        {projects.map((project, index) => (
          <div
            key={index}
            style={{
              padding: '16px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              background: '#f9f9f9',
            }}
          >
            <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>
              {project.title}
            </h3>
            <p style={{ fontSize: '11px', lineHeight: '1.6', color: '#666' }}>
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
