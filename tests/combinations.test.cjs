const assert = require('node:assert/strict');
const calendar = require('../src/calendar.js');
const core = require('../src/engine/core.js');
const engine = require('../src/engine/engine.js');
const text = require('../src/engine/readings.js');
const verdicts = require('../src/engine/verdicts.js');

// Lời luận được ghép tự động nên phải quét nhiều lá số: mọi tổ hợp sao gặp được đều phải có lời, không ráp lỗi, không trùng đoạn.
const CHARTS = 1500;
const VIEWS = [{ viewScope: 'natal_overview' }, { viewScope: 'yearly', viewYear: 2026 }, { viewScope: 'yearly', viewYear: 2031 }];
const MAJOR_IDS = Object.keys(text.STAR_PALACE);
const broken = /undefined|null|NaN|[{}$]|\.\.|,,|\s[,.;]|\s{2}| và [^.,]* và [^.,]* và /u;
// Tên sao và thuật ngữ chỉ được nằm ở dòng căn cứ, không nằm trong lời luận.
const jargon = /Tử Vi(?! truyền thống)|Liêm Trinh|Thiên Đồng|Vũ Khúc|Thái Dương|Thiên Cơ|Thiên Phủ|Thái Âm|Tham Lang|Cự Môn|Thiên Tướng|Thiên Lương|Thất Sát|Phá Quân|Hóa (?:Lộc|Quyền|Khoa|Kỵ)|Lộc Tồn|Kình Dương|Đà La|Hỏa Tinh|Linh Tinh|Địa (?:Không|Kiếp)|chính tinh|vô chính diệu|sao lưu|tiểu hạn|Quan Lộc|Tài Bạch|Phu Thê|Tật Ách|Điền Trạch/iu;
const PERSONAL = ['career-synthesis', 'finance-synthesis', 'relationship-synthesis', 'family-synthesis', 'health-synthesis'];
const seen = { major: new Set(), pairs: new Set(), combos: new Set(), readings: new Set(), personal: new Set() };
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
  assert.equal(new Set(paragraphs).size, paragraphs.length, `${where}: có hai đoạn giống hệt nhau: ${paragraphs.find((line, order) => paragraphs.indexOf(line) !== order)}`);
  paragraphs.forEach((paragraph) => assert.doesNotMatch(paragraph, broken, `${where}: câu ráp lỗi: ${paragraph}`));

  chart.interpretations.forEach((item) => {
    assert.doesNotMatch(item.body, jargon, `${where}: tên sao lọt vào lời luận mục ${item.id}`);
    assert.doesNotMatch(item.basis, broken, `${where}: căn cứ ráp lỗi: ${item.basis}`);
  });
  const personal = PERSONAL.map((id) => chart.interpretations.find((item) => item.id === id));
  personal.forEach((item) => assert.ok(item.headline && item.takeaway && item.basis, `${where}: ${item.id} thiếu kết luận, phần rút ra hoặc căn cứ`));
  assert.equal(chart.interpretations.find((item) => item.id === 'overview-years').paragraphs.length, 11, `${where}: thiếu dòng mười năm tới`);
  seen.personal.add(personal.map((item) => item.body).join('\n'));

  // Các lỗi gặp khi đọc thử 10 lá số: lời nói ngược kết luận, sai tuổi, sai thời điểm.
  const age = chart.nominalAge;
  const find = (id) => chart.interpretations.find((item) => item.id === id);
  paragraphs.forEach((paragraph) => assert.doesNotMatch(paragraph, /^Tuy vậy/u, `${where}: đoạn mở đầu bằng câu nối: ${paragraph}`));
  chart.palaces.forEach((palace) => {
    const item = find(`palace-${palace.id}`);
    const good = verdicts.PALACE_STATE.good.some((state) => item.headline.endsWith(` ${state}.`));
    const hard = verdicts.PALACE_STATE.hard.some((state) => item.headline.endsWith(` ${state}.`));
    palace.stars.filter((star) => star.group === 'major').forEach((star) => {
      const tone = text.toneInPalace(star.id, palace.name);
      const line = text.STAR_PALACE[star.id][palace.name].replace(/^[^,]+, /u, '').slice(1);
      if ((good && tone === '-') || (hard && tone === '+')) assert.ok(!item.paragraphs[0].includes(line) || item.paragraphs[0].includes(verdicts.SIDE_ONLY[good ? 'good' : 'hard']), `${where}: ${palace.name} nói ngược kết luận: ${item.headline} ${item.paragraphs[0]}`);
    });
  });
  const labels = Object.fromEntries(find('overview-timeline').paragraphs.slice(1).map((line) => line.match(/^(\S+) tuổi \(([^)]+)\)/u).slice(1)));
  for (const id of ['career-synthesis', 'finance-synthesis']) {
    const [, worst] = find(id).body.match(/Quãng (?:hay phải đổi hoặc làm lại|dễ hụt tiền nhất) là (\S+) tuổi/u) || [];
    if (worst) assert.notEqual(labels[worst], 'thuận', `${where}: quãng thuận bị gọi là quãng khó nhất`);
  }
  const personalTips = personal.map((item) => item.takeaway).join(' ');
  if (age < 18) assert.doesNotMatch(personalTips, /lương|sếp|vợ chồng|cưới|đầu tư/u, `${where}: lời khuyên người lớn cho trẻ em`);
  if (age >= 65) assert.doesNotMatch(personalTips, /lương|sếp|ứng tuyển|nghề đúng|trước khi cưới/u, `${where}: lời khuyên người đi làm cho người già`);
  const decade = chart.interpretations.find((item) => item.topic === 'Đại vận' && item.takeaway);
  const [, tipYear] = (decade && decade.takeaway.match(/còn lại là (\d{4})/u)) || [];
  if (tipYear) assert.ok(Number(tipYear) >= (VIEWS[index % VIEWS.length].viewYear || 2026), `${where}: khuyên làm việc lớn vào năm đã qua`);
  if (find('year-relationship') && age >= 22 && age < 70 && /chuyện tình cảm, cưới hỏi/u.test(find('year-synthesis').headline)) assert.doesNotMatch(find('year-relationship').headline, /ít thay đổi/u, `${where}: việc chính là tình cảm nhưng mục tình cảm nói không đổi`);

  chart.palaces.forEach((palace) => {
    const major = palace.stars.filter((star) => star.group === 'major').map((star) => star.id).sort();
    seen.major.add(`${major.join('+') || 'vo-chinh-dieu'}@${palace.name}`);
    if (major.length > 1) {
      seen.pairs.add(major.join('+'));
    }
    if (major.length) for (const table of ['SELF', 'CAREER', 'MONEY', 'LOVE']) assert.ok(verdicts[table][major.join('+')], `Chưa có lời ${table} cho ${major.join('+')}`);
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
assert.ok(seen.personal.size >= CHARTS * 0.95, `Lời luận năm mặt trùng nhau giữa các lá số: ${seen.personal.size}`);

console.log(`Combination sweep passed: ${CHARTS} charts, ${seen.major.size} major placements, ${seen.combos.size} star combinations, ${seen.readings.size} distinct palace readings, ${seen.personal.size} distinct personal readings`);
