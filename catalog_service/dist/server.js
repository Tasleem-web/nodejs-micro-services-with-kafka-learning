"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StartServer = void 0;
const expressApp_1 = __importDefault(require("./expressApp"));
const PORT = process.env.PORT || 3000;
const StartServer = async () => {
    expressApp_1.default.listen(PORT, () => {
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
};
exports.StartServer = StartServer;
(0, exports.StartServer)().then(() => {
    console.log('Server started successfully');
});
//# sourceMappingURL=server.js.map