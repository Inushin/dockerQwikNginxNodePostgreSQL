import app from './app.js';

async function main() {
  try {
    const port = Number(process.env.PORT) || 3000;
    app.listen(port);
    console.log('Server is listening on port', port);
  } catch (error) {
    console.log('Unable to connect to database: ', error);
  }
}

main();

