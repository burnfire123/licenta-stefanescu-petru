import express from 'express';
import dotenv from 'dotenv';
import createRoutes from './routes';

dotenv.config();

async function main(){
    const app = express();
    const port = process.env.PORT || 3000;
    createRoutes(app);
    app.listen(port, () => {
            console.log(`Server listening on port ${port}`);
        }
    );
}
main();