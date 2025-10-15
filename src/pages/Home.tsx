import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="page">
      <h2>Welcome to Trackademy</h2>
      <div className="card">
        <h3>Getting Started</h3>
        <p>
          This is a React application built with TypeScript that is ready to consume 
          ASP.NET Core Web API endpoints. The application includes:
        </p>
        <ul>
          <li>React 18 with TypeScript</li>
          <li>React Router for navigation</li>
          <li>Modern CSS styling</li>
          <li>Ready for API integration</li>
        </ul>
      </div>
      <div className="card">
        <h3>Next Steps</h3>
        <p>
          To integrate with your ASP.NET Core Web API:
        </p>
        <ol>
          <li>Create API service files in the <code>src/services</code> directory</li>
          <li>Add your API endpoints configuration</li>
          <li>Implement error handling for API calls</li>
          <li>Create components that consume the API data</li>
        </ol>
      </div>
    </div>
  );
};

export default Home;