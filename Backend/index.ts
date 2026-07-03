import express, {Request, Response} from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import {connectDB} from './utils/db.ts';
import helmet from 'helmet';
import morgan from 'morgan';


dotenv.config();

const app = express();
app.use(helmet());
app.use(morgan('combined'));
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.send('Hi from the backend!');
});

app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});