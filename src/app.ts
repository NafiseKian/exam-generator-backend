import express from 'express';
import cors from 'cors';
import 'reflect-metadata'; // Needed for typedi
import { createServer } from 'http'; // Import the http package
import { Container } from 'typedi';
import path from 'path'; // Needed for resolving paths
import fs from 'fs'; // File system module
import { Request, Response, NextFunction } from 'express';
import router from './routes/index';
import db from './models/connection';

const app = express();
const port = 9100;

// Middleware to parse JSON bodies
app.use(express.json());

// CORS Configuration
app.use(cors({
  origin: 'http://localhost:9101', 
  methods: ['GET', 'POST', 'PUT', 'DELETE'], 
  credentials: true 
}));

// Dynamic file-serving route
app.get('/data/:folder/:filename', (req: Request, res: Response) => {
  const { folder, filename } = req.params;
  const filePath = path.join('/data', folder, filename);

  // Check if the file exists
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      console.error(`File not found: ${filePath}`);
      return res.status(404).json({ error: 'File not found' });
    }

    // Send the file
    res.sendFile(filePath);
  });
});

// Use the router
app.use('/api', router);

// Error Handling Middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  res.status(status).json({ message });
});

(async () => {
  try {
    await db.sequelize.authenticate();
    await db.sequelize.sync({ force: false });
    console.log('Database connected and synchronized.');

    // Create the HTTP server
    const server = createServer(app);

    // Set the timeout (e.g., 2 minutes)
    server.setTimeout(120000); // 120,000 milliseconds = 2 minutes
    console.log("server time out is set");

    // Start listening
    server.listen(port, () => {
      console.log(`Server running on port: ${port}`);
      console.log(`Dynamic files served at: http://localhost:${port}/data/<folder>/<filename>`);
    });

  } catch (error) {
    console.error('Unable to start the server:', error);
  }
})();
