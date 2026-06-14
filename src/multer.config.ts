import { diskStorage } from 'multer';
import { extname } from 'path';

export const multerConfig = {
  storage: diskStorage({ // Configura el almacenamiento en disco
    filename: (req, file, callback) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      callback(null, uniqueSuffix + extname(file.originalname));
    },
    destination: './uploads/portadas',
  }),
  fileFilter: (req, file, callback) => {
    if (!file.mimetype.match(/\/(jpg|jpeg|png|webp)$/)) { // Verifica que el archivo sea una imagen (jpg, jpeg, png o webp)
      callback(new Error('Only image files are allowed'), false);
      return; // Rechaza el archivo si no es una imagen
    }
    callback(null, true); // Acepta el archivo si es una imagen
  }
};