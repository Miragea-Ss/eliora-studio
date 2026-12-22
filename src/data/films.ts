import { localize, type Lang } from './studio'

export type Film = 'cinema' | 'weddingFilm'
export const isFilm = (id: string): id is Film => id === 'cinema' || id === 'weddingFilm'

export function filmCopy(lang: Lang, id: Film) {
  const t = localize(lang)
  const wedding = id === 'weddingFilm'
  return {
    label: t('初期販売価格・固定価格', 'Fixed launch price', '首发固定价'),
    consult: wedding ? t('無料で相談する', 'Free consultation', '免费咨询') : t('先に相談する', 'Enquire first', '先咨询'),
    intro: wedding ? t(
      '実写では残せない幻想と余韻で綴る、お二人だけのシネマティックな記念作品。',
      'A wedding film for the two of you, with dreamlike scenes that no camera could capture.',
      '以实拍难以留住的梦境与余韵，谱写只属于两人的婚礼电影。'
    ) : '',
    scope: wedding ? t(
      'お二人を主人公に、物語構成と映画音楽を含む約2分のオリジナル映画を制作します。事前相談は無料です。',
      'An original two-minute film starring both of you, including story development and a film score. A consultation is free.',
      '以两位新人为主角，创作约2分钟的原创婚礼电影，含故事构思和电影配乐。可免费事先咨询。'
    ) : t(
      '主人公1名のオリジナル短編映画です。物語構成、映画音楽、映画ポスター風タイトル画像1枚が含まれます。事前相談は任意です。',
      'An original short film with one lead, story development, a film score and one poster-style title image. Consultation is optional.',
      '为一位主角创作的原创短片，含故事构思、电影配乐及1张电影海报风格的片名图。可自行选择是否事先咨询。'
    ),
    format: t('軽微な修正1回込み','One round of minor revisions included','含1次小幅修改'),
    extras: t(
      '4K納品、映像の延長、記念画像・主人公の追加、追加修正、物語構成の大幅な変更、特殊な上映形式は別途お見積もりします。追加料金は事前にご同意いただいた場合のみ発生します。',
      'We quote separately for 4K, longer films, extra stills or leads, additional revisions, major story changes and special screening formats. We charge extra only with your prior approval.',
      '4K交付、延长片长、增加纪念照或主角、额外修改、大幅调整故事结构及特殊放映格式均另行报价。任何额外费用均须事先征得您的同意。'
    ),
    ready: t('事前相談なしでオンライン注文できます。','Order online without a consultation.','无需事先咨询即可在线订购。'),
    pending: t('現在オンライン決済の準備中です。ご相談は下のリンクから承ります。','Online payment is not yet available. Use the link below to enquire.','在线支付筹备中，欢迎通过下方链接咨询。'),
  }
}
