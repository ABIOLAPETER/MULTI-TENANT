import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import authRoutes from './modules/auth/auth.routes.js';
import organizationRoutes from './modules/organizations/organization.routes.js';
import projectRoutes from './modules/projects/project.routes.js';
import taskRoutes from './modules/tasks/task.routes.js';
// import {protect} from './middlewares/auth.middlewares.js' 
const app = express();

// SECURITY
app.use(morgan('dev'));
app.use(helmet());
app.use(cors());
app.use(express.json());

// ROUTES
app.use('/organizations', organizationRoutes);
app.use('/auth', authRoutes)
app.use('/api', projectRoutes)
app.use('/api', taskRoutes)
// LOGGING (only in development)
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// HEALTH CHECK 
app.get('/health', (req, res) => {
    res.status(200).send('OK');
});


// app.get('/me', protect, (req, res) => {
//     res.json({
//         message: 'You are authenticated',
//         user: {
//             id: req.user._id,
//             email: req.user.email,
//             name: req.user.name
//         }
//     })
// })
export default app;