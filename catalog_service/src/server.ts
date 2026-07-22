
import expressApp from './expressApp';

const PORT = process.env.PORT || 3000;

export const StartServer = async () => {

  expressApp.listen(PORT, () => {
    console.log(`Listening to: http://localhost:${PORT}`);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1); // Exit the process with a failure code
  });

  process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1); // Exit the process with a failure code
  });
}

StartServer().then(() => {
  console.log('Server started successfully');
});