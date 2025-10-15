# Trackademy React App

A React application built with TypeScript that consumes ASP.NET Core Web API endpoints.

## Features

- **React 18** with TypeScript for type safety
- **React Router** for client-side routing
- **Modern CSS** styling with responsive design
- **API Service Layer** ready for ASP.NET Core Web API integration
- **Error Handling** for API calls
- **Loading States** for better user experience

## Project Structure

```
src/
├── components/        # Reusable React components
│   └── Header.tsx     # Navigation header
├── pages/             # Page components
│   ├── Home.tsx       # Welcome page
│   └── Dashboard.tsx  # Example dashboard with API integration
├── services/          # API service layer
│   └── ApiService.ts  # HTTP client for API calls
├── App.tsx           # Main application component
├── App.css           # Application styles
├── index.tsx         # Application entry point
└── index.css         # Global styles
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

Builds the app for production to the `build` folder.

## API Integration

### Configuration

Update the API base URL in `src/services/ApiService.ts`:

```typescript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://localhost:5001/api';
```

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=https://your-api-url.com/api
```

### Using the API Service

```typescript
import { ApiService } from '../services/ApiService';

// GET request
const data = await ApiService.getData();

// POST request
const newItem = await ApiService.createItem({ name: 'Example' });

// PUT request
const updatedItem = await ApiService.updateItem('123', { name: 'Updated' });

// DELETE request
await ApiService.deleteItem('123');
```

## ASP.NET Core Integration

This React app is designed to work with ASP.NET Core Web API. Here's how to set up CORS in your ASP.NET Core application:

### Program.cs (ASP.NET Core 6+)

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:3000")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

// After building the app
app.UseCors("ReactApp");
```

### Example API Controller

```csharp
[ApiController]
[Route("api/[controller]")]
public class DataController : ControllerBase
{
    [HttpGet]
    public IActionResult GetData()
    {
        return Ok(new { message = "Hello from ASP.NET Core!" });
    }
}
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - **Note: this is a one-way operation!**

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.