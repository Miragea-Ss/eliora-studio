import { localize, type Lang } from './studio'
export function copy(lang: Lang) {
  const t = localize(lang)
  return {
    pages: {
      '': t(
        'あなたの写真からつくるAIアートと映像',
        'Personalized AI Art & Cinematic Experiences',
        '由你的照片创作的 AI 艺术与影片',
      ),
      experiences: t('体験一覧', 'Experiences', '体验系列'),
      gallery: t('ギャラリー', 'Gallery', '画廊'),
      pricing: t('料金', 'Pricing', '价格'),
      'how-it-works': t('制作の流れ', 'How It Works', '制作流程'),
      about: t('スタジオについて', 'About', '关于我们'),
      faq: t('よくある質問', 'FAQ', '常见问题'),
      contact: t('制作のご相談', 'Contact', '创作咨询'),
      privacy: t('プライバシーポリシー', 'Privacy Policy', '隐私政策'),
      terms: t('利用規約', 'Terms of Service', '使用条款'),
      'ai-disclosure': t('AI生成作品について', 'AI Disclosure', 'AI 创作说明'),
    } as Record<string, string>,
    intro: t(
      'お一人で、家族と、ふたりで。あなたの写真をもとに、憧れの旅や人生の節目を、AIを使った肖像作品や短編映画に仕立てます。',
      'A portrait of yourself, a journey for two or a film spanning three generations. We use your photos and AI to turn a moment you remember or imagine into art.',
      '为自己、为伴侣，也为一家人。我们以您的照片为起点，借助 AI 将向往的旅行和人生的重要时刻创作成肖像与短片。',
    ),
    note: t(
      'Dream Portrait は、日本語ページでは円で決済します。作例と仕上がりの比率を選べます。',
      'Prices include tax. Check the payment currency and total before ordering.',
      '价格为含税总价。请在下单前核对结算币种与总额。',
    ),
    sample: t(
      '掲載画像はAIで描いたイメージです。お客様の制作事例ではありません。',
      'These AI illustrations show possible directions. They are not client projects.',
      '所示图片为 AI 创意示意图，并非客户案例。',
    ),
    steps: [
      [
        t('夢を選ぶ', 'Choose your dream', '选择主题'),
        t(
          '心ひかれる作品や、行ってみたかった場所を教えてください。',
          'Tell us which image caught your eye or where you’ve always wanted to go.',
          '告诉我们你喜欢的画面，或一直向往的地方。',
        ),
      ],
      [
        t('想いを伝える', 'Share your vision', '分享构想'),
        t(
          'Dream Portrait は好きな作例を選んで、相談なしでお支払いへ。写真は決済後の専用案内をお待ちください。その他のご相談は文章だけで承ります。',
          'For Dream Portrait, choose a style and pay without an enquiry. Please wait for the instructions sent after checkout before sharing photos. Other enquiries start with words alone.',
          '梦幻肖像可直接选择风格并付款，无需咨询。请等付款后收到的指引再提交照片。其他咨询先用文字交流即可。',
        ),
      ],
      [
        t('一場面をつくる', 'Direct the scene', '设计场景'),
        t(
          '制作に進む際は、表情や衣装、光を一緒に決め、AIで描いた場面を丁寧に仕上げます。',
          'For production, we plan expressions, wardrobe and light with you, then refine each AI-generated scene.',
          '进入制作后，我们一起选择神情、服装和光线，细致打磨 AI 生成的场景。',
        ),
      ],
      [
        t('作品を受け取る', 'Receive your work', '接收作品'),
        t(
          '仕上がりを確認し、事前に合意した形式と方法で画像や映像をお届けします。',
          'After review, we deliver your images or film digitally, in the format and way agreed with you.',
          '确认成品后，按事先约定的格式和方式交付图片或影片。',
        ),
      ],
    ],
    difference: [
      [
        t('あなたらしい表情', 'A likeness that feels like you', '保留你的神情'),
        t(
          '普段の笑顔、好きな横顔。メイクや顔立ち、身体のラインを考えながら、その人らしく見える角度と光を探します。',
          'A familiar smile or a favourite profile can guide the choice of makeup, pose and light. We consider how each angle changes the lines of the face and body.',
          '从熟悉的笑容或侧脸出发，结合妆容、五官与身体线条寻找适合的角度和光线。',
        ),
      ],
      [
        t('映画のような余韻', 'The rhythm of a film', '电影的余韵'),
        t(
          '風で揺れる裾、ふと重なる視線。静止画には前後の物語を、映像には音楽と呼吸の間を大切にします。',
          'A hem catches the breeze. Two glances meet. We look for a story either side of a still frame, and space to breathe between the notes of a score.',
          '微风吹动衣摆，目光相遇。让静止画面承载故事，让音乐与呼吸融入影片。',
        ),
      ],
      [
        t('写真の扱いも、あなたと決める', 'Control over your photos', '由你决定照片的使用'),
        t(
          '制作にはAIと手作業による調整を組み合わせます。写真の用途や扱いを確認する前に、素材をお願いすることはありません。',
          'We pair AI tools with individual art direction. Before asking for photographs, we’ll discuss exactly how they would be used and handled.',
          '我们将 AI 与人工艺术指导结合，在索取照片之前先与你确认用途和处理方式。',
        ),
      ],
    ],
    faq: [
      [
        t('映画の基本料金には何が含まれますか？','What is included in each film?','电影基础价格包含哪些内容？'),
        t(
          'あなただけの短編映画は主人公1名・約60秒・ポスター風タイトル画像1枚、ウェディング映画はお二人・約120秒・記念画像5枚です。どちらも物語構成・映画音楽・軽微な修正1回を含み、Full HD（1920×1080、16:9）のMP4で納品します。',
          'Personal Cinema includes one lead, about 60 seconds of film and one poster-style title image. Luxury Wedding Cinema includes two leads, about 120 seconds of film and five keepsake stills. Both include story development, a score and one round of minor revisions. Delivery is Full HD MP4 (1920×1080, 16:9).',
          '个人电影约60秒，含一位主角及1张电影海报风格片名图。典藏婚礼电影约120秒，含两位主角及5张纪念照。两者均含故事构思、电影配乐和1次小幅修改，以全高清 MP4（1920×1080，16:9）交付。'
        ),
      ],
      [
        t(
          '一人でも、家族でも相談できますか？',
          'Can I commission something for myself or my family?',
          '个人或家庭可以咨询吗？',
        ),
        t(
          'はい。お一人のポートレートから、親子三世代の記念写真、おふたりの旅を描く映画まで、どなたと何を残したいかお聞かせください。',
          'Yes. You might choose a solo portrait, a family picture spanning three generations or a film about a journey together. Tell us who and what you’d like to remember.',
          '当然可以。无论是个人肖像、三代人的全家福，还是两人的旅行短片，都欢迎分享您的想法。',
        ),
      ],
      [
        t(
          '通貨を変えると価格はどうなりますか？',
          'How are prices in different currencies set?',
          '不同币种的价格如何确定？',
        ),
        t(
          '海外の参考価格は市場別に設定しており、日々の為替では変わりません。注文前に選択した通貨と総額をご確認ください。',
          'Prices are fixed by market. Switching the display currency lets you compare prices. It does not change the checkout currency.',
          '各市场采用固定价格。切换显示币种可比较价格，不会改变实际结算币种。',
        ),
      ],

      [
        t('写真は最初から必要ですか？', 'Do I need photos for a consultation?', '初次咨询需要照片吗？'),
        t(
          '相談メールには写真や共有リンクを添付しないでください。Dream Portrait はお支払い後に、専用の提出先をご案内します。',
          'No. A written idea is enough. Please leave out photos and file-sharing links.',
          '不需要。请先用文字描述，不要附上照片或分享链接。',
        ),
      ],
      [
        t('実際に現地で撮影しますか？', 'Is this a location shoot?', '需要到现场拍摄吗？'),
        t(
          'AIで風景や衣装を描く創作です。現地での撮影、旅行の手配、挙式の予約は含みません。',
          'We create settings and clothing with AI. Travel, on-site photography and wedding arrangements are not included.',
          '场景和服饰由 AI 创作，不含实地拍摄、旅行或婚礼安排。',
        ),
      ],
      [
        t(
          'まだイメージが曖昧でも相談できますか？',
          'What if my idea is still taking shape?',
          '只有模糊的想法可以咨询吗？',
        ),
        t(
          '「桜の下で」「母の誕生日に」の一言からでも大丈夫です。AIの知識や専門用語は必要ありません。',
          'A few words like “under the cherry trees” or “for my mother’s birthday” are enough. No AI experience needed.',
          '“樱花树下”或“送给母亲的生日礼物”就足够了，无需 AI 知识。',
        ),
      ],
      [
        t('いつ届きますか？', 'When could I receive my work?', '多久可以收到作品？'),
        t(
          'Dream Portraitは、写真確認の翌営業日から3営業日以内に初稿、承認の翌営業日から2営業日以内に全5枚を納品します。短編映画とウェディング映画は写真とご希望の確認後10営業日以内に初稿、承認後5営業日以内に納品します。その他の制作は個別に日程をご案内します。',
          'For Dream Portrait, the proof is due within three business days starting the next business day after we accept your photos. All five portraits are due within two business days starting the next business day after you approve the proof. For both film plans, we send a proof within 10 business days of confirming your photos and preferences and deliver within 5 business days of approval. Other schedules are agreed individually.',
          '梦幻肖像方案自照片确认后的首个工作日起，3个工作日内提供初稿。自初稿获批后的首个工作日起，2个工作日内交付全部5张肖像。两种电影方案均在确认照片和需求后10个工作日内提供初稿，确认初稿后5个工作日内交付。其他方案另行商定。',
        ),
      ],
      [
        t(
          '家族やパートナーも一緒に描けますか？',
          'Can I include my partner or family?',
          '可以加入伴侣或家人吗？',
        ),
        t(
          'ご相談いただけます。制作前に、写る方全員の同意と写真の利用権を確認する必要があります。',
          'Yes, we can discuss it. We’ll need permission from everyone depicted and rights to use the photos before production.',
          '可以咨询。制作前须确认所有出镜者的同意及照片的使用权。',
        ),
      ],
    ],
    policy: {
      privacy: [
        ...(import.meta.env.CF_WEB_ANALYTICS_TOKEN?.trim() ? [t(
          '閲覧状況と表示速度の改善のため、Cloudflare Web Analytics にページのパス、参照元、表示時間などを送信します。この計測にCookieは使用しません。注文内容や写真を計測項目に含めません。',
          'We use Cloudflare Web Analytics to measure visits and performance. Page paths, referrers and load times are sent without analytics cookies. We do not include orders or photos.',
          '我们使用 Cloudflare Web Analytics 统计访问并改善页面性能。会发送页面路径、来源和加载时间等信息，不使用分析 Cookie，不包含订单内容或照片。',
        )] : []),
        t(
          '初回相談はテキストのみです。このサイトの相談画面はお使いの端末内で下書きを作ります。送信を選ぶと、メールサービスを経由してスタジオに連絡先と相談内容が届きます。',
          'Consultations are text only. This page prepares a draft on your device. Sending it in your mail app shares your address and message with the studio via email providers.',
          '初次咨询仅限文字。本页在设备上生成草稿。在邮件应用中发送后，联系方式和咨询内容将通过邮件服务商传给工作室。',
        ),
        t(
          '相談内容は回答と制作可否の確認に使用します。削除のご希望は下記窓口までご連絡ください。相談内容をAIの学習に使用しません。',
          'Enquiries are used to reply and assess feasibility. Contact us below to request deletion. Enquiries are not used for AI training.',
          '咨询内容用于回复及确认可行性。如需删除请联系下方邮箱。咨询内容不用于 AI 训练。',
        ),
        t(
          'Dream PortraitはStripeで決済し、決済時のメールアドレスに提出先と納品先をお知らせします。ご本人に限定した注文別のGoogle ドライブで写真と作品を受け渡します。写真は制作にのみ使用し、学習・宣伝に使用しません。納品用の共有は14日間。スタジオ管理下の画像は納品30日後、中止時は7日以内に削除します。取引記録とは分けて管理します。他のプランは受け渡し方法・保管期間・写る方全員の同意を事前に確認します。',
          'For Dream Portrait, Stripe handles payment. We email private, order-specific Google Drive invitations to the payment address. Photos are used for production only, never for training or advertising. Delivery access lasts 14 days. Studio-held images are deleted 30 days after delivery or within 7 days of cancellation. Transaction records are separate. For other plans, we agree on consent, transfer and retention before collecting photos.',
          '梦幻肖像通过 Stripe 付款。我们向付款邮箱发送仅限本人的 Google 云端硬盘专属邀请。照片仅用于制作，不用于训练或宣传。交付分享期为14天。工作室管理的图片在交付30天后或取消后7天内删除，交易记录另行保存。其他方案会在收取照片前确认授权、传输方式与保管期限。',
        ),
      ],
      terms: [
        t(
          'あなただけの短編映画とウェディング映画は、注文確認画面の税込固定価格で軽微な修正1回を含みます。特注や追加サービスは別途お見積もりし、事前の同意なく追加料金を請求することはありません。',
          'Both film plans include one round of minor revisions at the fixed, tax-inclusive checkout price. We quote custom work and extras separately and obtain your approval before any additional charge.',
          '两种电影方案均以订单确认页显示的含税固定价结算，含1次小幅修改。定制及额外服务另行报价，未经您事先同意不会额外收费。'
        ),
        t(
          'お問い合わせだけでは注文・予約・支払いは成立しません。Dream Portraitは18歳以上のご本人向けのデジタル受注制作です。初回は通貨ごとに受付上限があり、お一人1セット。注文画面の総額をStripeの決済画面に表示される方法で一括前払いし、使用許可のあるご本人の写真から個人利用のJPEGを5枚制作します。写真と作品の受け渡しには、決済時のメールアドレスで利用できるGoogle アカウントが必要です。商品ページと特定商取引法に基づく表記で納期・修正・返金条件をご確認ください。',
          'An enquiry creates no order or payment obligation. Dream Portrait is a custom digital order for adults aged 18 or over, with an initial limit per currency. A single advance payment of the displayed total via a method shown at Stripe checkout covers five personal-use JPEGs of the buyer. One set per person. Your checkout email must work with Google Drive to submit photos and receive your portraits. See the product and commercial disclosure pages for delivery, revisions and refunds.',
          '咨询不会产生订单或付款义务。梦幻肖像首批订单按币种限量，仅面向年满18岁的本人。使用 Stripe 结账页面显示的付款方式一次性预付所示总价，交付5张仅供个人使用的JPEG肖像。每人限购一套。付款邮箱须能登录 Google 云端硬盘，用于提交照片和接收作品。交期、修改和退款规则请参阅商品页与交易说明。',
        ),
        t(
          'ご相談から始める場合は、制作の可否、総額、納期、修正回数、納品形式、利用範囲、キャンセル条件を受注前に個別に確認します。権利者や写る方に無断で写真を提供しないでください。',
          'For commissions arranged by enquiry, we agree on feasibility, total cost, timing, revisions, file formats, usage rights and cancellation terms before you order. Do not provide images without permission from rights holders and everyone depicted.',
          '先咨询的委托须在接单前确认可行性、总价、交期、修改次数、格式、使用范围和取消条件。未经权利人及出镜者同意，请勿提供照片。',
        ),
      ],
      'ai-disclosure': [
        t(
          'このサイトの新しい体験紹介に掲載した画像は、AIを使って制作したコンセプトビジュアルです。人物や場所、衣装は創作であり、実際のお客様や挙式・旅行の記録を示すものではありません。',
          'The images introducing these experiences are AI-generated concepts. People, settings and clothing are imagined. They do not document clients, weddings or journeys.',
          '新体验页面中的图片为 AI 生成的概念图。人物、地点与服饰均为创作，并非客户、婚礼或旅行的真实记录。',
        ),
        t(
          '生成結果には顔立ち、体形、衣装、建築や文化的細部に差異が生じます。本人や実在の場所との完全な一致は保証できません。',
          'Facial features, proportions, clothing, buildings and cultural details can vary. An exact likeness of a person or place cannot be guaranteed.',
          '五官、比例、服装、建筑与文化细节可能有差异，无法保证与真实人物或地点完全一致。',
        ),
      ],
    } as Record<string, string[]>,
  }
}
