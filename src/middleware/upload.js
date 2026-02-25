import multer from 'multer'
import path from 'path'
import fs from 'fs'

const uploadDir = 'uploads'
try {
  fs.mkdirSync(uploadDir, { recursive: true })
} catch {}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir) 
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname
    cb(null, uniqueName)
  }
})

export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 
  },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png/
    const ext = allowed.test(path.extname(file.originalname).toLowerCase())
    const mime = allowed.test(file.mimetype)

    if (ext && mime) {
      cb(null, true)
    } else {
      cb(new Error('Solo se permiten imágenes JPEG, JPG o PNG'))
    }
  }
})
