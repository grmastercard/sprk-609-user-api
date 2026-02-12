import { Router } from 'express';

const router = Router();

const startTime = Date.now();

router.get('/health', (_req, res) => {
  const uptime = Math.floor((Date.now() - startTime) / 1000);

  res.status(200).json({
    status: 'ok',
    uptime,
    timestamp: new Date().toISOString(),
  });
});

export default router;
