export type Item = { src: string; title: string; text?: string; video?: string; link?: string }
const many = (n: number, f: (i: number) => Item) => Array.from({ length: n }, (_, i) => f(i + 1))
export const email = 'bhavsarkhushi08@gmail.com'
export const sections = [
 { id: 'graphics', name: 'Graphic design', room: 'The magazine rack', tool: 'Adobe Illustrator', text: 'Developed illustrations for Girl Genius, transforming STEAM concepts into a cohesive visual language through icons.',
   items: ['Breaking Down Barriers', 'The First Connection in Writing', 'Interdisciplinary STEM'].map((title, i) => ({ src: `graphic-design/page-${i+1}.jpg`, title }) as Item) },
 { id: 'content', name: 'Content creation', room: 'The social studio', tool: 'Figma', text: 'Designed informative posts to raise social media engagement for non-profit club, Marketyze.',
   items: ['GSMC Vlog Challenge', 'Get the Inside Scoop', 'Youth Leadership Workshop', 'Workshop details'].map((title, i) => ({ src: `content-creation/post-${i+1}.jpg`, title }) as Item) },
 { id: 'video', name: 'Video editing', room: 'The screening room', tool: 'Adobe Premiere Pro', text: 'Edited and refined podcast episodes for Tech Under Twenty, enhancing audio quality and producing content that surpassed 1K views.',
   items: ['Marketing Interview with Ami Shah', 'Girls Talk Under Twenty', 'What is Girls Talk Under Twenty?'].map((title, i) => ({ src: `video-editing/thumb-${i+1}.jpg`, title, video: '', link: '' }) as Item) },
 { id: 'digital', name: 'Digital art', room: 'The illustration studio', tool: 'Procreate', text: '@madeby._.kb, my self-managed Instagram art page where I create, curate, and share original digital artwork.',
   items: many(10, i => ({ src: `digital-art/art-${i}.jpg`, title: `Digital illustration ${i}` })) },
 { id: 'mockups', name: 'Merchandise', room: 'The mockup lab', tool: 'Canva', text: 'Merchandise mockups featuring my original artwork across tote bags, mugs, and summer hats.',
   items: many(10, i => ({ src: `merchandise/artwork/art-${i}.jpg`, title: `Artwork ${i}` })) },
 { id: 'traditional', name: 'Traditional art', room: 'The art gallery', tool: 'Acrylic and graphite', text: 'Acrylic paintings and a graphite pencil drawing.',
   items: ['Acrylic painting of a mountain sunset and wildflower field', 'Acrylic landscape painting of swans on a river surrounded by mountains', 'Acrylic painting of sunflowers beneath a cloudy sky', 'Graphite pencil drawing of a peacock'].map((title, i) => ({ src: `traditional-art/painting-${i+1}.jpg`, title }) as Item) },
 { id: 'branding', name: 'Branding', room: 'The design desk', tool: 'Canva', text: 'Branding and editorial design, including logo concepts for Skills Ontario and a magazine cover exploring the connection between music and learning.',
   items: [{ src: 'branding/logo-round.jpg', title: 'Skills Ontario concept, roundel' }, { src: 'branding/logo-shield.jpg', title: 'Skills Ontario concept, shield' }, { src: 'branding/wired-cover.jpg', title: 'WIRED-inspired cover: music and learning' }] as Item[] },
]
