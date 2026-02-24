import { Router } from 'express';
import multer from 'multer';
import { voiceController } from '../controllers/voice.controller';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/voice', upload.single('audio'), voiceController);

export default router;
