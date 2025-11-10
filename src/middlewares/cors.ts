import cors from 'cors';

const corsMiddleware = cors({
    origin: ["http://localhost:5432", "kilau.ai"],
    credentials: true,
})