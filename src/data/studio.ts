import { prices, type Currency } from './pricing'
export const languages = ['ja', 'en', 'zh'] as const
export type Lang = (typeof languages)[number]
export const localize = (lang: Lang) => (ja: string, en: string, zh: string) => ({ ja, en, zh })[lang]
export const url = (lang: Lang, path = '') =>
  (lang === 'ja' ? '/' : '/' + lang + '/') + (path ? path + '/' : '')
export const email = 'eliora-studio@outlook.com'
export type Status = 'consult' | 'soon' | 'hidden' | 'direct'
export type Plan = {
  name: string
  content: string
  price: Record<Currency, number>
  from?: boolean
  status: Status
}
type Experience = {
  slug: string
  name: string
  label: string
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
      name: t('Dream Portrait', 'Dream Portrait', '梦幻肖像'),
      content: t('同じスタイルで表情違いの5枚', '5 expressions in one style', '同一风格，5 张不同表情的肖像'),
      price: prices.portrait,
      status: 'direct',
    },
    travel: {
      name: t('憧れの旅', 'Dream Travel', '梦想旅行'),
      content: t('3ロケーション・画像15枚', '15 images across 3 locations', '3 个地点，15 张图片'),
      price: prices.travel,
      status: 'soon',
    },
    wedding: {
      name: t('夢のウェディング', 'Dream Wedding', '梦幻婚礼'),
      content: t('婚礼衣装・画像20枚', '20 wedding images in bridal attire', '婚礼服饰，20 张图片'),
      price: prices.wedding,
      status: 'consult',
    },
    honeymoon: {
      name: t('夢のハネムーン', 'Dream Honeymoon', '梦幻蜜月'),
      content: t('複数の旅行先・画像30枚', '30 images across multiple destinations', '多个目的地，30 张图片'),
      price: prices.honeymoon,
      status: 'consult',
    },
    cinema: {
      name: t('あなただけの短編映画', 'Personal Cinema', '个人电影'),
      content: t('約60秒の映画・音楽・ポスター画像1枚', 'Approx. 60-second film, music and 1 poster image', '约60秒电影、配乐及1张海报'),
      price: prices.cinema,
      status: 'consult',
    },
    weddingFilm: {
      name: t('ウェディング映画', 'Luxury Wedding Cinema', '典藏婚礼电影'),
      content: t(
        '記念画像5枚・約120秒の映画・音楽',
        '5 keepsake stills, an approx. 120-second film and music',
        '5张纪念照、约120秒电影及配乐',
      ),
      price: prices.weddingFilm,
      status: 'consult',
    },
    bespoke: {
      name: t('オーダーメイド作品', 'Bespoke Life Experience', '人生故事定制'),
      content: t('完全オーダーメイド作品', 'A fully bespoke commission', '全定制作品'),
      price: prices.bespoke,
      from: true,
      status: 'consult',
    },
  }
  const items: Experience[] = [
    {
      slug: 'dream-wedding',
      name: 'Dream Wedding',
      label: t('夢のウェディング', 'Dream Wedding', '梦幻婚礼'),
      image: 'wedding',
      plans: ['wedding', 'weddingFilm'],
      title: t('ふたりのための婚礼写真', 'A wedding in the place you love', '属于两人的婚礼'),
      alt: t('パリの橋を歩く新郎新婦', 'Newlyweds on a bridge in Paris', '漫步巴黎桥上的新人'),
      copy: t(
        'パリの朝、石畳を歩くふたり。コモ湖の夕暮れ、風をはらむベール。ドレスのシルエットから光の向きまで、おふたりが思い描く式の一日を写真に仕立てます。',
        'Walk the streets of Paris at first light, or feel the evening breeze lift your veil beside Lake Como. Choose the setting and the cut of your gown, and we’ll shape the light around you.',
        '巴黎清晨的石板路，科莫湖畔被晚风吹起的头纱。从婚纱的轮廓到光线的方向，为两人描绘心中的婚礼。',
      ),
      scenes: t(
        'パリ・コモ湖・ベネチア・サントリーニ島・京都・スイスアルプス・欧州の古城・離島',
        'Paris · Lake Como · Venice · Santorini · Kyoto · Swiss Alps · European Castles · Private Islands',
        '巴黎 · 科莫湖 · 威尼斯 · 圣托里尼 · 京都 · 瑞士阿尔卑斯山 · 欧洲古堡 · 私人岛屿',
      ),
    },
    {
      slug: 'dream-honeymoon',
      name: 'Dream Honeymoon',
      label: t('夢のハネムーン', 'Dream Honeymoon', '梦幻蜜月'),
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
      scenes: t(
        'モルディブ・ボラボラ島・アマルフィ海岸・トスカーナ・スイス・セーシェル・地中海',
        'Maldives · Bora Bora · Amalfi Coast · Tuscany · Switzerland · Seychelles · Mediterranean',
        '马尔代夫 · 波拉波拉岛 · 阿马尔菲海岸 · 托斯卡纳 · 瑞士 · 塞舌尔 · 地中海',
      ),
    },
    {
      slug: 'luxury-portrait',
      name: 'Luxury Portrait',
      label: t('ラグジュアリーポートレート', 'Luxury Portrait', '高定肖像'),
      image: 'portrait',
      plans: ['portrait'],
      title: t('あなたらしさを纏う一枚', 'A portrait in your own style', '专属时尚肖像'),
      alt: t(
        '真珠のイヤリングと金刺繍のドレスの女性',
        'A woman wearing pearl earrings and gold embroidery',
        '佩戴珍珠耳环、身着金色刺绣礼服的女性',
      ),
      copy: t(
          '雪明かりに目を閉じる一瞬も、舞踏会の灯りに振り向く姿も。Dream Portraitでは、好きな作例をひとつ選び、あなたらしい表情を5枚の肖像に残せます。',
        'A glint of pearl against your cheek. Start with the expression you love and a favourite colour, then choose makeup, jewellery and textures together.',
        '珍珠的微光映在脸颊。以你喜欢的神情和色彩为起点，一起选择妆容、珠宝和背景质感。',
      ),
      scenes: t(
        'オートクチュール・ジュエリー・ファッション誌',
        'Haute Couture · Fine Jewellery · Editorial',
        '高级定制 · 高级珠宝 · 时尚大片',
      ),
    },
    {
      slug: 'personal-cinema',
      name: 'Personal Cinema',
      label: t('あなただけの短編映画', 'Personal Cinema', '个人电影'),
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
      scenes: t(
        'フィルム・ノワール／大人のロマンス／幻想の旅／思い出の一日',
        'Film noir · A love story · Fantasy adventure · A day to remember',
        '黑色电影 · 浪漫爱情 · 奇幻之旅 · 难忘的一天',
      ),
    },
    {
      slug: 'dream-travel',
      name: 'Dream Travel',
      label: t('憧れの旅', 'Dream Travel', '梦想旅行'),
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
      scenes: t(
        'スイスアルプス・イタリア・エジプト',
        'Swiss Alps · Italy · Egypt',
        '瑞士阿尔卑斯山 · 意大利 · 埃及',
      ),
    },
    {
      slug: 'cultural-wedding',
      name: 'Cultural Wedding',
      label: t('伝統の婚礼', 'Cultural Wedding', '传统婚礼'),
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
      scenes: t(
        '京都・伝統衣装・家族の儀式',
        'Kyoto · Traditional Attire · Family Rituals',
        '京都 · 传统服饰 · 家族仪式',
      ),
    },
    {
      slug: 'life-anniversary',
      name: 'Life Anniversary',
      label: t('人生の記念日', 'Life Anniversary', '人生纪念日'),
      image: 'anniversary',
      plans: [],
      title: t('人生の節目に贈る写真', 'A gift for a milestone', '岁月的纪念'),
      alt: t(
        '木漏れ日の中で踊るシニアのカップル',
        'An older couple dancing in a sunlit garden',
        '花园树影下跳舞的年长伴侣',
      ),
      copy: t(
        '親子三世代が集まる誕生日、成人の日、ふたりの金婚式。思い出の庭や好きな花を添え、贈る相手との時間がよみがえる一枚に。',
        'Bring three generations together for a birthday, a coming of age or a golden anniversary. A familiar garden or a favourite flower can bring a lifetime of memories into the frame.',
        '三代人相聚的生日、成人礼或金婚纪念，用熟悉的庭院或喜爱的花朵唤起共同的记忆。',
      ),
      scenes: t(
        '成人式・誕生日・結婚記念日',
        'Coming of Age · Birthday · Anniversary',
        '成人礼 · 生日 · 结婚纪念日',
      ),
    },
    {
      slug: 'beyond-reality',
      name: 'Beyond Reality',
      label: t('幻想の世界', 'Beyond Reality', '超现实之境'),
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
      scenes: t(
        '宇宙・未来都市・歴史ファンタジー',
        'Orbit · Future Cities · Historical Fantasy',
        '太空 · 未来之城 · 历史幻想',
      ),
    },
    {
      slug: 'bespoke-experience',
      name: 'Bespoke Experience',
      label: t('フルオーダーメイド', 'Bespoke Experience', '专属定制'),
      image: 'lake-como',
      plans: ['bespoke'],
      title: t('物語からつくる特別な一作', 'An original story, made to order', '从故事开始的私人定制'),
      alt: t(
        'コモ湖の夕暮れに額を寄せる新郎新婦',
        'Newlyweds at sunset on Lake Como',
        '科莫湖畔暮色中的新人',
      ),
      copy: t(
        '七つの体験すべてを、お一人でも、ご家族やおふたりでも。母娘で巡る思い出の街を短編にしたり、未来の自分を肖像画にしたり。場面、衣装、音楽から一緒に考えます。',
        'All seven experiences can be tailored for individuals, couples and families. Turn a mother and daughter’s return to a favourite city into a film, or commission a portrait of your future self.',
        '七种体验均可为个人、伴侣或家庭量身定制。可以把母女重游故地的故事拍成短片，也可以为未来的自己创作一幅肖像。',
      ),
      scenes: t(
        'アートディレクション・写真・映像',
        'Art Direction · Photography · Cinema',
        '艺术指导 · 摄影 · 影片',
      ),
    },
  ]
  // Existing consultation packages, including work commissioned for a specific occasion.
  for (const item of items) {
    if (item.slug==='cultural-wedding') item.plans=['wedding']
    if (item.slug==='life-anniversary'||item.slug==='beyond-reality') item.plans=['bespoke']
  }
  const bySlug = Object.fromEntries(items.map((item) => [item.slug, item]))
  const primary = [
    'luxury-portrait',
    'dream-travel',
    'life-anniversary',
    'personal-cinema',
    'dream-wedding',
    'dream-honeymoon',
    'beyond-reality',
  ].map((slug) => bySlug[slug])
  const cultural = bySlug['cultural-wedding']
  const bespoke = bySlug['bespoke-experience']
  return {
    items: [...primary, cultural, bespoke],
    primary,
    cultural,
    bespoke,
    bySlug,
    plans: Object.fromEntries(Object.entries(plans).filter(([, p]) => p.status !== 'hidden')),
  }
}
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
