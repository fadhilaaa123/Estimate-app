// 10 Template jenis tugas untuk mahasiswa desain dengan harga realistis (100k-200k)

export type TemplateType = 
  | 'maket-gedung'
  | 'poster'
  | 'packaging'
  | 'fotografi-produk'
  | 'video-dokumenter'
  | 'ui-ux-design'
  | 'ilustrasi'
  | 'brand-identity'
  | 'desain-web'
  | 'animasi-2d'

export interface Template {
  type: TemplateType
  name: string
  description: string
  budget: number
  defaultItems: {
    name: string
    category: string
    quantity: number
    unitPrice: number
  }[]
}

export const templates: Record<TemplateType, Template> = {
  'maket-gedung': {
    type: 'maket-gedung',
    name: 'Maket Gedung/Arsitektur',
    description: 'Tugas membuat maket bangunan atau proyek arsitektur',
    budget: 150000,
    defaultItems: [
      { name: 'Kardus/Foam board', category: 'Material', quantity: 5, unitPrice: 15000 },
      { name: 'Lem/Double tape', category: 'Perekat', quantity: 2, unitPrice: 20000 },
      { name: 'Cat dan kuas', category: 'Finishing', quantity: 1, unitPrice: 30000 },
      { name: 'Kertas dan aksesori', category: 'Dekorasi', quantity: 1, unitPrice: 40000 },
      { name: 'Pencahayaan/LED', category: 'Elektronik', quantity: 1, unitPrice: 45000 },
    ],
  },
  'poster': {
    type: 'poster',
    name: 'Desain Poster',
    description: 'Tugas mendesain dan print poster untuk kampanye atau acara',
    budget: 120000,
    defaultItems: [
      { name: 'Print/Cetak poster', category: 'Produksi', quantity: 10, unitPrice: 20000 },
      { name: 'Finishing (laminating/coating)', category: 'Finishing', quantity: 10, unitPrice: 8000 },
      { name: 'Software/font premium', category: 'Tools', quantity: 1, unitPrice: 30000 },
      { name: 'Stock photo/ilustrasi', category: 'Asset', quantity: 1, unitPrice: 50000 },
      { name: 'Bahan presentasi', category: 'Presentasi', quantity: 1, unitPrice: 12000 },
    ],
  },
  'packaging': {
    type: 'packaging',
    name: 'Desain Packaging',
    description: 'Tugas mendesain packaging produk (box, label, dll)',
    budget: 180000,
    defaultItems: [
      { name: 'Box/kemasan kosong', category: 'Material', quantity: 5, unitPrice: 20000 },
      { name: 'Print label/stiker', category: 'Cetak', quantity: 50, unitPrice: 3000 },
      { name: 'Material padding', category: 'Material', quantity: 1, unitPrice: 25000 },
      { name: 'Finishing (emboss/hot stamp)', category: 'Finishing', quantity: 5, unitPrice: 30000 },
      { name: 'Fotografi produk', category: 'Dokumentasi', quantity: 1, unitPrice: 40000 },
    ],
  },
  'fotografi-produk': {
    type: 'fotografi-produk',
    name: 'Fotografi Produk',
    description: 'Tugas pemotretan produk untuk katalog atau media sosial',
    budget: 140000,
    defaultItems: [
      { name: 'Backdrop/background', category: 'Equipment', quantity: 1, unitPrice: 35000 },
      { name: 'Lighting kit/softbox', category: 'Equipment', quantity: 1, unitPrice: 50000 },
      { name: 'Props dan dekorasi', category: 'Material', quantity: 1, unitPrice: 30000 },
      { name: 'Software editing (Adobe)', category: 'Tools', quantity: 1, unitPrice: 20000 },
      { name: 'Output cetak/digital', category: 'Output', quantity: 1, unitPrice: 5000 },
    ],
  },
  'video-dokumenter': {
    type: 'video-dokumenter',
    name: 'Video Dokumenter/Motion',
    description: 'Tugas membuat video dokumenter atau motion graphics',
    budget: 200000,
    defaultItems: [
      { name: 'Equipment rental (kamera)', category: 'Equipment', quantity: 3, unitPrice: 40000 },
      { name: 'Software Adobe Creative Cloud', category: 'Tools', quantity: 1, unitPrice: 50000 },
      { name: 'Music/Sound effect library', category: 'Asset', quantity: 1, unitPrice: 30000 },
      { name: 'Stock footage/video', category: 'Asset', quantity: 1, unitPrice: 25000 },
      { name: 'Output dan delivery', category: 'Output', quantity: 1, unitPrice: 15000 },
    ],
  },
  'ui-ux-design': {
    type: 'ui-ux-design',
    name: 'UI/UX Design (App/Web)',
    description: 'Tugas merancang interface dan user experience aplikasi atau website',
    budget: 160000,
    defaultItems: [
      { name: 'Software design (Figma/XD)', category: 'Tools', quantity: 1, unitPrice: 40000 },
      { name: 'Prototyping tools', category: 'Tools', quantity: 1, unitPrice: 25000 },
      { name: 'Font dan icon library', category: 'Asset', quantity: 1, unitPrice: 30000 },
      { name: 'User research/testing', category: 'Research', quantity: 1, unitPrice: 35000 },
      { name: 'Presentation deck', category: 'Output', quantity: 1, unitPrice: 10000 },
    ],
  },
  'ilustrasi': {
    type: 'ilustrasi',
    name: 'Ilustrasi Digital',
    description: 'Tugas membuat ilustrasi digital untuk berbagai keperluan',
    budget: 130000,
    defaultItems: [
      { name: 'Software design (Procreate/Photoshop)', category: 'Tools', quantity: 1, unitPrice: 45000 },
      { name: 'Graphics tablet', category: 'Equipment', quantity: 1, unitPrice: 35000 },
      { name: 'Brush pack dan preset', category: 'Asset', quantity: 1, unitPrice: 15000 },
      { name: 'Stock resource', category: 'Asset', quantity: 1, unitPrice: 20000 },
      { name: 'Output print/digital', category: 'Output', quantity: 1, unitPrice: 15000 },
    ],
  },
  'brand-identity': {
    type: 'brand-identity',
    name: 'Brand Identity/Logo',
    description: 'Tugas merancang identitas brand lengkap (logo, color, typography)',
    budget: 170000,
    defaultItems: [
      { name: 'Software Adobe Suite', category: 'Tools', quantity: 1, unitPrice: 50000 },
      { name: 'Brand research/konsultasi', category: 'Service', quantity: 1, unitPrice: 40000 },
      { name: 'Icon dan ilustrasi set', category: 'Asset', quantity: 1, unitPrice: 30000 },
      { name: 'Font premium', category: 'Asset', quantity: 1, unitPrice: 20000 },
      { name: 'Brand guideline output', category: 'Output', quantity: 1, unitPrice: 30000 },
    ],
  },
  'desain-web': {
    type: 'desain-web',
    name: 'Desain Website',
    description: 'Tugas merancang dan mengembangkan website',
    budget: 190000,
    defaultItems: [
      { name: 'Domain dan hosting', category: 'Infrastructure', quantity: 1, unitPrice: 50000 },
      { name: 'Software development (VS Code, etc)', category: 'Tools', quantity: 1, unitPrice: 30000 },
      { name: 'Design software (Figma)', category: 'Tools', quantity: 1, unitPrice: 25000 },
      { name: 'Library dan framework', category: 'Asset', quantity: 1, unitPrice: 35000 },
      { name: 'Testing dan deployment', category: 'Service', quantity: 1, unitPrice: 50000 },
    ],
  },
  'animasi-2d': {
    type: 'animasi-2d',
    name: 'Animasi 2D/Motion Graphics',
    description: 'Tugas membuat animasi 2D atau motion graphics untuk video/presentasi',
    budget: 150000,
    defaultItems: [
      { name: 'Software animasi (After Effects)', category: 'Tools', quantity: 1, unitPrice: 60000 },
      { name: 'Stock footage/video', category: 'Asset', quantity: 1, unitPrice: 30000 },
      { name: 'Music dan sound effect', category: 'Asset', quantity: 1, unitPrice: 25000 },
      { name: 'Plugin dan preset', category: 'Tools', quantity: 1, unitPrice: 20000 },
      { name: 'Output video final', category: 'Output', quantity: 1, unitPrice: 15000 },
    ],
  },
}

export const templateList = Object.values(templates)
