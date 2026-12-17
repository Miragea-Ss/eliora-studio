import { prices } from './pricing'
import { works, type Artwork } from './artwork'
import type { Lang } from './studio'

// One shared, owner-created, quantity-one Payment Link for the whole edition.
// Public URL only. Never put credentials in Astro or in the repository.
const state = import.meta.env.PORTRAIT_SALE_STATE || 'preparing'
const link = import.meta.env.PORTRAIT_PAYMENT_LINK?.trim()
if (!['preparing', 'open', 'closed'].includes(state)) throw Error('Invalid PORTRAIT_SALE_STATE')
if (state === 'open' && (!link || !/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/.test(link))) {
  throw Error('Dream Portrait needs an approved live Stripe Payment Link')
}
export const sale = {
  path: '/dream-portrait/',
  open: state === 'open',
  closed: state === 'closed',
  paymentUrl: state === 'open' ? link : undefined,
  amount: prices.portrait.JPY.toLocaleString('ja-JP') + '円',
  status: state === 'closed' ? '初回受付終了' : state === 'open' ? '先着3名・受付中' : '受付準備中',
}
export const styles = (
  [
    ['P49', 'Crystal Veil', 54, 40],
    ['G39', 'Last Waltz', 50, 28],
    ['P502', 'Amber Silk', 60, 35],
    ['G64', 'Snowlight', 30, 47],
    ['P491', 'Butterfly Nocturne', 43, 31],
  ] as const satisfies readonly (readonly [Artwork, string, number, number])[]
).map(([id, title, x, y], index) => {
  const w = works[id]
  return {
    id,
    title,
    x,
    y,
    number: '0' + (index + 1),
    name: w.name.ja,
    alt: w.alt.ja,
    width: w.width,
    height: w.height,
    thumb: '/media/art/' + id + '-224.webp',
    src: '/media/art/' + id + '-540.webp',
    srcset: w.widths.map((n) => '/media/art/' + id + '-' + n + '.webp ' + n + 'w').join(', '),
  }
})
export const conditions = {
  payment: 'ご注文時にStripeで一括前払いとなります。カードなど、決済画面に表示される方法からお選びください。定期購入はありません。',
  item: '成人ご本人1名、衣装と舞台は各1種類。縦型JPEG 5枚（2,048 × 2,560 px、sRGB、透かしなし）。個人のSNS、壁紙、記念プリントに利用できます。商用利用、再販売、動画、印刷物の発送は含みません。',
  photos:
    'お支払いの確認後、決済時のメールアドレスにスタジオからGoogle ドライブの注文別フォルダをご案内します。ご本人のGoogle アカウントで開き、正面と斜めを含む写真2〜3枚を提出してください。メールには添付しないでください。',
  timing:
    '使用できる写真を確認した翌営業日から3営業日以内に初稿をお送りします。初稿承認の翌営業日から2営業日以内に、最初の1枚を含む計5枚を限定共有で納品します。土日祝、事前にお知らせする休業日、お返事待ちの期間を除きます。',
  revision:
    '初稿の明るさ・色味・切り取りの調整はまとめて1回無料。ご依頼の翌営業日から2営業日以内に再提示します。追加調整は事前同意のうえ1回1,000円（総額）。衣装・舞台の変更は別途お見積もりします。',
  refund:
    '初稿承認前は全額返金し、確認画像は使用できません。承認後から全5枚の納品前までは1枚をお渡しして4,000円を返金します。納品後の好みによる返品・返金は原則承りません。明らかな描写の不備・ファイル不良は無料調整とは別に無償で対応し、解消できない場合や、写真の再提出が難しく制作できない場合は全額返金します。',
  privacy:
    '写真はご注文の制作にだけ使用し、学習や宣伝には使いません。納品用の共有期間は14日間。スタジオが管理する画像は納品30日後、中止時は7日以内に削除します。',
}
export function saleLabel(lang: Lang) {
  return {
    ja: sale.status,
    en: sale.closed ? 'Japan · Closed' : sale.open ? 'Japan · Open' : 'Japan · Coming soon',
    zh: sale.closed ? '日本首批已截止' : sale.open ? '日本开放订购' : '日本即将开放',
  }[lang]
}
