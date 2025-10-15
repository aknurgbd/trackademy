import React, { useState, useEffect } from 'react';


interface DashboardData {
  id: number;
  title: string;
  value: string;
}

const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Example API call - replace with your actual endpoint
        // const result = await ApiService.getData();
        // setData(result);
        
        // Mock data for demonstration
        setTimeout(() => {
          setData([
            { id: 1, title: 'Total Users', value: '1,234' },
            { id: 2, title: 'Active Sessions', value: '567' },
            { id: 3, title: 'API Calls Today', value: '8,901' },
            { id: 4, title: 'Success Rate', value: '99.5%' }
          ]);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch dashboard data');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="loading">Loading dashboard data...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="page">
      <h2>Dashboard</h2>
      <p>This page demonstrates how to consume API data from your ASP.NET Core backend.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
        {data.map((item) => (
          <div key={item.id} className="card">
            <h3>{item.title}</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2196f3' }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>API Integration Ready</h3>
        <p>
          This component shows how to integrate with your ASP.NET Core Web API:
        </p>
        <ul>
          <li>State management with React hooks</li>
          <li>Loading states and error handling</li>
          <li>TypeScript interfaces for type safety</li>
          <li>Service layer for API calls</li>
        </ul>
        <p>
          Replace the mock data with actual API calls to your backend endpoints.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;