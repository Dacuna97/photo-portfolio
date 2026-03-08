import type { Locale } from './config';

const ui = {
  en: {
    layout: {
      navGallery: 'Gallery',
      navPhotobooks: 'Photobooks',
      navInstagram: 'Instagram',
      followInstagram: 'Follow on Instagram',
      languageLabel: 'Language'
    },
    home: {
      titleSuffix: 'Portfolio',
      description:
        'Documentary and portrait photography portfolio with selected projects and photobooks.',
      heroTag: 'Portfolio',
      galleryButton: 'Gallery',
      photobooksTag: 'Photobooks',
      published: 'Published',
      incoming: 'Incoming',
      viewAllPhotobooks: 'View all photobooks',
      categories: 'Categories',
      work: 'Work',
      all: 'All'
    },
    gallery: {
      titleSuffix: 'Gallery',
      description:
        'Selected photography work including documentary, portrait, and landscape series.',
      tag: 'Gallery',
      heading: 'Work'
    },
    books: {
      titleSuffix: 'Photobooks',
      description: 'Published and upcoming photobook projects.',
      tag: 'Books',
      heading: 'Photobooks',
      published: 'Published',
      incoming: 'Incoming',
      viewDetails: 'View details'
    },
    bookDetail: {
      sectionTag: 'Photobook',
      published: 'Published',
      upcoming: 'Upcoming',
      descriptionSuffix: 'photobook details and order contact.',
      orderTag: 'Order',
      orderHeading: 'Buy this photobook',
      orderDescription:
        'Fill in your details and the site will send your request directly to Diego.',
      orderName: 'Name',
      orderEmail: 'Email',
      orderPhone: 'Phone number (optional)',
      orderButton: 'Send purchase request',
      orderMailHint: 'Diego will receive the request together with your contact details.',
      orderSending: 'Sending request...',
      orderSuccess: 'Request sent. Diego can now contact you directly.',
      orderError: 'Could not send the request right now. Please try again.',
      contactInstagram: 'Contact on Instagram',
      backToBooks: 'Back to books',
      officialBookLink: 'Official book link',
      previewHeading: 'Book preview',
      askAvailability: 'Ask availability',
      emptyPreview:
        'Add preview photos of the book using gallery (local images) or galleryCloudinaryPublicIds (Cloudinary IDs), and they will appear here automatically.'
    },
    upload: {
      titleSuffix: 'Upload',
      description: 'Protected upload page for portfolio assets.',
      tag: 'Private',
      heading: 'Upload',
      intro:
        'Use Cloudinary uploads and copy the generated public ID into your content markdown.',
      missingEnv:
        'Missing env vars. Set PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, and UPLOAD_PASSWORD.',
      password: 'Password',
      enter: 'Enter',
      folder: 'Folder',
      logout: 'Logout',
      uploadSelectedFiles: 'Upload selected files',
      loginFailed: 'Login failed.',
      selectAtLeastOneFile: 'Select at least one file.',
      uploading: 'Uploading',
      couldNotSignUpload: 'Could not sign upload request.',
      uploadFailed: 'Upload failed.',
      useInMarkdown: 'Use in markdown',
      autoCreateEntry: 'Auto-create entry',
      done: 'Done.'
    }
  },
  es: {
    layout: {
      navGallery: 'Galeria',
      navPhotobooks: 'Fotolibros',
      navInstagram: 'Instagram',
      followInstagram: 'Seguir en Instagram',
      languageLabel: 'Idioma'
    },
    home: {
      titleSuffix: 'Portafolio',
      description:
        'Portafolio de fotografia documental y retrato con proyectos seleccionados y fotolibros.',
      heroTag: 'Portafolio',
      galleryButton: 'Galeria',
      photobooksTag: 'Fotolibros',
      published: 'Publicado',
      incoming: 'Proximo',
      viewAllPhotobooks: 'Ver todos los fotolibros',
      categories: 'Categorias',
      work: 'Trabajo',
      all: 'Todo'
    },
    gallery: {
      titleSuffix: 'Galeria',
      description:
        'Trabajo fotografico seleccionado, incluyendo documental, retrato y paisaje.',
      tag: 'Galeria',
      heading: 'Trabajo'
    },
    books: {
      titleSuffix: 'Fotolibros',
      description: 'Proyectos de fotolibros publicados y proximos.',
      tag: 'Libros',
      heading: 'Fotolibros',
      published: 'Publicado',
      incoming: 'Proximo',
      viewDetails: 'Ver detalle'
    },
    bookDetail: {
      sectionTag: 'Fotolibro',
      published: 'Publicado',
      upcoming: 'Proximo',
      descriptionSuffix: 'detalle del fotolibro y contacto para pedidos.',
      orderTag: 'Pedido',
      orderHeading: 'Comprar este fotolibro',
      orderDescription:
        'Completa tus datos y el sitio enviara tu solicitud directamente a Diego.',
      orderName: 'Nombre',
      orderEmail: 'Correo electronico',
      orderPhone: 'Telefono (opcional)',
      orderButton: 'Enviar solicitud de compra',
      orderMailHint: 'Diego recibira la solicitud junto con tus datos de contacto.',
      orderSending: 'Enviando solicitud...',
      orderSuccess: 'Solicitud enviada. Diego ya puede contactarte directamente.',
      orderError: 'No se pudo enviar la solicitud ahora mismo. Intentalo de nuevo.',
      contactInstagram: 'Contactar por Instagram',
      backToBooks: 'Volver a libros',
      officialBookLink: 'Enlace oficial del libro',
      previewHeading: 'Vista previa del libro',
      askAvailability: 'Consultar disponibilidad',
      emptyPreview:
        'Agrega fotos de vista previa del libro usando gallery (imagenes locales) o galleryCloudinaryPublicIds (IDs de Cloudinary), y apareceran aqui automaticamente.'
    },
    upload: {
      titleSuffix: 'Subir',
      description: 'Pagina protegida para subir recursos del portafolio.',
      tag: 'Privado',
      heading: 'Subir',
      intro:
        'Usa subidas de Cloudinary y copia el public ID generado en tu markdown de contenido.',
      missingEnv:
        'Faltan variables de entorno. Configura PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET y UPLOAD_PASSWORD.',
      password: 'Contrasena',
      enter: 'Entrar',
      folder: 'Carpeta',
      logout: 'Cerrar sesion',
      uploadSelectedFiles: 'Subir archivos seleccionados',
      loginFailed: 'Error de inicio de sesion.',
      selectAtLeastOneFile: 'Selecciona al menos un archivo.',
      uploading: 'Subiendo',
      couldNotSignUpload: 'No se pudo firmar la solicitud de subida.',
      uploadFailed: 'La subida fallo.',
      useInMarkdown: 'Usar en markdown',
      autoCreateEntry: 'Crear entrada automaticamente',
      done: 'Listo.'
    }
  }
} as const;

export function getUi(locale: Locale) {
  return ui[locale];
}
