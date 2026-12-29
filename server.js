const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const UPLOAD_DIR = path.join(__dirname, 'uploads');
const DATA_FILE = path.join(__dirname, 'apps.json');

if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, UPLOAD_DIR),
  filename: (_, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_'))
});
const upload = multer({ storage });

const readApps = () => JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
const writeApps = (apps) => fs.writeFileSync(DATA_FILE, JSON.stringify(apps, null, 2));

app.get('/api/apps', (req, res) => {
  res.json(readApps());
});

app.post('/api/apps/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'File is required' });
  const apps = readApps();
  const entry = {
    id: String(Date.now()),
    name: req.body.name || req.file.originalname,
    version: req.body.version || '1.0.0',
    platform: req.body.platform || 'Android APK',
    description: req.body.description || '',
    filename: req.file.filename,
    originalName: req.file.originalname,
    downloads: 0,
    uploadedAt: new Date().toISOString()
  };
  apps.unshift(entry);
  writeApps(apps);
  res.status(201).json(entry);
});

app.get('/api/apps/:id/download', (req, res) => {
  const apps = readApps();
  const entry = apps.find(a => a.id === req.params.id);
  if (!entry) return res.status(404).json({ error: 'App not found' });
  entry.downloads = (entry.downloads || 0) + 1;
  writeApps(apps);
  res.download(path.join(UPLOAD_DIR, entry.filename), entry.originalName);
});

app.listen(PORT, () => console.log('VijayLP2 App Hub running on http://localhost:' + PORT));
