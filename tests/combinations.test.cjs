const assert = require('node:assert/strict');
const calendar = require('../src/calendar.js');
const core = require('../src/engine/core.js');
const engine = require('../src/engine/engine.js');
const text = require('../src/engine/readings.js');

// Lời luận được ghép tự động nên phải quét nhiều lá số: mọi tổ hợp sao gặp được đều phải có lời, không ráp lỗi, không trùng đoạn.
const CHARTS = 1500;
const VIEWS = [{ viewScope: 'natal_overview' }, { viewScope: 'yearly', viewYear: 2026 }, { viewScope: 'yearly', viewYear: 2031 }];
const MAJOR_IDS = Object.keys(text.STAR_PALACE);
const broken = /undefined|null|NaN|[{}$]|\.\.|,,|\s[,.;]|\s{2}| và [^.,]* và [^.,]* và /u;
const seen = { major: new Set(), pairs: new Set(), combos: new Set(), readings: new Set() };
const names = Object.keys(text.EMPTY_PALACE);

function buildChart(index, view) {
  const [year, month, day] = [1932 + index % 90, 1 + (index * 5) % 12, 1 + (index * 11) % 28];
  const hourBranch = 1 + (index * 7 + Math.floor(index / 12)) % 12;
  const lunar = calendar.solarToLunar(day, month, year, 7);
  const { stem, branch, label } = core.getDayStemBranch(day, month, year);
  const birth = {
    solar: { year, month, day }, originalSolar: { year, month, day }, lunar, originalTime: null, adjustedTime: null,
    timeCorrectionMode: 'civil', timeCorrectionMinutes: 0, timezoneOffsetMinutes: 420, hour: null, minute: null, hourBranch,
    yearStem: core.getYearStem(lunar.year), yearBranch: core.getYearBranch(lunar.year), dayStem: stem, dayBranch: branch,
    yearCanChi: core.getYearCanChi(lunar.year), dayCanChi: label, calculationProfileId: 'VN_TAN_BIEN_1956'
  };
  return engine.buildTuviChart({ fullName: 'Quét tổ hợp', gender: index % 2 ? 'male' : 'female', calendarType: 'solar', lunarLeap: false, timezone: 'Asia/Ho_Chi_Minh', timePrecision: 'branch', birthHourBranch: hourBranch, calculationProfileId: 'VN_TAN_BIEN_1956', ...view }, birth);
}

for (let index = 0; index < CHARTS; index += 1) {
  const chart = buildChart(index, VIEWS[index % VIEWS.length]);
  const where = `lá số ${index}`;
  const paragraphs = chart.interpretations.flatMap((item) => {
    assert.ok(item.paragraphs.length, `${where}: mục ${item.id} trống`);
    return item.paragraphs;
  });
  assert.equal(new Set(paragraphs).size, paragraphs.length, `${where}: có hai đoạn giống hệt nhau`);
  paragraphs.forEach((paragraph) => assert.doesNotMatch(paragraph, broken, `${where}: câu ráp lỗi: ${paragraph}`));

  chart.palaces.forEach((palace) => {
    const major = palace.stars.filter((star) => star.group === 'major').map((star) => star.id).sort();
    seen.major.add(`${major.join('+') || 'vo-chinh-dieu'}@${palace.name}`);
    if (major.length > 1) {
      seen.pairs.add(major.join('+'));
      assert.ok(text.MAJOR_PAIR[major.join('+')], `Chưa có lời cho cặp ${major.join('+')}`);
    }
    // Ba vòng Tràng Sinh, Thái Tuế, Bác Sĩ (group cycle) chỉ hiện trên lá số, chưa đưa vào lời luận.
    palace.stars.filter((star) => !['major', 'cycle'].includes(star.group)).forEach((star) => assert.ok(text.STAR_CLAUSE[star.name], `Chưa có lời cho sao ${star.name}`));
    text.STAR_COMBO.forEach((combo, comboIndex) => {
      if (combo.all.every((group) => palace.stars.some((star) => group.includes(star.name) || group.includes(star.id)))) seen.combos.add(comboIndex);
    });
    seen.readings.add(chart.interpretations.find((item) => item.id === `palace-${palace.id}`).body);
  });
}

assert.equal(MAJOR_IDS.length, 14);
assert.equal(seen.pairs.size, 24, 'Phải gặp đủ 24 cặp chính tinh đồng cung');
assert.equal(seen.major.size, 39 * names.length, 'Phải gặp đủ mọi trường hợp chính tinh ở 12 cung');
assert.equal(seen.combos.size, text.STAR_COMBO.length, 'Có tổ hợp phụ tinh không bao giờ xảy ra');
assert.ok(seen.readings.size > 10000, `Lời luận 12 cung lặp lại quá nhiều: ${seen.readings.size}`);

console.log(`Combination sweep passed: ${CHARTS} charts, ${seen.major.size} major placements, ${seen.combos.size} star combinations, ${seen.readings.size} distinct palace readings`);
