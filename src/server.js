import app from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';


const startServer = async () => {
    // Connect to Database
    await connectDB();

    // Start the server
    app.listen(env.port, () => {
        console.log(`Server is running on port ${env.port} in ${env.nodeEnv} mode`);
    });
}       

startServer();