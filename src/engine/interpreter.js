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

function starClause(star) {
    const clause = text.STAR_CLAUSE[star.name] || text.STAR_CLAUSE[movingBaseName(star.name)];
    return clause ? `${star.name} ${clause}` : "";
}

function clauseSentence(support, challenge, lead = "") {
    const good = support.map(starClause).filter(Boolean);
    const bad = challenge.map(starClause).filter(Boolean);
    const open = lead ? `${lead}, ` : "";
    if (good.length && bad.length)
        return `${open}${good.join(", ")}; bù lại ${bad.join(", ")}.`;
    if (good.length)
        return `${open}${good.join(", ")}.`;
    return bad.length ? `${open}${bad.join(", ")}.` : "";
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
        if (previous >= 0 && paragraph.length < 80)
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
            return index ? line.replace(" thủ Mệnh", " cùng thủ Mệnh") : line;
        });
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
        clauseSentence(good, bad, text.WHERE[palace.name])
    ];
}

function blockerSentence(palace) {
    if (palace.hasTuan && palace.hasTriet)
        return `Tuần và Triệt cùng nằm ở ${palace.name}, nên chuyện ở đây hay phải làm hai lần. Lần đầu hỏng thì chưa phải là hết.`;
    if (palace.hasTriet && palace.id % 2)
        return `${palace.name} bị Triệt án, những gì đến sớm ở đây thường không giữ được lâu, đến muộn mới là của mình.`;
    if (palace.hasTuan && palace.id % 2)
        return `${palace.name} có Tuần, chuyện ở đây hay bị hoãn. Sốt ruột cũng vậy, mà bỏ cuộc sớm thì phí.`;
    if (palace.hasTriet)
        return `Triệt chắn ở ${palace.name} làm nửa đời đầu hay gặp cảnh đang đi thì gãy khúc, qua tuổi ba mươi lăm sẽ nhẹ dần.`;
    if (palace.hasTuan)
        return `Tuần phủ lên ${palace.name} khiến điều tốt lẫn điều xấu ở đây đều bớt gắt, và thường đến chậm hơn bạn mong.`;
    return "";
}

function palaceParagraphs(palaces, palace) {
    const [main, state] = majorParagraph(palaces, palace);
    const [strong, small] = minorParagraph(palace);
    const closing = [small, blockerSentence(palace)].filter(Boolean).join(" ");
    if (strong.length + closing.length < 260)
        return [main, [state, strong, closing].filter(Boolean).join(" ")];
    return [[main, state].filter(Boolean).join(" "), strong, closing];
}

function portraitParagraph(life) {
    const major = majorStars(life);
    return major.length ? major.map((star) => text.PORTRAIT[star.id]).join(" ") : text.EMPTY_PORTRAIT;
}

function pairTension(life) {
    const [first, second] = majorStars(life);
    if (!first || !second)
        return "";
    return `${first.name} và ${second.name} cùng ngồi ở Mệnh nên hai nét trên có mặt cùng lúc. Người mới quen thường chỉ thấy một nét, người ở gần lâu mới gặp nét còn lại.`;
}

function extremesParagraphs(palaces) {
    const sorted = [...palaces].sort((a, b) => balanceScore(b) - balanceScore(a));
    const best = sorted[0];
    const worst = sorted[sorted.length - 1];
    const reason = (palace, tone, fallback) => {
        const names = formatList(leadingStars(palace, tone, 3));
        return names ? `Căn cứ ở đây là ${names} cùng nằm tại ${palace.name}.` : fallback;
    };
    return [
        `${text.BEST[best.name]} ${reason(best, "good", "Cung này không bị sao xấu quấy nhiều nên giữ được sự êm thuận.")}`,
        `${text.WORST[worst.name]} ${reason(worst, "hard", "Chính tinh ở cung này không được sáng, nên việc gì cũng tốn sức hơn một chút.")}`
    ];
}

function overviewTopicParagraph(palaces, topic, label, primaryName, fragments) {
    const primary = byName(palaces, primaryName);
    const guides = guidingStars(palaces, primary);
    const link = topic === "career" ? ", cũng hợp " : ", đồng thời ";
    const source = majorStars(primary).length ? `${formatList(guides.map((star) => star.name))} ở ${primaryName}` : `${primaryName} trống, mượn ${formatList(guides.map((star) => star.name))} từ cung ${oppositeOf(palaces, primary).name}`;
    return `${label} ${guides.map((star) => fragments[star.id].replace(/^hợp (?=người)/u, "hợp với ")).join(link)} (${source}). ${text.OVERVIEW_TOPIC[topic][toneOf(primary)]}`;
}

function topicLine(topic, star, index) {
    const line = text.TOPIC[topic][star.id];
    if (!index)
        return line;
    const trimmed = line.replace(/^Trong (?:công việc|tình cảm), /u, "");
    return trimmed === line ? line : sentenceStart(trimmed.replace(/^bạn /u, "bạn cũng "));
}

function topicParagraphs(palaces, topic, primaryName) {
    const primary = byName(palaces, primaryName);
    const verdict = fill(text.VERDICT[topic][toneOf(primary)], primary);
    const related = Object.entries(text.RELATED[topic]).map(([name, lines]) => lines[toneOf(byName(palaces, name))]).join(" ");
    if (topic === "family")
        return [verdict, related];
    const guides = guidingStars(palaces, primary);
    const intro = majorStars(primary).length ? "" : `${primaryName} không có chính tinh, phải nhìn sang cung ${oppositeOf(palaces, primary).name} đối diện để đoán hướng. `;
    return [`${intro}${guides.map((star, index) => topicLine(topic, star, index)).join(" ")}`, related, verdict];
}

function rangeOf(palace) {
    return `${palace.decadeStart}-${palace.decadeEnd}`;
}

const DECADE_TILT = {
    good: ["Tính chung cả mười năm, thuận nhiều hơn khó.", "Đây là quãng đáng để đi nhanh hơn thường ngày.", "Nền của quãng này khá tốt, có sai cũng sửa kịp."],
    hard: ["Tính chung cả mười năm, phải gắng nhiều hơn được hưởng.", "Quãng này đi chậm mà chắc sẽ đỡ tiếc về sau.", "Nền của quãng này hơi xóc, giữ được cái đang có đã là một thành quả."],
    mixed: ["Tính chung cả mười năm, có lên có xuống, không năm nào giống năm nào.", "Quãng này được mất xen nhau, nhìn từng năm thì mệt, nhìn cả chặng thì ổn.", "Nền của quãng này vừa phải, hơn kém nhau ở cách bạn chọn việc."]
};

function decadeStarParagraph(palaces, palace, index) {
    const major = majorStars(palace);
    if (index === 0)
        return major.length ? major.map((star, order) => (order ? text.CHILD[star.id].replace("cho đứa trẻ", "góp thêm nét") : text.CHILD[star.id])).join(" ") : text.EMPTY_CHILD;
    if (major.length)
        return major.map((star) => text.STAR_DECADE[star.id]).join(" ");
    const emptyBefore = palaces.filter((item) => !majorStars(item).length && item.decadeStart < palace.decadeStart).length;
    return text.EMPTY_DECADE[emptyBefore % text.EMPTY_DECADE.length];
}

function decadeMinorSentence(palace, lead) {
    return clauseSentence(relevant(supportingStars(palace), palace).slice(0, 2), relevant(challengeStars(palace), palace).slice(0, 2), lead);
}

function decadeParagraphs(palaces, ordered, index, activeId, nominalAge, detailed) {
    const palace = ordered[index];
    const major = formatList(majorStars(palace).map((star) => star.name));
    const place = `${rangeOf(palace)} tuổi, đại hạn đi qua cung ${palace.name}${major ? ` có ${major}` : ""}.`;
    if (palace.decadeStart >= 74)
        return [`${place} ${text.ELDER[palace.name]} ${detailed ? DECADE_TILT[toneOf(palace)][index % 3] : ""}`, detailed ? decadeMinorSentence(palace, "Quãng này") : ""];
    const stars = decadeStarParagraph(palaces, palace, index);
    if (!detailed)
        return [`${place} ${index === 0 ? `${stars} ${text.DECADE_LONG[palace.name]}` : `${stars} ${decadeMinorSentence(palace, "")}`}`];
    const previous = ordered[index - 1];
    const next = ordered[index + 1];
    const shifts = [
        previous ? `Mối bận tâm của bạn chuyển từ ${text.NOUN[previous.name]} sang ${text.NOUN[palace.name]}` : "",
        previous ? `So với mười năm trước nghiêng về ${text.NOUN[previous.name]}, giờ ${text.NOUN[palace.name]} mới là chuyện chính` : "",
        previous ? `Chuyện ${text.NOUN[previous.name]} lùi lại phía sau, nhường chỗ cho ${text.NOUN[palace.name]}` : ""
    ];
    const onward = next ? `Từ ${next.decadeStart} tuổi, câu chuyện sẽ ngả dần sang ${text.NOUN[next.name]}` : "";
    const shift = [shifts[index % 3], onward].filter(Boolean).map((part) => `${part}.`).join(" ");
    const paragraphs = [
        `${place} ${text.DECADE_LONG[palace.name]}`,
        stars,
        `${index === 0 ? "" : decadeMinorSentence(palace, "Trong mười năm này")} ${DECADE_TILT[toneOf(palace)][index % 3]}`,
        shift
    ];
    if (palace.id === activeId) {
        const year = nominalAge - palace.decadeStart + 1;
        const stage = year <= 3 ? "Bạn mới bước vào chặng này, những gì vừa thay đổi còn đang lắng xuống." : year <= 7 ? "Bạn đang ở giữa chặng, là lúc thấy rõ nhất điều gì đang đi đúng và điều gì cần sửa." : "Bạn đã ở cuối chặng, việc còn dở nên thu xếp dần trước khi sang quãng mới.";
        paragraphs.push(`Đây là đại hạn bạn đang sống, năm nay là năm thứ ${year} trong mười năm (tuổi mụ ${nominalAge}). ${stage}`);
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
        const note = heavy && palace.id !== ordered[0].id ? ` ${sentenceStart(starClause(heavy))}.` : "";
        const current = palace.id === activeDecadePalaceId ? " Bạn đang ở quãng này." : "";
        return `${rangeOf(palace)} tuổi (cung ${palace.name}): ${lowerStart(palace.decadeStart >= 74 ? text.ELDER[palace.name] : text.DECADE_SHORT[palace.name])}${note}${current}`;
    });
}

function movingSentence(stars, lead) {
    return clauseSentence(stars.filter((star) => star.group.endsWith("support")), stars.filter((star) => star.group.endsWith("malefic")), lead);
}

function momentParagraphs(palace, label, starArrayName, used) {
    const stars = palace[starArrayName] || [];
    const tone = movingTone(stars);
    const lines = tone === "quiet" ? text.QUIET_MOVE[toneOf(palace)] : text.MOVE_TILT[tone];
    const order = used.get(lines) || 0;
    used.set(lines, order + 1);
    const movement = `${movingSentence(stars, "")} ${lines[order % lines.length]}`.trim();
    return [`${label} rơi vào cung ${palace.name}: ${text.MONTH_PALACE[palace.name]} ${movement}`];
}

function annualHighlights(palaces) {
    const placed = palaces.flatMap((palace) => (palace.annualStars || []).map((star) => ({ star, palace })));
    const line = (name) => {
        const hit = placed.find((item) => item.star.name === name);
        return hit ? text.YEAR_HIT[name].replace("{n}", text.NOUN[hit.palace.name]) : "";
    };
    return [
        ["Lưu Lộc Tồn", "Lưu Hóa Lộc", "Lưu Hóa Quyền", "Lưu Hóa Khoa"].map(line).filter(Boolean).join(" "),
        ["Lưu Hóa Kỵ", "Lưu Kình Dương", "Lưu Đà La", "Lưu Thiên Mã"].map(line).filter(Boolean).join(" ")
    ];
}

function annualFoundation(palaces, primary) {
    const guides = guidingStars(palaces, primary);
    const config = {
        "Quan Lộc": ["Nền nghề nghiệp của bạn hợp", text.JOB],
        "Tài Bạch": ["Nền tiền bạc của bạn là kiểu", text.MONEY],
        "Phu Thê": ["Trong tình cảm, bạn vốn là người", text.LOVE],
        "Tật Ách": ["Về sức khỏe, bạn thuộc kiểu", text.BODYSTYLE]
    }[primary.name];
    const reference = majorStars(primary).length ? `${formatList(guides.map((star) => star.name))} ở ${primary.name}` : `${primary.name} trống, nhìn theo ${formatList(guides.map((star) => star.name))} đối cung`;
    return `${config[0]} ${guides.map((star) => config[1][star.id]).join(", đồng thời ")} (${reference}). ${text.YEAR_NATURE[primary.name][toneOf(primary)]}`;
}

function annualMovement(primary) {
    const stars = primary.annualStars || [];
    const tone = movingTone(stars);
    return `${text.YEAR_TOPIC[primary.name][tone]} ${movingSentence(stars, "Trong năm")}`.trim();
}

function yearVerdict(palaces, subjects) {
    const labels = { "Quan Lộc": "công việc", "Tài Bạch": "tiền bạc", "Phu Thê": "tình cảm", "Tật Ách": "sức khỏe" };
    const pick = (tone) => subjects.filter((name) => movingTone(byName(palaces, name).annualStars || []) === tone).map((name) => labels[name]);
    const good = pick("good");
    const hard = pick("hard");
    const mixed = pick("mixed");
    const calm = pick("quiet");
    return [
        good.length ? `Chỗ dễ có tin vui là ${formatList(good)}.` : "Năm này không có mảng nào được đẩy lên hẳn, thành quả đến từ sự đều đặn.",
        hard.length ? `Chỗ cần nhẹ tay là ${formatList(hard)}.` : "Cũng không có mảng nào bị ép quá sức.",
        mixed.length ? `${sentenceStart(formatList(mixed))} thì được mất đi liền nhau.` : "",
        calm.length ? `Riêng ${formatList(calm)} tương đối yên.` : ""
    ].filter(Boolean).join(" ");
}

function buildInterpretations(params) {
    const { palaces, viewScope = "legacy", monthlyFortunes = [], lifePalace, bodyPalace, nominalAge, birthElement, bureauElement, activeDecadePalaceId, annualDecadePalaceId, minorFortunePalaceId, yearBranchPalaceId, monthlyPalaceId, dailyPalaceId, hourlyPalaceId, viewYear, viewYearCanChi, viewMonth, viewLeap, monthCanChi, viewDay, viewDayCanChi, viewHourBranch, viewHourCanChi } = params;
    const items = [];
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

    items.push(makeItem("overview-structure", "Tổng quan", "Bạn là người thế nào", [portraitParagraph(life), pairTension(life)]));
    items.push(makeItem("overview-capacity", "Tổng quan", "Chỗ thuận và chỗ khó của lá số", extremesParagraphs(palaces)));
    items.push(makeItem("overview-work", "Tổng quan", "Công việc và tiền bạc", [
        overviewTopicParagraph(palaces, "career", "Bạn hợp", "Quan Lộc", text.JOB),
        overviewTopicParagraph(palaces, "money", "Về tiền, bạn thuộc kiểu", "Tài Bạch", text.MONEY)
    ]));
    items.push(makeItem("overview-relations", "Tổng quan", "Tình cảm và gia đình", [
        overviewTopicParagraph(palaces, "love", "Khi yêu, bạn", "Phu Thê", text.LOVE),
        `Với gia đình, nền chung nằm ở Phúc Đức và Phụ Mẫu. ${text.OVERVIEW_TOPIC.family[toneOf(byName(palaces, "Phúc Đức"))]} ${text.RELATED.family["Phụ Mẫu"][toneOf(byName(palaces, "Phụ Mẫu"))]}`
    ]));
    items.push(makeItem("overview-timeline", "Tổng quan", "Dòng thời gian đáng chú ý", [
        "Dưới đây là vài chặng mười năm đáng để ý nhất, tính theo tuổi mụ. Mỗi chặng cho biết chuyện gì sẽ chiếm tâm trí bạn, chứ không chấm điểm tuổi tốt hay tuổi xấu.",
        ...timelineParagraphs(palaces, activeDecadePalaceId)
    ]));

    if (hasAnnualScope) {
        items.push(makeItem("overview-period", "Tổng quan", `Điểm đáng chú ý trong năm ${viewYearCanChi}`, [
            `Năm ${viewYearCanChi} bạn ${nominalAge} tuổi mụ. ${activeDecade ? `Chặng mười năm hiện tại xoay quanh ${text.NOUN[activeDecade.name]}` : "Bạn chưa vào đại hạn đầu tiên"}, còn riêng năm nay ${minorFortune.id === activeDecade?.id ? "tiểu hạn cũng về đúng cung ấy, nên chuyện này càng rõ" : `tiểu hạn kéo sự chú ý về ${text.NOUN[minorFortune.name]}`}.`,
            yearVerdict(palaces, ["Quan Lộc", "Tài Bạch", "Phu Thê", "Tật Ách"])
        ]));
    }

    const lifeStars = majorStars(life);
    const bureau = (0, fortune_1.getElementRelation)(birthElement, bureauElement);
    items.push(makeItem("life-detail", "Mệnh - Thân", "Mệnh, Thân và cách bạn đi qua lúc khó", [
        lifeStars.length ? lifeStars.map((star) => text.STRESS[star.id]).join(" ").replace(/(?<=\. )Lúc bị dồn, /gu, "Cũng có khi ") : text.EMPTY_STRESS,
        text.BODY[body.name] || `Thân đóng ở ${body.name}, nên nửa sau cuộc đời bạn dồn nhiều tâm sức cho ${text.NOUN[body.name]}.`,
        `Bạn mệnh ${birthElement}, cục ${bureauElement}. ${text.BUREAU[bureau.code] || text.BUREAU.neutral}`
    ]));

    palaces.forEach((palace) => {
        items.push(makeItem(`palace-${palace.id}`, "12 cung", `${palace.name} tại ${palace.branch}`, palaceParagraphs(palaces, palace)));
    });

    items.push(makeItem("career-synthesis", "Sự nghiệp", "Đường nghề nghiệp", topicParagraphs(palaces, "career", "Quan Lộc")));
    items.push(makeItem("finance-synthesis", "Tài chính", "Cách tiền đến và cách tiền đi", topicParagraphs(palaces, "money", "Tài Bạch")));
    items.push(makeItem("relationship-synthesis", "Tình cảm", "Bạn trong một mối quan hệ", topicParagraphs(palaces, "love", "Phu Thê")));
    items.push(makeItem("family-synthesis", "Gia đình - Quan hệ", "Gia đình và những người quanh bạn", topicParagraphs(palaces, "family", "Phúc Đức")));
    items.push(makeItem("health-synthesis", "Sức khỏe - Nhịp sống", "Sức khỏe và nhịp sống", [
        ...topicParagraphs(palaces, "health", "Tật Ách"),
        "Tử Vi chỉ nói về khuynh hướng và thói quen, không thay được việc đi khám. Có triệu chứng cụ thể thì ý kiến bác sĩ mới là căn cứ."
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
            `Tuổi mụ ${nominalAge} chưa vào đại hạn. Đại hạn đầu bắt đầu lúc ${first.decadeStart} tuổi ở cung ${first.name}, nên quãng này nhìn vào cung Mệnh và nếp chăm sóc trong nhà là chính.`,
            decadeStarParagraph(palaces, first, 0)
        ]));
    }

    if (hasAnnualScope) {
        if (annualDecade) {
            items.push(makeItem("annual-decade", "Đại vận", `Lưu đại hạn năm ${viewYear}`, [
                `Trong chặng mười năm, riêng năm ${viewYear} lưu đại hạn dừng ở cung ${annualDecade.name}, đưa chuyện ${text.NOUN[annualDecade.name]} lên trước. ${{ good: "Cung này nền tốt, việc thuộc mảng ấy có thể mạnh dạn hơn.", mixed: "Cung này nửa thuận nửa khó, việc thuộc mảng ấy tiến được nhưng phải sửa vài lần.", hard: "Cung này vốn nhiều chỗ gai, việc thuộc mảng ấy đáng để chuẩn bị kỹ hơn mọi năm." }[toneOf(annualDecade)]}`
            ]));
        }
        items.push(makeItem("minor-fortune", "Tiểu vận", `Tiểu hạn năm ${viewYear}`, [
            text.YEAR_PALACE[minorFortune.name],
            `${movingSentence(minorFortune.annualStars || [], `Trong năm ${viewYear}`) || `Không có sao lưu mạnh nào rơi vào cung này trong năm ${viewYear}, chuyện đến từ từ chứ ít bất ngờ.`} ${decadeMinorSentence(minorFortune, "Về nền")}`
        ]));
        items.push(makeItem("annual-moving-stars", "Tiểu vận", "Sao lưu của năm rơi vào đâu", annualHighlights(palaces)));

        const annualTopic = `Vận hạn ${viewYear}`;
        const focusIds = [activeDecadePalaceId, annualDecadePalaceId, minorFortunePalaceId, yearBranchPalaceId];
        items.push(makeItem("year-synthesis", annualTopic, `Tổng hợp vận hạn năm ${viewYearCanChi}`, [
            `Năm ${viewYearCanChi} có ${unique([activeDecade, minorFortune, yearBranchPalace].map((palace) => palace?.id)).length} chuyện chính. ${activeDecade ? `Đại hạn ${rangeOf(activeDecade)} tuổi ở cung ${activeDecade.name} là nền chung. ` : ""}Tiểu hạn ở ${minorFortune.name} cho biết việc của riêng năm nay là ${text.NOUN[minorFortune.name]}. Lưu Thái Tuế đến cung ${yearBranchPalace.name}, nên với ${text.NOUN[yearBranchPalace.name]}, lời nói và giấy tờ cần cẩn thận hơn.`,
            (0, patterns_1.buildActivationParagraph)(palaces, focusIds, `Năm ${viewYear}`)
        ]));
        const annualSubjects = [["year-career", "Công việc", "Quan Lộc"], ["year-finance", "Tiền bạc", "Tài Bạch"], ["year-relationship", "Tình cảm", "Phu Thê"], ["year-health", "Sức khỏe", "Tật Ách"]];
        annualSubjects.forEach(([id, title, name]) => {
            const primary = byName(palaces, name);
            items.push(makeItem(id, annualTopic, `${title} năm ${viewYear}`, [annualFoundation(palaces, primary), annualMovement(primary)]));
        });
        items.push(makeItem("year-conclusion", annualTopic, `Nhìn lại năm ${viewYear}`, [
            `Gom lại, năm ${viewYear} của bạn xoay quanh ${text.NOUN[minorFortune.name]}. ${yearVerdict(palaces, annualSubjects.map((subject) => subject[2]))} Vận năm chỉ là thời tiết: trời mưa thì vẫn đi được, chỉ là nên biết trước để mang ô.`
        ]));
    }

    if (viewScope !== "legacy" && monthlyFortunes.length) {
        const monthTopic = viewScope === "all_months" ? `Lưu nguyệt năm ${viewYear}` : `Lưu nguyệt tháng ${viewMonth}${viewLeap ? " nhuận" : ""}`;
        monthlyFortunes.forEach((fortune, fortuneIndex) => {
            const paragraphs = fortune.parts.flatMap((part) => {
                const focus = { ...getPalace(palaces, part.palaceId), monthlyStars: part.stars.filter((star) => star.palace === part.palaceId) };
                const label = fortune.parts.length > 1 ? `${part.phase}, vận ${fortune.label.toLowerCase()}` : `${fortune.label} âm lịch, vận tháng`;
                return momentParagraphs(focus, label, "monthlyStars", usedLines);
            });
            items.push(makeItem(`month-synthesis-${fortuneIndex + 1}`, monthTopic, `${fortune.label} âm lịch - ${unique(fortune.parts.map((part) => part.monthCanChi)).join(" / ")}`, paragraphs));
        });
    }
    else if (viewScope === "legacy") {
        const leapLabel = viewLeap ? " nhuận" : "";
        items.push(makeItem("month-synthesis", `Lưu nguyệt tháng ${viewMonth}${leapLabel}`, `Tổng hợp tháng ${viewMonth} âm lịch - ${monthCanChi}`, momentParagraphs(find(monthlyPalaceId), `Vận tháng ${viewMonth}${leapLabel} âm lịch`, "monthlyStars", usedLines)));
        items.push(makeItem("day-synthesis", `Lưu nhật ngày ${viewDay}`, `Tổng hợp ngày ${viewDay} âm lịch - ${viewDayCanChi}`, momentParagraphs(find(dailyPalaceId), `Vận ngày ${viewDay} âm lịch`, "dailyStars", usedLines)));
        items.push(makeItem("hour-synthesis", `Lưu thời giờ ${viewHourBranch}`, `Tổng hợp giờ ${viewHourCanChi}`, momentParagraphs(find(hourlyPalaceId), `Vận giờ ${viewHourCanChi}`, "hourlyStars", usedLines)));
    }
    return (0, content_pipeline_1.finalizeInterpretations)(items);
}
