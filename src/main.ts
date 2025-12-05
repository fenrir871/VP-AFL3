import express from 'express';
import { PORT } from "./utils/env-utils"
import { publicrouter } from './routes/public-api';
import { errorMiddleware } from './middleware/error-middleware';
const app = express();
app.use(express.json());
app.use("/api", publicrouter);

app.use(errorMiddleware);

app.listen(PORT || 3000, () => {
    console.log(`Connected ${PORT}`);
}
);

