export const languages = ['ja', 'en', 'zh'] as const
export type Lang = (typeof languages)[number]
export const localize = (lang: Lang) => (ja: string, en: string, zh: string) => ({ ja, en, zh })[lang]
export const url = (lang: Lang, path = '') =>
  (lang === 'ja' ? '/' : '/' + lang + '/') + (path ? path + '/' : '')
export const email = 'eliora-studio@outlook.com'
export type Status = 'consult' | 'soon' | 'hidden'
type Plan = { name: string; content: string; price: number; from?: boolean; status: Status }
type Experience = {
  slug: string
  name: string
  title: string
  copy: string
  scenes: string
  image: string
  alt: string
  plans: string[]
  film?: { mp4: string; webm?: string; captions: string; poster: string }
}
export function catalog(lang: Lang) {
  const t = localize(lang)
  const plans: Record<string, Plan> = {
    portrait: {
      name: 'Dream Portrait',
      content: t('厳選画像5枚', '5 selected portraits', '精选肖像 5 张'),
      price: 4980,
      status: 'consult',
    },
    travel: {
      name: 'Dream Travel',
      content: t('3ロケーション・画像15枚', '15 images across 3 locations', '3 个地点，15 张图片'),
      price: 9800,
      status: 'consult',
    },
    wedding: {
      name: 'Dream Wedding',
      content: t('婚礼衣装・画像20枚', '20 wedding images in bridal attire', '婚礼服饰，20 张图片'),
      price: 19800,
      status: 'consult',
    },
    honeymoon: {
      name: 'Dream Honeymoon',
      content: t('複数の旅行先・画像30枚', '30 images across multiple destinations', '多个目的地，30 张图片'),
      price: 29800,
      status: 'consult',
    },
    cinema: {
      name: 'Personal Cinema',
      content: t('15〜30秒の映像', '15–30 second film', '15 至 30 秒短片'),
      price: 39800,
      status: 'consult',
    },
    weddingFilm: {
      name: 'Luxury Wedding Cinema',
      content: t(
        '画像・60〜90秒の映像・音楽',
        'Stills, music and a 60–90 second film',
        '图片、音乐及 60 至 90 秒影片',
      ),
      price: 79800,
      status: 'soon',
    },
    bespoke: {
      name: 'Bespoke Life Experience',
      content: t('完全オーダーメイド作品', 'A fully bespoke commission', '全定制作品'),
      price: 150000,
      from: true,
      status: 'consult',
    },
  }
  const items: Experience[] = [
    {
      slug: 'dream-wedding',
      name: 'Dream Wedding',
      image: 'wedding',
      plans: ['wedding', 'weddingFilm'],
      title: t('ふたりのための婚礼写真', 'A wedding in the place you love', '属于两人的婚礼'),
      alt: t('パリの橋を歩く新郎新婦', 'Newlyweds on a bridge in Paris', '漫步巴黎桥上的新人'),
      copy: t(
        'パリの朝、石畳を歩くふたり。コモ湖の夕暮れ、風をはらむベール。ドレスのシルエットから光の向きまで、おふたりが思い描く式の一日を写真に仕立てます。',
        'Walk the streets of Paris at first light, or feel the evening breeze lift your veil beside Lake Como. Choose the setting and the cut of your gown, and we’ll shape the light around you.',
        '巴黎清晨的石板路，科莫湖畔被晚风吹起的头纱。从婚纱的轮廓到光线的方向，为两人描绘心中的婚礼。',
      ),
      scenes:
        'Paris · Lake Como · Venice · Santorini · Kyoto · Swiss Alps · European Castles · Private Islands',
    },
    {
      slug: 'dream-honeymoon',
      name: 'Dream Honeymoon',
      image: 'honeymoon',
      plans: ['honeymoon'],
      title: t('ふたりで旅する物語', 'A journey for two', '两个人的蜜月'),
      alt: t(
        '夕日のモルディブの桟橋を歩くふたり',
        'A couple walking along a Maldivian jetty at sunset',
        '夕阳下走在马尔代夫栈桥上的两人',
      ),
      copy: t(
        '素足で渡る水上ヴィラの桟橋。丘の上で待つトスカーナの朝食。行きたかった場所をいくつか選んで、ひと続きの旅のアルバムを作りましょう。',
        'Bare feet on a wooden jetty, then breakfast on a Tuscan hillside. Choose a few places you’ve always wanted to visit and we’ll bring them together in one travel album.',
        '从水上别墅的栈桥到托斯卡纳山丘上的早餐，选出向往的目的地，串成一本旅行相册。',
      ),
      scenes: 'Maldives · Bora Bora · Amalfi Coast · Tuscany · Switzerland · Seychelles · Mediterranean',
    },
    {
      slug: 'luxury-portrait',
      name: 'Luxury Portrait',
      image: 'portrait',
      plans: ['portrait'],
      title: t('あなたらしさを纏う一枚', 'A portrait in your own style', '专属时尚肖像'),
      alt: t(
        '真珠のイヤリングと金刺繍のドレスの女性',
        'A woman wearing pearl earrings and gold embroidery',
        '佩戴珍珠耳环、身着金色刺绣礼服的女性',
      ),
      copy: t(
        'いつもの横顔に、真珠の光をひとすじ。残したい表情や好きな色を伺い、メイク、ジュエリー、背景の質感を一緒に選びます。',
        'A glint of pearl against your cheek. Start with the expression you love and a favourite colour, then choose makeup, jewellery and textures together.',
        '珍珠的微光映在脸颊。以你喜欢的神情和色彩为起点，一起选择妆容、珠宝和背景质感。',
      ),
      scenes: 'Haute Couture · Fine Jewellery · Editorial',
    },
    {
      slug: 'personal-cinema',
      name: 'Personal Cinema',
      image: 'cinema',
      plans: ['cinema'],
      title: t('あなたが主演する短編映画', 'A short film starring you', '你主演的微电影'),
      alt: t(
        '劇場の光が照らす黒いドレスの女性',
        'A beam of theatre light touches a woman in black',
        '剧院灯光下的黑裙女子',
      ),
      copy: t(
        '客席の明かりが消え、振り返る瞬間に音楽が始まる。心に残したい一瞬から、視線、カメラの動き、音を組み立てる短編です。',
        'The house lights fade. As you turn, the music starts. Tell us the moment you want to hold on to and we’ll build the camera movement and sound around it.',
        '剧场暗下来，回眸的瞬间音乐响起。围绕你想留住的片刻，设计目光、镜头和声音。',
      ),
      scenes: 'Classic Noir · Romance · Fantasy',
    },
    {
      slug: 'dream-travel',
      name: 'Dream Travel',
      image: 'travel',
      plans: ['travel'],
      title: t('いつか行きたい景色の中へ', 'Places on your wish list', '走进向往的风景'),
      alt: t(
        '雪のアルプスで白いコートを纏う女性',
        'A traveller in white against the snowy Alps',
        '阿尔卑斯雪山前的白衣旅人',
      ),
      copy: t(
        '雪の稜線を背に、白いコートで立つ。訪れたい街や自然を選び、季節や時間帯に合わせた装いで一冊の旅の記録を描きます。',
        'Stand against a snowy ridge in a white coat. Pick the cities and landscapes, then match the wardrobe to the season and the hour.',
        '身着白色大衣，背靠雪山。选择心仪的城市与自然风光，搭配季节和时刻设计服装。',
      ),
      scenes: 'Swiss Alps · Italy · Egypt',
    },
    {
      slug: 'cultural-wedding',
      name: 'Cultural Wedding',
      image: 'cultural',
      plans: [],
      title: t('大切な伝統を、ふたりの姿に', 'A celebration of heritage', '传承婚礼之美'),
      alt: t(
        '桜と朱色の番傘の下に立つ和装のふたり',
        'A couple in wedding kimono beneath a red parasol',
        '樱花和红伞下的和服新人',
      ),
      copy: t(
        '桜の下の白無垢、家族が受け継いできた色や文様。大切にしたい地域のしきたりを伺い、衣装や所作、建築に映します。',
        'A white wedding kimono under cherry blossom, or a pattern passed through your family. Share the customs you want reflected in the clothing, gestures and architecture.',
        '从樱花下的白无垢到家族代代相传的纹样，把珍视的习俗融入服装、姿态与建筑。',
      ),
      scenes: 'Kyoto · Traditional Attire · Family Rituals',
    },
    {
      slug: 'life-anniversary',
      name: 'Life Anniversary',
      image: 'anniversary',
      plans: [],
      title: t('人生の節目に贈る写真', 'A gift for a milestone', '岁月的纪念'),
      alt: t(
        '木漏れ日の中で踊るシニアのカップル',
        'An older couple dancing in a sunlit garden',
        '花园树影下跳舞的年长伴侣',
      ),
      copy: t(
        '成人の日、還暦、ふたりの金婚式。思い出の庭や好きな花を添え、贈る相手との時間がよみがえる一枚に。',
        'Mark a birthday, coming of age or golden anniversary. A familiar garden or a favourite flower can bring a lifetime of memories into the frame.',
        '成人礼、生日或金婚纪念，用熟悉的庭院或喜爱的花朵唤起共同的记忆。',
      ),
      scenes: 'Coming of Age · Birthday · Anniversary',
    },
    {
      slug: 'beyond-reality',
      name: 'Beyond Reality',
      image: 'beyond',
      plans: [],
      title: t('想像の世界で過ごすひととき', 'A world of your imagining', '步入想象的世界'),
      alt: t(
        '宇宙船の大きな窓から地球を望む女性',
        'A woman looking at Earth from an orbital salon',
        '从飞船舷窗眺望地球的女性',
      ),
      copy: t(
        '宇宙船の窓いっぱいに広がる地球。百年後の都市や、物語で読んだ宮殿。自由な想像から、そこで過ごすあなたの一場面を描きます。',
        'Earth fills a spaceship window. A city glows a century from now. Tell us where your imagination takes you and what you might be doing there.',
        '地球映满飞船的舷窗，百年后的城市亮起灯火。告诉我们想象中的世界，以及你在那里的故事。',
      ),
      scenes: 'Orbit · Future Cities · Historical Fantasy',
    },
    {
      slug: 'bespoke-experience',
      name: 'Bespoke Experience',
      image: 'lake-como',
      plans: ['bespoke'],
      title: t('物語からつくる特別な一作', 'An original story, made to order', '从故事开始的私人定制'),
      alt: t(
        'コモ湖の夕暮れに額を寄せる新郎新婦',
        'Newlyweds at sunset on Lake Como',
        '科莫湖畔暮色中的新人',
      ),
      copy: t(
        'たとえば、初めて出会った場所から始まる婚礼映画。大切な人や伝えたい言葉を出発点に、場面数、衣装、音楽、作品の形式からご相談いただけます。',
        'A wedding film might open where you first met. Start with a person or a few words, and we can discuss scenes, wardrobe, music and format.',
        '婚礼电影可以从初遇的地点开始。以重要的人或一句话为起点，共同探讨场景、服饰、音乐和形式。',
      ),
      scenes: 'Art Direction · Photography · Cinema',
    },
  ]
  return { items, plans: Object.fromEntries(Object.entries(plans).filter(([, p]) => p.status !== 'hidden')) }
}
export const priceText = (p: Plan, lang: Lang) =>
  (p.from && lang === 'en' ? 'From ' : '') +
  '¥' +
  p.price.toLocaleString('en-US') +
  (p.from && lang !== 'en' ? (lang === 'ja' ? '〜' : ' 起') : '')
export const sections = [
  '',
  'experiences',
  'gallery',
  'pricing',
  'how-it-works',
  'about',
  'faq',
  'contact',
  'privacy',
  'terms',
  'ai-disclosure',
]
export const paths = [...sections, ...catalog('ja').items.map((i) => 'experiences/' + i.slug)]
