// Common commercial-production notice for FUNtasia Audio plugins, not raw sample assets.
const notices = {
  "ja": [
    "商用利用可能 · ロイヤリティ不要 · クレジット表記不要 · 追加料金不要",
    "商用利用ライセンスの詳細"
  ],
  "en": [
    "Commercial Use OK · Royalty-Free · No Attribution Required · No Additional Fees",
    "Read the commercial use license"
  ],
  "de": [
    "Kommerzielle Nutzung erlaubt · Keine Lizenzgebühren · Keine Namensnennung erforderlich · Keine Zusatzkosten",
    "Lizenz zur kommerziellen Nutzung lesen"
  ],
  "fr": [
    "Usage commercial autorisé · Sans redevances · Aucun crédit obligatoire · Sans frais supplémentaires",
    "Lire la licence d’utilisation commerciale"
  ],
  "ru": [
    "Коммерческое использование разрешено · Без роялти · Указание авторства не требуется · Без дополнительных платежей",
    "Условия коммерческого использования"
  ],
  "zh-cn": [
    "允许商业使用 · 无需支付版税 · 无需署名 · 无需额外费用",
    "查看商业使用许可"
  ],
  "ko": [
    "상업적 이용 가능 · 로열티 없음 · 크레딧 표기 불필요 · 추가 요금 없음",
    "상업적 이용 라이선스 보기"
  ]
};
export function pluginUseNotice(locale) {
  const l = Object.hasOwn(notices, locale) ? locale : "en";
  const [summary,label] = notices[l];
  return '<p class="quality-note commercial-use-notice"><strong>'+summary+'</strong> · <a style="text-decoration:underline" href="/audio/license/'+l+'/">'+label+'</a></p>';
}
