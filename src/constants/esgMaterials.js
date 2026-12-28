/**
 * esgMaterials.js — ESG 화면 공용 소재 상수 (탄소 계수 fallback, 차트 색상).
 *
 * 점수와 탄소 감축량은 BE 가 계산하고, FE 는 응답값을 그대로 표시한다.
 *
 * 사용처:
 *   - esgStore              : 소재 계수 초기값
 *   - EsgDashBoardView      : 소재 이름, 소재별 차트 색상
 *   - EsgTreeScoreView      : 소재별 계수와 이름
 *   - HqCircularStockSalesDetailView : 소재별 계수와 이름
 *   - HqAnalyticsVendorView : 소재별 차트 색상
 */

// ─────────── 소재 계수 (kgCO₂e/kg) — Phase 1 BE 이관 후 fallback ───────────
//   - 정상 동작 시 esgStore.materialFactors (BE 응답) 사용
//   - BE 응답 실패 / 신규 진입 직후 짧은 순간만 본 상수가 사용됨
//   - 값은 Phase 1 옵션 B (Higg MSI v3 / EU PEF 표준 + cap) 와 동일하게 동기화
export const MATERIAL_FACTORS = {
  COTTON:     { label: '면',         group: 'NATURAL_SINGLE', factor: 1.8 },
  WOOL:       { label: '울',         group: 'NATURAL_SINGLE', factor: 1.2 },
  CASHMERE:   { label: '캐시미어',   group: 'NATURAL_SINGLE', factor: 1.3 },
  SILK:       { label: '실크',       group: 'NATURAL_SINGLE', factor: 1.3 },
  LINEN:      { label: '린넨',       group: 'NATURAL_SINGLE', factor: 1.7 },
  POLYESTER:  { label: '폴리에스터', group: 'SYNTHETIC',      factor: 2.3 },
  ACRYLIC:    { label: '아크릴',     group: 'SYNTHETIC',      factor: 2.4 },
  POLYAMIDE:  { label: '나일론',     group: 'SYNTHETIC',      factor: 2.5 },
  NYLON:      { label: '나일론',     group: 'SYNTHETIC',      factor: 2.5 },
  ELASTANE:   { label: '스판덱스',   group: 'SYNTHETIC',      factor: 2.2 },
  BLEND:      { label: '혼방',       group: 'BLEND',          factor: 2.0 },
}

// 소재별 고정 색 매핑 — ESG 대시보드 "순환 활동 탄소 감축 현황" 카드 +
//   순환재고 판매 통계 페이지(HqAnalyticsVendorView)의 도넛/막대 차트 공유
//   동일 소재가 두 페이지에서 항상 같은 색으로 표시되도록 보장
export const MATERIAL_COLORS = {
  COTTON:    '#059669',  // emerald-600  (면)
  WOOL:      '#0ea5e9',  // sky-500      (울)
  CASHMERE:  '#f59e0b',  // amber-500    (캐시미어)
  SILK:      '#a855f7',  // purple-500   (실크)
  LINEN:     '#ef4444',  // red-500      (린넨)
  POLYESTER: '#10b981',  // emerald-500  (폴리에스터)
  ACRYLIC:   '#3b82f6',  // blue-500     (아크릴)
  POLYAMIDE: '#eab308',  // yellow-500   (나일론)
  NYLON:     '#eab308',  // yellow-500   (나일론)
  ELASTANE:  '#c084fc',  // purple-400   (스판덱스)
  BLEND:     '#f87171',  // red-400      (혼방)
}
export const MATERIAL_COLOR_FALLBACK = '#94a3b8'  // slate-400 (미매핑 소재용)
