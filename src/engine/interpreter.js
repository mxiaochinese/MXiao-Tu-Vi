"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildInterpretations = buildInterpretations;
const fortune_1 = require("./fortune");
const patterns_1 = require("./patterns");
const content_pipeline_1 = require("./content-pipeline");
const text = require("./readings");

const BRIGHT = ["Miếu", "Vượng", "Đắc"];
const DIM = ["Hãm", "Bất"];

// Trọng số chỉ dùng để chọn giọng luận (thuận, khó, đan xen), không tham gia an sao.
const HEAVY_SUPPORT = new Set(["Lộc Tồn", "Tả Phù", "Hữu Bật", "Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt", "Hóa Lộc", "Hóa Quyền", "Hóa Khoa"]);
const HEAVY_CHALLENGE = new Set(["Kình Dương", "Đà La", "Địa Không", "Địa Kiếp", "Hỏa Tinh", "Linh Tinh", "Hóa Kỵ"]);
const SUPPORT_ORDER = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Lộc Tồn", "Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt", "Văn Xương", "Văn Khúc", "Thiên Mã", "Hồng Loan", "Đào Hoa", "Thiên Hỷ", "Long Trì", "Phượng Các", "Hoa Cái", "Quốc Ấn", "Thiên Quan", "Thiên Phúc", "Giải Thần"];
const CHALLENGE_ORDER = ["Hóa Kỵ", "Địa Kiếp", "Địa Không", "Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Thiên Hình", "Thiên Riêu", "Cô Thần", "Quả Tú", "Thiên Khốc", "Thiên Hư", "Kiếp Sát", "Phá Toái"];
const PAIRED = new Set(text.PAIR_PALACE.flatMap((pair) => pair.names));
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

function movingTone(stars) {
    const support = stars.filter((star) => star.group.endsWith("support")).length;
    const challenge = stars.filter((star) => star.group.endsWith("malefic")).length;
    if (!support && !challenge)
        return "quiet";
    if (support > challenge)
        return "good";
    return challenge > support ? "hard" : "mixed";
}

function guidingStars(palaces, palace) {
    const own = majorStars(palace);
    return own.length ? own : majorStars(oppositeOf(palaces, palace));
}

function movingBaseName(name) {
    return String(name || "").replace(/^(?:Lưu|Nguyệt|Nhật|Thời)\s+(?!Niên)/u, "");
}

// Một số phụ tinh chỉ có nghĩa ở vài cung; nằm ngoài các cung này thì không đưa vào lời luận.
const STAR_SCOPE = {
    "Hồng Loan": ["Mệnh", "Phúc Đức", "Phu Thê", "Thiên Di", "Nô Bộc"],
    "Đào Hoa": ["Mệnh", "Phúc Đức", "Phu Thê", "Thiên Di", "Nô Bộc", "Quan Lộc"],
    "Thiên Riêu": ["Mệnh", "Phúc Đức", "Phu Thê", "Nô Bộc"],
    "Thiên Hỷ": ["Mệnh", "Phúc Đức", "Phu Thê", "Tử Tức", "Quan Lộc", "Thiên Di", "Huynh Đệ", "Điền Trạch"],
    "Thiên Y": ["Mệnh", "Tật Ách"],
    "Thiên Trù": ["Mệnh", "Phúc Đức", "Tài Bạch", "Điền Trạch"],
    "Long Trì": ["Mệnh", "Điền Trạch", "Quan Lộc", "Thiên Di", "Phu Thê", "Tử Tức"],
    "Phượng Các": ["Mệnh", "Điền Trạch", "Quan Lộc", "Thiên Di", "Phu Thê", "Tử Tức"],
    "Hoa Cái": ["Mệnh", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Thiên Di", "Tử Tức"],
    "Quốc Ấn": ["Mệnh", "Quan Lộc", "Thiên Di", "Tài Bạch", "Phụ Mẫu"],
    "Phong Cáo": ["Mệnh", "Quan Lộc", "Thiên Di", "Tử Tức", "Phụ Mẫu"],
    "Thai Phụ": ["Mệnh", "Quan Lộc", "Điền Trạch", "Tử Tức"],
    "Tam Thai": ["Mệnh", "Quan Lộc", "Điền Trạch", "Tài Bạch", "Thiên Di"],
    "Bát Tọa": ["Mệnh", "Quan Lộc", "Điền Trạch", "Tài Bạch", "Thiên Di"],
    "Thiên Tài": ["Mệnh", "Quan Lộc", "Tài Bạch", "Thiên Di", "Tử Tức"],
    "Đường Phù": ["Mệnh", "Quan Lộc", "Điền Trạch"],
    "Lưu Niên Văn Tinh": ["Mệnh", "Quan Lộc", "Phụ Mẫu", "Tử Tức", "Tài Bạch"],
    "Đẩu Quân": ["Mệnh", "Quan Lộc", "Tài Bạch", "Điền Trạch"],
    "Thiên Mã": ["Mệnh", "Quan Lộc", "Tài Bạch", "Điền Trạch", "Thiên Di", "Phúc Đức", "Phu Thê"],
    "Cô Thần": ["Mệnh", "Phúc Đức", "Phu Thê", "Nô Bộc", "Thiên Di", "Huynh Đệ", "Phụ Mẫu"],
    "Quả Tú": ["Mệnh", "Phúc Đức", "Phu Thê", "Nô Bộc", "Thiên Di", "Huynh Đệ", "Phụ Mẫu"],
    "Phá Toái": ["Tài Bạch", "Điền Trạch", "Quan Lộc", "Phu Thê", "Nô Bộc", "Thiên Di"],
    "Ân Quang": ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Quan Lộc", "Nô Bộc", "Thiên Di", "Phu Thê", "Huynh Đệ", "Tử Tức"],
    "Thiên Quan": ["Mệnh", "Phụ Mẫu", "Quan Lộc", "Nô Bộc", "Thiên Di", "Điền Trạch"],
    "Thiên Thọ": ["Mệnh", "Phúc Đức", "Tật Ách", "Phụ Mẫu", "Phu Thê"]
};

function relevant(stars, palace) {
    return stars.filter((star) => !STAR_SCOPE[star.name] || STAR_SCOPE[star.name].includes(palace.name));
}

function starClause(star, palace) {
    const health = palace && palace.name === "Tật Ách" ? text.HEALTH_CLAUSE[movingBaseName(star.name)] : "";
    const clause = health || text.STAR_CLAUSE[star.name] || text.STAR_CLAUSE[movingBaseName(star.name)];
    return clause ? `${star.name}: ${clause}` : "";
}

function clauseSentence(support, challenge, lead = "", palace = null) {
    const good = support.map((star) => starClause(star, palace)).filter(Boolean);
    const bad = challenge.map((star) => starClause(star, palace)).filter(Boolean);
    if (!good.length && !bad.length)
        return "";
    const parts = [...good.map((clause) => `Có ${clauseInline(clause)}.`), ...bad.map((clause) => `Gặp ${clauseInline(clause)}.`)];
    return [lead, ...parts].filter(Boolean).join(" ");
}

function clauseInline(clause) {
    const [name, meaning] = clause.split(": ");
    return `${name}, ${meaning}`;
}

function leadingStars(palace, tone, limit) {
    const major = majorStars(palace);
    const stars = tone === "good"
        ? [...supportingStars(palace).filter((star) => HEAVY_SUPPORT.has(star.name)), ...major.filter((star) => BRIGHT.includes(star.brightness)), ...supportingStars(palace)]
        : [...challengeStars(palace).filter((star) => HEAVY_CHALLENGE.has(star.name)), ...major.filter((star) => DIM.includes(star.brightness)), ...challengeStars(palace)];
    return unique(stars.map((star) => star.name)).slice(0, limit);
}

function fill(template, palace) {
    const support = leadingStars(palace, "good", 2);
    const challenge = leadingStars(palace, "hard", 2);
    return template.replace("{s}", formatList(support)).replace("{c}", formatList(challenge));
}

function makeItem(id, topic, title, paragraphs) {
    const cleanParagraphs = [];
    paragraphs.map((paragraph) => String(paragraph || "").trim()).filter(Boolean).forEach((paragraph) => {
        const previous = cleanParagraphs.length - 1;
        if (previous >= 0 && (paragraph.length < 80 || cleanParagraphs[previous].length < 80))
            cleanParagraphs[previous] = `${cleanParagraphs[previous]} ${paragraph}`;
        else
            cleanParagraphs.push(paragraph);
    });
    return { id, topic, title, paragraphs: cleanParagraphs, body: cleanParagraphs.join("\n\n") };
}

function majorParagraph(palaces, palace) {
    const major = majorStars(palace);
    if (major.length) {
        const lines = major.map((star, index) => {
            const line = text.STAR_PALACE[star.id][palace.name];
            return index ? line.replace(" thủ Mệnh", " cũng thủ Mệnh") : line;
        });
        const special = text.STATE_PALACE[palace.name];
        if (special) {
            const pick = (levels, line) => { const names = major.filter((star) => levels.includes(star.brightness)).map((star) => star.name); return names.length ? line.replace("{m}", formatList(names)) : ""; };
            return [lines.join(" "), [pick(BRIGHT, special[0]), pick(DIM, special[1])].filter(Boolean).join(" ")];
        }
        const states = major.map((star) => (BRIGHT.includes(star.brightness) ? text.STAR_BRIGHT[star.id] : DIM.includes(star.brightness) ? text.STAR_DIM[star.id] : ""));
        return [lines.join(" "), states.filter(Boolean).join(" ")];
    }
    const opposite = oppositeOf(palaces, palace);
    const borrowed = majorStars(opposite).map((star) => text.STAR_BORROW[star.id].replace("{opp}", opposite.name));
    return [text.EMPTY_PALACE[palace.name], borrowed.join(" ")];
}

function minorParagraph(palace) {
    const names = new Set(palace.stars.map((star) => star.name));
    const pairLines = (tone) => text.PAIR_PALACE.filter((pair) => pair.tone === tone).map((pair) => {
        const present = pair.names.filter((name) => names.has(name));
        return present.length ? pair.lines[palace.name].replace("{s}", formatList(present)) : "";
    }).filter(Boolean);
    const transforms = TRANSFORMS.filter((name) => names.has(name)).map((name) => text.TRANSFORM_PALACE[name][palace.name]);
    const rest = (stars) => stars.filter((star) => !PAIRED.has(star.name) && !TRANSFORMS.includes(star.name));
    const crowded = transforms.length + pairLines("support").length + pairLines("challenge").length > 1;
    const good = relevant(rest(supportingStars(palace)), palace).slice(0, crowded ? 1 : 2);
    const bad = relevant(rest(challengeStars(palace)), palace).slice(0, crowded ? 1 : 2);
    return [
        [...transforms, ...pairLines("support"), ...pairLines("challenge")].join(" "),
        clauseSentence(good, bad, "", palace)
    ];
}

function blockerSentence(palace) {
    if (palace.hasTuan && palace.hasTriet)
        return `${palace.name} bị cả Tuần và Triệt, việc thuộc cung này hay trở ngại, phải làm lại mới thành.`;
    if (palace.hasTriet)
        return palace.id % 2 ? `${palace.name} bị Triệt, trước ba mươi tuổi kém thuận, về sau đỡ dần.` : `${palace.name} gặp Triệt, sao tốt giảm tốt, sao xấu bớt xấu, tuổi trẻ hay trắc trở.`;
    if (palace.hasTuan)
        return palace.id % 2 ? `${palace.name} bị Tuần, kết quả đến chậm, sau tuổi trung niên rõ hơn.` : `${palace.name} gặp Tuần, tốt xấu đều giảm, việc hay bị trì hoãn.`;
    return "";
}

const WORK_PALACES = ["Quan Lộc", "Tài Bạch", "Điền Trạch"];
const SELF_PALACES = ["Mệnh", "Phúc Đức", "Thiên Di", "Tật Ách"];
const HARSH_MAJOR = new Set(["that-sat", "pha-quan", "liem-trinh", "cu-mon"]);

function palaceKind(palace) {
    return WORK_PALACES.includes(palace.name) ? "work" : SELF_PALACES.includes(palace.name) ? "self" : "people";
}

function majorPairLine(palace, kind) {
    const pair = text.MAJOR_PAIR[majorStars(palace).map((star) => star.id).sort().join("+")];
    const who = { "Phu Thê": "người bạn đời", "Nô Bộc": "bạn bè", "Phụ Mẫu": "cha mẹ", "Huynh Đệ": "anh chị em" }[palace.name];
    return pair ? (who ? pair[kind].replace("người thân", who) : pair[kind]) : "";
}

function comboLines(palace) {
    const kind = palaceKind(palace);
    return text.STAR_COMBO.filter((combo) => combo[kind] && (!combo.only || combo.only.includes(palace.name))).map((combo) => {
        const found = combo.all.map((group) => palace.stars.filter((star) => group.includes(star.name) || group.includes(star.id)).map((star) => star.name));
        return found.every((names) => names.length) ? combo[kind].replace("{a}", formatList(found[0])).replace("{b}", formatList(found[1])) : "";
    }).filter(Boolean).slice(0, 2);
}

// Khi chính tinh và phụ tinh trái chiều nhau thì nói rõ bên nào mạnh hơn.
function conflictLine(palace) {
    const major = majorStars(palace);
    const tone = toneOf(palace);
    const support = supportingStars(palace).filter((star) => HEAVY_SUPPORT.has(star.name)).map((star) => star.name).slice(0, 2);
    const challenge = challengeStars(palace).filter((star) => HEAVY_CHALLENGE.has(star.name)).map((star) => star.name).slice(0, 2);
    const weak = major.filter((star) => DIM.includes(star.brightness) || (palaceKind(palace) === "people" && HARSH_MAJOR.has(star.id)));
    const strong = major.filter((star) => BRIGHT.includes(star.brightness));
    let lines = null;
    let main = "";
    if (tone === "good" && weak.length && support.length)
        [lines, main] = [text.CONFLICT.saved, formatList(weak.map((star) => star.name))];
    else if (tone === "hard" && strong.length && challenge.length)
        [lines, main] = [text.CONFLICT.spoiled, formatList(strong.map((star) => star.name))];
    else if (tone === "mixed" && support.length && challenge.length)
        lines = text.CONFLICT.crowded;
    return lines ? sentenceStart(lines[palace.id % lines.length].replace("{m}", main).replace("{s}", formatList(support)).replace("{c}", formatList(challenge)).replace("{n}", text.AREA[palace.name])) : "";
}

function combinationSentence(palace) {
    const kind = palaceKind(palace);
    const pair = kind === "self" || palace.name === "Tử Tức" ? "" : majorPairLine(palace, kind);
    const combos = comboLines(palace);
    return [pair, ...combos, combos.length > 1 ? "" : conflictLine(palace)].filter(Boolean).join(" ");
}

function palaceParagraphs(palaces, palace) {
    const [main, state] = majorParagraph(palaces, palace);
    const [strong, small] = minorParagraph(palace);
    const closing = [small, blockerSentence(palace)].filter(Boolean).join(" ");
    const summary = combinationSentence(palace);
    if (strong.length + closing.length < 190)
        return [main, [state, strong, closing].filter(Boolean).join(" "), summary];
    return [[main, state].filter(Boolean).join(" "), strong, closing, summary];
}

function portraitParagraph(life) {
    const major = majorStars(life);
    return major.length ? major.map((star) => text.PORTRAIT[star.id]).join(" ").replace(/(?<=\. )Người này /gu, "Lại ") : text.EMPTY_PORTRAIT;
}

function extremesParagraphs(palaces) {
    const sorted = [...palaces].sort((a, b) => balanceScore(b) - balanceScore(a));
    const best = sorted[0];
    const worst = sorted[sorted.length - 1];
    const reason = (palace, tone, fallback) => {
        const names = formatList(leadingStars(palace, tone, 3));
        return names ? `Cung này có ${names}.` : fallback;
    };
    return [
        `${text.BEST[best.name]} ${reason(best, "good", "Cung này ít sao xấu.")}`,
        `${text.WORST[worst.name]} ${reason(worst, "hard", "Chính tinh ở cung này không sáng.")}`
    ];
}

function overviewTopicParagraph(palaces, topic, label, primaryName, fragments) {
    const primary = byName(palaces, primaryName);
    const guides = guidingStars(palaces, primary);
    const source = majorStars(primary).length ? `${primaryName} có ${formatList(guides.map((star) => star.name))}` : `${primaryName} vô chính diệu, mượn ${formatList(guides.map((star) => star.name))} ở ${oppositeOf(palaces, primary).name}`;
    return `${label}: ${source}. ${sentenceStart((topic === "career" ? "hợp " : "") + guides.map((star) => fragments[star.id]).join("; "))}. ${text.OVERVIEW_TOPIC[topic][toneOf(primary)]}`;
}

function topicParagraphs(palaces, topic, primaryName) {
    const primary = byName(palaces, primaryName);
    const verdict = fill(text.VERDICT[topic][toneOf(primary)], primary);
    const related = Object.entries(text.RELATED[topic]).map(([name, lines]) => lines[toneOf(byName(palaces, name))]).join(" ");
    if (topic === "family")
        return [verdict, related];
    const guides = guidingStars(palaces, primary);
    const intro = majorStars(primary).length ? "" : `${primaryName} vô chính diệu, xét theo chính tinh ở ${oppositeOf(palaces, primary).name} chiếu về. `;
    return [`${intro}${guides.map((star) => `${star.name}: ${lowerStart(text.TOPIC[topic][star.id])}`).join(" ")}`, related, verdict];
}

function rangeOf(palace) {
    return `${palace.decadeStart}-${palace.decadeEnd}`;
}

const DECADE_TILT = {
    good: ["Tính chung là đại hạn tốt.", "Đại hạn này thuận, nên tranh thủ làm việc lớn.", "Vận tốt, có trở ngại cũng vượt qua được."],
    hard: ["Tính chung là đại hạn vất vả.", "Đại hạn này nhiều trở ngại, nên giữ vững hơn là mở rộng.", "Vận kém, cần cẩn thận về tiền bạc và giấy tờ."],
    mixed: ["Tính chung là đại hạn trung bình, tốt xấu xen nhau.", "Đại hạn này có năm tốt có năm xấu.", "Vận bình thường, kết quả tùy công sức."]
};

const DECADE_ADVICE = {
    good: "Mấy năm này hợp mở rộng công việc, mua sắm tài sản lớn. Đừng chủ quan mà bỏ lỡ.",
    hard: "Mấy năm này không nên vay mượn lớn, không đổi hướng đột ngột. Giữ được nền cũ là tốt.",
    mixed: "Mấy năm này nên chọn năm tốt để làm việc lớn, năm xấu thì giữ nguyên. Tiền bạc cần có khoản dự phòng."
};

function decadeStarParagraph(palaces, palace, index) {
    const major = majorStars(palace);
    if (index === 0)
        return major.length ? major.map((star) => text.CHILD[star.id]).join(" ") : text.EMPTY_CHILD;
    if (major.length)
        return major.map((star) => text.STAR_DECADE[star.id]).join(" ");
    const emptyBefore = palaces.filter((item) => !majorStars(item).length && item.decadeStart < palace.decadeStart).length;
    return text.EMPTY_DECADE[emptyBefore % text.EMPTY_DECADE.length];
}

function decadeMinorSentence(palace, lead) {
    return clauseSentence(relevant(supportingStars(palace), palace).slice(0, 2), relevant(challengeStars(palace), palace).slice(0, 2), lead, palace);
}

function decadeParagraphs(palaces, ordered, index, activeId, nominalAge, detailed) {
    const palace = ordered[index];
    const major = formatList(majorStars(palace).map((star) => star.name));
    const place = `${rangeOf(palace)} tuổi, đại hạn đi qua cung ${palace.name}${major ? ` có ${major}` : ""}.`;
    if (palace.decadeStart >= 74)
        return [`${place} ${text.ELDER[palace.name]} ${detailed ? DECADE_TILT[toneOf(palace)][index % 3] : ""}`, detailed ? decadeMinorSentence(palace, "Xét phụ tinh của đại hạn.") : ""];
    const stars = decadeStarParagraph(palaces, palace, index);
    if (!detailed)
        return [`${place} ${index === 0 ? `${stars} ${text.DECADE_LONG[palace.name]}` : `${stars} ${decadeMinorSentence(palace, "Xét phụ tinh của đại hạn.")}`}`];
    const previous = ordered[index - 1];
    const next = ordered[index + 1];
    const shift = [
        previous ? `Đại hạn trước ở ${previous.name}, chủ về ${text.NOUN[previous.name]}. Đại hạn này chuyển sang ${text.NOUN[palace.name]}.` : "",
        next ? `Đại hạn sau từ ${next.decadeStart} tuổi vào cung ${next.name}.` : ""
    ].filter(Boolean).join(" ");
    const paragraphs = [
        `${place} ${text.DECADE_LONG[palace.name]}`,
        stars,
        `${index === 0 ? "" : decadeMinorSentence(palace, "Xét phụ tinh của đại hạn.")} ${palace.id === activeId ? "" : DECADE_TILT[toneOf(palace)][index % 3]}`.trim(),
        shift
    ];
    if (palace.id === activeId) {
        paragraphs.splice(3, 0, `${DECADE_TILT[toneOf(palace)][index % 3]} ${DECADE_ADVICE[toneOf(palace)]}`);
        const year = nominalAge - palace.decadeStart + 1;
        const stage = year <= 3 ? "Vận mới đổi, công việc và cuộc sống còn đang điều chỉnh." : year <= 7 ? "Đang ở giữa đại hạn, tốt xấu của cung này thể hiện rõ nhất." : "Đã về cuối đại hạn, nên hoàn tất việc đang dở trước khi sang vận mới.";
        paragraphs.push(`Đây là đại hạn hiện tại. Năm nay ${nominalAge} tuổi mụ, là năm thứ ${year} của đại hạn. ${stage}`);
    }
    return paragraphs;
}

function timelineParagraphs(palaces, activeDecadePalaceId) {
    const ordered = [...palaces].sort((a, b) => a.decadeStart - b.decadeStart);
    const activeIndex = ordered.findIndex((palace) => palace.id === activeDecadePalaceId);
    const selectedIds = new Set();
    if (activeIndex >= 0)
        [activeIndex - 1, activeIndex, activeIndex + 1, activeIndex + 2].filter((index) => ordered[index]).forEach((index) => selectedIds.add(ordered[index].id));
    const candidates = activeIndex >= 0 ? ordered.slice(0, Math.min(ordered.length, activeIndex + 4)) : ordered.slice(0, 6);
    [...candidates].sort((a, b) => Math.abs(balanceScore(b)) - Math.abs(balanceScore(a)))
        .forEach((palace) => { if (selectedIds.size < 5) selectedIds.add(palace.id); });
    return ordered.filter((palace) => selectedIds.has(palace.id)).map((palace) => {
        const tone = toneOf(palace);
        const heavy = tone === "hard" ? challengeStars(palace).find((star) => HEAVY_CHALLENGE.has(star.name)) : supportingStars(palace).find((star) => HEAVY_SUPPORT.has(star.name));
        const note = heavy && palace.id !== ordered[0].id ? ` Có ${clauseInline(starClause(heavy))}.` : "";
        const current = palace.id === activeDecadePalaceId ? " Đây là đại hạn hiện tại." : "";
        return `${rangeOf(palace)} tuổi (cung ${palace.name}): ${lowerStart(palace.decadeStart >= 74 ? text.ELDER[palace.name] : text.DECADE_SHORT[palace.name])}${note}${current}`;
    });
}

// Tuổi nhỏ và tuổi già dùng lời riêng cho chuyện học hành, nghề nghiệp, hôn nhân.
function lifeStage(nominalAge) {
    return nominalAge < 18 ? "_YOUNG" : nominalAge >= 70 ? "_OLD" : "";
}

function byStage(table, key, stage) {
    return (stage && text[`${table}${stage}`][key]) || text[table][key];
}

function movingSentence(stars, lead, palace) {
    return clauseSentence(stars.filter((star) => star.group.endsWith("support")), stars.filter((star) => star.group.endsWith("malefic")), lead, palace);
}

function momentParagraphs(palace, label, starArrayName, used, stage) {
    const stars = palace[starArrayName] || [];
    const tone = movingTone(stars);
    const lines = tone === "quiet" ? text.QUIET_MOVE[toneOf(palace)] : text.MOVE_TILT[tone];
    const order = used.get(lines) || 0;
    used.set(lines, order + 1);
    const movement = `${movingSentence(stars, "", palace)} ${lines[order % lines.length]}`.trim();
    return [`${label} rơi vào cung ${palace.name}: ${byStage("MONTH_PALACE", palace.name, stage)} ${movement}`];
}

function annualHighlights(palaces, stage) {
    const placed = palaces.flatMap((palace) => (palace.annualStars || []).map((star) => ({ star, palace })));
    const line = (name) => {
        const hit = placed.find((item) => item.star.name === name);
        return hit && hit.palace.name === "Tật Ách" ? text.YEAR_HIT_HEALTH[name] : hit ? text.YEAR_HIT[name].replace("{n}", byStage("NOUN", hit.palace.name, stage)).replace("{p}", hit.palace.name) : "";
    };
    return [
        ["Lưu Lộc Tồn", "Lưu Hóa Lộc", "Lưu Hóa Quyền", "Lưu Hóa Khoa"].map(line).filter(Boolean).join(" "),
        ["Lưu Hóa Kỵ", "Lưu Kình Dương", "Lưu Đà La", "Lưu Thiên Mã"].map(line).filter(Boolean).join(" ")
    ];
}

function annualFoundation(palaces, primary, stage) {
    const guides = guidingStars(palaces, primary);
    const fragments = { "Quan Lộc": text.JOB, "Tài Bạch": text.MONEY, "Phu Thê": text.LOVE, "Tật Ách": text.BODYSTYLE }[primary.name];
    const source = majorStars(primary).length ? `có ${formatList(guides.map((star) => star.name))}` : `vô chính diệu, mượn ${formatList(guides.map((star) => star.name))} ở cung đối`;
    const later = stage === "_YOUNG" && primary.name !== "Tật Ách" ? "sau này " : "";
    const lead = `${later}${primary.name === "Quan Lộc" ? "hợp " : ""}`;
    return `Lá số gốc, ${primary.name} ${source}: ${lead}${guides.map((star) => fragments[star.id]).join("; ")}. ${text.YEAR_NATURE[primary.name][toneOf(primary)]}`;
}

function annualMovement(primary, stage) {
    const stars = primary.annualStars || [];
    const topic = byStage("YEAR_TOPIC", primary.name, stage)[movingTone(stars)];
    const natal = new Set(primary.stars.map((star) => star.name));
    const moving = new Set(stars.map((star) => movingBaseName(star.name)));
    const combo = text.YEAR_COMBO.find((item) => item.natal.some((name) => natal.has(name)) && item.moving.some((name) => moving.has(name)));
    return [topic, movingSentence(stars, "", primary), combo ? combo.line.replace("{n}", byStage("NOUN", primary.name, stage)) : ""].filter(Boolean).join(" ");
}

function yearVerdict(palaces, subjects, stage) {
    const labels = stage === "_YOUNG" ? { "Quan Lộc": "học hành", "Tài Bạch": "chi tiêu", "Phu Thê": "bạn bè", "Tật Ách": "sức khỏe" } : stage === "_OLD" ? { "Quan Lộc": "uy tín", "Tài Bạch": "tiền bạc", "Phu Thê": "nghĩa vợ chồng", "Tật Ách": "sức khỏe" } : { "Quan Lộc": "công việc", "Tài Bạch": "tiền bạc", "Phu Thê": "tình cảm", "Tật Ách": "sức khỏe" };
    const pick = (tone) => subjects.filter((name) => movingTone(byName(palaces, name).annualStars || []) === tone).map((name) => labels[name]);
    const good = pick("good");
    const hard = pick("hard");
    const mixed = pick("mixed");
    const calm = pick("quiet");
    return [
        good.length ? `Tốt nhất là ${formatList(good)}.` : "",
        hard.length ? `Cần cẩn thận về ${formatList(hard)}.` : good.length ? "" : "Không có mặt nào quá tốt hay quá xấu.",
        mixed.length ? `${sentenceStart(formatList(mixed))} có tốt có xấu.` : "",
        calm.length ? `${sentenceStart(formatList(calm))} ít thay đổi.` : ""
    ].filter(Boolean).join(" ");
}

function buildInterpretations(params) {
    const { palaces, viewScope = "legacy", monthlyFortunes = [], lifePalace, bodyPalace, nominalAge, birthElement, bureauElement, activeDecadePalaceId, annualDecadePalaceId, minorFortunePalaceId, yearBranchPalaceId, monthlyPalaceId, dailyPalaceId, hourlyPalaceId, viewYear, viewYearCanChi, viewMonth, viewLeap, monthCanChi, viewDay, viewDayCanChi, viewHourBranch, viewHourCanChi } = params;
    const items = [];
    const stage = lifeStage(nominalAge);
    const usedLines = new Map();
    const find = (id) => (id ? getPalace(palaces, id) : null);
    const life = find(lifePalace);
    const body = find(bodyPalace);
    const activeDecade = find(activeDecadePalaceId);
    const annualDecade = find(annualDecadePalaceId);
    const minorFortune = find(minorFortunePalaceId);
    const yearBranchPalace = find(yearBranchPalaceId);
    const hasAnnualScope = Number.isInteger(viewYear) && Boolean(minorFortune) && Boolean(yearBranchPalace);
    const orderedDecades = [...palaces].sort((a, b) => a.decadeStart - b.decadeStart);
    const activeIndex = orderedDecades.findIndex((palace) => palace.id === activeDecadePalaceId);

    items.push(makeItem("overview-structure", "Tổng quan", "Tính cách", [portraitParagraph(life), majorPairLine(life, "self")]));
    items.push(makeItem("overview-capacity", "Tổng quan", "Cung tốt nhất và cung yếu nhất", extremesParagraphs(palaces)));
    items.push(makeItem("overview-work", "Tổng quan", "Công việc và tiền bạc", [
        overviewTopicParagraph(palaces, "career", "Sự nghiệp", "Quan Lộc", text.JOB),
        overviewTopicParagraph(palaces, "money", "Tiền bạc", "Tài Bạch", text.MONEY)
    ]));
    items.push(makeItem("overview-relations", "Tổng quan", "Tình cảm và gia đình", [
        overviewTopicParagraph(palaces, "love", "Tình cảm", "Phu Thê", text.LOVE),
        `Gia đình: ${text.OVERVIEW_TOPIC.family[toneOf(byName(palaces, "Phúc Đức"))]} ${text.RELATED.family["Phụ Mẫu"][toneOf(byName(palaces, "Phụ Mẫu"))]}`
    ]));
    items.push(makeItem("overview-timeline", "Tổng quan", "Dòng thời gian đáng chú ý", [
        "Các đại hạn đáng chú ý, tính theo tuổi mụ. Mỗi đại hạn kéo dài mười năm và chủ về một mặt của cuộc sống.",
        ...timelineParagraphs(palaces, activeDecadePalaceId)
    ]));

    if (hasAnnualScope) {
        items.push(makeItem("overview-period", "Tổng quan", `Điểm đáng chú ý trong năm ${viewYearCanChi}`, [
            `Năm ${viewYearCanChi}, ${nominalAge} tuổi mụ. ${activeDecade ? `Đại hạn ở ${activeDecade.name}, chủ về ${byStage("NOUN", activeDecade.name, stage)}. ` : "Chưa vào đại hạn đầu tiên. "}Tiểu hạn ở ${minorFortune.name}, trong năm có việc về ${byStage("NOUN", minorFortune.name, stage)}.`,
            yearVerdict(palaces, ["Quan Lộc", "Tài Bạch", "Phu Thê", "Tật Ách"], stage)
        ]));
    }

    const lifeStars = majorStars(life);
    const bureau = (0, fortune_1.getElementRelation)(birthElement, bureauElement);
    items.push(makeItem("life-detail", "Mệnh - Thân", "Mệnh, Thân và Cục", [
        lifeStars.length ? lifeStars.map((star, index) => (index ? text.STRESS[star.id].replace(/^Gặp khó (thì |vẫn )?/u, `${star.name} thêm nét `) : text.STRESS[star.id])).join(" ") : text.EMPTY_STRESS,
        text.BODY[body.name] || `Thân cư ${body.name}, hậu vận gắn nhiều với ${text.NOUN[body.name]}.`,
        `Bản mệnh hành ${birthElement}, Cục hành ${bureauElement}. ${text.BUREAU[bureau.code] || text.BUREAU.neutral}`
    ]));

    palaces.forEach((palace) => {
        items.push(makeItem(`palace-${palace.id}`, "12 cung", `${palace.name} tại ${palace.branch}`, palaceParagraphs(palaces, palace)));
    });

    items.push(makeItem("career-synthesis", "Sự nghiệp", "Đường nghề nghiệp", topicParagraphs(palaces, "career", "Quan Lộc")));
    items.push(makeItem("finance-synthesis", "Tài chính", "Tiền bạc và tài sản", topicParagraphs(palaces, "money", "Tài Bạch")));
    items.push(makeItem("relationship-synthesis", "Tình cảm", "Tình duyên và hôn nhân", topicParagraphs(palaces, "love", "Phu Thê")));
    items.push(makeItem("family-synthesis", "Gia đình - Quan hệ", "Gia đình, họ hàng và bạn bè", topicParagraphs(palaces, "family", "Phúc Đức")));
    items.push(makeItem("health-synthesis", "Sức khỏe - Nhịp sống", "Sức khỏe và nhịp sống", [
        ...topicParagraphs(palaces, "health", "Tật Ách"),
        "Phần này luận theo Tử Vi truyền thống, chỉ để tham khảo, không thay cho chẩn đoán của bác sĩ."
    ]));

    if (viewScope === "natal_overview") {
        orderedDecades.forEach((decade, index) => {
            const nearby = activeIndex >= 0 && index >= activeIndex - 1 && index <= activeIndex + 2;
            items.push(makeItem(`decade-${decade.decadeStart}`, "Đại vận", `Đại hạn ${rangeOf(decade)} tuổi`, decadeParagraphs(palaces, orderedDecades, index, activeDecadePalaceId, nominalAge, nearby)));
        });
    }
    else if (activeDecade) {
        items.push(makeItem("decade-main", "Đại vận", `Đại hạn ${rangeOf(activeDecade)} tuổi`, decadeParagraphs(palaces, orderedDecades, activeIndex, activeDecadePalaceId, nominalAge, true)));
    }
    else if (hasAnnualScope) {
        const first = orderedDecades[0];
        items.push(makeItem("decade-before-start", "Đại vận", "Trước đại hạn đầu tiên", [
            `Tuổi mụ ${nominalAge} chưa vào đại hạn. Đại hạn đầu bắt đầu lúc ${first.decadeStart} tuổi ở cung ${first.name}, trước tuổi đó xem theo cung Mệnh.`,
            decadeStarParagraph(palaces, first, 0)
        ]));
    }

    if (hasAnnualScope) {
        if (annualDecade) {
            items.push(makeItem("annual-decade", "Đại vận", `Lưu đại hạn năm ${viewYear}`, [
                `Năm ${viewYear}, lưu đại hạn ở cung ${annualDecade.name}, trong năm có việc về ${byStage("NOUN", annualDecade.name, stage)}. ${{ good: "Cung này tốt, việc dễ thành.", mixed: "Cung này trung bình, việc được nhưng tốn công.", hard: "Cung này xấu, nên cẩn thận và tính kỹ trước khi làm." }[toneOf(annualDecade)]}`
            ]));
        }
        items.push(makeItem("minor-fortune", "Tiểu vận", `Tiểu hạn năm ${viewYear}`, [
            byStage("YEAR_PALACE", minorFortune.name, stage),
            `${movingSentence(minorFortune.annualStars || [], "Xét sao lưu của năm.", minorFortune) || `Năm ${viewYear} không có sao lưu quan trọng tại cung này.`} ${decadeMinorSentence(minorFortune, "Xét sao gốc của cung.")}`
        ]));
        items.push(makeItem("annual-moving-stars", "Tiểu vận", "Sao lưu của năm rơi vào đâu", annualHighlights(palaces, stage)));

        const annualTopic = `Vận hạn ${viewYear}`;
        const focusIds = [activeDecadePalaceId, annualDecadePalaceId, minorFortunePalaceId, yearBranchPalaceId];
        items.push(makeItem("year-synthesis", annualTopic, `Tổng hợp vận hạn năm ${viewYearCanChi}`, [
            `${activeDecade ? `Đại hạn ${rangeOf(activeDecade)} tuổi ở cung ${activeDecade.name}, chủ về ${byStage("NOUN", activeDecade.name, stage)}. ` : ""}Tiểu hạn ở ${minorFortune.name}, chủ về ${byStage("NOUN", minorFortune.name, stage)}. Lưu Thái Tuế ở ${yearBranchPalace.name}, ${yearBranchPalace.name === "Tật Ách" ? "chú ý giữ sức khỏe" : `chú ý lời nói và việc liên quan đến ${byStage("NOUN", yearBranchPalace.name, stage)}`}.`,
            (0, patterns_1.buildActivationParagraph)(palaces, focusIds, `Năm ${viewYear}`)
        ]));
        const annualSubjects = [["year-career", { _YOUNG: "Học hành", _OLD: "Uy tín" }[stage] || "Công việc", "Quan Lộc"], ["year-finance", "Tiền bạc", "Tài Bạch"], ["year-relationship", { _YOUNG: "Bạn bè", _OLD: "Tình nghĩa vợ chồng" }[stage] || "Tình cảm", "Phu Thê"], ["year-health", "Sức khỏe", "Tật Ách"]];
        annualSubjects.forEach(([id, title, name]) => {
            const primary = byName(palaces, name);
            items.push(makeItem(id, annualTopic, `${title} năm ${viewYear}`, [annualFoundation(palaces, primary, stage), annualMovement(primary, stage)]));
        });
        items.push(makeItem("year-conclusion", annualTopic, `Nhìn lại năm ${viewYear}`, [
            `Năm ${viewYear} tiểu hạn ở ${minorFortune.name}, việc chính là ${byStage("NOUN", minorFortune.name, stage)}. ${yearVerdict(palaces, annualSubjects.map((subject) => subject[2]), stage)}`
        ]));
    }

    if (viewScope !== "legacy" && monthlyFortunes.length) {
        const monthTopic = viewScope === "all_months" ? `Lưu nguyệt năm ${viewYear}` : `Lưu nguyệt tháng ${viewMonth}${viewLeap ? " nhuận" : ""}`;
        monthlyFortunes.forEach((fortune, fortuneIndex) => {
            const paragraphs = fortune.parts.flatMap((part) => {
                const focus = { ...getPalace(palaces, part.palaceId), monthlyStars: part.stars.filter((star) => star.palace === part.palaceId) };
                const label = fortune.parts.length > 1 ? `${part.phase}, vận ${fortune.label.toLowerCase()}` : `${fortune.label} âm lịch, vận tháng`;
                return momentParagraphs(focus, label, "monthlyStars", usedLines, stage);
            });
            items.push(makeItem(`month-synthesis-${fortuneIndex + 1}`, monthTopic, `${fortune.label} âm lịch - ${unique(fortune.parts.map((part) => part.monthCanChi)).join(" / ")}`, paragraphs));
        });
    }
    else if (viewScope === "legacy") {
        const leapLabel = viewLeap ? " nhuận" : "";
        items.push(makeItem("month-synthesis", `Lưu nguyệt tháng ${viewMonth}${leapLabel}`, `Tổng hợp tháng ${viewMonth} âm lịch - ${monthCanChi}`, momentParagraphs(find(monthlyPalaceId), `Vận tháng ${viewMonth}${leapLabel} âm lịch`, "monthlyStars", usedLines, stage)));
        items.push(makeItem("day-synthesis", `Lưu nhật ngày ${viewDay}`, `Tổng hợp ngày ${viewDay} âm lịch - ${viewDayCanChi}`, momentParagraphs(find(dailyPalaceId), `Vận ngày ${viewDay} âm lịch`, "dailyStars", usedLines, stage)));
        items.push(makeItem("hour-synthesis", `Lưu thời giờ ${viewHourBranch}`, `Tổng hợp giờ ${viewHourCanChi}`, momentParagraphs(find(hourlyPalaceId), `Vận giờ ${viewHourCanChi}`, "hourlyStars", usedLines, stage)));
    }
    return (0, content_pipeline_1.finalizeInterpretations)(items);
}
