"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildInterpretations = buildInterpretations;
const fortune_1 = require("./fortune");
const patterns_1 = require("./patterns");
const content_pipeline_1 = require("./content-pipeline");
const core_1 = require("./core");
const text = require("./readings");
const verdicts = require("./verdicts");

const BRIGHT = ["Miếu", "Vượng", "Đắc"];
const DIM = ["Hãm", "Bất"];

// Trọng số chỉ dùng để chọn giọng luận (thuận, khó, đan xen), không tham gia an sao.
const HEAVY_SUPPORT = new Set(["Lộc Tồn", "Tả Phù", "Hữu Bật", "Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt", "Hóa Lộc", "Hóa Quyền", "Hóa Khoa"]);
const HEAVY_CHALLENGE = new Set(["Kình Dương", "Đà La", "Địa Không", "Địa Kiếp", "Hỏa Tinh", "Linh Tinh", "Hóa Kỵ"]);
const SUPPORT_ORDER = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Lộc Tồn", "Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt", "Văn Xương", "Văn Khúc", "Thiên Mã", "Hồng Loan", "Đào Hoa", "Thiên Hỷ", "Long Trì", "Phượng Các", "Hoa Cái", "Quốc Ấn", "Thiên Quan", "Thiên Phúc", "Giải Thần"];
const CHALLENGE_ORDER = ["Hóa Kỵ", "Địa Kiếp", "Địa Không", "Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Thiên Hình", "Thiên Riêu", "Cô Thần", "Quả Tú", "Thiên Khốc", "Thiên Hư", "Kiếp Sát", "Phá Toái"];
const TRANSFORMS = Object.keys(text.TRANSFORM_PALACE);

function getPalace(palaces, id) {
    return palaces.find((item) => item.id === id);
}

function byName(palaces, name) {
    return palaces.find((item) => item.name === name);
}

function oppositeOf(palaces, palace) {
    return getPalace(palaces, (palace.id + 5) % 12 + 1);
}

function unique(list) {
    return Array.from(new Set(list.filter(Boolean)));
}

function formatList(list) {
    const values = unique(list);
    if (values.length < 2)
        return values[0] || "";
    return `${values.slice(0, -1).join(", ")} và ${values[values.length - 1]}`;
}

function sentenceStart(value) {
    return `${value.charAt(0).toLocaleUpperCase("vi")}${value.slice(1)}`;
}

function lowerStart(value) {
    return `${value.charAt(0).toLocaleLowerCase("vi")}${value.slice(1)}`;
}

function getStars(palace, groups) {
    return palace.stars.filter((item) => groups.includes(item.group));
}

function majorStars(palace) {
    return getStars(palace, ["major"]);
}

function ranked(stars, order) {
    const rank = (star) => (order.includes(star.name) ? order.indexOf(star.name) : order.length);
    return [...stars].sort((a, b) => rank(a) - rank(b));
}

function supportingStars(palace) {
    return ranked([...getStars(palace, ["support"]), ...getStars(palace, ["transform"]).filter((star) => star.name !== "Hóa Kỵ")], SUPPORT_ORDER);
}

function challengeStars(palace) {
    return ranked([...getStars(palace, ["malefic"]), ...getStars(palace, ["transform"]).filter((star) => star.name === "Hóa Kỵ")], CHALLENGE_ORDER);
}

function balanceScore(palace) {
    const support = supportingStars(palace).reduce((sum, star) => sum + (HEAVY_SUPPORT.has(star.name) ? 2 : 0.4), 0);
    const challenge = challengeStars(palace).reduce((sum, star) => sum + (HEAVY_CHALLENGE.has(star.name) ? 2 : 0.6), 0);
    const major = majorStars(palace).reduce((sum, star) => sum + (BRIGHT.includes(star.brightness) ? 1 : DIM.includes(star.brightness) ? -1.5 : 0), 0);
    return support - challenge + major - (palace.hasTuan ? 0.5 : 0) - (palace.hasTriet ? 0.5 : 0);
}

function toneOf(palace) {
    const score = balanceScore(palace);
    if (score >= 2 && supportingStars(palace).length)
        return "good";
    if (score <= -1.5 && challengeStars(palace).length)
        return "hard";
    return "mixed";
}

function guidingStars(palaces, palace) {
    const own = majorStars(palace);
    return own.length ? own : majorStars(oppositeOf(palaces, palace));
}

function movingBaseName(name) {
    return String(name || "").replace(/^(?:Lưu|Nguyệt|Nhật|Thời)\s+(?!Niên)/u, "");
}

const WORK_PALACES = ["Quan Lộc", "Tài Bạch", "Điền Trạch"];
const SELF_PALACES = ["Mệnh", "Phúc Đức", "Thiên Di", "Tật Ách"];

function palaceKind(palace) {
    return WORK_PALACES.includes(palace.name) ? "work" : SELF_PALACES.includes(palace.name) ? "self" : "people";
}

// Tuổi nhỏ và tuổi già dùng lời riêng cho chuyện học hành, nghề nghiệp, hôn nhân.
function lifeStage(nominalAge) {
    return nominalAge < 18 ? "_YOUNG" : nominalAge >= 70 ? "_OLD" : "";
}

function byStage(table, key, stage) {
    return (stage && text[`${table}${stage}`][key]) || text[table][key];
}

function makeItem(id, topic, title, content) {
    const { headline = "", paragraphs, takeaway = "", basis = "" } = content;
    return { id, topic, title, headline, paragraphs: paragraphs.map((paragraph) => String(paragraph || "").trim()).filter(Boolean), takeaway, basis };
}

function pickBy(list, palace) {
    return list[(palace.id + palace.stars.length) % list.length];
}

// Kho lời cũ mở câu bằng tên sao, tên cung. Lời luận chỉ lấy phần ý nghĩa, tên sao chuyển xuống dòng căn cứ.
const LEADS = {
    palace: /^[^,]+ (?:ở|thủ) [^,]+, /u,
    empty: /^[^,]+ vô chính diệu, /u,
    transform: /^(?:Có|Gặp) Hóa [^,]+, /u,
    pair: /^(?:Có|Gặp) \{s\}, /u,
    combo: /^[^,]+(?:đồng cung|gặp [^,]+|giao trì), /u,
    decade: /^[^,]+ chủ [^,]+, /u,
    year: /^Tiểu hạn vào [^,]+, năm /u,
    yearTopic: /^(?:Tuổi này [^.]+ xem về [^.]+\. )?(?:Tuổi này tiền bạc do cha mẹ lo\. )?/u
};

function plain(line, lead) {
    return line ? sentenceStart(line.replace(LEADS[lead], "")) : "";
}

function majorKey(palaces, palace) {
    return guidingStars(palaces, palace).map((star) => star.id).sort().join("+");
}

function comboPieces(palace) {
    const kind = palaceKind(palace);
    return text.STAR_COMBO.filter((combo) => combo[kind] && (!combo.only || combo.only.includes(palace.name)))
        .filter((combo) => combo.all.every((group) => palace.stars.some((star) => group.includes(star.name) || group.includes(star.id))))
        .map((combo) => ({ tone: combo.tone, line: plain(combo[kind], "combo") }));
}

// Những nét riêng của cung do phụ tinh tạo ra, đã bỏ tên sao, kèm tính chất thuận hay khó của từng câu.
function detailPieces(palace) {
    const names = new Set(palace.stars.map((star) => star.name));
    const exception = (name) => text.TONE_EXCEPTION[`${name}@${palace.name}`];
    const transforms = TRANSFORMS.filter((name) => names.has(name)).map((name) => ({ tone: exception(name) || (name === "Hóa Kỵ" ? "-" : "+"), line: plain(text.TRANSFORM_PALACE[name][palace.name], "transform") }));
    const pairs = text.PAIR_PALACE.filter((pair) => pair.names.some((name) => names.has(name)))
        .map((pair) => ({ tone: exception(pair.names[0]) || (pair.tone === "challenge" ? "-" : "+"), line: plain(pair.lines[palace.name], "pair") }));
    const seen = new Set();
    return [...(palace.name === "Tật Ách" ? [] : comboPieces(palace)), ...transforms, ...pairs].filter((piece) => !seen.has(piece.line) && seen.add(piece.line));
}

// Câu cùng chiều với mức của cung nói trước, câu ngược chiều nói sau.
function splitPieces(pieces, tone) {
    const against = tone === "hard" ? "+" : "-";
    return { main: pieces.filter((piece) => piece.tone !== against), side: pieces.filter((piece) => piece.tone === against) };
}

// follows: đoạn này đứng ngay sau câu kết luận cùng chiều với cung, nên được nối bằng "Tuy vậy", "Bù lại".
function palaceDetails(palace, limit, { skip, follows = false } = {}) {
    const tone = toneOf(palace);
    const { main, side } = splitPieces(detailPieces(palace).filter((piece) => !skip || !skip.test(piece.line)), tone);
    const first = main.slice(0, side.length && limit > 1 ? limit - 1 : limit);
    const turned = follows || first.some((piece) => piece.tone !== "0");
    const rest = side.slice(0, limit - first.length).map((piece, index) => (index || !turned ? piece.line : `${verdicts.TURN[tone]}${lowerStart(piece.line)}`));
    return [...first.map((piece) => piece.line), ...rest].join(" ");
}

function blockLine(palace) {
    if (!["Mệnh", "Quan Lộc", "Tài Bạch", "Điền Trạch", "Phu Thê"].includes(palace.name))
        return "";
    return palace.hasTuan && palace.hasTriet ? verdicts.BLOCK.both : palace.hasTriet ? verdicts.BLOCK.early : palace.hasTuan && palace.name !== "Phu Thê" ? verdicts.BLOCK.late : "";
}

function basisOf(palaces, palace) {
    const own = majorStars(palace);
    const describe = (star) => `${star.name}${BRIGHT.includes(star.brightness) ? " sáng" : DIM.includes(star.brightness) ? " hãm" : ""}`;
    const main = own.length ? own.map(describe) : [`không có chính tinh, xét ${guidingStars(palaces, palace).map((star) => star.name).join(", ")} ở ${oppositeOf(palaces, palace).name}`];
    const heavy = [...supportingStars(palace).filter((star) => HEAVY_SUPPORT.has(star.name)), ...challengeStars(palace).filter((star) => HEAVY_CHALLENGE.has(star.name))].map((star) => star.name);
    const blocked = palace.hasTuan && palace.hasTriet ? ["Tuần, Triệt"] : palace.hasTriet ? ["Triệt"] : palace.hasTuan ? ["Tuần"] : [];
    return `${palace.name} ${own.length ? "có " : ""}${[...main, ...heavy, ...blocked].join(", ")}.`;
}

function basisList(palaces, list) {
    return unique(list).map((palace) => basisOf(palaces, palace)).join(" ");
}

function crossLine(palaces, name, first, second) {
    return verdicts.CROSS[name][`${toneOf(byName(palaces, first))}+${toneOf(byName(palaces, second))}`];
}

function rangeOf(palace) {
    return `${palace.decadeStart}-${palace.decadeEnd}`;
}

// ---- Từng năm một: điểm mỗi mặt lấy từ sao lưu tại cung đó và cung đối ----

const YEAR_WEIGHT = { "Hóa Lộc": 3, "Lộc Tồn": 2, "Hóa Quyền": 1.5, "Hóa Khoa": 1.5, "Thiên Mã": 0.5, "Hóa Kỵ": -3, "Kình Dương": -2, "Đà La": -1.5, "Thái Tuế": -1, "Tang Môn": -1, "Bạch Hổ": -1, "Thiên Khốc": -0.5, "Thiên Hư": -0.5 };
const YEAR_SUBJECTS = ["Quan Lộc", "Tài Bạch", "Phu Thê", "Tật Ách"];

function scoreYearPalace(palace, moving) {
    const opposite = (palace.id + 5) % 12 + 1;
    const hits = moving.filter((star) => star.palace === palace.id || star.palace === opposite).map((star) => {
        const name = movingBaseName(star.name);
        const clash = name === "Hóa Kỵ" && star.palace === palace.id && palace.stars.some((item) => item.name === "Hóa Kỵ") ? -1 : 0;
        return { name, own: star.palace === palace.id, points: ((YEAR_WEIGHT[name] || 0) + clash) * (star.palace === palace.id ? 1 : 0.4) };
    });
    return { score: hits.reduce((sum, hit) => sum + hit.points, 0), hits };
}

function buildYear(palaces, birth, year) {
    const branch = (0, core_1.getYearBranch)(year);
    const moving = (0, fortune_1.placeAnnualMovingStars)((0, core_1.getYearStem)(year), branch, birth.stars);
    const subjects = Object.fromEntries([...YEAR_SUBJECTS, "Điền Trạch"].map((name) => [name, scoreYearPalace(byName(palaces, name), moving)]));
    const minor = getPalace(palaces, (0, fortune_1.getMinorFortunePalace)(birth.branch, branch, birth.gender));
    return {
        year, age: year - birth.year + 1, subjects, minor,
        horse: getPalace(palaces, moving.find((star) => star.name === "Lưu Thiên Mã").palace),
        cycle: getPalace(palaces, branch),
        total: YEAR_SUBJECTS.reduce((sum, name) => sum + subjects[name].score, 0) + Math.max(-4, Math.min(4, balanceScore(minor)))
    };
}

function yearTone(result) {
    if (result.score >= 1.5)
        return "good";
    if (result.score <= -1.5)
        return "hard";
    return result.hits.some((hit) => Math.abs(hit.points) >= 1) ? "mixed" : "quiet";
}

function yearCause(entry, name) {
    const { score, hits } = entry.subjects[name];
    const main = hits.filter((hit) => hit.points * score > 0).sort((a, b) => Math.abs(b.points) - Math.abs(a.points))[0];
    const cause = main ? verdicts.CAUSE[name][main.name] || verdicts.CAUSE[name].other : "";
    return name === "Phu Thê" && entry.age >= 60 ? cause.split(", có người tốt")[0] : cause;
}

function yearsByTone(years, name, tone) {
    const sign = tone === "good" ? -1 : 1;
    const strong = years.filter((entry) => yearTone(entry.subjects[name]) === tone)
        .sort((a, b) => sign * (a.subjects[name].score - b.subjects[name].score) || a.year - b.year).slice(0, 3);
    return { best: strong[0], list: strong.map((entry) => entry.year).sort((a, b) => a - b) };
}

// Ví dụ: "Năm khá: 2031, 2033 và 2034. Rõ nhất là 2034, có thêm nguồn thu."
function yearSentence(years, name, tone, label) {
    const { best, list } = yearsByTone(years, name, tone);
    if (!best)
        return "";
    const cause = yearCause(best, name);
    return list.length > 1 ? `${label}: ${formatList(list)}. Rõ nhất là ${best.year}, ${cause}.` : `${label}: ${best.year}, ${cause}.`;
}

function yearsParagraph(years, name, labels) {
    if (years.length < 3)
        return "";
    const good = yearSentence(years, name, "good", labels[0]);
    const hard = yearSentence(years, name, "hard", labels[1]);
    const span = `Mười năm từ ${years[0].year} đến ${years[years.length - 1].year}`;
    if (!good && !hard)
        return `${span}: không có năm nào nổi bật hẳn về ${labels[2]}, tốt xấu đều ở mức nhẹ.`;
    return [`${span}.`, good || `Không có năm nào thật nổi bật về ${labels[2]}.`, hard || "Không có năm nào đáng lo."].join(" ");
}

function moveYearsLine(years) {
    const list = years.filter((entry) => entry.age >= 20 && entry.age < 65 && (entry.minor.name === "Thiên Di" || ["Quan Lộc", "Thiên Di"].includes(entry.horse.name))).slice(0, 3);
    return list.length ? `Dễ đổi việc hoặc đổi chỗ: ${formatList(list.map((entry) => entry.year))}.` : "";
}

function homeYearsLine(years) {
    const adult = years.filter((entry) => entry.age >= 22 && entry.age < 75);
    return [yearSentence(adult, "Điền Trạch", "good", "Mua bán, sửa chữa nhà đất thuận"), yearSentence(adult, "Điền Trạch", "hard", "Nhà đất dễ trục trặc")].filter(Boolean).join(" ");
}

function loveYearsLine(years) {
    const list = years.filter((entry) => entry.age >= 20 && entry.age < 60 && (entry.minor.name === "Phu Thê" || entry.cycle.name === "Phu Thê")).slice(0, 3);
    return list.length ? `Dễ có chuyện lớn về tình cảm như gặp người mới, cưới hỏi hoặc phải quyết định: ${formatList(list.map((entry) => entry.year))}.` : "";
}

// Quãng mười năm khá nhất và khó nhất của một mặt trong tuổi đi làm.
function decadeWindow(palaces, name, bonus, words, nominalAge) {
    const rate = (palace) => balanceScore(palace) + palace.stars.filter((star) => bonus.includes(star.name)).length * 1.5 + (palace.name === name ? 1.5 : 0);
    const working = palaces.filter((palace) => palace.decadeStart >= 18 && palace.decadeStart < 56).sort((a, b) => rate(b) - rate(a));
    const best = working[0];
    const worst = working[working.length - 1];
    const describe = (label, palace) => `${label} là ${rangeOf(palace)} tuổi${palace.decadeEnd < nominalAge ? ", đã qua" : ""}.`;
    return [toneOf(best) === "hard" ? "" : describe(words[0], best), toneOf(worst) === "good" ? "" : describe(words[1], worst)].filter(Boolean).join(" ");
}

const ADVICE = /(?:^|\s)(?:nên|phải|đừng|chờ|tránh)\s/u;

function topicContent(palaces, key, table, name, related, nominalAge) {
    const primary = byName(palaces, name);
    const tone = toneOf(primary);
    const profile = majorKey(palaces, primary);
    const [headline, body, takeaway] = table[profile];
    const outcome = pickBy(verdicts.OUTCOME[key][tone], primary).replace(nominalAge >= 60 ? ", không nên cưới vội" : /$^/u, "");
    const talented = tone === "hard" && verdicts.TALENTED[key].includes(profile);
    const lifted = tone === "good" && verdicts.ROUGH[key].includes(profile) ? verdicts.BRIDGE[key].lifted : "";
    // Khiếu tốt mà kết quả xấu: chỉ giữ phần nói về khiếu, bỏ phần hứa kết quả.
    const firstLine = body.split(/(?<=\.)\s/u)[0];
    const blocked = { career: [headline.replace(/, (?:lên|càng|đi lên)[^,.]*(?:,[^,.]*)*\./u, "."), firstLine], money: [firstLine], love: [body] }[key];
    const empty = majorStars(primary).length ? "" : verdicts.EMPTY_NOTE[key];
    const young = nominalAge < 18;
    const old = nominalAge >= (key === "career" ? 65 : 60);
    const kept = nominalAge >= 65 && ADVICE.test(related) ? "" : related;
    const lead = talented ? [verdicts.BRIDGE[key].talented, ...blocked] : tone === "hard" ? [headline, body] : [body, lifted];
    return {
        headline: tone === "hard" ? outcome : headline,
        lead: [young ? verdicts.LATER[key] : "", ...lead, empty].filter(Boolean).join(" "),
        proof: [kept ? "" : verdicts.LOOK_BACK, tone === "hard" ? "" : outcome, palaceDetails(primary, 2, { follows: tone !== "mixed" || verdicts.TALENTED[key].includes(profile) }), kept].filter(Boolean).join(" "),
        takeaway: young ? verdicts.TAKEAWAY_YOUNG[key] : old ? verdicts.TAKEAWAY_OLD[key] : talented && key === "career" ? verdicts.TAKEAWAY_BLOCKED : takeaway,
        basis: basisOf(palaces, primary)
    };
}

function selfContent(palaces, life, nominalAge) {
    const [headline, body, strength, trap] = verdicts.SELF[majorKey(palaces, life)];
    const major = majorStars(life);
    const reserve = major.length ? "" : `${verdicts.EMPTY_NOTE.self} ${pickBy(verdicts.RESERVE, life)}`;
    const stress = major.length ? text.STRESS[major[0].id] : text.EMPTY_STRESS;
    return {
        headline, paragraphs: [
            [nominalAge < 18 ? verdicts.LATER.self : "", body, reserve].filter(Boolean).join(" "),
            [palaceDetails(life, 2, { skip: nominalAge < 18 ? /tình cảm/u : null }), stress].filter(Boolean).join(" "),
            `Điểm mạnh nên dùng: ${strength}`,
            `Thói quen hay làm hỏng việc: ${trap}`
        ],
        basis: basisOf(palaces, life)
    };
}

function baseTones(palace) {
    const major = majorStars(palace);
    return major.length ? major.map((star) => text.toneInPalace(star.id, palace.name)) : [text.toneInPalace("empty", palace.name)];
}

function siblingLine(siblings) {
    const tone = toneOf(siblings);
    const base = baseTones(siblings);
    const turned = (tone === "good" && base.includes("-")) || (tone === "hard" && base.every((item) => item === "+"));
    return turned ? verdicts.SIBLING_TURN[tone] : verdicts.SIBLING[tone];
}

function familyContent(palaces) {
    const parents = byName(palaces, "Phụ Mẫu");
    const friends = byName(palaces, "Nô Bộc");
    const siblings = byName(palaces, "Huynh Đệ");
    const children = byName(palaces, "Tử Tức");
    const [headline, body, takeaway] = verdicts.FAMILY[`${toneOf(parents)}+${toneOf(friends)}`];
    return {
        headline, takeaway, paragraphs: [
            [body, palaceDetails(parents, 1)].filter(Boolean).join(" "),
            [siblingLine(siblings), mainMeaning(children), verdicts.CHILDREN[toneOf(children)]].filter(Boolean).join(" ")
        ],
        basis: basisList(palaces, [parents, friends, siblings, children])
    };
}

function healthContent(palaces, years, nominalAge) {
    const primary = byName(palaces, "Tật Ách");
    const tone = toneOf(primary);
    return {
        headline: pickBy(verdicts.HEALTH_HEAD[tone], primary),
        paragraphs: [
            `${text.TOPIC.health[guidingStars(palaces, primary)[0].id]} ${crossLine(palaces, "healthMind", "Tật Ách", "Phúc Đức")} ${palaceDetails(primary, 2)}`,
            yearsParagraph(years, "Tật Ách", ["Năm khỏe", "Năm cần giữ sức", "sức khỏe"]),
            "Phần này luận theo Tử Vi truyền thống, chỉ để tham khảo, không thay cho chẩn đoán của bác sĩ."
        ],
        takeaway: nominalAge < 18 ? verdicts.TAKEAWAY_YOUNG.health : verdicts.HEALTH_TIP[tone],
        basis: basisList(palaces, [primary, byName(palaces, "Phúc Đức")])
    };
}

function mainMeaning(palace) {
    const major = majorStars(palace);
    return major.length ? major.map((star) => plain(text.STAR_PALACE[star.id][palace.name], "palace")).join(" ") : plain(text.EMPTY_PALACE[palace.name], "empty");
}

// Phần tra cứu theo cung: ngắn, chỉ nói điều cung đó cho biết. Câu ngược chiều với mức của cung tách thành đoạn riêng.
function palaceContent(palaces, palace) {
    const tone = toneOf(palace);
    const major = majorStars(palace);
    const base = major.length
        ? major.map((star) => ({ tone: text.toneInPalace(star.id, palace.name), line: plain(text.STAR_PALACE[star.id][palace.name], "palace") }))
        : [{ tone: text.toneInPalace("empty", palace.name), line: plain(text.EMPTY_PALACE[palace.name], "empty") }];
    const own = splitPieces(base, tone);
    const extra = splitPieces(detailPieces(palace), tone);
    const lines = (list) => list.map((piece) => piece.line);
    const main = lines([...own.main, ...extra.main.slice(0, 3 - Math.min(1, extra.side.length))]);
    const side = lines([...own.side, ...extra.side.slice(0, 2)]);
    const block = blockLine(palace);
    return {
        headline: `${sentenceStart(text.AREA[palace.name])} ${pickBy(verdicts.PALACE_STATE[tone], palace)}.`,
        paragraphs: main.length
            ? [[...main, block].filter(Boolean).join(" "), side.length ? `${verdicts.SIDE_LABEL[tone]}${lowerStart(side.join(" "))}` : ""]
            : [[...side, verdicts.SIDE_ONLY[tone], block].filter(Boolean).join(" ")],
        basis: basisOf(palaces, palace)
    };
}

function anchorContent(palaces) {
    const sorted = [...palaces].sort((a, b) => balanceScore(b) - balanceScore(a));
    const best = sorted[0];
    const worst = sorted[sorted.length - 1];
    return { paragraphs: [verdicts.ANCHOR[best.name][0], verdicts.ANCHOR[worst.name][1]], basis: basisList(palaces, [best, worst]) };
}

const SUBJECT_LABELS = {
    "": { "Quan Lộc": "công việc", "Tài Bạch": "tiền bạc", "Phu Thê": "tình cảm", "Tật Ách": "sức khỏe" },
    _YOUNG: { "Quan Lộc": "học hành", "Tài Bạch": "chi tiêu", "Phu Thê": "bạn bè", "Tật Ách": "sức khỏe" },
    _OLD: { "Quan Lộc": "uy tín", "Tài Bạch": "tiền bạc", "Phu Thê": "nghĩa vợ chồng", "Tật Ách": "sức khỏe" }
};

function subjectNames(entry, tone, stage) {
    return YEAR_SUBJECTS.filter((name) => yearTone(entry.subjects[name]) === tone).map((name) => SUBJECT_LABELS[stage][name]);
}

function yearSummary(entry, stage) {
    const good = subjectNames(entry, "good", stage);
    const hard = subjectNames(entry, "hard", stage);
    if (!good.length && !hard.length)
        return "Không có mặt nào quá tốt hay quá xấu.";
    return [good.length ? `Thuận về ${formatList(good)}.` : "", hard.length ? `Cẩn thận về ${formatList(hard)}.` : ""].filter(Boolean).join(" ");
}

// Việc chính của năm theo tiểu hạn, chỉnh theo tuổi và theo mức thuận khó của chính mặt đó.
function yearMain(entry) {
    const stage = lifeStage(entry.age);
    const name = entry.minor.name;
    if (name === "Tật Ách" && yearTone(entry.subjects[name]) === "good")
        return "Chuyện sức khỏe được chú ý, bệnh cũ dễ chữa xong.";
    if (!stage && entry.age < 24 && name === "Tử Tức")
        return "Có một công việc hoặc kế hoạch riêng bắt đầu.";
    if (!stage && entry.age < 22 && name === "Phu Thê")
        return "Có chuyện yêu đương hoặc chuyện với người thân nhất.";
    return plain(byStage("YEAR_PALACE", name, stage), "year");
}

// Nét gốc của cung tiểu hạn, chỉ giữ câu cùng chiều với mức của năm để không nói ngược mục bên dưới.
function yearDetails(palace, entry) {
    const tone = entry.subjects[palace.name] ? yearTone(entry.subjects[palace.name]) : "mixed";
    if (tone !== "good" && tone !== "hard")
        return palaceDetails(palace, 2);
    return splitPieces(detailPieces(palace), tone === "good" ? "good" : "hard").main.slice(0, 2).map((piece) => piece.line).join(" ");
}

function natalNote(value) {
    return value ? `Lá số vốn có sẵn: ${lowerStart(value)}` : "";
}

function yearLine(entry) {
    return `${entry.year} (${entry.age} tuổi): ${yearMain(entry)} ${yearSummary(entry, lifeStage(entry.age))}`;
}

function decadeYearsLine(palaces, birth, palace) {
    if (!birth)
        return "";
    const years = Array.from({ length: 10 }, (_, index) => buildYear(palaces, birth, birth.year + palace.decadeStart - 1 + index)).sort((a, b) => b.total - a.total);
    const describe = (entry, names) => `${entry.year} (${entry.age} tuổi${names.length ? `, ${formatList(names)}` : ""})`;
    const [best, worst] = [years[0], years[9]];
    return `Trong mười năm này, khá nhất là ${describe(best, subjectNames(best, "good", lifeStage(best.age)))}. Khó nhất là ${describe(worst, subjectNames(worst, "hard", lifeStage(worst.age)))}.`;
}

function decadeMeaning(palaces, palace, index) {
    const major = majorStars(palace);
    if (index === 0)
        return major.length ? sentenceStart(text.CHILD[major[0].id].replace(/^[^:]+: /u, "")) : "Lúc nhỏ hay thay đổi theo người nuôi dạy, sức khỏe chưa vững.";
    if (major.length)
        return major.filter((star) => toneOf(palace) !== "hard" || !text.CALM_DECADE.includes(star.id)).map((star) => plain(text.STAR_DECADE[star.id], "decade")).join(" ");
    const emptyBefore = palaces.filter((item) => !majorStars(item).length && item.decadeStart < palace.decadeStart).length;
    return verdicts.DECADE_EMPTY[emptyBefore % verdicts.DECADE_EMPTY.length];
}

function decadeIntro(palace, form) {
    const turn = verdicts.DECADE_TURN[palace.name] && verdicts.DECADE_TURN[palace.name][toneOf(palace)];
    return turn ? turn[form === "short" ? 0 : 1] : (form === "short" ? text.DECADE_SHORT : text.DECADE_LONG)[palace.name];
}

const TONE_LEVEL = { hard: 0, mixed: 1, good: 2 };

// Lời rút ra của quãng hiện tại phải tính cả tuổi, số năm còn lại và quãng kế tiếp.
function decadeTip(palaces, birth, palace, next, nominalAge) {
    const stage = lifeStage(nominalAge);
    if (stage)
        return verdicts.DECADE_TIP[stage === "_YOUNG" ? "young" : "old"];
    const tone = toneOf(palace);
    if (nominalAge - palace.decadeStart >= 7 && next) {
        const change = TONE_LEVEL[toneOf(next)] - TONE_LEVEL[tone];
        return verdicts.DECADE_TIP[change > 0 ? "better" : change < 0 ? "worse" : "same"].replace("{age}", next.decadeStart);
    }
    const left = Array.from({ length: palace.decadeEnd - nominalAge + 1 }, (_, index) => buildYear(palaces, birth, birth.year + nominalAge - 1 + index)).sort((a, b) => b.total - a.total);
    return verdicts.DECADE_TIP[tone].replace("{year}", left[0].year);
}

function decadeContent(palaces, ordered, index, activeId, nominalAge, birth) {
    const palace = ordered[index];
    const tone = toneOf(palace);
    const active = palace.id === activeId;
    const elder = palace.decadeStart >= 74;
    const year = nominalAge - palace.decadeStart + 1;
    const stage = year <= 3 ? "mọi thứ còn đang đổi, chưa cần vội kết luận tốt xấu" : year <= 7 ? "đang ở giữa quãng, tốt xấu thể hiện rõ nhất" : "sắp hết quãng này";
    const next = ordered[index + 1];
    return {
        headline: index === 0 || elder ? "" : verdicts.DECADE_HEAD[tone][index % 3],
        paragraphs: [
            elder ? text.ELDER[palace.name] : [decadeIntro(palace, "long"), decadeMeaning(palaces, palace, index), index === 0 ? "" : palaceDetails(palace, active ? 3 : 1)].filter(Boolean).join(" "),
            index === 0 || elder ? "" : decadeYearsLine(palaces, birth, palace),
            active ? `Đây là quãng hiện tại. Năm ${birth.year + nominalAge - 1} là ${nominalAge} tuổi mụ, năm thứ ${year} trong mười năm${lifeStage(nominalAge) ? "" : `, ${stage}`}.` : "",
            active && next ? `Từ ${next.decadeStart} tuổi chuyển sang quãng mới, chuyện ${text.NOUN[next.name]} sẽ nổi lên thay cho ${text.NOUN[palace.name]}.` : ""
        ],
        takeaway: active ? decadeTip(palaces, birth, palace, next, nominalAge) : "",
        basis: basisOf(palaces, palace)
    };
}

const TONE_WORDS = { good: "thuận", mixed: "có lên có xuống", hard: "vất vả" };

function timelineParagraphs(palaces, activeDecadePalaceId) {
    const ordered = [...palaces].sort((a, b) => a.decadeStart - b.decadeStart);
    const activeIndex = ordered.findIndex((palace) => palace.id === activeDecadePalaceId);
    const start = activeIndex < 0 ? 0 : Math.max(0, Math.min(activeIndex - 1, 5));
    return ordered.slice(start, start + 5).map((palace) => {
        const current = palace.id === activeDecadePalaceId ? " Đây là quãng hiện tại." : "";
        return `${rangeOf(palace)} tuổi (${TONE_WORDS[toneOf(palace)]}): ${palace.decadeStart >= 74 ? text.ELDER[palace.name] : decadeIntro(palace, "short")}${current}`;
    });
}

function movingNames(palace, field) {
    return (palace[field] || []).map((star) => star.name);
}

function movingTone(stars) {
    const support = stars.filter((star) => star.group.endsWith("support")).length;
    const challenge = stars.filter((star) => star.group.endsWith("malefic")).length;
    if (!support && !challenge)
        return "quiet";
    return support > challenge ? "good" : challenge > support ? "hard" : "mixed";
}

function momentContent(parts, field, used, stage) {
    const paragraphs = parts.map(({ palace, label }) => {
        const tone = movingTone(palace[field] || []);
        const lines = tone === "quiet" ? verdicts.QUIET_MONTH[toneOf(palace)] : text.MOVE_TILT[tone];
        const order = used.get(lines) || 0;
        used.set(lines, order + 1);
        return `${label} ${byStage("MONTH_PALACE", palace.name, stage)} ${lines[order % lines.length]}`;
    });
    const basis = parts.map(({ palace }) => {
        const names = movingNames(palace, field);
        return `Vận ở cung ${palace.name}${names.length ? `, có ${formatList(names)}` : ""}.`;
    }).join(" ");
    return { paragraphs, basis };
}

function annualBasis(palaces, primary, entry) {
    const own = movingNames(primary, "annualStars");
    const across = entry.subjects[primary.name].hits.filter((hit) => !hit.own && Math.abs(hit.points) >= 0.6).map((hit) => `Lưu ${hit.name}`);
    const parts = [own.length ? `có ${formatList(own)}` : "không có sao lưu tại cung này", across.length ? `cung đối là ${oppositeOf(palaces, primary).name} có ${formatList(across)}` : ""];
    return `Năm ${entry.year} ${parts.filter(Boolean).join(", ")}.`;
}

function annualContent(palaces, name, entry, years, stage) {
    const primary = byName(palaces, name);
    const result = entry.subjects[name];
    const tone = yearTone(result);
    const label = SUBJECT_LABELS[stage][name];
    const [headline, ...rest] = plain(byStage("YEAR_TOPIC", name, stage)[tone], "yearTopic").replace(/^.*không có sao lưu, /u, `Năm ${entry.year} `).replace(/^Năm nay/u, `Năm ${entry.year}`).replace(" năm nay", "").split(/(?<=[.!?])\s+/u);
    const focused = tone === "quiet" && !stage && entry.minor.name === name ? verdicts.YEAR_FOCUS[name] : null;
    const cause = !stage && tone !== "quiet" ? yearCause(entry, name) : "";
    const others = years.filter((item) => item.year > entry.year);
    const nextGood = others.find((item) => yearTone(item.subjects[name]) === "good");
    const nextHard = others.find((item) => yearTone(item.subjects[name]) === "hard");
    const rank = years.filter((item) => item.subjects[name].score > result.score).length + 1;
    const place = rank <= 3 && tone !== "hard" ? `So với chín năm sau đó, ${entry.year} thuộc nhóm khá nhất về ${label}.` : rank >= 8 && tone !== "good" ? `So với chín năm sau đó, ${entry.year} thuộc nhóm khó nhất về ${label}.` : `So với chín năm sau đó, ${entry.year} ở mức giữa về ${label}.`;
    const ahead = [nextGood ? `Năm khá gần nhất là ${nextGood.year}.` : "", nextHard ? `Năm phải giữ gần nhất là ${nextHard.year}.` : ""].filter(Boolean).join(" ");
    const tips = verdicts[`YEAR_TIP${stage}`][name];
    return {
        headline: focused ? `Năm ${entry.year} ${focused[0]}` : headline,
        paragraphs: [
            [focused ? focused[1] : rest.join(" "), cause ? `Lý do chính: ${cause}.` : ""].filter(Boolean).join(" "),
            `${place} ${ahead}`.trim()
        ],
        takeaway: tone === "good" ? tips[0] : tone === "hard" ? tips[1] : "",
        basis: `${basisOf(palaces, primary)} ${annualBasis(palaces, primary, entry)}`
    };
}

// Năm có nhiều mặt khó thì ưu tiên lời giữ, tối đa hai mặt.
function yearTakeaway(entry, stage) {
    const tips = verdicts[`YEAR_TIP${stage}`];
    const sorted = [...YEAR_SUBJECTS].sort((a, b) => entry.subjects[b].score - entry.subjects[a].score);
    const good = sorted.filter((name) => yearTone(entry.subjects[name]) === "good").slice(0, 1);
    const hard = sorted.reverse().filter((name) => yearTone(entry.subjects[name]) === "hard").slice(0, 2);
    return [...(hard.length < 2 ? good.map((name) => tips[name][0]) : []), ...hard.map((name) => tips[name][1])].join(" ") || "Năm bình thường, hợp làm cho xong những việc đã để lâu.";
}

function buildInterpretations(params) {
    const { palaces, stars, viewScope = "legacy", monthlyFortunes = [], lifePalace, bodyPalace, nominalAge, birthElement, bureauElement, birthLunarYear, birthYearBranch, gender, activeDecadePalaceId, annualDecadePalaceId, minorFortunePalaceId, yearBranchPalaceId, monthlyPalaceId, dailyPalaceId, hourlyPalaceId, viewYear, viewYearCanChi, viewMonth, viewLeap, monthCanChi, viewDay, viewDayCanChi, viewHourBranch, viewHourCanChi } = params;
    const items = [];
    const add = (id, topic, title, content) => items.push(makeItem(id, topic, title, content));
    const stage = lifeStage(nominalAge);
    const usedLines = new Map();
    const find = (id) => (id ? getPalace(palaces, id) : null);
    const life = find(lifePalace);
    const body = find(bodyPalace);
    const activeDecade = find(activeDecadePalaceId);
    const annualDecade = find(annualDecadePalaceId);
    const minorFortune = find(minorFortunePalaceId);
    const hasAnnualScope = Number.isInteger(viewYear) && Boolean(minorFortune) && Boolean(find(yearBranchPalaceId));
    const orderedDecades = [...palaces].sort((a, b) => a.decadeStart - b.decadeStart);
    const activeIndex = orderedDecades.findIndex((palace) => palace.id === activeDecadePalaceId);
    const birth = { year: birthLunarYear, branch: birthYearBranch, gender, stars };
    const years = Array.from({ length: 10 }, (_, index) => buildYear(palaces, birth, birthLunarYear + nominalAge - 1 + index));
    const thisYear = years[0];
    const adultYears = years.filter((entry) => entry.age >= 18);
    const workYears = adultYears.filter((entry) => entry.age < 70);

    const career = topicContent(palaces, "career", verdicts.CAREER, "Quan Lộc", crossLine(palaces, "careerMoney", "Quan Lộc", "Tài Bạch"), nominalAge);
    const money = topicContent(palaces, "money", verdicts.MONEY, "Tài Bạch", crossLine(palaces, "moneyHome", "Tài Bạch", "Điền Trạch"), nominalAge);
    const love = topicContent(palaces, "love", verdicts.LOVE, "Phu Thê", crossLine(palaces, "loveSelf", "Phu Thê", "Mệnh"), nominalAge);
    const family = familyContent(palaces);
    const health = healthContent(palaces, years, nominalAge);

    add("overview-structure", "Tổng quan", "Con người", selfContent(palaces, life, nominalAge));
    add("overview-summary", "Tổng quan", "Tóm tắt các mặt", {
        paragraphs: [["Công việc", career], ["Tiền bạc", money], ["Tình cảm", love], ["Gia đình, bạn bè", family], ["Sức khỏe", health]].map(([label, content]) => `${label}: ${sentenceStart(content.headline.replace(new RegExp(`^${label} (?:là )?`, "u"), ""))}`)
    });
    add("overview-capacity", "Tổng quan", "Chỗ dựa và chỗ hao sức", anchorContent(palaces));
    add("overview-years", "Tổng quan", "Mười năm tới", {
        paragraphs: [`Mỗi năm có một việc nổi lên. Tuổi ghi bên cạnh là tuổi mụ.`, ...years.map(yearLine)],
        basis: "Việc chính của năm xét theo tiểu hạn, thuận hay khó xét theo sao lưu."
    });
    add("overview-timeline", "Tổng quan", "Từng quãng đời", {
        paragraphs: ["Mỗi quãng dài mười năm, tính theo tuổi mụ.", ...timelineParagraphs(palaces, activeDecadePalaceId)],
        basis: "Xét theo đại hạn."
    });
    if (hasAnnualScope) {
        add("overview-period", "Tổng quan", `Việc nên để ý trong năm ${viewYearCanChi}`, {
            headline: yearSummary(thisYear, stage),
            paragraphs: [`Năm ${viewYear} ${lowerStart(yearMain(thisYear))}`],
            takeaway: yearTakeaway(thisYear, stage),
            basis: `${activeDecade ? `Đại hạn ở ${activeDecade.name}, tiểu hạn ở ${minorFortune.name}.` : `Chưa vào đại hạn đầu tiên, tiểu hạn ở ${minorFortune.name}.`}`
        });
    }

    add("career-synthesis", "Sự nghiệp", "Đường nghề nghiệp", {
        ...career, paragraphs: [
            career.lead, career.proof,
            decadeWindow(palaces, "Quan Lộc", ["Hóa Quyền", "Hóa Khoa", "Hóa Lộc"], ["Quãng dễ tiến nhất", "Quãng hay phải đổi hoặc làm lại"], nominalAge),
            [yearsParagraph(workYears, "Quan Lộc", ["Năm thuận", "Năm dễ trục trặc", "công việc"]), moveYearsLine(years)].filter(Boolean).join(" ")
        ],
        basis: basisList(palaces, [byName(palaces, "Quan Lộc")])
    });
    add("finance-synthesis", "Tài chính", "Tiền bạc và tài sản", {
        ...money, paragraphs: [
            money.lead, money.proof,
            decadeWindow(palaces, "Tài Bạch", ["Hóa Lộc", "Lộc Tồn"], ["Quãng làm ra tiền khá nhất", "Quãng dễ hụt tiền nhất"], nominalAge),
            yearsParagraph(adultYears, "Tài Bạch", ["Năm khá", "Năm dễ hao tiền", "tiền bạc"]),
            homeYearsLine(years)
        ],
        basis: basisList(palaces, [byName(palaces, "Tài Bạch"), byName(palaces, "Điền Trạch")])
    });
    add("relationship-synthesis", "Tình cảm", "Tình duyên và hôn nhân", {
        ...love, paragraphs: [love.lead, love.proof, [yearsParagraph(adultYears, "Phu Thê", ["Năm êm", "Năm dễ giận nhau", "tình cảm"]), loveYearsLine(years)].filter(Boolean).join(" ")]
    });
    add("family-synthesis", "Gia đình - Quan hệ", "Gia đình, bạn bè và con cái", family);
    add("health-synthesis", "Sức khỏe - Nhịp sống", "Sức khỏe và nhịp sống", health);

    const [halfHeadline, halfBody] = verdicts.SECOND_HALF[body.name];
    const relation = (0, fortune_1.getElementRelation)(birthElement, bureauElement);
    add("life-detail", "Mệnh - Thân", "Hoàn cảnh và nửa sau cuộc đời", {
        headline: halfHeadline,
        paragraphs: [halfBody, `${verdicts.FIT[relation.code] || verdicts.FIT.neutral} ${crossLine(palaces, "selfTravel", "Mệnh", "Thiên Di")}`],
        basis: `Thân cư ${body.name}. Bản mệnh hành ${birthElement}, Cục hành ${bureauElement}. ${basisOf(palaces, byName(palaces, "Thiên Di"))}`
    });
    palaces.forEach((palace) => add(`palace-${palace.id}`, "12 cung", `${palace.name} tại ${palace.branch}`, palaceContent(palaces, palace)));

    if (viewScope === "natal_overview") {
        orderedDecades.forEach((decade, index) => (decade.decadeStart < 95 || decade.id === activeDecadePalaceId) && add(`decade-${decade.decadeStart}`, "Đại vận", `Đại hạn ${rangeOf(decade)} tuổi`, decadeContent(palaces, orderedDecades, index, activeDecadePalaceId, nominalAge, birth)));
    }
    else if (activeDecade) {
        add("decade-main", "Đại vận", `Đại hạn ${rangeOf(activeDecade)} tuổi`, decadeContent(palaces, orderedDecades, activeIndex, activeDecadePalaceId, nominalAge, birth));
    }
    else if (hasAnnualScope) {
        const first = orderedDecades[0];
        add("decade-before-start", "Đại vận", "Trước đại hạn đầu tiên", {
            paragraphs: [`Tuổi mụ ${nominalAge} chưa vào đại hạn. Quãng mười năm đầu tiên bắt đầu lúc ${first.decadeStart} tuổi. ${decadeMeaning(palaces, first, 0)}`],
            basis: `Đại hạn đầu ở cung ${first.name}.`
        });
    }

    if (hasAnnualScope) {
        const annualTopic = `Vận hạn ${viewYear}`;
        const focusIds = [activeDecadePalaceId, annualDecadePalaceId, minorFortunePalaceId, yearBranchPalaceId];
        add("year-synthesis", annualTopic, `Việc chính trong năm ${viewYearCanChi}`, {
            headline: yearMain(thisYear),
            paragraphs: [
                [stage && text[`YEAR_PALACE${stage}`][minorFortune.name] ? "" : natalNote(yearDetails(minorFortune, thisYear)), annualDecade && annualDecade.id !== minorFortune.id ? `Bên cạnh đó còn chuyện ${byStage("NOUN", annualDecade.name, stage)}. ${verdicts.SIDE_YEAR[toneOf(annualDecade)]}` : ""].filter(Boolean).join(" "),
                activeDecade ? `Năm này nằm trong quãng ${rangeOf(activeDecade)} tuổi, quãng ${TONE_WORDS[toneOf(activeDecade)]}, xoay quanh chuyện ${byStage("NOUN", activeDecade.name, stage)}.` : `Tuổi này còn nhỏ, việc trong năm chủ yếu do cha mẹ lo. ${yearSummary(thisYear, stage)}`
            ],
            basis: `Tiểu hạn ở ${minorFortune.name}${annualDecade ? `, lưu đại hạn ở ${annualDecade.name}` : ""}${activeDecade ? `, đại hạn ở ${activeDecade.name}` : ""}. ${(0, patterns_1.buildActivationParagraph)(palaces, focusIds, `Năm ${viewYear}`)}`
        });
        const titles = { "Quan Lộc": { _YOUNG: "Học hành", _OLD: "Uy tín" }[stage] || "Công việc", "Tài Bạch": "Tiền bạc", "Phu Thê": { _YOUNG: "Bạn bè", _OLD: "Tình nghĩa vợ chồng" }[stage] || "Tình cảm", "Tật Ách": "Sức khỏe" };
        const ids = { "Quan Lộc": "year-career", "Tài Bạch": "year-finance", "Phu Thê": "year-relationship", "Tật Ách": "year-health" };
        YEAR_SUBJECTS.forEach((name) => add(ids[name], annualTopic, `${titles[name]} năm ${viewYear}`, annualContent(palaces, name, thisYear, years, stage)));
        add("year-conclusion", annualTopic, `Nhìn lại năm ${viewYear}`, {
            paragraphs: [`Tính cả bốn mặt, năm ${viewYear} đứng thứ ${years.filter((entry) => entry.total > thisYear.total).length + 1} trong mười năm từ ${years[0].year} đến ${years[9].year}. ${yearSummary(thisYear, stage)}`],
            takeaway: yearTakeaway(thisYear, stage),
            basis: `Xét sao lưu tại bốn cung Quan Lộc, Tài Bạch, Phu Thê, Tật Ách và cung tiểu hạn ${minorFortune.name}.`
        });
    }

    if (viewScope !== "legacy" && monthlyFortunes.length) {
        const monthTopic = viewScope === "all_months" ? `Lưu nguyệt năm ${viewYear}` : `Lưu nguyệt tháng ${viewMonth}${viewLeap ? " nhuận" : ""}`;
        monthlyFortunes.forEach((fortune, fortuneIndex) => {
            const parts = fortune.parts.map((part) => ({
                palace: { ...getPalace(palaces, part.palaceId), monthlyStars: part.stars.filter((star) => star.palace === part.palaceId) },
                label: fortune.parts.length > 1 ? `${part.phase}, ${fortune.label.toLowerCase()}` : `${fortune.label} âm lịch`
            }));
            add(`month-synthesis-${fortuneIndex + 1}`, monthTopic, `${fortune.label} âm lịch - ${unique(fortune.parts.map((part) => part.monthCanChi)).join(" / ")}`, momentContent(parts, "monthlyStars", usedLines, stage));
        });
    }
    else if (viewScope === "legacy") {
        const leapLabel = viewLeap ? " nhuận" : "";
        const moment = (id, label, field) => momentContent([{ palace: find(id), label }], field, usedLines, stage);
        add("month-synthesis", `Lưu nguyệt tháng ${viewMonth}${leapLabel}`, `Tổng hợp tháng ${viewMonth} âm lịch - ${monthCanChi}`, moment(monthlyPalaceId, `Tháng ${viewMonth}${leapLabel} âm lịch`, "monthlyStars"));
        add("day-synthesis", `Lưu nhật ngày ${viewDay}`, `Tổng hợp ngày ${viewDay} âm lịch - ${viewDayCanChi}`, moment(dailyPalaceId, `Ngày ${viewDay} âm lịch`, "dailyStars"));
        add("hour-synthesis", `Lưu thời giờ ${viewHourBranch}`, `Tổng hợp giờ ${viewHourCanChi}`, moment(hourlyPalaceId, `Giờ ${viewHourCanChi}`, "hourlyStars"));
    }
    return (0, content_pipeline_1.finalizeInterpretations)(items);
}
