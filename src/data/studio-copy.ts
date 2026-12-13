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
      '地域ごとの参考価格です。現在はご相談のみ承り、ご予約・決済は受け付けていません。',
      'These are regional price estimates. We welcome enquiries only and do not take bookings or payments.',
      '所示为不同市场的参考价格。目前仅接受咨询，暂不接受预订或付款。',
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
          'まずは言葉だけで。写真は、受け渡し方法と同意の確認が済むまでお送りにならないでください。',
          'Start with words alone. Please wait for a secure handover method and consent check before sharing photos.',
          '先用文字交流。确认安全传输方式及授权前，请勿发送照片。',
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
          '仕上がりを確認し、事前に合意した形式と方法で画像や映像をお届けする予定です。',
          'After review, the planned final step is digital delivery in the format agreed with you.',
          '确认成品后，计划按事先约定的格式和方式交付数字作品。',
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
          '通貨を選ぶと、その市場向けに設定した参考価格を表示します。為替レートによる換算は行いません。税金の扱い、決済通貨、最終金額は未確定です。',
          'Choose a currency to see the estimate for that market. Prices are set independently of exchange rates. Taxes, billing currency and final totals have yet to be confirmed.',
          '选择币种后将显示该市场的参考价格，各市场独立定价，不按汇率换算。税费、结算币种和最终金额尚未确定。',
        ),
      ],

      [
        t('写真は最初から必要ですか？', 'Do I need photos for a consultation?', '初次咨询需要照片吗？'),
        t(
          'いいえ。まずは文章でご相談ください。顔写真や全身写真の添付、共有リンクの送付はお控えください。',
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
          '制作内容や点数によって変わります。ご希望日を伺い、制作の可否とお見積もり、日程を個別にご案内します。現時点で納期は確約できません。',
          'Timing depends on scope and quantity. Share your preferred date so we can discuss feasibility, cost and schedule. We cannot guarantee dates at this stage.',
          '时间取决于内容及数量。请告知期望日期，我们会单独讨论可行性、报价与时间，目前无法保证交期。',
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
          '現在、写真は受け付けていません。制作開始前に、本人と写る方全員の同意、受領方法、保存期間、削除時期と方法、外部送信の有無と送信先を明示して合意します。写真の学習利用や公開には別途明示的な同意が必要です。',
          'We do not accept photos at present. Before any transfer, we must agree on consent from everyone depicted, the transfer method, retention period, deletion process and timing, and any external recipients. Training or publication would require separate express consent.',
          '当前不接收照片。传输前须取得所有出镜者同意，并明确接收方式、保存期限、删除时间及方式和外部接收方。用于训练或公开须另行明确授权。',
        ),
      ],
      terms: [
        t(
          'このページで受け付けるのは制作のご相談のみです。お問い合わせで注文・予約・支払いは成立しません。表示価格は暫定です。',
          'This service is open for enquiries only. An enquiry creates no booking, order or payment obligation. Prices are indicative.',
          '目前仅接受创作咨询，咨询不会产生订单、预订或付款义务。价格仅供参考。',
        ),
        t(
          '制作の可否、総額、納期、修正回数、納品形式、利用範囲、キャンセル条件は、受注前に個別に確認します。権利者や写る方に無断で写真を提供しないでください。',
          'Feasibility, total cost, timing, revisions, file formats, usage rights and cancellation terms must be agreed before an order. Do not provide images without permission from rights holders and everyone depicted.',
          '接单前须确认可行性、总价、交期、修改次数、格式、使用范围和取消条件。未经权利人及出镜者同意，请勿提供照片。',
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
