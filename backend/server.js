import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';
import employeeRoutes from './routes/employeeRoutes.js';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import logger from './middleware/logger.js';
import cors from 'cors';



dotenv.config();

const app = express();




const PORT = process.env.PORT || 8089;



app.use(logger);
app.use(helmet({
    crossOriginResourcePolicy:{
        policy: 'cross-origin'
    }
}));
app.use(cors());
app.use(express.json());

app.use('/uploads',express.static('uploads'));


const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit:10,
    message:{message:'Too many requests. Please try again later.'}
})


app.use('/api/v1/user/signup', authLimiter);
app.use('/api/v1/user/login', authLimiter);
app.use('/api/v1/user', userRoutes);
app.use('/api/v1/emp', employeeRoutes);

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Server is running'
    });
});

app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            message: 'Invalid JSON request body'
        });
    }

    console.error('Request error:', err.message);

    return res.status(err.status === 400 ? 400 : 500).json({
        message: err.status === 400 ? 'Bad request' : 'Internal server error'
    });
});



mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    });

  
