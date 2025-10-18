export const PRODUCTOS = [
  {
    codigo: 'CMP001',
    categoria: 'Café Molido Premium',
    nombre: 'Colombia Huila Supremo (250g)',
    precio: 8500,
    descripcion: 'Café de altura con notas a chocolate y caramelo. Cuerpo medio-alto, acidez balanceada.',
    origen: { pais: 'Colombia', region: 'Huila', altitud: '1700-2000m', productor: 'Cooperativa Huila' }
  },
  {
    codigo: 'CMP002',
    categoria: 'Café Molido Premium',
    nombre: 'Etiopía Yirgacheffe (250g)',
    precio: 12000,
    descripcion: 'Café floral y afrutado con notas cítricas. Acidez brillante y cuerpo ligero.',
    origen: { pais: 'Etiopía', region: 'Yirgacheffe', altitud: '1800-2200m', productor: 'Cooperativa Yirga' }
  },
  {
    codigo: 'CG001',
    categoria: 'Café en Grano',
    nombre: 'Brasil Santos (500g)',
    precio: 9500,
    descripcion: 'Café clásico con notas a nuez y chocolate. Cuerpo medio, baja acidez.',
    origen: { pais: 'Brasil', region: 'Minas Gerais', altitud: '900-1200m', productor: 'Fazenda Santos' }
  },
  {
    codigo: 'CG002',
    categoria: 'Café en Grano',
    nombre: 'Guatemala Antigua (500g)',
    precio: 11500,
    descripcion: 'Café volcánico con notas especiadas y ahumadas. Cuerpo completo y acidez media.',
    origen: { pais: 'Guatemala', region: 'Antigua', altitud: '1400-1700m', productor: 'Fincas Antigua' }
  },
  {
    codigo: 'CV001',
    categoria: 'Café Verde',
    nombre: 'Perú Chanchamayo (1kg)',
    precio: 15000,
    descripcion: 'Café verde de comercio justo con perfil equilibrado.',
    origen: { pais: 'Perú', region: 'Chanchamayo', altitud: '1200-1600m', productor: 'Coop Chanchamayo' }
  },
  {
    codigo: 'CV002',
    categoria: 'Café Verde',
    nombre: 'Costa Rica Tarrazú (1kg)',
    precio: 18000,
    descripcion: 'Café verde de altura con notas dulces y cítricas.',
    origen: { pais: 'Costa Rica', region: 'Tarrazú', altitud: '1400-1700m', productor: 'Tarrazú Farms' }
  },
  {
    codigo: 'BE001',
    categoria: 'Blends Especiales',
    nombre: 'Blend Casa Aroma (250g)',
    precio: 7500,
    descripcion: 'Mezcla exclusiva de granos sudamericanos. Equilibrio perfecto entre dulzor y acidez.'
  },
  {
    codigo: 'BE002',
    categoria: 'Blends Especiales',
    nombre: 'Blend Espresso Italiano (250g)',
    precio: 8000,
    descripcion: 'Blend robusto con notas intensas y cremosas.'
  }
];

export const CATEGORIAS = [
  'Café Molido Premium','Café en Grano','Café Verde','Blends Especiales',
  'Café Descafeinado','Equipamiento Barista','Accesorios de Preparación','Experiencias y Cursos'
];