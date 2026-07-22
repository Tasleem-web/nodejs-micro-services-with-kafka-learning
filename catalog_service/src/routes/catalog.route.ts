import express, { NextFunction, Request, Response } from 'express';

const router = express.Router();

// endpoinst

router.get('/', (req: Request, res: Response, next: NextFunction) => {
  res.send('Catalog route is working!');
});

router.post("/product", (req: Request, res: Response, next: NextFunction) => {
  return res.status(200).json({ msg: "Product created successfully" });
});

export default router;