import React from 'react';
import './MetricsBar.css';
import { Award, GraduationCap, Cpu } from 'lucide-react';

const MetricsBar = () => {
  const metrics = [
    {
      id: 1,
      icon: <GraduationCap size={32} />,
      value: "9.77",
      label: "BTech Final Year | CGPA (Academic Rank: 4th)"
    },
    {
      id: 2,
      icon: <Award size={32} />,
      value: "1st Prize",
      label: "IEDC Archathon (Summer Startup Festival 2025)"
    },
    {
      id: 3,
      icon: <Cpu size={32} />,
      value: "Top 1%",
      label: "NPTEL IoT Performer"
    }
  ];

  return (
    <div className="container metrics-section">
      <div className="metrics-container">
        {metrics.map((item) => (
          <div key={item.id} className="metric-item">
            <div className="metric-icon">{item.icon}</div>
            <div className="metric-value">{item.value}</div>
            <div className="metric-label">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MetricsBar;
