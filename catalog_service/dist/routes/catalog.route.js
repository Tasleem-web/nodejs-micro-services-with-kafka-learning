"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
// endpoinst
router.get('/', (req, res, next) => {
    res.send('Catalog route is working!');
});
router.post("/product", (req, res, next) => {
    return res.status(200).json({ msg: "Product created successfully" });
});
exports.default = router;
//# sourceMappingURL=catalog.route.js.map