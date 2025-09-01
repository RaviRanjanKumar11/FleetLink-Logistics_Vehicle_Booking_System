import 'dotenv/config';
import app from './src/app.js';
import { connectDB } from './src/config/db.js';

const PORT = process.env.PORT || 4000;

(async () => {
  await connectDB(process.env.MONGODB_URI || 'mongodb://localhost:27017/fleetlink');
  app.listen(PORT, () => console.log(`API running on :${PORT}`));
})();
