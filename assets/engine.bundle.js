(function(global){
"use strict";
const factories=Object.create(null);
const cache=Object.create(null);
function define(id,factory){factories[id]=factory;}
function resolve(from,request){if(!request.startsWith('.')) return request; const parts=(from.split('/').slice(0,-1).concat(request.split('/'))); const out=[]; for(const p of parts){if(!p||p==='.') continue; if(p==='..') out.pop(); else out.push(p);} return out.join('/').replace(/\.js$/,'');}
function load(id){if(cache[id]) return cache[id].exports; const factory=factories[id]; if(!factory) throw new Error('Không tìm thấy module '+id); const module={exports:{}}; cache[id]=module; factory((request)=>load(resolve(id,request)),module,module.exports); return module.exports;}
define("tuvi/constants",function(require,module,exports){
Object.defineProperty(exports, "__esModule", { value: true });
exports.STEM_LOC_TON_PALACE = exports.STEM_YANG_YIN = exports.MAJOR_STARS = exports.PALACE_NAMES = exports.BRANCH_ELEMENTS = exports.BRANCHES = exports.STEMS = void 0;
exports.STEMS = ["", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
exports.BRANCHES = ["", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
exports.BRANCH_ELEMENTS = ["", "Thủy", "Thổ", "Mộc", "Mộc", "Thổ", "Hỏa", "Hỏa", "Thổ", "Kim", "Kim", "Thổ", "Thủy"];
exports.PALACE_NAMES = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];
exports.MAJOR_STARS = [
    ["tu-vi", "Tử Vi"], ["liem-trinh", "Liêm Trinh"], ["thien-dong", "Thiên Đồng"],
    ["vu-khuc", "Vũ Khúc"], ["thai-duong", "Thái Dương"], ["thien-co", "Thiên Cơ"],
    ["thien-phu", "Thiên Phủ"], ["thai-am", "Thái Âm"], ["tham-lang", "Tham Lang"],
    ["cu-mon", "Cự Môn"], ["thien-tuong", "Thiên Tướng"], ["thien-luong", "Thiên Lương"],
    ["that-sat", "Thất Sát"], ["pha-quan", "Phá Quân"]
];
exports.STEM_YANG_YIN = [0, 1, -1, 1, -1, 1, -1, 1, -1, 1, -1];
exports.STEM_LOC_TON_PALACE = [0, 3, 4, 6, 7, 6, 7, 9, 10, 12, 1];

});
define("tuvi/profiles",function(require,module,exports){
Object.defineProperty(exports, "__esModule", { value: true });
exports.CALCULATION_PROFILE_LIST = exports.CALCULATION_PROFILES = void 0;
exports.getCalculationProfile = getCalculationProfile;
exports.CALCULATION_PROFILES = {
    VN_TAN_BIEN_1956: {
        id: "VN_TAN_BIEN_1956",
        name: "Tân Biên - giờ Tý từ 23:00",
        ziHourMode: "zi23",
        lifeCycleMode: "same-start-reverse",
        leapFortuneMode: "split-half-next"
    },
    VN_AO_BI_1972: {
        id: "VN_AO_BI_1972",
        name: "Áo Bí - giờ Tý từ 00:00",
        ziHourMode: "zi00",
        lifeCycleMode: "yin-alternate-start",
        leapFortuneMode: "split-half-next"
    }
};
exports.CALCULATION_PROFILE_LIST = Object.values(exports.CALCULATION_PROFILES);
function getCalculationProfile(id = "VN_TAN_BIEN_1956") {
    const profile = exports.CALCULATION_PROFILES[id];
    if (!profile) throw new Error("Không tìm thấy phương pháp lập lá số.");
    return profile;
}

});
define("tuvi/time-correction",function(require,module,exports){
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidTimeZone = isValidTimeZone;
exports.getTimeZoneOffsetMinutes = getTimeZoneOffsetMinutes;
exports.getEquationOfTimeMinutes = getEquationOfTimeMinutes;
exports.correctBirthDateTime = correctBirthDateTime;
function partsFromFormatter(date, timeZone) {
    const formatter = new Intl.DateTimeFormat("en-CA", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    });
    const values = Object.fromEntries(formatter.formatToParts(date)
        .filter((part) => part.type !== "literal")
        .map((part) => [part.type, Number(part.value)]));
    return {
        year: values.year,
        month: values.month,
        day: values.day,
        hour: values.hour,
        minute: values.minute
    };
}
function isValidTimeZone(timeZone) {
    try {
        new Intl.DateTimeFormat("en-US", { timeZone }).format(new Date());
        return true;
    }
    catch {
        return false;
    }
}
function getTimeZoneOffsetMinutes(parts, timeZone) {
    if (!isValidTimeZone(timeZone))
        throw new Error(`Múi giờ IANA không hợp lệ: ${timeZone}.`);
    let guess = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
    for (let iteration = 0; iteration < 2; iteration += 1) {
        const observed = partsFromFormatter(new Date(guess), timeZone);
        const observedUtc = Date.UTC(observed.year, observed.month - 1, observed.day, observed.hour, observed.minute);
        const desiredUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
        guess += desiredUtc - observedUtc;
    }
    return Math.round((Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute) - guess) / 60000);
}
function dayOfYear(year, month, day) {
    const start = Date.UTC(year, 0, 0);
    const current = Date.UTC(year, month - 1, day);
    return Math.floor((current - start) / 86400000);
}
function getEquationOfTimeMinutes(year, month, day) {
    const n = dayOfYear(year, month, day);
    const b = (2 * Math.PI * (n - 81)) / 364;
    return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
}
function correctBirthDateTime(parts, location, mode) {
    const timezoneOffsetMinutes = getTimeZoneOffsetMinutes(parts, location.timezone);
    const standardMeridian = (timezoneOffsetMinutes / 60) * 15;
    const longitudeCorrectionMinutes = (location.longitude - standardMeridian) * 4;
    const equationOfTimeMinutes = getEquationOfTimeMinutes(parts.year, parts.month, parts.day);
    const correctionMinutes = mode === "true-solar"
        ? longitudeCorrectionMinutes + equationOfTimeMinutes
        : 0;
    const corrected = new Date(Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute) + correctionMinutes * 60000);
    return {
        year: corrected.getUTCFullYear(),
        month: corrected.getUTCMonth() + 1,
        day: corrected.getUTCDate(),
        hour: corrected.getUTCHours(),
        minute: corrected.getUTCMinutes(),
        correctionMinutes,
        timezoneOffsetMinutes,
        longitudeCorrectionMinutes,
        equationOfTimeMinutes
    };
}

});
define("tuvi/core",function(require,module,exports){
Object.defineProperty(exports, "__esModule", { value: true });
exports.movePalace = movePalace;
exports.getHourBranch = getHourBranch;
exports.getYearStem = getYearStem;
exports.getYearBranch = getYearBranch;
exports.getYearCanChi = getYearCanChi;
exports.julianDayNumber = julianDayNumber;
exports.getDayStemBranch = getDayStemBranch;
exports.getLifePalace = getLifePalace;
exports.getBodyPalace = getBodyPalace;
exports.findTuViPalace = findTuViPalace;
const constants_1 = require("./constants");
function movePalace(start, ...offsets) {
    const total = offsets.reduce((sum, value) => sum + value, start);
    return ((total - 1) % 12 + 12) % 12 + 1;
}
function getHourBranch(hour, minute = 0, mode = "zi23") {
    if (!Number.isInteger(hour) || hour < 0 || hour > 23)
        throw new Error("Giờ sinh phải từ 0 đến 23.");
    if (!Number.isInteger(minute) || minute < 0 || minute > 59)
        throw new Error("Phút sinh phải từ 0 đến 59.");
    const totalMinutes = hour * 60 + minute;
    if (mode === "zi00")
        return Math.floor(totalMinutes / 120) + 1;
    if (totalMinutes >= 23 * 60 || totalMinutes < 60)
        return 1;
    return Math.floor((totalMinutes - 60) / 120) + 2;
}
function getYearStem(year) {
    return ((year + 6) % 10) + 1;
}
function getYearBranch(year) {
    return ((year + 8) % 12) + 1;
}
function getYearCanChi(year) {
    return `${constants_1.STEMS[getYearStem(year)]} ${constants_1.BRANCHES[getYearBranch(year)]}`;
}
function julianDayNumber(day, month, year) {
    const a = Math.floor((14 - month) / 12);
    const y = year + 4800 - a;
    const m = month + 12 * a - 3;
    return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}
function getDayStemBranch(day, month, year) {
    const jd = julianDayNumber(day, month, year);
    const stem = ((jd + 9) % 10) + 1;
    const branch = ((jd + 1) % 12) + 1;
    return { stem, branch, label: `${constants_1.STEMS[stem]} ${constants_1.BRANCHES[branch]}` };
}
function getLifePalace(lunarMonth, hourBranch) {
    return movePalace(3, lunarMonth - 1, -(hourBranch - 1));
}
function getBodyPalace(lunarMonth, hourBranch) {
    return movePalace(3, lunarMonth - 1, hourBranch - 1);
}
function findTuViPalace(bureauNumber, lunarDay) {
    if (![2, 3, 4, 5, 6].includes(bureauNumber))
        throw new Error("Cục phải thuộc 2, 3, 4, 5 hoặc 6.");
    let running = bureauNumber;
    let tigerPalace = 3;
    while (running < lunarDay) {
        running += bureauNumber;
        tigerPalace += 1;
    }
    let difference = running - lunarDay;
    if (difference % 2 === 1)
        difference = -difference;
    return movePalace(tigerPalace, difference);
}

});
define("tuvi/nayin",function(require,module,exports){
Object.defineProperty(exports, "__esModule", { value: true });
exports.sexagenaryIndex = sexagenaryIndex;
exports.getNayinElement = getNayinElement;
exports.getBureau = getBureau;
const ELEMENT_BY_PAIR = {
    0: "Kim", 1: "Hỏa", 2: "Mộc", 3: "Thổ", 4: "Kim",
    5: "Hỏa", 6: "Thủy", 7: "Thổ", 8: "Kim", 9: "Mộc",
    10: "Thủy", 11: "Thổ", 12: "Hỏa", 13: "Mộc", 14: "Thủy",
    15: "Kim", 16: "Hỏa", 17: "Mộc", 18: "Thổ", 19: "Kim",
    20: "Hỏa", 21: "Thủy", 22: "Thổ", 23: "Kim", 24: "Mộc",
    25: "Thủy", 26: "Thổ", 27: "Hỏa", 28: "Mộc", 29: "Thủy"
};
const BUREAU = {
    Kim: { number: 4, label: "Kim tứ Cục" },
    Mộc: { number: 3, label: "Mộc tam Cục" },
    Thủy: { number: 2, label: "Thủy nhị Cục" },
    Hỏa: { number: 6, label: "Hỏa lục Cục" },
    Thổ: { number: 5, label: "Thổ ngũ Cục" }
};
function sexagenaryIndex(stem, branch) {
    for (let index = 0; index < 60; index += 1) {
        if ((index % 10) + 1 === stem && (index % 12) + 1 === branch)
            return index;
    }
    throw new Error("Can và Chi không tạo thành tổ hợp hợp lệ trong lục thập hoa giáp.");
}
function getNayinElement(stem, branch) {
    const index = sexagenaryIndex(stem, branch);
    return ELEMENT_BY_PAIR[Math.floor(index / 2)];
}
function getBureau(lifePalace, yearStem) {
    let firstMonthStem = (yearStem * 2 + 1) % 10;
    if (firstMonthStem === 0)
        firstMonthStem = 10;
    const branchOffsetFromTiger = ((lifePalace - 3) % 12 + 12) % 12;
    const lifeMonthStem = ((firstMonthStem - 1 + branchOffsetFromTiger) % 10) + 1;
    const element = getNayinElement(lifeMonthStem, lifePalace);
    return { element, ...BUREAU[element] };
}

});
define("tuvi/brightness",function(require,module,exports){
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStarBrightness = getStarBrightness;
exports.validateBrightnessCatalogue = validateBrightnessCatalogue;

const LABELS = {
  miao: "Miếu",
  wang: "Vượng",
  de: "Đắc",
  li: "Lợi",
  ping: "Bình",
  bu: "Bất",
  xian: "Hãm"
};

const TABLE = {
  "tu-vi": ["wang", "wang", "de", "wang", "miao", "miao", "wang", "wang", "de", "wang", "ping", "miao"],
  "thien-co": ["de", "wang", "li", "ping", "miao", "xian", "de", "wang", "li", "ping", "miao", "xian"],
  "thai-duong": ["wang", "miao", "wang", "wang", "wang", "de", "de", "xian", "bu", "xian", "xian", "bu"],
  "vu-khuc": ["de", "li", "miao", "ping", "wang", "miao", "de", "li", "miao", "ping", "wang", "miao"],
  "thien-dong": ["li", "ping", "ping", "miao", "xian", "bu", "wang", "ping", "ping", "miao", "wang", "bu"],
  "liem-trinh": ["miao", "ping", "li", "xian", "ping", "li", "miao", "ping", "li", "xian", "ping", "li"],
  "thien-phu": ["miao", "de", "miao", "de", "wang", "miao", "de", "wang", "miao", "de", "miao", "miao"],
  "thai-am": ["wang", "xian", "xian", "xian", "bu", "bu", "li", "bu", "wang", "miao", "miao", "miao"],
  "tham-lang": ["ping", "li", "miao", "xian", "wang", "miao", "ping", "li", "miao", "xian", "wang", "miao"],
  "cu-mon": ["miao", "miao", "xian", "wang", "wang", "bu", "miao", "miao", "xian", "wang", "wang", "bu"],
  "thien-tuong": ["miao", "xian", "de", "de", "miao", "de", "miao", "xian", "de", "de", "miao", "miao"],
  "thien-luong": ["miao", "miao", "miao", "xian", "miao", "wang", "xian", "de", "miao", "xian", "miao", "wang"],
  "that-sat": ["miao", "wang", "miao", "ping", "wang", "miao", "miao", "miao", "miao", "ping", "wang", "miao"],
  "pha-quan": ["de", "xian", "wang", "ping", "miao", "wang", "de", "xian", "wang", "ping", "miao", "wang"],
  "van-xuong": ["xian", "li", "de", "miao", "xian", "li", "de", "miao", "xian", "li", "de", "miao"],
  "van-khuc": ["ping", "wang", "de", "miao", "xian", "wang", "de", "miao", "xian", "wang", "de", "miao"],
  "hoa-tinh": ["miao", "li", "xian", "de", "miao", "li", "xian", "de", "miao", "li", "xian", "de"],
  "linh-tinh": ["miao", "li", "xian", "de", "miao", "li", "xian", "de", "miao", "li", "xian", "de"],
  "kinh-duong": ["", "xian", "miao", "", "xian", "miao", "", "xian", "miao", "", "xian", "miao"],
  "da-la": ["xian", "", "miao", "xian", "", "miao", "xian", "", "miao", "xian", "", "miao"]
};

function branchToBrightnessIndex(palace) {
  if (!Number.isInteger(palace) || palace < 1 || palace > 12) return -1;
  return (palace - 3 + 12) % 12;
}

function getStarBrightness(starId, palace) {
  const row = TABLE[starId];
  if (!row) return null;
  const index = branchToBrightnessIndex(palace);
  if (index < 0) return null;
  const code = row[index];
  if (!code) return null;
  return {
    code,
    label: LABELS[code]
  };
}

function validateBrightnessCatalogue() {
  const majorIds = ["tu-vi", "thien-co", "thai-duong", "vu-khuc", "thien-dong", "liem-trinh", "thien-phu", "thai-am", "tham-lang", "cu-mon", "thien-tuong", "thien-luong", "that-sat", "pha-quan"];
  return majorIds.every((id) => Array.isArray(TABLE[id]) && TABLE[id].length === 12)
    && Object.values(TABLE).every((row) => row.length === 12);
}

});
define("tuvi/stars",function(require,module,exports){
Object.defineProperty(exports, "__esModule", { value: true });
exports.FOUR_TRANSFORMATIONS_TABLE = void 0;
exports.placeMajorStars = placeMajorStars;
exports.placeLifeCycle = placeLifeCycle;
exports.placeSupportingStars = placeSupportingStars;
exports.placeFourTransformations = placeFourTransformations;
exports.validateMajorStarCatalogue = validateMajorStarCatalogue;
const constants_1 = require("./constants");
const core_1 = require("./core");
const brightness_1 = require("./brightness");
function star(id, name, group, palace) {
    const brightness = (0, brightness_1.getStarBrightness)(id, palace);
    return {
        id,
        name,
        group,
        palace,
        brightness: brightness?.label,
        brightnessCode: brightness?.code
    };
}
function placeMajorStars(bureauNumber, lunarDay) {
    const tuVi = (0, core_1.findTuViPalace)(bureauNumber, lunarDay);
    const thienPhu = (0, core_1.movePalace)(3, 3 - tuVi);
    const placements = [
        ["tu-vi", "Tử Vi", tuVi],
        ["liem-trinh", "Liêm Trinh", (0, core_1.movePalace)(tuVi, 4)],
        ["thien-dong", "Thiên Đồng", (0, core_1.movePalace)(tuVi, 7)],
        ["vu-khuc", "Vũ Khúc", (0, core_1.movePalace)(tuVi, 8)],
        ["thai-duong", "Thái Dương", (0, core_1.movePalace)(tuVi, 9)],
        ["thien-co", "Thiên Cơ", (0, core_1.movePalace)(tuVi, 11)],
        ["thien-phu", "Thiên Phủ", thienPhu],
        ["thai-am", "Thái Âm", (0, core_1.movePalace)(thienPhu, 1)],
        ["tham-lang", "Tham Lang", (0, core_1.movePalace)(thienPhu, 2)],
        ["cu-mon", "Cự Môn", (0, core_1.movePalace)(thienPhu, 3)],
        ["thien-tuong", "Thiên Tướng", (0, core_1.movePalace)(thienPhu, 4)],
        ["thien-luong", "Thiên Lương", (0, core_1.movePalace)(thienPhu, 5)],
        ["that-sat", "Thất Sát", (0, core_1.movePalace)(thienPhu, 6)],
        ["pha-quan", "Phá Quân", (0, core_1.movePalace)(thienPhu, 10)]
    ];
    return placements.map(([id, name, palace]) => star(id, name, "major", palace));
}
function getDirection(yearStem, gender) {
    return ((gender === "male" ? 1 : -1) * constants_1.STEM_YANG_YIN[yearStem]);
}
function getLifeCycleStart(bureauNumber, direction, mode) {
    if (mode === "yin-alternate-start" && direction === -1) {
        const alternate = { 2: 1, 3: 4, 4: 10, 5: 1, 6: 7 };
        return alternate[bureauNumber];
    }
    const standard = { 2: 9, 3: 12, 4: 6, 5: 9, 6: 3 };
    return standard[bureauNumber];
}
function placeLifeCycle(params) {
    const direction = getDirection(params.yearStem, params.gender);
    const start = getLifeCycleStart(params.bureauNumber, direction, params.mode);
    const names = ["Tràng Sinh", "Mộc Dục", "Quan Đới", "Lâm Quan", "Đế Vượng", "Suy", "Bệnh", "Tử", "Mộ", "Tuyệt", "Thai", "Dưỡng"];
    const ruleId = params.mode === "yin-alternate-start" ? "AB-TRANGSINH-001" : "TB-TRANGSINH-001";
    return names.map((name, index) => star(`trang-sinh-${index}`, name, "cycle", (0, core_1.movePalace)(start, index * direction), ruleId));
}
function getKhoiViet(yearStem) {
    if ([1, 5].includes(yearStem))
        return [2, 8];
    if ([2, 6].includes(yearStem))
        return [1, 9];
    if ([7, 8].includes(yearStem))
        return [7, 3];
    if ([3, 4].includes(yearStem))
        return [12, 10];
    return [4, 6];
}
function getStemTableValue(yearStem, values) {
    const value = values[yearStem - 1];
    if (!value)
        throw new Error(`Không tìm thấy bảng Can cho ${yearStem}.`);
    return value;
}
function getHoaLinhStart(yearBranch) {
    if ([3, 7, 11].includes(yearBranch))
        return [2, 4];
    if ([1, 5, 9].includes(yearBranch))
        return [3, 11];
    if ([2, 6, 10].includes(yearBranch))
        return [4, 11];
    return [10, 11];
}
function getGroupStar(yearBranch, mapping) {
    const group = Object.keys(mapping).find((key) => key.split(",").map(Number).includes(yearBranch));
    if (!group)
        throw new Error(`Không tìm thấy nhóm địa chi cho ${yearBranch}.`);
    return mapping[group];
}
function placeSupportingStars(params) {
    const { yearStem, yearBranch, lunarMonth, lunarDay, hourBranch, gender, bureauNumber, lifeCycleMode, lifePalace, bodyPalace } = params;
    const result = [];
    const direction = getDirection(yearStem, gender);
    const locTon = constants_1.STEM_LOC_TON_PALACE[yearStem];
    result.push(star("loc-ton", "Lộc Tồn", "support", locTon));
    result.push(star("kinh-duong", "Kình Dương", "malefic", (0, core_1.movePalace)(locTon, 1)));
    result.push(star("da-la", "Đà La", "malefic", (0, core_1.movePalace)(locTon, -1)));
    const taPhu = (0, core_1.movePalace)(5, lunarMonth - 1);
    const huuBat = (0, core_1.movePalace)(11, -(lunarMonth - 1));
    result.push(star("ta-phu", "Tả Phù", "support", taPhu));
    result.push(star("huu-bat", "Hữu Bật", "support", huuBat));
    const vanKhuc = (0, core_1.movePalace)(5, hourBranch - 1);
    const vanXuong = (0, core_1.movePalace)(11, -(hourBranch - 1));
    result.push(star("van-khuc", "Văn Khúc", "support", vanKhuc));
    result.push(star("van-xuong", "Văn Xương", "support", vanXuong));
    result.push(star("tam-thai", "Tam Thai", "support", (0, core_1.movePalace)(taPhu, lunarDay - 1)));
    result.push(star("bat-toa", "Bát Tọa", "support", (0, core_1.movePalace)(huuBat, -(lunarDay - 1))));
    result.push(star("an-quang", "Ân Quang", "support", (0, core_1.movePalace)(vanXuong, lunarDay - 2)));
    result.push(star("thien-quy", "Thiên Quý", "support", (0, core_1.movePalace)(vanKhuc, -lunarDay + 2)));
    result.push(star("dia-kiep", "Địa Kiếp", "malefic", (0, core_1.movePalace)(12, hourBranch - 1)));
    result.push(star("dia-khong", "Địa Không", "malefic", (0, core_1.movePalace)(12, -(hourBranch - 1))));
    const [hoaStart, linhStart] = getHoaLinhStart(yearBranch);
    result.push(star("hoa-tinh", "Hỏa Tinh", "malefic", (0, core_1.movePalace)(hoaStart, (hourBranch - 1) * direction)));
    result.push(star("linh-tinh", "Linh Tinh", "malefic", (0, core_1.movePalace)(linhStart, -(hourBranch - 1) * direction)));
    const hongLoan = (0, core_1.movePalace)(4, -(yearBranch - 1));
    result.push(star("hong-loan", "Hồng Loan", "support", hongLoan));
    result.push(star("thien-hy", "Thiên Hỷ", "support", (0, core_1.movePalace)(hongLoan, 6)));
    result.push(star("long-tri", "Long Trì", "support", (0, core_1.movePalace)(5, yearBranch - 1)));
    result.push(star("phuong-cac", "Phượng Các", "support", (0, core_1.movePalace)(11, -(yearBranch - 1))));
    result.push(star("thien-khoc", "Thiên Khốc", "malefic", (0, core_1.movePalace)(7, -(yearBranch - 1))));
    result.push(star("thien-hu", "Thiên Hư", "malefic", (0, core_1.movePalace)(7, yearBranch - 1)));
    const [thienKhoi, thienViet] = getKhoiViet(yearStem);
    result.push(star("thien-khoi", "Thiên Khôi", "support", thienKhoi));
    result.push(star("thien-viet", "Thiên Việt", "support", thienViet));
    result.push(star("thien-duc", "Thiên Đức", "support", (0, core_1.movePalace)(10, yearBranch - 1)));
    result.push(star("nguyet-duc", "Nguyệt Đức", "support", (0, core_1.movePalace)(6, yearBranch - 1)));
    result.push(star("thien-hinh", "Thiên Hình", "malefic", (0, core_1.movePalace)(10, lunarMonth - 1)));
    result.push(star("thien-rieu", "Thiên Riêu", "malefic", (0, core_1.movePalace)(2, lunarMonth - 1)));
    result.push(star("thien-y", "Thiên Y", "support", (0, core_1.movePalace)(2, lunarMonth - 1)));
    const thienGiai = (0, core_1.movePalace)(9, lunarMonth - 1);
    const diaGiai = (0, core_1.movePalace)(8, lunarMonth - 1);
    result.push(star("thien-giai", "Thiên Giải", "support", thienGiai));
    result.push(star("dia-giai", "Địa Giải", "support", diaGiai));
    result.push(star("giai-than", "Giải Thần", "support", (0, core_1.movePalace)(11, -(yearBranch - 1))));
    result.push(star("thai-phu", "Thai Phụ", "support", (0, core_1.movePalace)(7, hourBranch - 1)));
    result.push(star("phong-cao", "Phong Cáo", "support", (0, core_1.movePalace)(3, hourBranch - 1)));
    result.push(star("thien-tai", "Thiên Tài", "support", (0, core_1.movePalace)(lifePalace, yearBranch - 1)));
    result.push(star("thien-tho", "Thiên Thọ", "support", (0, core_1.movePalace)(bodyPalace, yearBranch - 1)));
    result.push(star("thien-thuong", "Thiên Thương", "malefic", (0, core_1.movePalace)(lifePalace, 5)));
    result.push(star("thien-su", "Thiên Sứ", "malefic", (0, core_1.movePalace)(lifePalace, 7)));
    result.push(star("thien-quan", "Thiên Quan", "support", getStemTableValue(yearStem, [8, 5, 6, 3, 4, 10, 12, 10, 11, 7])));
    result.push(star("thien-phuc", "Thiên Phúc", "support", getStemTableValue(yearStem, [10, 9, 1, 12, 4, 3, 7, 6, 7, 6])));
    const coThan = getGroupStar(yearBranch, { "1,2,12": 3, "3,4,5": 6, "6,7,8": 9, "9,10,11": 12 });
    const quaTu = getGroupStar(yearBranch, { "1,2,12": 11, "3,4,5": 2, "6,7,8": 5, "9,10,11": 8 });
    result.push(star("co-than", "Cô Thần", "malefic", coThan));
    result.push(star("qua-tu", "Quả Tú", "malefic", quaTu));
    result.push(star("dao-hoa", "Đào Hoa", "support", getGroupStar(yearBranch, {
        "2,6,10": 7,
        "1,5,9": 10,
        "4,8,12": 1,
        "3,7,11": 4
    })));
    result.push(star("thien-ma", "Thiên Mã", "support", getGroupStar(yearBranch, {
        "2,6,10": 12,
        "1,5,9": 3,
        "4,8,12": 6,
        "3,7,11": 9
    })));
    result.push(star("kiep-sat", "Kiếp Sát", "malefic", getGroupStar(yearBranch, {
        "2,6,10": 3,
        "3,7,11": 12,
        "4,8,12": 9,
        "1,5,9": 6
    })));
    result.push(star("pha-toai", "Phá Toái", "malefic", getGroupStar(yearBranch, {
        "1,4,7,10": 6,
        "3,6,9,12": 10,
        "2,5,8,11": 2
    })));
    result.push(star("hoa-cai", "Hoa Cái", "support", getGroupStar(yearBranch, {
        "2,6,10": 2,
        "3,7,11": 11,
        "4,8,12": 8,
        "1,5,9": 5
    })));
    result.push(star("thien-la", "Thiên La", "malefic", 5));
    result.push(star("dia-vong", "Địa Võng", "malefic", 11));
    result.push(star("thien-khong", "Thiên Không", "malefic", (0, core_1.movePalace)(yearBranch, 1)));
    result.push(star("quoc-an", "Quốc Ấn", "support", (0, core_1.movePalace)(locTon, 8)));
    result.push(star("duong-phu", "Đường Phù", "support", (0, core_1.movePalace)(locTon, -7)));
    result.push(star("luu-ha", "Lưu Hà", "malefic", getStemTableValue(yearStem, [10, 11, 8, 5, 6, 7, 9, 4, 12, 3])));
    result.push(star("thien-tru", "Thiên Trù", "support", getStemTableValue(yearStem, [6, 7, 1, 6, 7, 9, 3, 7, 10, 11])));
    result.push(star("luu-nien-van-tinh", "Lưu Niên Văn Tinh", "support", getStemTableValue(yearStem, [6, 7, 9, 10, 9, 10, 12, 1, 3, 4])));
    result.push(star("dau-quan", "Đẩu Quân", "support", (0, core_1.movePalace)(yearBranch, -(lunarMonth - 1), hourBranch - 1)));
    const thaiTueNames = ["Thái Tuế", "Thiếu Dương", "Tang Môn", "Thiếu Âm", "Quan Phù", "Tử Phù", "Tuế Phá", "Long Đức", "Bạch Hổ", "Phúc Đức", "Điếu Khách", "Trực Phù"];
    thaiTueNames.forEach((name, index) => result.push(star(`thai-tue-${index}`, name, "cycle", (0, core_1.movePalace)(yearBranch, index))));
    const locTonCycle = ["Bác Sĩ", "Lực Sĩ", "Thanh Long", "Tiểu Hao", "Tướng Quân", "Tấu Thư", "Phi Liêm", "Hỷ Thần", "Bệnh Phù", "Đại Hao", "Phục Binh", "Quan Phủ"];
    locTonCycle.forEach((name, index) => result.push(star(`loc-ton-${index}`, name, "cycle", (0, core_1.movePalace)(locTon, index * direction))));
    result.push(...placeLifeCycle({ yearStem, gender, bureauNumber, mode: lifeCycleMode }));
    return result;
}
exports.FOUR_TRANSFORMATIONS_TABLE = {
    1: ["liem-trinh", "pha-quan", "vu-khuc", "thai-duong"],
    2: ["thien-co", "thien-luong", "tu-vi", "thai-am"],
    3: ["thien-dong", "thien-co", "van-xuong", "liem-trinh"],
    4: ["thai-am", "thien-dong", "thien-co", "cu-mon"],
    5: ["tham-lang", "thai-am", "huu-bat", "thien-co"],
    6: ["vu-khuc", "tham-lang", "thien-luong", "van-khuc"],
    7: ["thai-duong", "vu-khuc", "thai-am", "thien-dong"],
    8: ["cu-mon", "thien-luong", "van-khuc", "van-xuong"],
    9: ["thien-luong", "tu-vi", "ta-phu", "vu-khuc"],
    10: ["pha-quan", "cu-mon", "thai-am", "tham-lang"]
};
function placeFourTransformations(yearStem, allStars) {
    const names = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"];
    return exports.FOUR_TRANSFORMATIONS_TABLE[yearStem].map((sourceId, index) => {
        const source = allStars.find((item) => item.id === sourceId);
        if (!source)
            throw new Error(`Không tìm thấy sao nguồn ${sourceId} để an ${names[index]}.`);
        return star(`hoa-${index}`, names[index], "transform", source.palace, "TB-TUHOA-001");
    });
}
function validateMajorStarCatalogue() {
    return constants_1.MAJOR_STARS.length === 14;
}

});
define("tuvi/fortune",function(require,module,exports){
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFortuneDirection = getFortuneDirection;
exports.getAnnualDecadePalace = getAnnualDecadePalace;
exports.getMinorFortuneStartPalace = getMinorFortuneStartPalace;
exports.getMinorFortunePalace = getMinorFortunePalace;
exports.placeAnnualMovingStars = placeAnnualMovingStars;
exports.getAnnualDouJunPalace = getAnnualDouJunPalace;
exports.getMonthlyFortunePalace = getMonthlyFortunePalace;
exports.resolveLeapFortuneMoment = resolveLeapFortuneMoment;
exports.getDailyFortunePalace = getDailyFortunePalace;
exports.getHourlyFortunePalace = getHourlyFortunePalace;
exports.getMonthStem = getMonthStem;
exports.getMonthBranch = getMonthBranch;
exports.getMonthCanChi = getMonthCanChi;
exports.getHourStem = getHourStem;
exports.getHourCanChi = getHourCanChi;
exports.placeMonthlyMovingStars = placeMonthlyMovingStars;
exports.placeDailyMovingStars = placeDailyMovingStars;
exports.placeHourlyMovingStars = placeHourlyMovingStars;
exports.getElementRelation = getElementRelation;
const constants_1 = require("./constants");
const core_1 = require("./core");
const stars_1 = require("./stars");

function getFortuneDirection(yearStem, gender) {
    return (gender === "male" ? 1 : -1) * constants_1.STEM_YANG_YIN[yearStem];
}

function getAnnualDecadePalace(rootPalace, decadeStartAge, nominalAge, direction) {
    const yearIndex = nominalAge - decadeStartAge;
    if (yearIndex < 0 || yearIndex > 9)
        return null;
    if (yearIndex === 0)
        return rootPalace;
    const opposite = (0, core_1.movePalace)(rootPalace, 6);
    if (yearIndex === 1)
        return opposite;
    if (yearIndex === 2)
        return (0, core_1.movePalace)(opposite, -direction);
    return (0, core_1.movePalace)(opposite, (yearIndex - 3) * direction);
}

function getMinorFortuneStartPalace(birthYearBranch) {
    if ([3, 7, 11].includes(birthYearBranch))
        return 5;
    if ([9, 1, 5].includes(birthYearBranch))
        return 11;
    if ([6, 10, 2].includes(birthYearBranch))
        return 8;
    if ([12, 4, 8].includes(birthYearBranch))
        return 2;
    throw new Error("Không xác định được cung khởi tiểu hạn.");
}

function getMinorFortunePalace(birthYearBranch, viewYearBranch, gender) {
    const start = getMinorFortuneStartPalace(birthYearBranch);
    const branchOffset = ((viewYearBranch - birthYearBranch) % 12 + 12) % 12;
    const direction = gender === "male" ? 1 : -1;
    return (0, core_1.movePalace)(start, branchOffset * direction);
}

function movingStar(id, name, group, palace) {
    return { id, name, group, palace };
}

function getGroupStar(yearBranch, mapping) {
    const key = Object.keys(mapping).find((item) => item.split(",").map(Number).includes(yearBranch));
    if (!key)
        throw new Error("Không xác định được sao lưu theo nhóm Địa Chi.");
    return mapping[key];
}

function getKhoiViet(stem) {
    if ([1, 5].includes(stem))
        return [2, 8];
    if ([2, 6].includes(stem))
        return [1, 9];
    if ([7, 8].includes(stem))
        return [7, 3];
    if ([3, 4].includes(stem))
        return [12, 10];
    return [4, 6];
}

function placeAnnualMovingStars(viewYearStem, viewYearBranch, natalStars) {
    const locTon = constants_1.STEM_LOC_TON_PALACE[viewYearStem];
    const annual = [
        movingStar("luu-thai-tue", "Lưu Thái Tuế", "annual-cycle", viewYearBranch),
        movingStar("luu-tang-mon", "Lưu Tang Môn", "annual-malefic", (0, core_1.movePalace)(viewYearBranch, 2)),
        movingStar("luu-bach-ho", "Lưu Bạch Hổ", "annual-malefic", (0, core_1.movePalace)(viewYearBranch, 8)),
        movingStar("luu-thien-khoc", "Lưu Thiên Khốc", "annual-malefic", (0, core_1.movePalace)(7, -(viewYearBranch - 1))),
        movingStar("luu-thien-hu", "Lưu Thiên Hư", "annual-malefic", (0, core_1.movePalace)(7, viewYearBranch - 1)),
        movingStar("luu-loc-ton", "Lưu Lộc Tồn", "annual-support", locTon),
        movingStar("luu-kinh-duong", "Lưu Kình Dương", "annual-malefic", (0, core_1.movePalace)(locTon, 1)),
        movingStar("luu-da-la", "Lưu Đà La", "annual-malefic", (0, core_1.movePalace)(locTon, -1)),
        movingStar("luu-thien-ma", "Lưu Thiên Mã", "annual-support", getGroupStar(viewYearBranch, {
            "2,6,10": 12,
            "1,5,9": 3,
            "4,8,12": 6,
            "3,7,11": 9
        }))
    ];
    const names = ["Lưu Hóa Lộc", "Lưu Hóa Quyền", "Lưu Hóa Khoa", "Lưu Hóa Kỵ"];
    const sourceIds = stars_1.FOUR_TRANSFORMATIONS_TABLE[viewYearStem];
    sourceIds.forEach((sourceId, index) => {
        const source = natalStars.find((item) => item.id === sourceId);
        if (source)
            annual.push(movingStar(`luu-hoa-${index}`, names[index], index === 3 ? "annual-malefic" : "annual-support", source.palace));
    });
    return annual;
}

function getAnnualDouJunPalace(viewYearBranch, birthLunarMonth, birthHourBranch) {
    if (!Number.isInteger(birthLunarMonth) || birthLunarMonth < 1 || birthLunarMonth > 12)
        throw new Error("Tháng sinh âm lịch phải từ 1 đến 12.");
    if (!Number.isInteger(birthHourBranch) || birthHourBranch < 1 || birthHourBranch > 12)
        throw new Error("Giờ sinh theo Địa Chi phải từ 1 đến 12.");
    return (0, core_1.movePalace)(viewYearBranch, -(birthLunarMonth - 1), birthHourBranch - 1);
}

function resolveLeapFortuneMoment(viewMonth, viewDay, isLeapMonth, mode = "split-half-next") {
    if (!Number.isInteger(viewMonth) || viewMonth < 1 || viewMonth > 12)
        throw new Error("Tháng muốn xem phải từ 1 đến 12.");
    if (!Number.isInteger(viewDay) || viewDay < 1 || viewDay > 30)
        throw new Error("Ngày âm lịch muốn xem phải từ 1 đến 30.");
    if (!isLeapMonth || mode === "repeat-current")
        return { month: viewMonth, day: viewDay, shifted: false };
    if (mode !== "split-half-next")
        throw new Error("Cách tính tháng nhuận không hợp lệ.");
    if (viewDay <= 15)
        return { month: viewMonth, day: viewDay, shifted: false };
    return { month: viewMonth === 12 ? 1 : viewMonth + 1, day: viewDay - 15, shifted: true };
}

function getMonthlyFortunePalace(viewYearBranch, birthLunarMonth, birthHourBranch, viewMonth) {
    if (!Number.isInteger(viewMonth) || viewMonth < 1 || viewMonth > 12)
        throw new Error("Tháng muốn xem phải từ 1 đến 12.");
    return (0, core_1.movePalace)(getAnnualDouJunPalace(viewYearBranch, birthLunarMonth, birthHourBranch), viewMonth - 1);
}

function getDailyFortunePalace(monthlyPalaceId, viewDay) {
    if (!Number.isInteger(viewDay) || viewDay < 1 || viewDay > 30)
        throw new Error("Ngày âm lịch muốn xem phải từ 1 đến 30.");
    return (0, core_1.movePalace)(monthlyPalaceId, viewDay - 1);
}

function getHourlyFortunePalace(dailyPalaceId, viewHourBranch) {
    if (!Number.isInteger(viewHourBranch) || viewHourBranch < 1 || viewHourBranch > 12)
        throw new Error("Khung giờ muốn xem phải từ 1 đến 12.");
    return (0, core_1.movePalace)(dailyPalaceId, viewHourBranch - 1);
}

function getMonthStem(viewYearStem, viewMonth) {
    if (!Number.isInteger(viewMonth) || viewMonth < 1 || viewMonth > 12)
        throw new Error("Tháng muốn xem phải từ 1 đến 12.");
    const firstMonthStem = { 1: 3, 6: 3, 2: 5, 7: 5, 3: 7, 8: 7, 4: 9, 9: 9, 5: 1, 10: 1 }[viewYearStem];
    if (!firstMonthStem)
        throw new Error("Không xác định được Thiên Can tháng.");
    return ((firstMonthStem + viewMonth - 2) % 10) + 1;
}

function getMonthBranch(viewMonth) {
    if (!Number.isInteger(viewMonth) || viewMonth < 1 || viewMonth > 12)
        throw new Error("Tháng muốn xem phải từ 1 đến 12.");
    return (0, core_1.movePalace)(3, viewMonth - 1);
}

function getMonthCanChi(viewYearStem, viewMonth) {
    return `${constants_1.STEMS[getMonthStem(viewYearStem, viewMonth)]} ${constants_1.BRANCHES[getMonthBranch(viewMonth)]}`;
}

function getHourStem(dayStem, hourBranch) {
    if (!Number.isInteger(dayStem) || dayStem < 1 || dayStem > 10)
        throw new Error("Thiên Can ngày không hợp lệ.");
    if (!Number.isInteger(hourBranch) || hourBranch < 1 || hourBranch > 12)
        throw new Error("Giờ theo Địa Chi không hợp lệ.");
    const firstHourStem = { 1: 1, 6: 1, 2: 3, 7: 3, 3: 5, 8: 5, 4: 7, 9: 7, 5: 9, 10: 9 }[dayStem];
    return ((firstHourStem + hourBranch - 2) % 10) + 1;
}

function getHourCanChi(dayStem, hourBranch) {
    return `${constants_1.STEMS[getHourStem(dayStem, hourBranch)]} ${constants_1.BRANCHES[hourBranch]}`;
}

function placeStemMovingStars(stem, focusPalaceId, natalStars, config) {
    const locTon = constants_1.STEM_LOC_TON_PALACE[stem];
    const [khoi, viet] = getKhoiViet(stem);
    const list = [
        movingStar(`${config.id}-menh`, config.focusName, `${config.group}-cycle`, focusPalaceId),
        movingStar(`${config.id}-loc-ton`, `${config.label} Lộc Tồn`, `${config.group}-support`, locTon),
        movingStar(`${config.id}-kinh-duong`, `${config.label} Kình Dương`, `${config.group}-malefic`, (0, core_1.movePalace)(locTon, 1)),
        movingStar(`${config.id}-da-la`, `${config.label} Đà La`, `${config.group}-malefic`, (0, core_1.movePalace)(locTon, -1)),
        movingStar(`${config.id}-thien-khoi`, `${config.label} Thiên Khôi`, `${config.group}-support`, khoi),
        movingStar(`${config.id}-thien-viet`, `${config.label} Thiên Việt`, `${config.group}-support`, viet)
    ];
    const names = [`${config.label} Hóa Lộc`, `${config.label} Hóa Quyền`, `${config.label} Hóa Khoa`, `${config.label} Hóa Kỵ`];
    const sourceIds = stars_1.FOUR_TRANSFORMATIONS_TABLE[stem];
    sourceIds.forEach((sourceId, index) => {
        const source = natalStars.find((item) => item.id === sourceId);
        if (source)
            list.push(movingStar(`${config.id}-hoa-${index}`, names[index], index === 3 ? `${config.group}-malefic` : `${config.group}-support`, source.palace));
    });
    return list;
}

function placeMonthlyMovingStars(monthStem, monthlyPalaceId, natalStars) {
    return placeStemMovingStars(monthStem, monthlyPalaceId, natalStars, {
        id: "nguyet",
        label: "Nguyệt",
        focusName: "Lưu Nguyệt",
        group: "monthly"
    });
}

function placeDailyMovingStars(dayStem, dailyPalaceId, natalStars) {
    return placeStemMovingStars(dayStem, dailyPalaceId, natalStars, {
        id: "nhat",
        label: "Nhật",
        focusName: "Lưu Nhật",
        group: "daily"
    });
}

function placeHourlyMovingStars(hourStem, hourlyPalaceId, natalStars) {
    return placeStemMovingStars(hourStem, hourlyPalaceId, natalStars, {
        id: "thoi",
        label: "Thời",
        focusName: "Lưu Thời",
        group: "hourly"
    });
}

const GENERATES = { "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim", "Kim": "Thủy", "Thủy": "Mộc" };
const CONTROLS = { "Mộc": "Thổ", "Thổ": "Thủy", "Thủy": "Hỏa", "Hỏa": "Kim", "Kim": "Mộc" };

function getElementRelation(source, target) {
    if (source === target)
        return { code: "same", label: "đồng hành", description: `${source} và ${target} đồng hành` };
    if (GENERATES[source] === target)
        return { code: "source-generates-target", label: "sinh xuất", description: `${source} sinh ${target}` };
    if (GENERATES[target] === source)
        return { code: "target-generates-source", label: "được sinh", description: `${target} sinh ${source}` };
    if (CONTROLS[source] === target)
        return { code: "source-controls-target", label: "khắc xuất", description: `${source} khắc ${target}` };
    if (CONTROLS[target] === source)
        return { code: "target-controls-source", label: "bị khắc", description: `${target} khắc ${source}` };
    return { code: "neutral", label: "trung tính", description: `${source} và ${target}` };
}

});
define("tuvi/patterns",function(require,module,exports){
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRelationIds = getRelationIds;
exports.detectCoreConfigurations = detectCoreConfigurations;
exports.detectAdjacentFormations = detectAdjacentFormations;
exports.analyzeActivationNetwork = analyzeActivationNetwork;
exports.buildConfigurationParagraphs = buildConfigurationParagraphs;
exports.buildAdjacentParagraphs = buildAdjacentParagraphs;
exports.buildActivationParagraph = buildActivationParagraph;

const TRIADS = [[1, 5, 9], [2, 6, 10], [3, 7, 11], [4, 8, 12]];

const CONFIGURATIONS = [
    {
        id: "tu-phu-vu-tuong",
        name: "Tử Phủ Vũ Tướng",
        required: ["tu-vi", "thien-phu", "vu-khuc", "thien-tuong"],
        emphasis: "khả năng tổ chức, quản trị nguồn lực, duy trì trật tự và đảm nhận trách nhiệm trong một cấu trúc lớn"
    },
    {
        id: "sat-pha-tham",
        name: "Sát Phá Tham",
        required: ["that-sat", "pha-quan", "tham-lang"],
        emphasis: "khả năng thích ứng với biến động, tái cấu trúc, cạnh tranh và mở một chu kỳ mới khi khuôn cũ không còn phù hợp"
    },
    {
        id: "co-nguyet-dong-luong",
        name: "Cơ Nguyệt Đồng Lương",
        required: ["thien-co", "thai-am", "thien-dong", "thien-luong"],
        emphasis: "tư duy quan sát, điều phối, tích lũy kinh nghiệm và xử lý tình huống theo hướng mềm, có độ lùi"
    },
    {
        id: "cu-nhat",
        name: "Cự Nhật",
        required: ["cu-mon", "thai-duong"],
        emphasis: "năng lực diễn đạt, phản biện, công khai quan điểm và chịu trách nhiệm trước cộng đồng"
    },
    {
        id: "nhat-nguyet",
        name: "Nhật Nguyệt",
        required: ["thai-duong", "thai-am"],
        emphasis: "sự đan xen giữa hướng ngoại và chiều sâu nội tâm, giữa nhu cầu tạo ảnh hưởng và khả năng quan sát kín đáo"
    }
];

const ADJACENT_FORMATIONS = [
    { id: "ta-huu", name: "Tả Hữu giáp", pair: ["ta-phu", "huu-bat"], tone: "support", effect: "khả năng nhận trợ lực từ hai phía, phối hợp nhân sự và tổ chức công việc theo nhóm" },
    { id: "xuong-khuc", name: "Xương Khúc giáp", pair: ["van-xuong", "van-khuc"], tone: "support", effect: "năng lực học hỏi, diễn đạt, xử lý thông tin và hoàn thiện kỹ năng bằng cả tư duy hệ thống lẫn cảm thụ" },
    { id: "khoi-viet", name: "Khôi Việt giáp", pair: ["thien-khoi", "thien-viet"], tone: "support", effect: "khả năng gặp người dẫn dắt, tiếp cận nguồn lực tốt hoặc được nhìn nhận ở thời điểm phù hợp" },
    { id: "nhat-nguyet-giap", name: "Nhật Nguyệt giáp", pair: ["thai-duong", "thai-am"], tone: "mixed", effect: "sự tác động đồng thời của trách nhiệm hướng ngoại và nhu cầu ổn định nội tâm" },
    { id: "kinh-da", name: "Kình Đà giáp", pair: ["kinh-duong", "da-la"], tone: "challenge", effect: "sức ép vừa trực diện vừa kéo dài, khiến quá trình phát triển phải xử lý cả va chạm trước mắt lẫn độ trễ âm ỉ" },
    { id: "khong-kiep", name: "Không Kiếp giáp", pair: ["dia-khong", "dia-kiep"], tone: "challenge", effect: "độ biến động cao, nguy cơ thay đổi đột ngột và khoảng cách lớn giữa kế hoạch ban đầu với tình thế thực tế" },
    { id: "hoa-linh", name: "Hỏa Linh giáp", pair: ["hoa-tinh", "linh-tinh"], tone: "challenge", effect: "nhịp phản ứng mạnh, căng thẳng dễ bùng phát hoặc tích tụ rồi chuyển trạng thái nhanh" }
];

function movePalace(start, offset) {
    return ((start - 1 + offset) % 12 + 12) % 12 + 1;
}

function getPalace(palaces, id) {
    return palaces.find((item) => item.id === id);
}

function starIdsInPalaces(palaces, ids) {
    return new Set(ids.flatMap((id) => (getPalace(palaces, id)?.stars || []).map((star) => star.id)));
}

function getRelationIds(targetId) {
    const triad = TRIADS.find((group) => group.includes(targetId)) || [];
    return Array.from(new Set([...triad, movePalace(targetId, 6)]));
}

function detectCoreConfigurations(palaces, targetId) {
    const relationIds = getRelationIds(targetId);
    const present = starIdsInPalaces(palaces, relationIds);
    return CONFIGURATIONS.filter((configuration) => configuration.required.every((id) => present.has(id))).map((configuration) => ({
        ...configuration,
        targetId,
        relationIds,
        starPalaces: configuration.required.map((starId) => {
            const palace = palaces.find((item) => item.stars.some((star) => star.id === starId));
            const star = palace?.stars.find((item) => item.id === starId);
            return { starId, starName: star?.name || starId, palaceId: palace?.id || null, palaceName: palace?.name || "", branch: palace?.branch || "" };
        })
    }));
}

function detectAdjacentFormations(palaces, targetId) {
    const previous = getPalace(palaces, movePalace(targetId, -1));
    const next = getPalace(palaces, movePalace(targetId, 1));
    const previousIds = new Set((previous?.stars || []).map((star) => star.id));
    const nextIds = new Set((next?.stars || []).map((star) => star.id));
    return ADJACENT_FORMATIONS.filter((formation) => {
        const [a, b] = formation.pair;
        return (previousIds.has(a) && nextIds.has(b)) || (previousIds.has(b) && nextIds.has(a));
    }).map((formation) => ({ ...formation, targetId, previous, next }));
}

function pairRelation(a, b) {
    if (a === b)
        return "same";
    if (movePalace(a, 6) === b)
        return "opposite";
    if ((TRIADS.find((group) => group.includes(a)) || []).includes(b))
        return "triad";
    if (movePalace(a, 1) === b || movePalace(a, -1) === b)
        return "adjacent";
    return "separate";
}

function analyzeActivationNetwork(palaces, focusIds) {
    const ids = focusIds.filter((id) => Number.isInteger(id) && id >= 1 && id <= 12);
    const counts = new Map();
    ids.forEach((id) => counts.set(id, (counts.get(id) || 0) + 1));
    const uniqueIds = [...counts.keys()];
    const exact = [...counts.entries()].filter(([, count]) => count > 1).map(([id, count]) => ({ palace: getPalace(palaces, id), count }));
    const relations = { triad: [], opposite: [], adjacent: [], separate: [] };
    for (let i = 0; i < uniqueIds.length; i += 1) {
        for (let j = i + 1; j < uniqueIds.length; j += 1) {
            const a = uniqueIds[i];
            const b = uniqueIds[j];
            const relation = pairRelation(a, b);
            if (relation === "same")
                continue;
            relations[relation].push({ a: getPalace(palaces, a), b: getPalace(palaces, b) });
        }
    }
    const connectedPairs = relations.triad.length + relations.opposite.length + relations.adjacent.length;
    let structure = "distributed";
    if (exact.length || connectedPairs >= Math.max(2, uniqueIds.length - 1))
        structure = "concentrated";
    else if (connectedPairs)
        structure = "linked";
    return { ids, uniqueIds, exact, relations, connectedPairs, structure };
}

function formatList(values) {
    const list = Array.from(new Set(values.filter(Boolean)));
    if (!list.length)
        return "";
    if (list.length === 1)
        return list[0];
    if (list.length === 2)
        return `${list[0]} và ${list[1]}`;
    return `${list.slice(0, -1).join(", ")} và ${list[list.length - 1]}`;
}

function buildConfigurationParagraphs(palaces, targetId) {
    const target = getPalace(palaces, targetId);
    return detectCoreConfigurations(palaces, targetId).map((configuration) => {
        const placements = configuration.starPalaces.map((item) => `${item.starName} tại ${item.palaceName} ở ${item.branch}`);
        return `Tam phương tứ chính của cung ${target.name} hội đủ nhóm ${configuration.name}, gồm ${formatList(placements)}. Cách cục này không được hiểu như một nhãn dự báo độc lập, mà cho thấy bốn cung liên hệ cùng chia sẻ một trục vận hành về ${configuration.emphasis}. Mức độ biểu hiện còn phụ thuộc trạng thái sáng tối của từng chính tinh, các sao phụ đi kèm và lớp vận hạn đang kích hoạt cung nào trong toàn bộ cấu trúc.`;
    });
}

function buildAdjacentParagraphs(palaces, targetId) {
    const target = getPalace(palaces, targetId);
    return detectAdjacentFormations(palaces, targetId).map((formation) => {
        const tone = formation.tone === "support"
            ? "Hai cung kề tạo một lớp hỗ trợ bao quanh, giúp chính tinh tại cung trung tâm có thêm điều kiện triển khai"
            : formation.tone === "challenge"
                ? "Hai cung kề cùng tạo sức ép, khiến chính tinh tại cung trung tâm phải xử lý ảnh hưởng từ hai phía trước khi phát huy ổn định"
                : "Hai cung kề đưa vào những lực tác động khác nhau, vì vậy cung trung tâm cần cân bằng giữa hai hướng vận hành";
        return `Cung ${target.name} tại ${target.branch} được ${formation.name} bởi hai cung kề ${formation.previous.name} ở ${formation.previous.branch} và ${formation.next.name} ở ${formation.next.branch}. ${tone}. Trong thực tế, cấu trúc này làm nổi bật ${formation.effect}; tác động chỉ rõ khi các sao giáp cung đồng thời được vận hạn hoặc Tứ Hóa kích hoạt.`;
    });
}

function buildActivationParagraph(palaces, focusIds, label) {
    const network = analyzeActivationNetwork(palaces, focusIds);
    if (!network.uniqueIds.length)
        return `${label} chưa đủ mốc vận hạn, xem theo lá số gốc.`;
    if (network.exact.length)
        return `${label}, các vận gặp nhau ở ${formatList(network.exact.map((item) => `cung ${item.palace.name}`))}, nên việc thuộc cung này nặng hơn mọi năm. Khi quyết việc trong năm thì xét cung này trước các cung khác.`;
    const [linked] = [...network.relations.opposite, ...network.relations.triad];
    if (linked)
        return `${label}, cung ${linked.a.name} và cung ${linked.b.name} ${network.relations.opposite.length ? "xung chiếu" : "tam hợp"} với nhau. Việc ở cung này ảnh hưởng đến cung kia, nên xét cả hai khi quyết định.`;
    return `${label}, các vận nằm ở nhiều cung khác nhau. Trong năm có nhiều việc nhỏ, không có việc nào chi phối cả năm.`;
}

});
define("tuvi/content-pipeline",function(require,module,exports){
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAtomicInsight = createAtomicInsight;
exports.resolveInsightConflicts = resolveInsightConflicts;
exports.synthesizeInsights = synthesizeInsights;
exports.finalizeInterpretations = finalizeInterpretations;
exports.textSimilarity = textSimilarity;

const INTERNAL_TERMS = /\b(?:ruleId|evidence|confidence|relationType|primaryPalace|supportingRuleIds|conflictingRuleIds|dataset|fixture|sourceId|profileVersion)\b/giu;
const ABSOLUTE_WORDING = [
    [/chắc chắn sẽ/giu, "có xu hướng"],
    [/bắt buộc sẽ/giu, "dễ"],
    [/không thể tránh/giu, "khó tránh hoàn toàn"],
    [/định mệnh/giu, "khuynh hướng dài hạn"]
];
const STOP_WORDS = new Set("của và là có trong tại một những các cho được với khi vào từ theo này đó nên vì về còn hơn như qua đang sẽ để hoặc giữa do trên dưới".split(" "));

function cleanSentence(value) {
    let text = String(value || "").replace(/\s+/g, " ").trim();
    if (!text)
        return "";
    ABSOLUTE_WORDING.forEach(([pattern, replacement]) => {
        text = text.replace(pattern, replacement);
    });
    text = text.replace(INTERNAL_TERMS, "");
    text = text.replace(/\s+([,.;:!?])/g, "$1").replace(/\s{2,}/g, " ").trim();
    if (!/[.!?]$/u.test(text))
        text += ".";
    return text;
}

function normalizeTokens(value) {
    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
}

function textSimilarity(a, b) {
    const left = new Set(normalizeTokens(a));
    const right = new Set(normalizeTokens(b));
    if (!left.size || !right.size)
        return 0;
    let intersection = 0;
    left.forEach((token) => {
        if (right.has(token))
            intersection += 1;
    });
    return intersection / Math.min(left.size, right.size);
}

function createAtomicInsight(definition) {
    const insight = {
        ruleId: String(definition.ruleId || "").trim(),
        topic: String(definition.topic || "").trim(),
        polarity: definition.polarity || "neutral",
        strength: Number.isFinite(definition.strength) ? definition.strength : 1,
        confidence: ["low", "medium", "high"].includes(definition.confidence) ? definition.confidence : "medium",
        evidence: Array.isArray(definition.evidence) ? definition.evidence.filter(Boolean) : [],
        claim: cleanSentence(definition.claim),
        explanation: cleanSentence(definition.explanation),
        manifestations: (definition.manifestations || []).map(cleanSentence).filter(Boolean),
        conditions: (definition.conditions || []).map(cleanSentence).filter(Boolean),
        advice: cleanSentence(definition.advice),
        primaryPalace: definition.primaryPalace || null,
        relatedPalaces: Array.isArray(definition.relatedPalaces) ? definition.relatedPalaces.filter(Boolean) : [],
        relationType: definition.relationType || null
    };
    if (!insight.ruleId || !insight.topic || !insight.evidence.length || !insight.claim || !insight.explanation)
        throw new Error("Insight nội bộ phải có định danh, chủ đề, căn cứ, nhận định và giải thích.");
    return insight;
}

function deduplicateInsights(insights) {
    const kept = [];
    [...insights].sort((a, b) => b.strength - a.strength).forEach((insight) => {
        const duplicate = kept.some((candidate) => candidate.topic === insight.topic && textSimilarity(candidate.claim, insight.claim) >= 0.78);
        if (!duplicate)
            kept.push(insight);
    });
    return kept;
}

function resolveInsightConflicts(insights) {
    const clean = deduplicateInsights(insights);
    const supportive = clean.filter((item) => item.polarity === "supportive");
    const challenging = clean.filter((item) => item.polarity === "challenging");
    const other = clean.filter((item) => !["supportive", "challenging"].includes(item.polarity));
    if (!supportive.length || !challenging.length)
        return clean;
    const support = supportive[0];
    const challenge = challenging[0];
    const mixed = createAtomicInsight({
        ruleId: `${support.ruleId}+${challenge.ruleId}`,
        topic: support.topic,
        polarity: "mixed",
        strength: Math.max(support.strength, challenge.strength) + 0.25,
        confidence: support.confidence === "high" && challenge.confidence === "high" ? "high" : "medium",
        evidence: [...support.evidence, ...challenge.evidence],
        claim: `${support.claim.replace(/[.!?]+$/u, "")}, nhưng ${challenge.claim.charAt(0).toLowerCase()}${challenge.claim.slice(1)}`,
        explanation: `${support.explanation} Ở chiều ngược lại, ${challenge.explanation}`,
        manifestations: [...support.manifestations, ...challenge.manifestations],
        conditions: [...support.conditions, ...challenge.conditions],
        advice: support.advice || challenge.advice,
        primaryPalace: support.primaryPalace || challenge.primaryPalace,
        relatedPalaces: [...new Set([...support.relatedPalaces, ...challenge.relatedPalaces])],
        relationType: support.relationType || challenge.relationType
    });
    return [mixed, ...other, ...supportive.slice(1), ...challenging.slice(1)];
}

function joinSentences(parts) {
    const sentences = [];
    parts.flat().filter(Boolean).forEach((part) => {
        const clean = cleanSentence(part);
        if (!clean)
            return;
        if (!sentences.some((existing) => textSimilarity(existing, clean) >= 0.82))
            sentences.push(clean);
    });
    return sentences.join(" ");
}

function synthesizeInsights(insights, options = {}) {
    const maxParagraphs = options.maxParagraphs || 3;
    const confidenceRank = { high: 3, medium: 2, low: 1 };
    const resolved = resolveInsightConflicts(insights)
        .sort((a, b) => confidenceRank[b.confidence] - confidenceRank[a.confidence] || b.strength - a.strength)
        .slice(0, maxParagraphs);
    return resolved.map((insight, index) => {
        const manifestation = insight.polarity === "mixed" && insight.manifestations.length > 1
            ? joinSentences([insight.manifestations[0], insight.manifestations[insight.manifestations.length - 1]])
            : insight.manifestations[index % Math.max(1, insight.manifestations.length)] || insight.manifestations[0];
        const condition = insight.polarity === "mixed" && insight.conditions.length > 1
            ? joinSentences([insight.conditions[0], insight.conditions[insight.conditions.length - 1]])
            : insight.conditions[index % Math.max(1, insight.conditions.length)] || insight.conditions[0];
        const conditionLeads = ["Xu hướng này rõ hơn khi", "Mặt biểu hiện còn phụ thuộc việc", "Độ ổn định thay đổi khi"];
        const conditionBody = String(condition || "").replace(/[.!?]+$/u, "");
        const conditionText = !conditionBody
            ? ""
            : /^(?:mặt|khả năng|đây|ảnh hưởng|lớp|sự|tứ hóa|khi|nếu)/iu.test(conditionBody)
                ? `${conditionBody.charAt(0).toUpperCase()}${conditionBody.slice(1)}`
                : `${conditionLeads[index % conditionLeads.length]} ${conditionBody.charAt(0).toLowerCase()}${conditionBody.slice(1)}`;
        return joinSentences([
            insight.claim,
            insight.explanation,
            manifestation,
            conditionText,
            insight.advice
        ]);
    }).filter(Boolean);
}

function splitSentences(paragraph) {
    return String(paragraph || "").match(/[^.!?]+[.!?]+|[^.!?]+$/gu) || [];
}

function finalizeInterpretations(items) {
    return items.map((item) => {
        const paragraphs = [];
        (item.paragraphs || []).forEach((paragraph) => {
            const kept = [];
            const localSentences = [];
            splitSentences(cleanSentence(paragraph)).forEach((sentence) => {
                const clean = cleanSentence(sentence);
                const duplicate = localSentences.some((existing) => {
                    const ratio = Math.min(existing.length, clean.length) / Math.max(existing.length, clean.length);
                    return ratio >= 0.82 && textSimilarity(existing, clean) >= 0.96;
                });
                if (!duplicate) {
                    kept.push(clean);
                    localSentences.push(clean);
                }
            });
            const combined = kept.join(" ").trim();
            if (combined.length >= 10) {
                paragraphs.push(combined);
            }
        });
        if (!paragraphs.length && item.paragraphs?.length) {
            const fallback = cleanSentence(`${item.title} được đặt trong chủ đề ${item.topic}. ${item.paragraphs[0]}`);
            paragraphs.push(fallback);
        }
        const headline = item.headline ? cleanSentence(item.headline) : "";
        const takeaway = item.takeaway ? cleanSentence(item.takeaway) : "";
        const basis = item.basis ? cleanSentence(item.basis) : "";
        return { id: item.id, topic: item.topic, title: item.title, headline, paragraphs, takeaway, basis, body: [headline, ...paragraphs, takeaway].filter(Boolean).join("\n\n") };
    });
}

});
define("tuvi/readings",function(require,module,exports){
Object.defineProperty(exports, "__esModule", { value: true });

const PALACE_ORDER = ["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"];

function byPalace(lines) {
    return Object.freeze(Object.fromEntries(PALACE_ORDER.map((name, index) => [name, lines[index]])));
}

exports.STAR_PALACE = {
    "tu-vi": byPalace([
        "Tử Vi thủ Mệnh, có số làm chủ, hợp vị trí lãnh đạo hoặc tự đứng ra làm riêng. Làm dưới quyền người khác lâu ngày dễ bất mãn.",
        "Tử Vi ở Phụ Mẫu, cha mẹ có uy tín hoặc địa vị, nghiêm với con. Được gia đình nâng đỡ, đổi lại phải nghe lời và chịu kỳ vọng lớn.",
        "Tử Vi ở Phúc Đức, họ hàng có người làm nên. Phúc khá dày, về già được an nhàn, tính tự trọng cao.",
        "Tử Vi ở Điền Trạch, có số ở nhà cao cửa rộng. Nhà đất thường tốt dần từ trung niên, ít khi phải ở tạm bợ lâu.",
        "Tử Vi ở Quan Lộc, có đường công danh, dễ giữ chức vụ quản lý. Càng được giao quyền càng làm tốt.",
        "Tử Vi ở Nô Bộc, bạn bè và cấp dưới nhiều người giỏi nhưng khó bảo. Quen được người có thế lực, nhờ cậy thì phải khéo.",
        "Tử Vi ở Thiên Di, ra ngoài được nể trọng, hay gặp quý nhân có chức vị. Làm ăn xa thuận hơn ở quê.",
        "Tử Vi ở Tật Ách, ít bệnh nặng, sức đề kháng khá. Dễ mệt do làm việc quá sức, hay gặp ở dạ dày và huyết áp.",
        "Tử Vi ở Tài Bạch, tiền bạc dồi dào, kiếm được nhờ chức vụ và uy tín. Chi tiêu rộng, nhất là khoản giữ thể diện.",
        "Tử Vi ở Tử Tức, con cái thông minh, có chí, sau này khá giả. Con bướng, cần dạy bằng lý lẽ.",
        "Tử Vi ở Phu Thê, người phối ngẫu có năng lực, tính cao ngạo. Nên lập gia đình muộn. Hai bên phải nhường nhau trong việc quyết định.",
        "Tử Vi ở Huynh Đệ, anh chị em có người thành đạt, giúp được mình. Trong nhà người ấy thường lấn quyền."
    ]),
    "liem-trinh": byPalace([
        "Liêm Trinh thủ Mệnh, đời nhiều cạnh tranh, phải tự lập sớm. Thành công nhờ kỷ luật và bản lĩnh, cần tránh việc dính đến kiện tụng, giấy tờ mập mờ.",
        "Liêm Trinh ở Phụ Mẫu, cha mẹ nghiêm khắc, ít nói lời tình cảm. Con cái và cha mẹ dễ bất đồng, nên ở riêng khi trưởng thành.",
        "Liêm Trinh ở Phúc Đức, tâm tính hay bực dọc, khó bỏ qua chuyện cũ. Trong họ có người nóng tính hoặc từng vướng pháp luật.",
        "Liêm Trinh ở Điền Trạch, nhà đất hay có tranh chấp hoặc rắc rối giấy tờ. Của tổ nghiệp khó giữ, tự mua mới bền.",
        "Liêm Trinh ở Quan Lộc, hợp nghề có kỷ luật như công an, quân đội, luật, kỹ thuật, quản lý. Công việc nhiều cạnh tranh, tiến nhanh nếu giữ mình ngay thẳng.",
        "Liêm Trinh ở Nô Bộc, bạn bè ít người thân thật sự. Dễ mất lòng nhau vì tiền bạc, không nên đứng tên hoặc bảo lãnh hộ.",
        "Liêm Trinh ở Thiên Di, ra ngoài sắc sảo, được việc nhưng dễ va chạm. Đi xa có lợi, cần giữ lời nói.",
        "Liêm Trinh ở Tật Ách, hay nóng trong, mất ngủ, dễ mụn nhọt hoặc bệnh về máu huyết. Cần giữ tâm lý ổn định.",
        "Liêm Trinh ở Tài Bạch, kiếm tiền vất vả lúc đầu, sau khá dần. Tiền đến từ cạnh tranh, tránh nguồn tiền không rõ ràng.",
        "Liêm Trinh ở Tử Tức, ít con hoặc con khó nuôi lúc nhỏ. Con có cá tính mạnh, không thích bị áp đặt.",
        "Liêm Trinh ở Phu Thê, vợ chồng hay tranh cãi đúng sai. Nên kết hôn muộn, chọn người điềm tĩnh thì bền.",
        "Liêm Trinh ở Huynh Đệ, anh chị em ít hợp tính, mỗi người một nơi. Chuyện tiền bạc trong nhà phải rõ ràng."
    ]),
    "thien-dong": byPalace([
        "Thiên Đồng thủ Mệnh, đời có phúc, ít gặp tai họa lớn. Lúc trẻ hay đổi việc, đổi chỗ ở, từ trung niên mới ổn định.",
        "Thiên Đồng ở Phụ Mẫu, cha mẹ hiền, thương con, không khí gia đình thoải mái. Ít được rèn tính tự lập.",
        "Thiên Đồng ở Phúc Đức, được hưởng phúc, sống thọ, tính vui vẻ. Thích an nhàn nên đôi khi thiếu chí tiến thủ.",
        "Thiên Đồng ở Điền Trạch, nhà cửa hay thay đổi, bán đi mua lại vài lần. Khởi đầu ít, về sau khá dần.",
        "Thiên Đồng ở Quan Lộc, hợp nghề dịch vụ, giáo dục, y tế, ẩm thực, du lịch. Hay thay đổi công việc, cần chọn một nghề và theo lâu.",
        "Thiên Đồng ở Nô Bộc, đông bạn, dễ kết thân, ít kẻ thù. Bạn bè vui chơi nhiều, giúp việc lớn thì ít.",
        "Thiên Đồng ở Thiên Di, đi đâu cũng được quý mến. Hay đi lại, đổi chỗ làm, ra ngoài thường gặp may.",
        "Thiên Đồng ở Tật Ách, bệnh thường nhẹ và mau khỏi. Cần để ý tiêu hóa, bàng quang và thói quen ăn uống.",
        "Thiên Đồng ở Tài Bạch, tay trắng làm nên, tiền tăng dần theo tuổi. Kiếm được đều nhưng tiêu cũng dễ dãi.",
        "Thiên Đồng ở Tử Tức, con ngoan, tình cảm, hòa thuận với cha mẹ. Dễ chiều con quá mức.",
        "Thiên Đồng ở Phu Thê, vợ chồng hòa hợp, thương yêu nhau. Người phối ngẫu hiền, hơi trẻ con. Nên chênh tuổi thì tốt.",
        "Thiên Đồng ở Huynh Đệ, anh chị em hòa thuận, đông người. Giúp nhau về tinh thần nhiều hơn tiền bạc."
    ]),
    "vu-khuc": byPalace([
        "Vũ Khúc thủ Mệnh, có số làm ra tiền, hợp kinh doanh, tài chính, kỹ thuật. Tuổi trẻ vất vả, ngoài ba mươi tuổi mới phát.",
        "Vũ Khúc ở Phụ Mẫu, cha mẹ chịu khó làm ăn, lo cho con đầy đủ vật chất. Tình cảm hơi xa cách, ít tâm sự.",
        "Vũ Khúc ở Phúc Đức, cả đời bận rộn, khó ngồi yên. Về già mới được nghỉ ngơi, có của để dành.",
        "Vũ Khúc ở Điền Trạch, giữ được nhà đất, có khả năng mua thêm. Của cha mẹ để lại nếu có thì biết làm cho tăng lên.",
        "Vũ Khúc ở Quan Lộc, hợp tài chính, ngân hàng, kinh doanh, cơ khí, quân sự. Thăng tiến nhờ thành tích thật.",
        "Vũ Khúc ở Nô Bộc, quen ít người nhưng đều đáng tin. Người dưới quyền làm được việc, quan hệ thiên về công việc.",
        "Vũ Khúc ở Thiên Di, đi xa làm ăn có tiền. Ra ngoài thẳng thắn, không khéo nói, cần mềm mỏng hơn.",
        "Vũ Khúc ở Tật Ách, thể chất khỏe, chịu đựng tốt. Cần để ý phổi, đường hô hấp và chấn thương tay chân.",
        "Vũ Khúc ở Tài Bạch, sao tài tinh ở đúng cung, có số giàu. Biết tính toán, giữ được tiền, làm ăn lâu dài thì có tích lũy lớn.",
        "Vũ Khúc ở Tử Tức, ít con, con tự lập và cứng cỏi. Cha mẹ dạy con nghiêm, nên gần gũi con hơn.",
        "Vũ Khúc ở Phu Thê, nên lập gia đình muộn. Người phối ngẫu giỏi làm ăn, tính cứng, vợ chồng ít nói lời ngọt ngào.",
        "Vũ Khúc ở Huynh Đệ, anh chị em ít, tính độc lập. Có việc thì giúp nhau tiền bạc, bình thường ít qua lại."
    ]),
    "thai-duong": byPalace([
        "Thái Dương thủ Mệnh, có danh tiếng, hợp việc công, giáo dục, truyền thông, đối ngoại. Lo cho người khác nhiều, bản thân vất vả.",
        "Thái Dương ở Phụ Mẫu, cha có ảnh hưởng lớn. Cha mẹ hào phóng, có tiếng trong họ hoặc trong nghề.",
        "Thái Dương ở Phúc Đức, bận rộn, thích hoạt động, ít khi nghỉ ngơi. Họ nội có người thành danh.",
        "Thái Dương ở Điền Trạch, hợp nhà thoáng, gần đường lớn hoặc nơi đông người. Có phần nhờ bên nội hoặc người cha.",
        "Thái Dương ở Quan Lộc, công danh rõ ràng, dễ nổi tiếng trong nghề. Hợp cơ quan nhà nước, giáo dục, chính trị, truyền thông.",
        "Thái Dương ở Nô Bộc, giúp bạn bè nhiều, được giúp lại ít. Quen người có danh tiếng.",
        "Thái Dương ở Thiên Di, ra ngoài dễ nổi bật, được chú ý. Lập nghiệp xa nhà có lợi về danh.",
        "Thái Dương ở Tật Ách, cần để ý mắt, đầu, tim mạch và huyết áp. Hay làm việc quá giờ.",
        "Thái Dương ở Tài Bạch, kiếm được tiền nhưng tiêu cũng nhiều. Có danh trước, có tiền sau.",
        "Thái Dương ở Tử Tức, con trai dễ thành đạt. Con hoạt bát, thích thể hiện, cần được khen đúng lúc.",
        "Thái Dương ở Phu Thê, người phối ngẫu rộng rãi, có sự nghiệp. Hay bận việc ngoài nên ít thời gian cho gia đình.",
        "Thái Dương ở Huynh Đệ, anh em có người thành danh, thường là anh trai. Bản thân cũng phải lo cho các em."
    ]),
    "thien-co": byPalace([
        "Thiên Cơ thủ Mệnh, sống bằng trí óc, hợp nghề tham mưu, kỹ thuật, nghiên cứu, giảng dạy. Đời nhiều thay đổi, nên có một nghề chuyên môn làm gốc.",
        "Thiên Cơ ở Phụ Mẫu, cha mẹ khéo léo, lo xa. Gia đình có lúc dời chỗ hoặc đổi nghề, có thể sống xa cha mẹ sớm.",
        "Thiên Cơ ở Phúc Đức, hay lo nghĩ, khó thư giãn. Thích tìm hiểu triết lý, tôn giáo, huyền học.",
        "Thiên Cơ ở Điền Trạch, nhà cửa hay thay đổi, tuổi trẻ khó ổn định. Từ trung niên mới có nhà vừa ý.",
        "Thiên Cơ ở Quan Lộc, hợp lập kế hoạch, công nghệ, tư vấn, giáo dục. Hay đổi việc, giỏi mưu tính hơn trực tiếp quản lý.",
        "Thiên Cơ ở Nô Bộc, bạn bè thông minh nhưng thay đổi luôn. Cấp dưới nhanh nhẹn, khó giữ lâu.",
        "Thiên Cơ ở Thiên Di, đi nhiều, ra ngoài xoay xở giỏi. Ở yên một chỗ thì khó phát triển.",
        "Thiên Cơ ở Tật Ách, dễ mất ngủ, căng thẳng, đau vai gáy. Cần để ý gan và hệ thần kinh.",
        "Thiên Cơ ở Tài Bạch, kiếm tiền bằng đầu óc, thu nhập không đều. Tiền vào ra liên tục, phải có kế hoạch để dành.",
        "Thiên Cơ ở Tử Tức, ít con, con lanh lợi, học nhanh. Con hay thay đổi sở thích.",
        "Thiên Cơ ở Phu Thê, người phối ngẫu thông minh, tính hay lo. Nên chọn người nhỏ tuổi hơn hoặc chênh tuổi nhiều.",
        "Thiên Cơ ở Huynh Đệ, anh chị em không đông, mỗi người theo một nghề. Hỏi ý kiến nhau thì tốt, chung vốn thì dễ bất đồng."
    ]),
    "thien-phu": byPalace([
        "Thiên Phủ thủ Mệnh, đời ổn định, không lo thiếu ăn mặc. Hợp quản lý, tài chính, hành chính. Tiến chậm nhưng chắc.",
        "Thiên Phủ ở Phụ Mẫu, cha mẹ khá giả hoặc biết vun vén. Được nhờ cha mẹ cả về vật chất lẫn tinh thần.",
        "Thiên Phủ ở Phúc Đức, phúc dày, sống yên ổn, thọ. Tính lạc quan, biết hưởng thụ vừa phải.",
        "Thiên Phủ ở Điền Trạch, có nhà đất, được thừa hưởng hoặc tự mua đều giữ được. Đây là cung tốt để tích lũy tài sản.",
        "Thiên Phủ ở Quan Lộc, công việc bền, hợp tài chính, kho quỹ, quản trị, cơ quan lớn. Ít biến động, thăng tiến đều.",
        "Thiên Phủ ở Nô Bộc, bạn bè tử tế, có người khá giả giúp đỡ. Người dưới quyền trung thành.",
        "Thiên Phủ ở Thiên Di, ra ngoài được tin cậy, gặp quý nhân giúp vốn. Đi xa vẫn yên ổn.",
        "Thiên Phủ ở Tật Ách, sức khỏe tốt, ít bệnh. Cần để ý dạ dày và cân nặng.",
        "Thiên Phủ ở Tài Bạch, giữ tiền giỏi, tích lũy tăng theo năm. Không giàu nhanh nhưng luôn có dự phòng.",
        "Thiên Phủ ở Tử Tức, con ngoan, hiếu thuận, sau này khá giả.",
        "Thiên Phủ ở Phu Thê, người phối ngẫu đảm đang, biết lo toan. Vợ chồng sống sung túc, ít biến động.",
        "Thiên Phủ ở Huynh Đệ, anh chị em có của ăn của để, nhờ cậy được. Quan hệ hòa thuận lâu dài."
    ]),
    "thai-am": byPalace([
        "Thái Âm thủ Mệnh, có duyên với nhà đất và tiền tích lũy. Hợp nghề cần tỉ mỉ, thẩm mỹ, chăm sóc. Được phái nữ trong nhà giúp đỡ.",
        "Thái Âm ở Phụ Mẫu, mẹ có ảnh hưởng lớn và gần gũi. Cha mẹ hiền, biết chăm lo.",
        "Thái Âm ở Phúc Đức, thích yên tĩnh, sống nội tâm. Được hưởng phúc bên ngoại, dễ buồn vô cớ.",
        "Thái Âm ở Điền Trạch, sao chủ nhà đất ở đúng cung, có số nhiều bất động sản. Hợp nơi yên tĩnh, gần nước hoặc cây xanh.",
        "Thái Âm ở Quan Lộc, hợp tài chính, bất động sản, thiết kế, y tế, giáo dục, văn hóa. Làm hậu phương tốt, ít phô trương.",
        "Thái Âm ở Nô Bộc, bạn bè hiền lành, bạn nữ giúp nhiều. Quan hệ bền, ít ồn ào.",
        "Thái Âm ở Thiên Di, ra ngoài được quý mến, hay gặp quý nhân là nữ. Đi xa có của tích góp.",
        "Thái Âm ở Tật Ách, cần để ý thận, nội tiết và giấc ngủ. Dễ mệt khi thời tiết thay đổi.",
        "Thái Âm ở Tài Bạch, tiền vào đều, biết để dành. Hợp đầu tư nhà đất và các khoản dài hạn.",
        "Thái Âm ở Tử Tức, con gái nhiều hoặc con gái thành đạt. Con dịu dàng, có năng khiếu nghệ thuật.",
        "Thái Âm ở Phu Thê, người phối ngẫu dịu dàng, chu đáo, ngoại hình ưa nhìn. Hai bên ít nói ra khi giận.",
        "Thái Âm ở Huynh Đệ, chị em gái giúp đỡ nhiều. Anh em hòa thuận, tính kín đáo."
    ]),
    "tham-lang": byPalace([
        "Tham Lang thủ Mệnh, đời nhiều cơ hội và nhiều cám dỗ. Hợp kinh doanh, ngoại giao, nghệ thuật. Thường phát sau ba mươi tuổi, trước đó hay thay đổi.",
        "Tham Lang ở Phụ Mẫu, cha mẹ khéo giao thiệp, có nhiều mối quan hệ. Tình cảm cha con, mẹ con không quá gần.",
        "Tham Lang ở Phúc Đức, ham vui, nhiều ham muốn, khó thấy đủ. Thích ăn uống, giải trí, đi lại.",
        "Tham Lang ở Điền Trạch, của tổ tiên khó giữ, trung niên tự mua được nhà. Nhà hay sửa sang, thích trang trí.",
        "Tham Lang ở Quan Lộc, hợp kinh doanh, giải trí, quảng cáo, du lịch, làm đẹp. Khéo quan hệ nên có nhiều cơ hội.",
        "Tham Lang ở Nô Bộc, quen biết rộng, nhiều bạn ăn chơi. Dễ tốn kém vì bạn bè.",
        "Tham Lang ở Thiên Di, ra ngoài hoạt bát, được lòng người. Nhiều tiệc tùng, cần tránh sa đà.",
        "Tham Lang ở Tật Ách, cần để ý gan, thận và chuyện sinh hoạt điều độ. Rượu bia, thức khuya ảnh hưởng rõ.",
        "Tham Lang ở Tài Bạch, có tài kiếm tiền, có lúc phát nhanh. Tiêu cho ăn chơi, sở thích nhiều nên khó tích lũy khi còn trẻ.",
        "Tham Lang ở Tử Tức, con lanh lợi, nhiều tài lẻ, thích giao du. Cần định hướng sớm.",
        "Tham Lang ở Phu Thê, người phối ngẫu có duyên, khéo giao tiếp. Dễ có chuyện người thứ ba, nên kết hôn muộn.",
        "Tham Lang ở Huynh Đệ, anh chị em nhiều sở thích, tính tình khác nhau. Vui chơi hợp hơn làm ăn chung."
    ]),
    "cu-mon": byPalace([
        "Cự Môn thủ Mệnh, sống bằng nghề ăn nói, chuyên môn. Hay gặp thị phi, trước khó sau dễ, thành công nhờ kiên trì học hỏi.",
        "Cự Môn ở Phụ Mẫu, cha mẹ và con hay bất đồng, dễ hiểu lầm vì lời nói. Có thể sống xa nhau từ sớm.",
        "Cự Môn ở Phúc Đức, hay lo nghĩ, đa nghi, tinh thần khó yên. Trong họ có chuyện bất hòa.",
        "Cự Môn ở Điền Trạch, nhà đất dễ có tranh cãi, với hàng xóm hoặc người thân. Giấy tờ phải làm kỹ.",
        "Cự Môn ở Quan Lộc, hợp luật, giáo dục, bán hàng, ngoại ngữ, báo chí, y dược. Công việc nhiều lời ra tiếng vào.",
        "Cự Môn ở Nô Bộc, bạn bè dễ bất hòa, trước thân sau sơ. Không nên kể chuyện riêng cho nhiều người.",
        "Cự Môn ở Thiên Di, ra ngoài hay bị hiểu lầm, tốn công giải thích. Có tài ăn nói thì vẫn được việc.",
        "Cự Môn ở Tật Ách, cần để ý dạ dày, tiêu hóa, răng miệng, cổ họng. Lúc nhỏ hay ốm vặt.",
        "Cự Môn ở Tài Bạch, kiếm tiền bằng lời nói và kiến thức, phải cạnh tranh. Dễ mất tiền vì thỏa thuận miệng.",
        "Cự Môn ở Tử Tức, con khó nuôi lúc nhỏ, lớn lên lý luận giỏi. Cha mẹ và con hay cãi nhau.",
        "Cự Môn ở Phu Thê, vợ chồng hay cãi vã. Nên chọn người hiểu tính mình và chênh tuổi, sống lâu thì đỡ dần.",
        "Cự Môn ở Huynh Đệ, anh chị em hay tranh cãi, ít hòa hợp. Nên ở riêng, giữ lời ăn tiếng nói."
    ]),
    "thien-tuong": byPalace([
        "Thiên Tướng thủ Mệnh, có số làm phó, làm người giúp việc đắc lực, được cấp trên tin dùng. Hợp hành chính, nhân sự, pháp lý, dịch vụ.",
        "Thiên Tướng ở Phụ Mẫu, cha mẹ đứng đắn, có uy tín. Được nuôi dạy cẩn thận, quan hệ hòa thuận.",
        "Thiên Tướng ở Phúc Đức, sống yên ổn, biết hưởng phúc. Trọng ăn mặc, thích mọi việc chỉnh tề.",
        "Thiên Tướng ở Điền Trạch, có nhà cửa ổn định, thích nhà gọn đẹp. Mua bán nhà thường có người giúp.",
        "Thiên Tướng ở Quan Lộc, công việc ổn định, hợp vai trò trợ lý, điều phối, quản lý cấp phó. Được cấp trên nâng đỡ.",
        "Thiên Tướng ở Nô Bộc, bạn bè tốt, biết giúp đỡ nhau. Cấp dưới đáng tin.",
        "Thiên Tướng ở Thiên Di, ra ngoài được tin tưởng, gặp quý nhân. Ăn nói đứng đắn, ít gây thù.",
        "Thiên Tướng ở Tật Ách, ít bệnh nặng. Cần để ý da, đường tiết niệu và dạ dày.",
        "Thiên Tướng ở Tài Bạch, tiền bạc ổn định, thu nhập chính đáng. Hợp làm công ăn lương cao hoặc góp vốn.",
        "Thiên Tướng ở Tử Tức, con hiền, lễ phép, biết giúp đỡ cha mẹ.",
        "Thiên Tướng ở Phu Thê, người phối ngẫu đứng đắn, có trách nhiệm. Thường quen qua bạn bè, họ hàng giới thiệu.",
        "Thiên Tướng ở Huynh Đệ, anh chị em hòa thuận, có người giúp được mình lúc khó."
    ]),
    "thien-luong": byPalace([
        "Thiên Lương thủ Mệnh, có số được che chở, gặp nạn thường qua. Hợp giáo dục, y dược, luật, công chức, tư vấn. Về già được kính trọng.",
        "Thiên Lương ở Phụ Mẫu, cha mẹ nhân hậu, sống thọ, che chở con. Hay khuyên dạy, đôi khi quá bao bọc.",
        "Thiên Lương ở Phúc Đức, phúc thọ dày, có duyên với tâm linh, nghiên cứu. Tính tình ôn hòa.",
        "Thiên Lương ở Điền Trạch, được hưởng nhà đất của cha ông. Hợp ở nhà cũ, nơi yên tĩnh.",
        "Thiên Lương ở Quan Lộc, hợp y tế, giáo dục, luật, kiểm tra, công tác xã hội. Có uy tín, thăng tiến nhờ thâm niên.",
        "Thiên Lương ở Nô Bộc, có bạn lớn tuổi, từng trải giúp đỡ. Bạn bè hay đến nhờ khuyên bảo.",
        "Thiên Lương ở Thiên Di, ra ngoài có quý nhân lớn tuổi giúp. Gặp việc xấu hay được giải.",
        "Thiên Lương ở Tật Ách, có bệnh thường gặp thầy gặp thuốc. Cần để ý dạ dày, lá lách.",
        "Thiên Lương ở Tài Bạch, tiền đến từ chuyên môn, không hợp đầu cơ. Hay giúp người, cho vay khó đòi.",
        "Thiên Lương ở Tử Tức, con hiếu thảo, biết nghĩ. Có con muộn thì tốt.",
        "Thiên Lương ở Phu Thê, người phối ngẫu chín chắn, thường lớn tuổi hơn hoặc tính già dặn. Biết chăm sóc, hay nhắc nhở.",
        "Thiên Lương ở Huynh Đệ, có anh hoặc chị lo lắng cho như cha mẹ. Anh em biết giúp nhau."
    ]),
    "that-sat": byPalace([
        "Thất Sát thủ Mệnh, đời nhiều biến động lớn, tự tay lập nghiệp. Hợp quân đội, kinh doanh, kỹ thuật, việc mạo hiểm. Tuổi trẻ vất vả, trung niên mới thành.",
        "Thất Sát ở Phụ Mẫu, sớm xa cha mẹ hoặc phải tự lập. Tính khắc nhau, ở riêng thì tình cảm tốt hơn.",
        "Thất Sát ở Phúc Đức, cả đời bôn ba, ít được nghỉ. Tính thích tự làm, khó nhờ họ hàng.",
        "Thất Sát ở Điền Trạch, nhà cửa thay đổi nhiều, khó giữ của cha ông. Tự mua được nhà sau khi lập nghiệp.",
        "Thất Sát ở Quan Lộc, hợp quân đội, công an, kinh doanh, xây dựng, kỹ thuật. Có quyền nhưng áp lực lớn, thăng trầm rõ.",
        "Thất Sát ở Nô Bộc, bạn bè ít, cấp dưới khó quản. Dễ bị người thân tín phản lại, cần chọn người kỹ.",
        "Thất Sát ở Thiên Di, ra ngoài có uy, hợp lập nghiệp xa quê. Đi lại cần cẩn thận.",
        "Thất Sát ở Tật Ách, lúc nhỏ khó nuôi, dễ bị thương. Cần để ý phổi, đường ruột và tai nạn va chạm.",
        "Thất Sát ở Tài Bạch, tiền đến từng đợt, có lúc lớn. Dám đầu tư nên lúc được lúc mất, cần giữ lại một phần.",
        "Thất Sát ở Tử Tức, ít con, con bướng, tự lập sớm. Không nên ép con quá.",
        "Thất Sát ở Phu Thê, yêu nhanh, cưới sớm dễ trắc trở. Người phối ngẫu mạnh mẽ, kết hôn muộn thì bền hơn.",
        "Thất Sát ở Huynh Đệ, anh chị em ít hoặc ở xa nhau. Tính ai cũng mạnh, khó làm chung."
    ]),
    "pha-quan": byPalace([
        "Phá Quân thủ Mệnh, đời nhiều thay đổi, phải bỏ cái cũ mới có cái mới. Khó nhờ cha ông, tự lập nghiệp. Trước khó sau khá.",
        "Phá Quân ở Phụ Mẫu, sớm xa gia đình hoặc nhà có biến động. Ý kiến thường trái với cha mẹ.",
        "Phá Quân ở Phúc Đức, vất vả, tâm không yên, hay tự làm khổ mình. Về già mới đỡ.",
        "Phá Quân ở Điền Trạch, của tổ tiên khó giữ, nhà hay bán đi mua lại hoặc sửa chữa lớn. Trung niên tự tạo được.",
        "Phá Quân ở Quan Lộc, hợp nghề khai phá, xây dựng, vận tải, kinh doanh mới, quân đội. Sự nghiệp thay đổi nhiều lần.",
        "Phá Quân ở Nô Bộc, bạn bè, cấp dưới không bền. Dễ hao tiền vì người khác, hùn vốn phải cẩn thận.",
        "Phá Quân ở Thiên Di, đi xa vất vả nhưng có cơ hội. Có tay nghề thì ra ngoài kiếm sống tốt.",
        "Phá Quân ở Tật Ách, dễ bị thương hoặc sức khỏe lên xuống. Cần để ý thận và đường sinh dục.",
        "Phá Quân ở Tài Bạch, tiền vào ra đều lớn. Hợp đầu tư cái mới, khó giữ tiền mặt.",
        "Phá Quân ở Tử Tức, con đầu khó nuôi hoặc có con muộn. Con phá cách, khó bảo, tự lập sớm.",
        "Phá Quân ở Phu Thê, hôn nhân dễ có đổ vỡ hoặc xa cách một thời gian. Kết hôn muộn thì giảm được.",
        "Phá Quân ở Huynh Đệ, anh chị em không hợp, mỗi người một nơi. Khó nhờ cậy lâu dài."
    ])
};

// Tính chất của từng câu trong STAR_PALACE theo thứ tự PALACE_ORDER: + thuận, - khó, 0 trung tính.
exports.STAR_TONE = {
    "tu-vi": "0++++0++++0+", "liem-trinh": "0---0-0-0---", "thien-dong": "0++00+++0+++", "vu-khuc": "000++++++000",
    "thai-duong": "0+0++-+00+0+", "thien-co": "00-00-000000", "thien-phu": "++++++++++++", "thai-am": "++0++++0++++",
    "tham-lang": "00--+-0-00-0", "cu-mon": "0---0---0---", "thien-tuong": "++++++++++++", "thien-luong": "++++++++0+++",
    "that-sat": "0---0-0-0---", "pha-quan": "0---0-0-0---", empty: "0-000-000000"
};
exports.toneInPalace = (id, palaceName) => exports.STAR_TONE[id][PALACE_ORDER.indexOf(palaceName)];
// Các câu Tứ Hóa và phụ tinh có tính chất khác với tính chất chung của sao.
exports.TONE_EXCEPTION = { "Hóa Quyền@Phúc Đức": "-", "Hóa Quyền@Tật Ách": "0", "Hóa Quyền@Phụ Mẫu": "0", "Hóa Quyền@Phu Thê": "0", "Hóa Quyền@Huynh Đệ": "0", "Văn Xương@Tật Ách": "-" };
// Chính tinh báo mười năm yên ổn, không dùng cho quãng vất vả.
exports.CALM_DECADE = ["thien-phu", "thai-am", "thien-tuong", "thien-luong", "thien-dong", "tu-vi"];

exports.EMPTY_PALACE = byPalace([
    "Mệnh vô chính diệu, tính cách chịu ảnh hưởng nhiều từ môi trường và người xung quanh. Tuổi trẻ chưa ổn định, nên đi xa hoặc có người dẫn dắt thì tốt.",
    "Phụ Mẫu vô chính diệu, ít nhờ được cha mẹ hoặc sớm sống xa nhà. Quan hệ lúc gần lúc xa.",
    "Phúc Đức vô chính diệu, tinh thần dễ thay đổi theo hoàn cảnh. Phúc phần phải tự vun đắp.",
    "Điền Trạch vô chính diệu, nhà cửa có muộn, phải tự mua. Tuổi trẻ hay chuyển chỗ ở.",
    "Quan Lộc vô chính diệu, nghề nghiệp lúc đầu không rõ hướng, đổi việc vài lần. Từ trung niên mới vững.",
    "Nô Bộc vô chính diệu, bạn bè thay đổi theo từng giai đoạn. Ít người gắn bó lâu.",
    "Thiên Di vô chính diệu, ra ngoài tùy hoàn cảnh mà tốt xấu. Dễ thích nghi, cần chọn nơi làm việc phù hợp.",
    "Tật Ách vô chính diệu, không có bệnh gì nổi bật. Sức khỏe phụ thuộc vào cách sinh hoạt.",
    "Tài Bạch vô chính diệu, thu nhập không cố định một nguồn. Tiền có lúc dư lúc thiếu, cần để dành đều.",
    "Tử Tức vô chính diệu, có con muộn hoặc ít con. Con chịu ảnh hưởng nhiều từ nếp nhà.",
    "Phu Thê vô chính diệu, duyên đến muộn hoặc qua vài mối mới thành. Kết hôn sau ba mươi tuổi thì ổn định hơn.",
    "Huynh Đệ vô chính diệu, anh chị em ít hoặc ít gần gũi. Có việc mới tìm đến nhau."
]);

exports.TRANSFORM_PALACE = {
    "Hóa Lộc": byPalace(["Có Hóa Lộc, được nhiều người quý, tài lộc theo mình suốt đời.", "Có Hóa Lộc, được cha mẹ hoặc cấp trên giúp vốn, giúp việc.", "Có Hóa Lộc, đời sống sung túc, được hưởng thụ.", "Có Hóa Lộc, mua bán nhà đất có lời.", "Có Hóa Lộc, công việc đem lại thu nhập tốt, làm nghề nào cũng ra tiền.", "Có Hóa Lộc, nhờ bạn bè, đối tác mà có tiền.", "Có Hóa Lộc, đi xa có lộc, kiếm tiền bên ngoài dễ hơn ở nhà.", "Có Hóa Lộc, sức khỏe tốt, có bệnh cũng nhẹ. Dễ tăng cân.", "Có Hóa Lộc, tiền bạc dồi dào, có hơn một nguồn thu.", "Có Hóa Lộc, con cái đem lại may mắn, có con rồi làm ăn khá lên.", "Có Hóa Lộc, được nhờ vợ hoặc chồng, cưới xong khá hơn.", "Có Hóa Lộc, anh chị em khá giả, giúp được mình."]),
    "Hóa Quyền": byPalace(["Có Hóa Quyền, tính cứng, có tài chỉ huy, dễ nắm quyền.", "Có Hóa Quyền, cha mẹ quyết đoán, can thiệp nhiều vào việc của con.", "Có Hóa Quyền, tự đòi hỏi cao, khó nghỉ ngơi.", "Có Hóa Quyền, có quyền quyết định nhà đất trong gia đình.", "Có Hóa Quyền, dễ lên chức, nắm quyền thực tế trong công việc.", "Có Hóa Quyền, quen người có thế lực, cũng dễ bị họ lấn át.", "Có Hóa Quyền, ra ngoài có tiếng nói, được giao việc lớn.", "Có Hóa Quyền, sức mạnh nhưng dễ làm quá sức.", "Có Hóa Quyền, nắm được tiền, hợp tự kinh doanh.", "Có Hóa Quyền, con mạnh mẽ, có tài, khó bảo.", "Có Hóa Quyền, người phối ngẫu giỏi và nắm quyền trong nhà.", "Có Hóa Quyền, anh chị em có người nắm quyền, muốn mình theo ý."]),
    "Hóa Khoa": byPalace(["Có Hóa Khoa, học hành thi cử tốt, có danh tiếng, gặp nạn được giải.", "Có Hóa Khoa, cha mẹ có học, coi trọng việc học của con.", "Có Hóa Khoa, tinh thần thanh thản, có người trong họ đỗ đạt.", "Có Hóa Khoa, giấy tờ nhà đất rõ ràng, nơi ở văn minh.", "Có Hóa Khoa, có bằng cấp, uy tín nghề nghiệp tốt.", "Có Hóa Khoa, bạn bè có học thức, giúp bằng lời khuyên đúng.", "Có Hóa Khoa, ra ngoài có tiếng tốt, được giới thiệu.", "Có Hóa Khoa, có bệnh gặp thầy giỏi.", "Có Hóa Khoa, tiền đến từ chuyên môn, ổn định.", "Có Hóa Khoa, con học giỏi, có thành tích.", "Có Hóa Khoa, người phối ngẫu có học, cư xử đúng mực.", "Có Hóa Khoa, anh chị em có người học giỏi, thành danh."]),
    "Hóa Kỵ": byPalace(["Có Hóa Kỵ, hay lo nghĩ, dễ bị hiểu lầm, việc hay trắc trở lúc đầu.", "Có Hóa Kỵ, với cha mẹ có khúc mắc lâu ngày, khó nói với nhau.", "Có Hóa Kỵ, tinh thần khó yên, hay tự trách mình.", "Có Hóa Kỵ, nhà đất hay vướng thủ tục, tranh chấp.", "Có Hóa Kỵ, công việc hay thay đổi, bị ganh ghét, làm nhiều lần mới xong.", "Có Hóa Kỵ, hay phiền vì bạn bè, dễ mất tiền khi hợp tác.", "Có Hóa Kỵ, đi xa hay gặp trục trặc, nên chuẩn bị kỹ.", "Có Hóa Kỵ, dễ có bệnh kéo dài, tái phát khi lo nghĩ nhiều.", "Có Hóa Kỵ, tiền hay kẹt, bị nợ khó đòi.", "Có Hóa Kỵ, lo lắng nhiều về con, có con muộn.", "Có Hóa Kỵ, vợ chồng hay hiểu lầm, nên nói rõ mọi chuyện.", "Có Hóa Kỵ, anh chị em có bất hòa, thường vì tiền."])
};

exports.PAIR_PALACE = [
    { names: ["Địa Không", "Địa Kiếp"], tone: "challenge", lines: byPalace(["Gặp {s}, đời có lúc thất bại bất ngờ, được nhanh mất cũng nhanh.", "Gặp {s}, ít nhờ được cha mẹ về vật chất.", "Gặp {s}, hay thấy trống trải, hợp nghiên cứu, tâm linh.", "Gặp {s}, nhà đất dễ mất mát, không nên mua bán vội.", "Gặp {s}, sự nghiệp có lần gián đoạn, phải làm lại từ đầu.", "Gặp {s}, dễ bị bạn bè lừa hoặc làm hao tiền.", "Gặp {s}, ra ngoài hay gặp chuyện bất ngờ, mất đồ, hỏng việc.", "Gặp {s}, sức khỏe thất thường, lúc khỏe lúc yếu.", "Gặp {s}, tiền khó giữ, dễ mất vì đầu tư mạo hiểm.", "Gặp {s}, khó có con hoặc phải lo nhiều về con.", "Gặp {s}, tình duyên dễ dở dang, xa cách.", "Gặp {s}, anh chị em khó giúp nhau lâu dài."]) },
    { names: ["Kình Dương", "Đà La"], tone: "challenge", lines: byPalace(["Gặp {s}, tính cố chấp, dễ va chạm, có thể có sẹo hoặc thương tích.", "Gặp {s}, hay bất đồng với cha mẹ.", "Gặp {s}, trong lòng hay bực dọc, khó buông chuyện cũ.", "Gặp {s}, nhà đất hay tranh chấp, thủ tục chậm.", "Gặp {s}, công việc nhiều đối thủ, hay bị cản trở.", "Gặp {s}, có người ganh ghét hoặc nói xấu sau lưng.", "Gặp {s}, đi đường cần cẩn thận, dễ cãi vã với người lạ.", "Gặp {s}, dễ bị thương, đau xương khớp, bệnh lâu khỏi.", "Gặp {s}, kiếm tiền phải tranh giành, tiền về chậm.", "Gặp {s}, con khó dạy, cha mẹ và con hay to tiếng.", "Gặp {s}, vợ chồng hay xung khắc, không ai chịu nhường.", "Gặp {s}, anh chị em khắc khẩu."]) },
    { names: ["Hỏa Tinh", "Linh Tinh"], tone: "challenge", lines: byPalace(["Gặp {s}, tính nóng, làm việc vội.", "Gặp {s}, cha mẹ nóng tính, trong nhà hay to tiếng.", "Gặp {s}, tinh thần căng thẳng, khó ngủ.", "Gặp {s}, cần đề phòng cháy nổ, điện, đồ đạc hỏng.", "Gặp {s}, công việc gấp gáp, áp lực, thay đổi bất ngờ.", "Gặp {s}, bạn bè nóng nảy, quan hệ không bền.", "Gặp {s}, ra ngoài dễ gây gổ, cần kiềm chế.", "Gặp {s}, dễ sốt, viêm, bỏng, bệnh đến nhanh.", "Gặp {s}, tiêu tiền bốc đồng.", "Gặp {s}, con hiếu động, nóng tính.", "Gặp {s}, vợ chồng dễ cãi nhau vì nóng giận.", "Gặp {s}, anh chị em dễ cáu gắt với nhau."]) },
    { names: ["Tả Phù", "Hữu Bật"], tone: "support", lines: byPalace(["Có {s}, làm gì cũng có người giúp.", "Có {s}, cha mẹ và họ hàng giúp đỡ nhiều.", "Có {s}, lúc khó khăn có người an ủi, giúp đỡ.", "Có {s}, mua nhà có người hỗ trợ.", "Có {s}, có cộng sự tốt, hợp làm việc nhóm.", "Có {s}, bạn bè trung thành, giúp thật lòng.", "Có {s}, ra ngoài có người dẫn dắt.", "Có {s}, ốm đau có người chăm sóc.", "Có {s}, có người giúp vốn, giúp mối làm ăn.", "Có {s}, con được nhiều người quý, dễ nuôi.", "Có {s}, vợ chồng giúp nhau, nhưng người ngoài hay xen vào.", "Có {s}, anh chị em đoàn kết."]) },
    { names: ["Thiên Khôi", "Thiên Việt"], tone: "support", lines: byPalace(["Có {s}, hay gặp quý nhân, được người trên nâng đỡ.", "Có {s}, cha mẹ là người mở đường cho mình.", "Có {s}, có duyên gặp thầy tốt, bạn tốt.", "Có {s}, mua nhà gặp người tốt chỉ dẫn.", "Có {s}, được cấp trên để ý, cất nhắc.", "Có {s}, quen được người có vị trí.", "Có {s}, ra ngoài gặp quý nhân.", "Có {s}, có bệnh gặp được thầy giỏi.", "Có {s}, có người giới thiệu mối làm ăn.", "Có {s}, con được thầy cô quý mến, học khá.", "Có {s}, thường nên duyên nhờ người giới thiệu.", "Có {s}, anh chị em có người thành đạt giúp mình."]) },
    { names: ["Văn Xương", "Văn Khúc"], tone: "support", lines: byPalace(["Có {s}, thông minh, học giỏi, có khiếu văn chương nghệ thuật.", "Có {s}, cha mẹ có học, coi trọng giáo dục.", "Có {s}, thích đọc sách, âm nhạc, nghệ thuật.", "Có {s}, nhà cửa trang nhã, có nhiều sách vở.", "Có {s}, hợp nghề viết, dạy, văn phòng, nghệ thuật.", "Có {s}, bạn bè có học thức.", "Có {s}, ra ngoài ăn nói lưu loát, dễ được cảm tình.", "Có {s}, dễ mệt đầu óc, cần nghỉ ngơi.", "Có {s}, kiếm tiền bằng kiến thức, giấy tờ, hợp đồng.", "Có {s}, con thông minh, có năng khiếu.", "Có {s}, người phối ngẫu có học, khéo nói.", "Có {s}, anh chị em học hành tốt."]) }
];

exports.STRESS = {
    "tu-vi": "Gặp khó thường tự mình gánh, không muốn nhờ ai. Nên có người thân tín để bàn bạc trước khi quyết.",
    "liem-trinh": "Gặp khó dễ nóng giận và phản ứng gay gắt. Bình tĩnh lại vài ngày rồi giải quyết thì tốt hơn.",
    "thien-dong": "Gặp khó hay né tránh, để việc kéo dài. Có người thúc đẩy thì làm được.",
    "vu-khuc": "Gặp khó thì lao vào làm việc, không nói với ai. Người nhà dễ hiểu lầm là lạnh nhạt.",
    "thai-duong": "Gặp khó vẫn lo cho người khác trước, sau mới đến mình. Dễ kiệt sức rồi nổi nóng.",
    "thien-co": "Gặp khó thì nghĩ quá nhiều, tính nhiều cách nhưng chậm làm. Nên đặt hạn để quyết.",
    "thien-phu": "Gặp khó thì thu mình, giữ những gì đang có. An toàn nhưng dễ lỡ dịp tốt.",
    "thai-am": "Gặp khó thường im lặng, tự buồn một mình. Nói ra sớm thì nhẹ hơn.",
    "tham-lang": "Gặp khó hay tìm thú vui để quên. Kéo dài thì việc càng khó giải quyết.",
    "cu-mon": "Gặp khó hay tranh cãi, trách móc. Bớt lời thì việc dễ xong hơn.",
    "thien-tuong": "Gặp khó hay chịu thiệt để yên chuyện. Lâu dài dễ ấm ức.",
    "thien-luong": "Gặp khó thì giữ nguyên tắc, phân tích đúng sai. Cần mềm mỏng hơn với người nhà.",
    "that-sat": "Gặp khó thì đối đầu ngay, quyết rất nhanh. Dễ được việc nhưng cũng dễ làm hỏng quan hệ.",
    "pha-quan": "Gặp khó hay muốn bỏ hết để làm lại. Nên tính kỹ phần mất trước khi bỏ."
};
exports.EMPTY_STRESS = "Gặp khó hay hỏi ý kiến nhiều người nên khó quyết. Nên chọn một, hai người đáng tin để nghe theo.";

exports.MONEY = { "tu-vi": "tiền đến theo chức vụ", "liem-trinh": "tiền đến từ cạnh tranh", "thien-dong": "tiền tăng dần, tiêu dễ dãi", "vu-khuc": "giỏi làm ra tiền và giữ tiền", "thai-duong": "kiếm được nhưng tiêu nhiều", "thien-co": "thu nhập không đều", "thien-phu": "giữ tiền tốt, tích lũy chắc", "thai-am": "tiền vào đều, có của để dành", "tham-lang": "nhiều nguồn thu, chi tiêu cũng lớn", "cu-mon": "kiếm tiền bằng chuyên môn, lời nói", "thien-tuong": "thu nhập ổn định", "thien-luong": "tiền đến chậm nhưng bền", "that-sat": "tiền đến từng đợt", "pha-quan": "tiền vào ra đều lớn" };
exports.LOVE = { "tu-vi": "tự trọng cao, chọn người có năng lực", "liem-trinh": "yêu mạnh, hay ghen", "thien-dong": "tình cảm, dễ chiều", "vu-khuc": "ít lời, có trách nhiệm", "thai-duong": "rộng rãi, chủ động", "thien-co": "hay lo, hay đoán ý", "thien-phu": "thực tế, coi trọng ổn định", "thai-am": "dịu dàng, kín đáo", "tham-lang": "đào hoa, có duyên", "cu-mon": "hay tranh cãi", "thien-tuong": "đứng đắn, giữ nghĩa", "thien-luong": "chín chắn, hay lo cho nhau", "that-sat": "dứt khoát, nóng tính", "pha-quan": "thất thường, thích đổi mới" };
exports.TOPIC = {
    career: {
        "tu-vi": "Có năng lực tổ chức, làm việc có tầm nhìn. Nên phấn đấu lên vị trí quản lý, làm nhân viên lâu thì khó phát huy.",
        "liem-trinh": "Làm việc có trách nhiệm, chịu được áp lực cạnh tranh. Phải giữ đúng quy định, sai một lần thì mất nhiều công gây dựng.",
        "thien-dong": "Hợp môi trường thoải mái, có tiếp xúc với nhiều người. Lúc trẻ hay nhảy việc, chọn được nghề yêu thích thì mới bền.",
        "vu-khuc": "Làm việc thực tế, coi trọng kết quả. Có thể tự kinh doanh hoặc phụ trách tài chính, càng về sau càng vững.",
        "thai-duong": "Có uy tín, dễ được giao việc trước đám đông. Danh đến trước, chức vụ và thu nhập theo sau.",
        "thien-co": "Mạnh ở việc suy tính, sáng kiến. Nên làm tham mưu hoặc chuyên gia, học sâu một nghề để tránh thay đổi mãi.",
        "thien-phu": "Làm việc chắc chắn, được giao giữ tiền, giữ người. Hợp cơ quan lớn, ổn định, không hợp nơi biến động nhiều.",
        "thai-am": "Làm việc tỉ mỉ, có trách nhiệm, thiên về hậu cần. Nên mạnh dạn nói về thành tích của mình để được ghi nhận.",
        "tham-lang": "Có duyên buôn bán, mở rộng quan hệ nhanh. Cần tập trung một hướng, làm nhiều việc cùng lúc thì khó thành.",
        "cu-mon": "Thành công nhờ kiến thức chuyên môn và tài nói. Lúc đầu nhiều người phản đối, làm lâu mới được công nhận.",
        "thien-tuong": "Được cấp trên tin dùng, làm cầu nối giữa các bên. Hợp vị trí cấp phó hơn là người đứng đầu.",
        "thien-luong": "Có uy tín về đạo đức và chuyên môn. Thăng tiến theo thâm niên, càng lớn tuổi càng có vị thế.",
        "that-sat": "Dám nhận việc khó, lập công nhanh. Sự nghiệp có lúc lên cao, có lúc xuống mạnh, cần tính đường lui.",
        "pha-quan": "Giỏi mở đầu, làm cái mới. Đổi nghề hoặc đổi hướng vài lần, thành công thường đến sau một lần làm lại."
    },
    money: {
        "tu-vi": "Có chức vụ thì có tiền. Trung niên thu nhập tăng rõ, cần bớt chi cho hình thức.",
        "liem-trinh": "Lúc đầu kiếm tiền khó, sau có thể khá nhanh. Không nên nhận tiền thiếu minh bạch.",
        "thien-dong": "Tuổi trẻ ít tích lũy, sau bốn mươi tuổi mới có dư. Nên để dành đều hằng tháng.",
        "vu-khuc": "Có số làm giàu bằng công sức. Hợp kinh doanh, đầu tư lâu dài, không cần chạy theo người khác.",
        "thai-duong": "Tiền kiếm được không ít nhưng hay chi cho người khác. Nên có khoản riêng không động tới.",
        "thien-co": "Tiền đến từ ý tưởng, nghề tay trái. Thay đổi hướng đầu tư liên tục thì dễ lỗ.",
        "thien-phu": "Tài chính vững, ít khi túng thiếu. Hợp gửi tiết kiệm, mua nhà đất, giữ tài sản chắc chắn.",
        "thai-am": "Tích lũy âm thầm, về sau có của. Hợp nhà đất và khoản đầu tư ít biến động.",
        "tham-lang": "Có vận phát tài bất ngờ. Tiền đến nhanh thì đi cũng nhanh, cần giữ lại ngay một phần.",
        "cu-mon": "Tiền kiếm bằng chuyên môn, tăng theo tay nghề. Mọi thỏa thuận nên có giấy tờ.",
        "thien-tuong": "Thu nhập đều, ít mạo hiểm. Khó giàu nhanh nhưng không thiếu.",
        "thien-luong": "Không hợp đầu cơ, làm nghề chuyên môn thì tiền bền. Hạn chế cho vay.",
        "that-sat": "Tiền lên xuống mạnh theo từng giai đoạn. Lúc có phải dự phòng cho lúc không.",
        "pha-quan": "Dám bỏ vốn lớn, có lần lỗ nặng rồi mới có lãi. Không nên dồn hết tiền vào một chỗ."
    },
    love: {
        "tu-vi": "Cần người tôn trọng mình, khó chịu khi bị coi thường. Hai người đều muốn quyết thì dễ mâu thuẫn.",
        "liem-trinh": "Tình cảm mãnh liệt nhưng hay ghen và để bụng. Cần tin nhau và nói rõ từ đầu.",
        "thien-dong": "Dễ yêu, dễ tha thứ, sống tình cảm. Hôn nhân êm ấm nếu có một người biết lo việc lớn.",
        "vu-khuc": "Đường tình đến muộn, ít lãng mạn. Hai người hợp nhau khi cùng làm ăn, cùng lo kinh tế.",
        "thai-duong": "Chủ động, chăm lo cho người yêu. Dễ buồn khi công sức không được để ý.",
        "thien-co": "Cần người hợp suy nghĩ, nói chuyện được với nhau. Hay nghi ngờ, tự đoán rồi giận.",
        "thien-phu": "Chọn người để sống lâu dài, coi trọng kinh tế gia đình. Hôn nhân ổn định, ít sóng gió.",
        "thai-am": "Yêu sâu sắc, chu đáo, dễ tủi thân. Người kia vô tâm thì buồn lâu.",
        "tham-lang": "Có nhiều người theo đuổi, trải qua vài mối tình. Kết hôn rồi cần giữ khoảng cách với người khác phái.",
        "cu-mon": "Thương nhau nhưng hay cãi vì lời nói. Bớt tranh phần đúng thì sống được lâu dài.",
        "thien-tuong": "Tình cảm đứng đắn, có trách nhiệm với hai bên gia đình. Hôn nhân khá thuận, ít điều tiếng.",
        "thien-luong": "Hợp người lớn tuổi hoặc chín chắn. Vợ chồng chăm sóc nhau tốt, nên bớt khuyên răn.",
        "that-sat": "Yêu ghét rõ ràng, gặp là quyết. Dễ xung khắc, sống xa nhau một thời gian lại tốt.",
        "pha-quan": "Tình duyên thay đổi, có lần đổ vỡ rồi mới gặp người hợp. Không nên cưới vội."
    },
    health: {
        "tu-vi": "Thể trạng khá, bệnh chủ yếu do làm việc nhiều và ăn uống thất thường.",
        "liem-trinh": "Hay nóng trong người, khó ngủ. Giận dữ kéo dài ảnh hưởng đến sức khỏe.",
        "thien-dong": "Ít bệnh nặng. Ăn uống không điều độ thì dễ đau bụng, tăng cân.",
        "vu-khuc": "Sức chịu đựng tốt nên hay bỏ qua dấu hiệu nhỏ. Yếu nhất là đường hô hấp.",
        "thai-duong": "Hao sức vì làm nhiều, nghỉ ít. Mắt và đầu dễ mệt trước.",
        "thien-co": "Bệnh thường do lo nghĩ mà ra, giấc ngủ kém. Vai gáy hay đau mỏi.",
        "thien-phu": "Nền sức khỏe tốt, mau hồi phục. Ít vận động thì dễ béo.",
        "thai-am": "Thể chất hơi yếu, hay mệt khi trái gió trở trời. Ngủ đủ thì khỏe lên rõ.",
        "tham-lang": "Khỏe hay yếu do lối sống. Thức khuya, tiệc tùng nhiều thì xuống sức nhanh.",
        "cu-mon": "Hệ tiêu hóa là chỗ yếu. Lo buồn hay làm ăn uống kém đi.",
        "thien-tuong": "Ít bệnh nặng, chủ yếu mệt mỏi do ôm việc của người khác.",
        "thien-luong": "Bệnh thường qua được. Tuổi thọ tốt.",
        "that-sat": "Dễ bị va chạm, thương tích. Ít ốm vặt nhưng khi bệnh thì nặng hơn người.",
        "pha-quan": "Sức khỏe lên xuống theo từng thời kỳ. Làm quá sức thì lâu hồi phục."
    }
};

exports.DECADE_LONG = byPalace(["Giai đoạn thơ ấu, chịu ảnh hưởng chính từ gia đình và người nuôi dạy.", "Giai đoạn này gắn với cha mẹ, việc học và người dạy dỗ. Chưa tự quyết được nhiều, hay bất đồng với người lớn.", "Giai đoạn này chú trọng đời sống tinh thần và chuyện gia đình, dòng họ. Hay suy nghĩ về hướng đi của mình.", "Giai đoạn này có việc nhà cửa như mua, xây, sửa hoặc chuyển chỗ. Dễ phải chi khoản lớn cho nhà đất.", "Giai đoạn này sự nghiệp là chính. Có thay đổi về chức vụ, vai trò hoặc nơi làm việc.", "Giai đoạn này gặp nhiều người, có cộng sự và cấp dưới mới. Tốt xấu phụ thuộc vào việc chọn người.", "Giai đoạn này hay đi xa, đổi chỗ ở hoặc môi trường làm việc. Quan hệ xã hội mở rộng.", "Giai đoạn này cần giữ sức khỏe. Công việc nên giảm bớt, tránh ôm nhiều.", "Giai đoạn này tập trung kiếm tiền và quản lý tài sản. Thu chi đều tăng.", "Giai đoạn này phải lo cho con cái hoặc một công việc gây dựng lâu dài.", "Giai đoạn này có chuyện yêu đương, kết hôn hoặc hợp tác lâu dài. Vợ chồng, đối tác ảnh hưởng lớn đến công việc.", "Giai đoạn này gắn với anh chị em, bạn bè cùng lứa. Có hợp tác và cũng có cạnh tranh."]);
exports.DECADE_SHORT = byPalace(["Tuổi nhỏ, tính cách hình thành. Chịu ảnh hưởng nhiều của gia đình và người nuôi dạy.", "Lo học hành, còn phụ thuộc cha mẹ. Có lúc bất đồng với người lớn trong nhà.", "Hay suy nghĩ về hướng đi của mình. Có việc liên quan đến gia đình, dòng họ.", "Có việc mua, sửa hoặc chuyển nhà. Bắt đầu tích lũy tài sản, chi khoản lớn.", "Sự nghiệp là chính. Có thay đổi về chức vụ, vai trò hoặc nơi làm việc.", "Có nhiều quan hệ mới. Việc tốt hay xấu phần lớn do chọn cộng sự.", "Hay đi xa, đổi môi trường sống hoặc làm việc. Quan hệ xã hội mở rộng.", "Cần giữ sức khỏe. Nên giảm bớt công việc, không ôm nhiều trách nhiệm.", "Tập trung kiếm tiền và quản lý tài sản. Thu chi đều tăng so với trước.", "Lo cho con cái hoặc một việc gây dựng lâu dài. Phải bỏ nhiều thời gian.", "Có chuyện yêu đương, kết hôn hoặc hợp tác lâu dài. Việc riêng ảnh hưởng đến công việc.", "Gắn với anh chị em, bạn cùng lứa. Có hợp tác làm ăn và cũng có cạnh tranh."]);
exports.CHILD = { "tu-vi": "Tử Vi: từ nhỏ đã có chủ kiến, tự ái cao, thích được khen.", "liem-trinh": "Liêm Trinh: thẳng tính, hay cãi khi thấy bất công, khó nuôi lúc nhỏ.", "thien-dong": "Thiên Đồng: ngoan, ham chơi, được nhiều người chiều.", "vu-khuc": "Vũ Khúc: cứng cỏi, ít khóc, sớm biết tự làm.", "thai-duong": "Thái Dương: hiếu động, nhiệt tình, hay bênh bạn.", "thien-co": "Thiên Cơ: thông minh, tò mò, hay hỏi, khó ngủ.", "thien-phu": "Thiên Phủ: điềm đạm, dễ nuôi, biết giữ đồ.", "thai-am": "Thái Âm: nhút nhát, tình cảm, gần mẹ, dễ tủi thân.", "tham-lang": "Tham Lang: lanh lợi, thích văn nghệ, ham vui.", "cu-mon": "Cự Môn: hay lý sự, nói nhiều với người quen, lúc nhỏ hay ốm vặt.", "thien-tuong": "Thiên Tướng: lễ phép, sạch sẽ, hòa đồng với bạn.", "thien-luong": "Thiên Lương: già dặn trước tuổi, biết nghe lời, có người lớn che chở.", "that-sat": "Thất Sát: gan, bướng, dễ bị ngã, bị thương.", "pha-quan": "Phá Quân: nghịch, hay phá đồ, có thể phải chuyển chỗ ở hoặc chuyển trường." };
exports.STAR_DECADE = { "tu-vi": "Tử Vi chủ quyền lực, dễ lên chức hoặc tự đứng ra làm chủ, có quý nhân giúp.", "liem-trinh": "Liêm Trinh chủ cạnh tranh, công việc tiến nhanh nhưng dễ vướng tranh chấp, giấy tờ.", "thien-dong": "Thiên Đồng chủ sự thay đổi nhẹ nhàng, đời sống dễ chịu, dễ sinh lười.", "vu-khuc": "Vũ Khúc chủ tiền bạc, làm nhiều có của, ít thời gian cho gia đình.", "thai-duong": "Thái Dương chủ danh tiếng, có vị trí, nhưng việc nhiều và vất vả.", "thien-co": "Thiên Cơ chủ thay đổi, dễ đổi việc, đổi kế hoạch, phải tính toán nhiều.", "thien-phu": "Thiên Phủ chủ tích lũy, ổn định, tài sản tăng dần.", "thai-am": "Thái Âm chủ nhà đất và tiền để dành, mọi việc đi chậm mà chắc.", "tham-lang": "Tham Lang chủ giao thiệp, nhiều cơ hội và nhiều cám dỗ, dễ có chuyện tình cảm.", "cu-mon": "Cự Môn chủ thị phi, được việc nhờ ăn nói, cũng dễ bị hiểu lầm.", "thien-tuong": "Thiên Tướng chủ sự giúp đỡ, được tin dùng, công việc ổn định.", "thien-luong": "Thiên Lương chủ che chở, gặp khó có người giúp, uy tín tăng.", "that-sat": "Thất Sát chủ biến động, có bước ngoặt lớn, thành bại đều nhanh.", "pha-quan": "Phá Quân chủ thay đổi, bỏ cái cũ làm cái mới, hao tiền trước rồi mới có lại." };
exports.ELDER = byPalace(["Tuổi già tính tình ít thay đổi. Sống theo ý mình, ít nhờ con cháu.", "Tuổi già hay nhớ cha mẹ, quê hương. Lo việc thờ cúng, giỗ chạp trong họ.", "Tuổi già nhờ phúc con cháu. Tinh thần thoải mái thì sức khỏe cũng tốt.", "Tuổi già lo việc nhà đất. Nên sắp xếp sớm phần để lại cho con cháu.", "Tuổi già đã nghỉ việc nhưng vẫn được người trong nghề kính trọng, hỏi ý kiến.", "Tuổi già vui với bạn bè cùng lứa. Có người qua lại thăm hỏi thường xuyên.", "Tuổi già vẫn thích đi lại, thăm hỏi người quen. Đi xa cần có người đi cùng.", "Tuổi già cần chú ý sức khỏe. Sinh hoạt điều độ, tránh lao lực và lo nghĩ.", "Tuổi già lo sắp xếp tiền bạc, tài sản cho gia đình. Nên giữ phần dưỡng già.", "Tuổi già gần gũi con cháu. Được con cháu chăm sóc, trong nhà đông vui.", "Tuổi già nặng tình nghĩa vợ chồng. Hai người nương tựa nhau là chính.", "Tuổi già gần lại với anh chị em trong nhà. Chuyện bất hòa cũ dễ bỏ qua."]);
exports.NOUN = byPalace(["bản thân", "cha mẹ, gia đình", "tinh thần, họ hàng", "nhà cửa", "sự nghiệp", "bạn bè, cộng sự", "việc bên ngoài, đi lại", "sức khỏe", "tiền bạc", "con cái", "tình cảm, hôn nhân", "anh chị em"]);
exports.YEAR_PALACE = byPalace(["Tiểu hạn vào Mệnh, năm có thay đổi về bản thân như công việc, chỗ ở hoặc cách sống.", "Tiểu hạn vào Phụ Mẫu, năm có việc liên quan đến cha mẹ, cấp trên hoặc giấy tờ.", "Tiểu hạn vào Phúc Đức, năm có việc họ hàng, giỗ chạp, mồ mả. Tinh thần cần được nghỉ ngơi.", "Tiểu hạn vào Điền Trạch, năm có việc nhà cửa như mua, bán, sửa hoặc chuyển nhà.", "Tiểu hạn vào Quan Lộc, năm công việc có thay đổi, dễ nhận thêm trách nhiệm hoặc đổi vị trí.", "Tiểu hạn vào Nô Bộc, năm nhiều quan hệ mới. Cẩn thận khi hợp tác và cho mượn tiền.", "Tiểu hạn vào Thiên Di, năm hay đi xa, đi công tác hoặc đổi chỗ làm.", "Tiểu hạn vào Tật Ách, năm cần giữ sức khỏe, tránh làm quá sức.", "Tiểu hạn vào Tài Bạch, năm tiền bạc vào ra nhiều, có khoản thu và khoản chi lớn.", "Tiểu hạn vào Tử Tức, năm có việc về con cái, hoặc khởi đầu một công việc riêng.", "Tiểu hạn vào Phu Thê, năm có chuyện tình cảm, cưới hỏi, hoặc việc giữa hai vợ chồng.", "Tiểu hạn vào Huynh Đệ, năm có việc của anh chị em, bạn bè cần giúp."]);
exports.MONTH_PALACE = byPalace(["có việc riêng của bản thân, dễ thay đổi ý định.", "có việc với cha mẹ, cấp trên hoặc giấy tờ.", "có việc gia đình, họ hàng, tinh thần cần nghỉ ngơi.", "có việc nhà cửa, sửa chữa hoặc mua sắm.", "công việc nhiều, có việc mới được giao.", "nhiều gặp gỡ, bạn bè nhờ vả.", "hay đi lại, có việc ở xa.", "sức khỏe kém hơn thường ngày, nên nghỉ ngơi.", "tiền vào ra nhiều, cần tính toán chi tiêu.", "có việc của con cái hoặc kế hoạch riêng.", "có chuyện tình cảm, vợ chồng cần bàn bạc.", "có việc của anh chị em, đồng nghiệp."]);
exports.MOVE_TILT = {
    good: ["Tháng này thuận.", "Có người giúp, việc dễ xong.", "Hợp làm việc đã định sẵn.", "Có tin tốt.", "Cầu việc dễ được."],
    hard: ["Tháng này có trở ngại, nên cẩn thận.", "Không nên quyết việc lớn.", "Dễ bực mình, cần giữ bình tĩnh.", "Việc hay chậm, nên kiên nhẫn.", "Hạn chế tranh cãi."],
    mixed: ["Tốt xấu ngang nhau.", "Có người giúp nhưng cũng có người cản.", "Việc xong nhưng tốn công.", "Được việc này, mất việc kia.", "Nên làm từng việc một."]
};
exports.YEAR_TOPIC = {
    "Quan Lộc": { good: "Năm nay công việc thuận, có quý nhân, dễ được đề bạt hoặc có việc mới tốt hơn.", hard: "Năm nay công việc nhiều trở ngại, dễ bất đồng với cấp trên, đồng nghiệp. Không nên đổi việc vội.", mixed: "Năm nay công việc có cơ hội nhưng áp lực cũng tăng, phải cạnh tranh mới được.", quiet: "Quan Lộc không có sao lưu, công việc năm nay ít thay đổi. Nên giữ việc đang làm, chưa phải lúc mở rộng." },
    "Tài Bạch": { good: "Năm nay tài lộc tốt, thu nhập tăng, có khoản để dành.", hard: "Năm nay dễ hao tiền vì việc bất ngờ. Tránh đầu tư lớn và cho vay.", mixed: "Năm nay tiền vào nhiều nhưng chi cũng nhiều, cuối năm khó dư.", quiet: "Tài Bạch không có sao lưu, tiền bạc năm nay như mọi năm. Thu nhập theo công sức, ít có khoản bất ngờ." },
    "Phu Thê": { good: "Năm nay tình cảm thuận, người độc thân dễ gặp duyên, vợ chồng hòa hợp.", hard: "Năm nay tình cảm dễ cãi vã, xa cách. Người đang yêu không nên quyết định vội.", mixed: "Năm nay tình cảm có vui có buồn, giận nhau rồi lại hòa.", quiet: "Phu Thê không có sao lưu, tình cảm năm nay ít thay đổi. Người độc thân chưa có duyên rõ, vợ chồng sống như cũ." },
    "Tật Ách": { good: "Năm nay sức khỏe tốt, bệnh cũ thuyên giảm.", hard: "Năm nay dễ mệt mỏi, đau ốm hoặc va chạm khi đi lại. Cần giữ gìn hơn mọi năm.", mixed: "Năm nay sức khỏe lúc tốt lúc kém, mệt khi nhiều việc.", quiet: "Tật Ách không có sao lưu, sức khỏe năm nay bình thường. Giữ nếp ăn ngủ như cũ là được, ít lo bệnh mới." }
};
// Tổ hợp phụ tinh trong cùng một cung. Mỗi phần tử của all là một nhóm, chỉ cần có một sao trong nhóm. Xếp theo độ ưu tiên.
exports.STAR_COMBO = [
    { tone: "-", all: [["Hóa Lộc"], ["Hóa Kỵ"]], self: "Lộc Kỵ đồng cung, được rồi lại mất, vui buồn đi liền nhau.", work: "Lộc Kỵ đồng cung, có tiền vào nhưng cũng có khoản kẹt, đừng tính là lãi khi chưa cầm tiền.", people: "Lộc Kỵ đồng cung, có giúp nhau nhưng cũng dễ giận nhau vì quyền lợi." },
    { tone: "-", all: [["Lộc Tồn", "Hóa Lộc"], ["Địa Không", "Địa Kiếp"]], self: "{a} gặp {b}, của đến tay dễ hao, không nên dựa vào may mắn.", work: "{a} gặp {b}, kiếm được mà khó giữ, nên đổi thành tài sản chắc chắn.", people: "{a} gặp {b}, giúp nhau tiền bạc thì dễ mất cả tiền lẫn tình." },
    { tone: "-", all: [["tham-lang"], ["Hỏa Tinh", "Linh Tinh"]], self: "Tham Lang gặp {b}, có lúc phát bất ngờ, phải biết dừng.", work: "Tham Lang gặp {b}, có vận phát nhanh, phát rồi phải giữ ngay.", people: "Tham Lang gặp {b}, thân nhanh mà giận cũng nhanh." },
    { tone: "-", all: [["cu-mon"], ["Hóa Kỵ"]], self: "Cự Môn gặp Hóa Kỵ, dễ mang tiếng vì lời nói, nên nói ít.", work: "Cự Môn gặp Hóa Kỵ, dễ vướng tranh cãi, giấy tờ phải rõ ràng.", people: "Cự Môn gặp Hóa Kỵ, lời nói gây tổn thương, giận nhau lâu." },
    { tone: "-", all: [["liem-trinh"], ["Hóa Kỵ", "Thiên Hình"]], self: "Liêm Trinh gặp {b}, phải tránh việc trái quy định.", work: "Liêm Trinh gặp {b}, công việc và tiền bạc cần đúng luật, đủ giấy tờ.", people: "Liêm Trinh gặp {b}, bất hòa dễ thành kiện cáo hoặc đoạn tuyệt." },
    { tone: "-", all: [["Văn Xương", "Văn Khúc"], ["Hóa Kỵ"]], self: "{a} gặp Hóa Kỵ, học được nhưng thi cử, giấy tờ hay trục trặc.", work: "{a} gặp Hóa Kỵ, hợp đồng dễ sai sót, cần đọc kỹ trước khi ký.", people: "{a} gặp Hóa Kỵ, hứa hẹn với nhau hay không thành." },
    { tone: "-", all: [["Thiên Mã"], ["Địa Không", "Địa Kiếp"]], self: "Thiên Mã gặp {b}, đi nhiều mà ít kết quả.", work: "Thiên Mã gặp {b}, chạy nhiều nơi nhưng thu về không tương xứng.", people: "Thiên Mã gặp {b}, hay phải xa nhau, hẹn ước dễ lỡ." },
    { tone: "+", all: [["Lộc Tồn", "Hóa Lộc"], ["Thiên Mã"]], self: "Lộc Mã giao trì, đi xa thì khá, càng năng động càng có lộc.", work: "Lộc Mã giao trì, tiền đến từ việc đi lại, buôn bán hoặc làm ăn xa.", people: "Lộc Mã giao trì, người thân ở xa lại giúp được nhiều." },
    { tone: "-", all: [["Hóa Quyền"], ["Hóa Kỵ"]], self: "Quyền Kỵ đồng cung, muốn nắm quyền nhưng hay bị chống đối.", work: "Quyền Kỵ đồng cung, có chức thì có người ganh, quyết việc phải có lý lẽ.", people: "Quyền Kỵ đồng cung, tranh nhau quyền quyết định nên sinh bất hòa." },
    { tone: "0", all: [["Hóa Khoa"], ["Hóa Kỵ"]], self: "Khoa Kỵ đồng cung, có lúc mang tiếng oan nhưng rồi được minh oan.", work: "Khoa Kỵ đồng cung, gặp trục trặc nhưng có người gỡ giúp.", people: "Khoa Kỵ đồng cung, có hiểu lầm nhưng nói ra thì hết." },
    { tone: "+", all: [["Hóa Lộc"], ["Hóa Quyền"]], self: "Lộc Quyền đồng cung, vừa có của vừa có quyền, là thế tốt.", work: "Lộc Quyền đồng cung, chức vụ và tiền bạc cùng lên.", people: "Lộc Quyền đồng cung, người thân có thế lực và chịu giúp." },
    { tone: "+", all: [["Hóa Lộc"], ["Hóa Khoa"]], self: "Lộc Khoa đồng cung, có của và có tiếng tốt.", work: "Lộc Khoa đồng cung, kiếm tiền nhờ danh tiếng, chuyên môn.", people: "Lộc Khoa đồng cung, người thân có học, đối xử với nhau tử tế." },
    { tone: "+", all: [["Hóa Quyền"], ["Hóa Khoa"]], self: "Quyền Khoa đồng cung, có thực quyền và được nể trọng.", work: "Quyền Khoa đồng cung, lên chức nhờ năng lực thật.", people: "Quyền Khoa đồng cung, người thân giỏi, nói thì có người nghe." },
    { tone: "-", all: [["Hóa Kỵ"], ["Địa Không", "Địa Kiếp"]], self: "Hóa Kỵ gặp {b}, xui đến dồn dập, lúc đó nên đứng yên.", work: "Hóa Kỵ gặp {b}, dễ mất trắng nếu làm liều.", people: "Hóa Kỵ gặp {b}, dễ mất lòng tin, khó hàn gắn." },
    { tone: "-", all: [["that-sat"], ["Kình Dương", "Đà La"]], self: "Thất Sát gặp {b}, hung tính tăng, phải bớt nóng.", work: "Thất Sát gặp {b}, cạnh tranh gay gắt, dễ đổ vỡ giữa chừng.", people: "Thất Sát gặp {b}, xung khắc nặng, nên giữ khoảng cách." },
    { tone: "-", all: [["Kình Dương", "Đà La"], ["Hỏa Tinh", "Linh Tinh"]], self: "{a} gặp {b}, dễ nóng giận sinh chuyện.", work: "{a} gặp {b}, việc gấp mà lại vướng, dễ làm hỏng.", people: "{a} gặp {b}, cãi nhau to, khó nhường nhau." },
    { tone: "0", all: [["Tả Phù", "Hữu Bật"], ["Địa Không", "Địa Kiếp", "Kình Dương", "Đà La", "Hóa Kỵ"]], self: "{a} gặp {b}, người giúp có mà người hại cũng có.", work: "{a} gặp {b}, có cộng sự nhưng phải chọn kỹ.", people: "{a} gặp {b}, trong số người thân có người tốt, có người lợi dụng." },
    { tone: "+", all: [["Văn Xương", "Văn Khúc"], ["Hóa Khoa"]], self: "{a} gặp Hóa Khoa, học hành thi cử rất thuận.", work: "{a} gặp Hóa Khoa, thành danh nhờ bằng cấp, chuyên môn.", people: "{a} gặp Hóa Khoa, người thân học giỏi, có tiếng." },
    { tone: "-", all: [["Đào Hoa", "Hồng Loan"], ["Thiên Riêu"]], only: ["Mệnh", "Phúc Đức", "Phu Thê", "Nô Bộc"], self: "{a} gặp Thiên Riêu, nhiều duyên nhưng dễ vướng tình cảm phức tạp.", work: "", people: "{a} gặp Thiên Riêu, dễ có người thứ ba, cần rõ ràng." },
    { tone: "-", all: [["Thiên Khôi", "Thiên Việt"], ["Địa Không", "Địa Kiếp"]], self: "{a} gặp {b}, quý nhân có nhưng giúp không trọn.", work: "{a} gặp {b}, được hứa giúp mà hay lỡ.", people: "{a} gặp {b}, người muốn giúp lại không đủ sức." }
];

// Vận năm của người dưới 18 tuổi mụ và từ 70 tuổi mụ, khi chuyện nghề nghiệp, cưới hỏi không còn hợp.
exports.YEAR_TOPIC_YOUNG = {
    "Quan Lộc": { good: "Tuổi này Quan Lộc xem về học hành. Năm nay học tiến bộ, thi cử thuận, được thầy cô quý.", hard: "Tuổi này Quan Lộc xem về học hành. Năm nay học hay mất tập trung, kết quả thất thường, cần người kèm.", mixed: "Tuổi này Quan Lộc xem về học hành. Năm nay học có tiến bộ nhưng áp lực, môn được môn không.", quiet: "Tuổi này Quan Lộc xem về học hành. Năm nay không có sao lưu, việc học giữ mức như năm trước." },
    "Tài Bạch": { good: "Tuổi này tiền bạc do cha mẹ lo. Năm nay gia đình chi tiêu thoải mái, có quà, có thưởng.", hard: "Tuổi này tiền bạc do cha mẹ lo. Năm nay hay làm mất đồ, gia đình tốn thêm khoản cho con.", mixed: "Tuổi này tiền bạc do cha mẹ lo. Năm nay gia đình có thêm khoản chi cho học hành.", quiet: "Tuổi này tiền bạc do cha mẹ lo. Năm nay không có sao lưu, chi tiêu cho con như mọi năm." },
    "Phu Thê": { good: "Tuổi này chưa xét hôn nhân, xem về bạn bè. Năm nay hòa đồng, có thêm bạn tốt.", hard: "Tuổi này chưa xét hôn nhân, xem về bạn bè. Năm nay dễ giận dỗi, có chuyện buồn với bạn.", mixed: "Tuổi này chưa xét hôn nhân, xem về bạn bè. Năm nay có bạn mới, cũng có bạn xa dần.", quiet: "Tuổi này chưa xét hôn nhân, xem về bạn bè. Năm nay không có sao lưu, bạn bè vẫn như cũ." }
};
exports.YEAR_TOPIC_OLD = {
    "Quan Lộc": { good: "Tuổi này Quan Lộc xem về uy tín. Năm nay được con cháu nghe lời, người ngoài kính trọng.", hard: "Tuổi này Quan Lộc xem về uy tín. Năm nay không nên gánh việc chung, dễ mệt và bị trách.", mixed: "Tuổi này Quan Lộc xem về uy tín. Năm nay có người mời giúp việc, nên nhận vừa sức.", quiet: "Tuổi này Quan Lộc xem về uy tín. Năm nay không có sao lưu, đời sống giữ nếp như cũ." },
    "Tài Bạch": { good: "Năm nay tiền dưỡng già đủ dùng, con cháu biếu thêm. Có thể thu xếp việc chia tài sản.", hard: "Năm nay dễ tốn tiền ngoài dự tính. Không nên cho vay, không giao tiền cho người lạ.", mixed: "Năm nay tiền có vào có ra, phần lớn chi cho việc nhà và con cháu. Nên giữ phần dưỡng già.", quiet: "Tài Bạch năm nay không có sao lưu, tiền bạc yên ổn. Chi tiêu như mọi năm là đủ." },
    "Phu Thê": { good: "Năm nay vợ chồng già hòa thuận, nương tựa nhau. Ai ở một mình thì có con cháu, bạn bè gần gũi.", hard: "Năm nay dễ buồn vì chuyện vợ chồng hoặc thấy cô quạnh. Con cháu nên qua lại nhiều hơn.", mixed: "Năm nay chuyện vợ chồng có vui có buồn. Hay giận chuyện nhỏ nhưng vẫn lo cho nhau.", quiet: "Phu Thê năm nay không có sao lưu, tình nghĩa vợ chồng giữ như cũ, ít chuyện phải nghĩ." }
};
exports.YEAR_PALACE_YOUNG = { "Mệnh": "Tiểu hạn vào Mệnh, năm tính nết và sức vóc thay đổi rõ.", "Phụ Mẫu": "Tiểu hạn vào Phụ Mẫu, năm có việc liên quan đến cha mẹ, thầy cô.", "Phúc Đức": "Tiểu hạn vào Phúc Đức, năm có việc họ hàng, về quê hoặc giỗ chạp.", "Tật Ách": "Tiểu hạn vào Tật Ách, năm cần giữ sức khỏe, ăn ngủ đúng giờ.", "Huynh Đệ": "Tiểu hạn vào Huynh Đệ, năm có việc với anh chị em, bạn cùng lớp.", "Quan Lộc": "Tiểu hạn vào Quan Lộc, năm việc học là chính, có thi cử hoặc chuyển lớp.", "Phu Thê": "Tiểu hạn vào Phu Thê, năm có chuyện vui buồn với bạn bè thân.", "Tử Tức": "Tiểu hạn vào Tử Tức, năm có sở thích mới, thích tự làm việc của mình.", "Tài Bạch": "Tiểu hạn vào Tài Bạch, năm gia đình chi nhiều cho việc học và sinh hoạt.", "Điền Trạch": "Tiểu hạn vào Điền Trạch, năm gia đình có việc nhà cửa hoặc chuyển chỗ ở.", "Nô Bộc": "Tiểu hạn vào Nô Bộc, năm có nhiều bạn mới, cần chọn bạn.", "Thiên Di": "Tiểu hạn vào Thiên Di, năm hay đi chơi xa hoặc đổi trường, đổi môi trường." };
exports.YEAR_PALACE_OLD = { "Mệnh": "Tiểu hạn vào Mệnh, năm có thay đổi về chỗ ở hoặc nếp sinh hoạt.", "Phụ Mẫu": "Tiểu hạn vào Phụ Mẫu, năm có việc thờ cúng hoặc giấy tờ trong nhà.", "Điền Trạch": "Tiểu hạn vào Điền Trạch, năm có việc sửa nhà hoặc tính chuyện nhà đất cho con cháu.", "Quan Lộc": "Tiểu hạn vào Quan Lộc, năm có người nhờ góp ý, giúp việc chung của họ hàng, làng xóm.", "Phu Thê": "Tiểu hạn vào Phu Thê, năm phải để ý sức khỏe và tâm trạng của vợ hoặc chồng.", "Tử Tức": "Tiểu hạn vào Tử Tức, năm có việc của con cháu cần lo.", "Thiên Di": "Tiểu hạn vào Thiên Di, năm có dịp đi xa thăm người thân.", "Tài Bạch": "Tiểu hạn vào Tài Bạch, năm có việc sắp xếp tiền bạc, tài sản cho con cháu.", "Nô Bộc": "Tiểu hạn vào Nô Bộc, năm nhiều người qua lại thăm hỏi, cẩn thận khi cho mượn tiền." };
exports.MONTH_PALACE_YOUNG = { "Phụ Mẫu": "có việc với cha mẹ, thầy cô.", "Quan Lộc": "việc học nhiều, có bài kiểm tra hoặc việc được giao.", "Phu Thê": "có chuyện với bạn thân, nên nói rõ với nhau.", "Tử Tức": "có sở thích mới, muốn tự làm.", "Tài Bạch": "gia đình có khoản chi cho học hành, sinh hoạt.", "Huynh Đệ": "có việc với anh chị em, bạn cùng lớp." };
exports.MONTH_PALACE_OLD = { "Phụ Mẫu": "có việc thờ cúng hoặc giấy tờ trong nhà.", "Quan Lộc": "có người đến hỏi ý kiến, nhờ góp sức việc chung.", "Phu Thê": "hai vợ chồng cần quan tâm nhau hơn.", "Tử Tức": "con cháu có việc cần đến mình.", "Huynh Đệ": "có việc của anh chị em trong họ." };
exports.NOUN_YOUNG = { "Quan Lộc": "học hành", "Phu Thê": "bạn bè thân", "Tử Tức": "sở thích riêng", "Nô Bộc": "bạn bè" };
exports.NOUN_OLD = { "Quan Lộc": "uy tín, việc chung", "Phu Thê": "nghĩa vợ chồng", "Tử Tức": "con cháu" };

exports.AREA = byPalace(["bản thân", "quan hệ với cha mẹ", "đời sống tinh thần", "nhà đất", "sự nghiệp", "quan hệ bạn bè", "việc ra ngoài", "sức khỏe", "tiền bạc", "đường con cái", "hôn nhân", "tình anh em"]);

});
define("tuvi/verdicts",function(require,module,exports){
// Kết luận viết bằng lời thường cho 14 chính tinh và 24 cặp đồng cung.
// Không nhắc tên sao ở đây; tên sao chỉ nằm trong dòng căn cứ của từng mục.

// [kết luận, giải thích, điểm mạnh nên dùng, thói quen hay làm hỏng việc]
exports.SELF = {
    "tu-vi": ["Người có uy, thích tự quyết và khó chịu khi bị sai bảo.", "Vào nhóm nào cũng dễ thành người đứng ra lo. Đối xử rộng rãi với người dưới nhưng để ý thái độ của người trên. Bị coi thường một lần thì nhớ rất lâu.", "Biết nhìn việc lớn và làm người khác yên tâm đi theo.", "Chỉ nghe lời khen. Khi mọi người thôi góp ý thì thường đã sai một thời gian."],
    "liem-trinh": ["Người thẳng, nguyên tắc, đã ghét ai thì khó nói chuyện lại.", "Làm việc rất nghiêm, chịu được cạnh tranh. Bên ngoài lạnh nhưng trong lòng nóng, dễ bùng lên khi bị oan. Coi danh dự nặng hơn tiền.", "Kỷ luật tốt, giao việc khó vẫn giữ được chuẩn.", "Để bụng quá lâu. Một câu nói lúc giận có thể mất một mối quan hệ nhiều năm."],
    "thien-dong": ["Người hiền, dễ sống, được quý nhưng hay bỏ dở việc.", "Không thích tranh hơn thua, ở đâu cũng dễ có bạn. Khởi đầu nhiều thứ rồi chán khi gặp đoạn khó. Lúc trẻ đổi việc, đổi chỗ vài lần, lớn tuổi hơn mới yên.", "Làm người khác thấy dễ chịu nên cần gì cũng có người giúp.", "Chờ có hứng mới làm. Việc quan trọng thường hỏng ở đoạn cuối."],
    "vu-khuc": ["Người thực tế, nói ít làm nhiều, rất rành chuyện tiền.", "Quyết nhanh và giữ lời. Thương ai thì lo bằng việc làm, không nói ra. Người nhà hay thấy khô khan, có lúc tưởng là vô tâm.", "Chịu khó và tính toán chắc, tay trắng cũng gây dựng được.", "Giải quyết tình cảm như giải quyết công việc, nên người thân thấy xa."],
    "thai-duong": ["Người nhiệt tình, thích giúp và thích được nhìn nhận.", "Tính sáng sủa, có gì nói thẳng. Hay nhận việc của người khác về làm. Mệt nhất là khi bỏ nhiều công mà không ai nhắc đến.", "Dám đứng ra trước đám đông, nói có người nghe.", "Ôm việc để được công nhận, rồi kiệt sức và nổi nóng với người nhà."],
    "thien-co": ["Người nhanh trí, tính trước nhiều bước nhưng khó quyết.", "Học nhanh, nhìn ra vấn đề sớm hơn người khác. Đầu óc ít khi nghỉ, đêm hay nghĩ. Kế hoạch đổi nhiều lần nên người làm cùng dễ mệt.", "Tìm ra cách giải khi người khác bí.", "Nghĩ quá lâu. Đến lúc quyết thì dịp tốt đã qua."],
    "thien-phu": ["Người chắc chắn, cẩn thận, giữ của tốt và ít liều.", "Điềm đạm, được giao giữ tiền, giữ người. Không thích thay đổi khi việc đang yên. Rộng rãi nhưng trong đầu luôn tính.", "Bền và đáng tin, càng lâu càng có chỗ đứng.", "Sợ mất cái đang có nên bỏ lỡ cơ hội tốt hơn."],
    "thai-am": ["Người kín, tinh tế, sống tình cảm và dễ tủi thân.", "Để ý những điều người khác bỏ qua. Buồn thì im, đợi người kia tự hiểu. Lo cho nhà cửa, biết để dành.", "Chu đáo và bền bỉ, tích lũy âm thầm mà được nhiều.", "Giữ mọi thứ trong lòng, đến khi nói ra thì đã quá nặng."],
    "tham-lang": ["Người có duyên, nhiều tài, nhiều ham muốn và mau chán.", "Nói chuyện với ai cũng được, học gì cũng nhanh. Luôn muốn thêm: thêm việc, thêm mối quan hệ, thêm trải nghiệm. Thành hay không nằm ở chỗ có chịu bỏ bớt.", "Mở quan hệ nhanh, thích nghi giỏi.", "Làm năm việc cùng lúc, không việc nào tới nơi."],
    "cu-mon": ["Người sắc sảo, hay nghi, nói đúng nhưng dễ mất lòng.", "Nghe một câu là thấy chỗ sai. Khó tin người, đã tin thì rất kỹ. Nhiều rắc rối trong đời bắt đầu từ lời nói.", "Phân tích và nói có lý, hợp việc cần chuyên môn sâu.", "Muốn thắng cả những cuộc cãi không đáng."],
    "thien-tuong": ["Người đứng đắn, biết điều, hay bị nhờ vì khó từ chối.", "Giữ chữ tín, ăn mặc và cư xử chỉn chu. Hay đứng giữa hòa giải cho người khác. Tới lượt mình cần quyết thì lại chần chừ.", "Được tin dùng, bên nào cũng nói chuyện được.", "Chiều người khác quá mức, để họ quyết thay mình."],
    "thien-luong": ["Người già dặn, có tình, thích khuyên và hay lo việc người khác.", "Sống có trước có sau, được người lớn thương. Gặp nạn thường có người đỡ. Quen làm chỗ dựa nên ít khi chịu nhận mình cũng mệt.", "Đáng tin về đạo đức, càng lớn tuổi càng được trọng.", "Khuyên khi người ta chỉ cần được nghe."],
    "that-sat": ["Người gan, độc lập, quyết là làm, không quen giải thích.", "Chịu áp lực giỏi, ghét bị quản. Đời có vài cú rẽ lớn, thường do tự mình chọn. Người thân hay là người biết sau cùng.", "Dám nhận việc khó và làm tới cùng.", "Quyết một mình quá nhanh, sau mới thấy đã làm mất lòng người cần giữ."],
    "pha-quan": ["Người thích phá cái cũ làm cái mới, ngồi yên không chịu được.", "Càng bị cấm càng muốn thử. Đời có lần bỏ hết làm lại, và lần làm lại thường khá hơn. Giỏi mở đường, không giỏi giữ nếp.", "Dám bắt đầu khi người khác còn sợ.", "Bỏ một việc chỉ vì chán, dù nó sắp có kết quả."],
    "thien-phu+tu-vi": ["Người có dáng chủ nhà, vừa muốn nắm quyền vừa muốn giữ của.", "Làm gì cũng tính chỗ vững trước. Có uy, có tiền, nhưng khó nhận mình sai. Dễ hài lòng khi đã khá, nên chững lại ở tuổi trung niên.", "Quản được cả người lẫn tiền.", "Tự mãn sớm và ngại đổi cách làm đã quen."],
    "tham-lang+tu-vi": ["Người tài hoa, có sức hút, vừa muốn được trọng vừa ham vui.", "Giao thiệp khéo, dễ được người có thế lực để ý. Thích hình thức đẹp, chỗ sang. Có kỷ luật thì lên cao, buông thả thì tài cũng phí.", "Tạo quan hệ tốt với người trên.", "Tốn sức và tiền để giữ hình ảnh."],
    "thien-tuong+tu-vi": ["Người có chí, có nghĩa, nhưng bướng và khó phục người trên.", "Bề ngoài hòa nhã, bên trong không dễ chịu thua. Đối tốt với cấp dưới, hay va với cấp trên. Muốn ngồi ghế chính hơn là làm phó.", "Lo được cho người theo mình.", "Cãi cấp trên vì tự ái, việc đúng sai lại thành phụ."],
    "that-sat+tu-vi": ["Người nhiều tham vọng, quyết mạnh, làm thì phải làm lớn.", "Có gan và có uy nên lập nghiệp nhanh. Muốn mọi thứ theo ý mình. Lúc thành công thì cô đơn, vì ít ai dám nói thật.", "Lãnh đạo tốt lúc khó khăn.", "Độc đoán, coi góp ý là chống đối."],
    "pha-quan+tu-vi": ["Người không chịu đi lối cũ, phải tự gây dựng mới thấy thỏa.", "Ghét khuôn phép nhưng lại muốn người khác theo mình. Đời thay đổi nhiều, ít dựa được vào gia đình. Thành công đến khi tự mở một hướng riêng.", "Dám cải tổ, làm được việc người khác né.", "Thay đổi cả những thứ đang chạy tốt."],
    "liem-trinh+thien-phu": ["Người ngoài cứng trong cẩn thận, làm việc gì cũng có phòng bị.", "Nghiêm túc, ít nói về mình. Chịu được áp lực dài. Người mới quen thấy khó gần, làm lâu mới thấy đáng tin.", "Vừa giữ được nguyên tắc vừa giữ được tiền.", "Nghi kỵ quá, không giao việc cho ai nên tự làm mình mệt."],
    "liem-trinh+tham-lang": ["Người nhiều ham muốn, dễ bị cuốn, tuổi trẻ hay vấp.", "Có tài giao tiếp và thích thử thứ mới. Biết đâu là đúng nhưng khó dừng khi đang vui. Qua vài lần trả giá mới vững.", "Hiểu người, xoay xở nhanh trong chỗ phức tạp.", "Chơi với người không nên chơi, ký việc chưa đọc kỹ."],
    "liem-trinh+thien-tuong": ["Người có khuôn phép, trung thành, giận thì im lặng rất lâu.", "Làm đúng quy trình, ghét người làm ẩu. Muốn được đối xử công bằng hơn là được thương. Lên chậm nhưng chắc.", "Giữ kỷ luật mà vẫn biết điều với người khác.", "Không nói mình đang khó chịu, rồi cắt luôn quan hệ."],
    "liem-trinh+that-sat": ["Người lì, chịu khổ giỏi, tự tay làm nên.", "Không ngại việc nặng và cạnh tranh. Tính nóng, nói cứng, dễ thành đối đầu. Nửa đầu đời vất vả hơn người, đổi lại bản lĩnh rất vững.", "Trụ được ở chỗ người khác bỏ cuộc.", "Coi mọi khác ý là cuộc chiến."],
    "liem-trinh+pha-quan": ["Người ngang, liều, vấp nhiều nhưng đứng dậy nhanh.", "Không sợ bỏ cái đang có. Tuổi trẻ va chạm nhiều vì nói và làm đều mạnh. Hợp với việc lạ, việc khó hơn là việc ổn định.", "Làm lại từ đầu mà không nản.", "Phá quan hệ trong lúc nóng, sau muốn nối lại thì khó."],
    "thien-phu+vu-khuc": ["Người giỏi tiền bạc, chắc tay, đời khó túng thiếu.", "Tính rõ từng khoản, làm ăn có đầu có cuối. Ít nói lời tình cảm. Người khác tin khi giao tiền, nhưng hơi e khi muốn tâm sự.", "Kiếm được và giữ được.", "Tính toán cả với người thân, khiến họ thấy bị đo đếm."],
    "tham-lang+vu-khuc": ["Người tham vọng, chịu làm, phát muộn hơn bạn cùng lứa.", "Lúc trẻ hay sốt ruột vì thấy bạn bè đi trước. Muốn giàu và cũng dám làm để giàu. Càng lớn tuổi càng khá, miễn là không đốt giai đoạn.", "Vừa có duyên làm ăn vừa chịu được vất vả.", "Nôn nóng muốn có kết quả sớm nên nhận việc quá sức."],
    "thien-tuong+vu-khuc": ["Người thực tế mà biết điều, đi đâu cũng có người giúp.", "Làm được việc và giữ được hòa khí. Đời ít thiếu thốn. Hay kẹt giữa cái lợi của mình và lời hứa với người khác.", "Hợp tác lâu bền, ai làm cùng cũng muốn làm tiếp.", "Hứa giúp rồi phải bù bằng tiền của mình."],
    "that-sat+vu-khuc": ["Người cứng, quyết liệt, thà vất vả chứ không nhờ vả.", "Nói thẳng đến mức mất lòng. Tiền kiếm được đều từ sức mình. Dễ có xích mích về tiền với người quen, thậm chí người nhà.", "Gan lớn, làm đến nơi đến chốn.", "Không chịu lùi một bước, thành ra thiệt nhiều hơn."],
    "pha-quan+vu-khuc": ["Người dám làm dám tiêu, phải rời lối cũ mới khá.", "Kiếm được bao nhiêu lại dồn vào việc mới bấy nhiêu. Không hợp nghề nhà hay chỗ làm cũ. Có lần hụt lớn rồi mới tìm ra hướng đúng.", "Bắt đầu nhanh, không tiếc cái đã mất.", "Không để phần dự phòng, hụt một lần là về vạch đầu."],
    "thai-am+thai-duong": ["Người lúc sôi nổi lúc lặng, trong lòng hay có hai ý trái nhau.", "Có hôm muốn gặp cả thế giới, có hôm không muốn trả lời ai. Hiểu được nhiều kiểu người. Khó chọn dứt khoát một đường, nên hay làm hai việc song song.", "Vừa hướng ngoại vừa tinh tế, làm được cả việc trước và sau sân khấu.", "Đổi ý theo tâm trạng, người bên cạnh không biết theo hướng nào."],
    "cu-mon+thai-duong": ["Người nói có sức nặng, thích tranh luận, có tiếng nhờ cái miệng.", "Nhiệt tình và thẳng. Thấy sai là nói, dù với ai. Lúc đầu nhiều người khó chịu, về sau lại tìm đến hỏi ý kiến.", "Thuyết phục được người lạ.", "Nói quá nhiều, để lộ cả điều nên giữ."],
    "thai-duong+thien-luong": ["Người ngay thẳng, thích giúp đời, coi danh hơn tiền.", "Thấy chuyện bất công là không ngồi yên. Được tin và được trọng. Hay thiệt về tiền vì ngại đòi phần của mình.", "Uy tín thật, người ta nghe vì tin.", "Nhận giúp miễn phí quá nhiều rồi thấy tủi."],
    "thai-am+thien-co": ["Người thông minh, nhạy, tính kỹ, hay lo và dễ đổi ý.", "Đọc được ý người khác qua một câu nói. Làm việc khéo, sạch. Dễ mất ngủ vì những chuyện chưa xảy ra.", "Vừa có đầu óc vừa có sự tinh tế.", "Tự đoán rồi tự buồn, không hỏi lại cho rõ."],
    "cu-mon+thien-co": ["Người đầu óc sắc, ham tìm hiểu, tay trắng làm nên.", "Thích biết đến gốc của vấn đề. Hay cãi lý, ít khi nhận ngay là mình sai. Đổi hướng vài lần mới tìm được việc thật hợp.", "Nghiên cứu sâu, thấy cái người khác không thấy.", "Đang tốt lại tự nghi ngờ rồi bỏ."],
    "thien-co+thien-luong": ["Người có mưu và có lòng, hợp làm người chỉ đường.", "Bạn bè gặp khó hay tìm đến. Nói đúng, tính xa. Chuyện của mình thì lại chậm làm, dù biết rõ nên làm gì.", "Cho lời khuyên tốt, nhìn được cả lợi và hại.", "Nói hay hơn làm, kế hoạch đẹp nằm trên giấy."],
    "thai-am+thien-dong": ["Người hiền, giàu tình cảm, có duyên và dễ mềm lòng.", "Sống theo cảm xúc, thích nơi êm ấm. Người khác hay tìm đến khi buồn. Gặp cảnh phải cứng rắn thì khó chịu, thường nhường cho xong.", "Tạo được cảm giác tin cậy, dễ gần.", "Nhường mãi rồi giận ngầm."],
    "cu-mon+thien-dong": ["Người ngoài vui trong buồn, có chuyện ít khi kể.", "Hay pha trò để người khác khỏi hỏi. Nhạy với lời nói, một câu vô ý cũng nghĩ cả ngày. Bị hiểu lầm nhiều vì không giải thích.", "Hiểu nỗi buồn của người khác, nói câu nào trúng câu đó.", "Im lặng khi bị oan rồi giận lâu."],
    "thien-dong+thien-luong": ["Người hiền hậu, thích giúp, đời êm nhưng thiếu lửa.", "Có người lớn che chở, gặp nạn thường qua. Bằng lòng với cái đang có. Dễ để người kém hơn vượt lên vì không muốn tranh.", "Tốt tính thật nên quan hệ bền.", "Thấy đủ quá sớm, tiếc về sau."]
};

// [kết luận, giải thích, rút ra cho mình]
exports.CAREER = {
    "tu-vi": ["Hợp làm quản lý, làm nhân viên lâu thì bí.", "Có tầm nhìn và biết xếp người vào đúng việc. Ở vị trí chỉ làm theo lệnh sẽ thấy ức chế và làm kém đi.", "Khi chọn việc, xem mình có được quyền quyết gì không, trước khi xem lương."],
    "liem-trinh": ["Hợp nơi có kỷ luật và cạnh tranh rõ ràng.", "Pháp lý, kỹ thuật, kiểm soát, lực lượng vũ trang đều hợp. Lên nhờ làm đúng khi người khác làm tắt. Một lần sai quy định có thể mất nhiều năm công.", "Giữ giấy tờ và chứng cứ cho mọi việc lớn mình nhận."],
    "thien-dong": ["Hợp nghề làm người khác dễ chịu, không hợp chỗ ganh đua.", "Dịch vụ, giáo dục, y tế, ăn uống, du lịch là các hướng tốt. Lúc trẻ hay nhảy việc vì chán. Nghề nào theo được quá ba năm thì thường thành.", "Trước khi nghỉ, tự hỏi mình chán việc hay chỉ đang gặp đoạn khó."],
    "vu-khuc": ["Hợp tài chính, kinh doanh, kỹ thuật, càng về sau càng vững.", "Được việc nhờ kết quả thật, không nhờ khéo nói. Sếp tin nhưng ít khi khen. Có thể tự làm chủ khi đã có vốn và khách quen.", "Tập nói về kết quả mình làm ra, đừng chờ người khác tự thấy."],
    "thai-duong": ["Hợp việc đứng trước nhiều người, danh đến trước tiền.", "Giáo dục, truyền thông, việc công, ngoại giao đều có chỗ. Càng đông người càng làm tốt. Dễ bị giao thêm việc vì nhiệt tình.", "Nhận thêm việc thì hỏi luôn quyền và lương đi kèm."],
    "thien-co": ["Hợp việc dùng đầu óc, làm tham mưu tốt hơn làm sếp.", "Kế hoạch, công nghệ, tư vấn, phân tích là hướng đúng. Hay đổi việc vì thấy chỗ khác thú vị hơn. Đi sâu một nghề mới thành chuyên gia.", "Chọn một kỹ năng và theo ít nhất năm năm."],
    "thien-phu": ["Hợp cơ quan lớn, giữ tiền, giữ người, lên đều.", "Được giao những thứ quan trọng vì chắc tay. Không hợp nơi thay đổi từng tuần. Chức lên chậm nhưng ít khi xuống.", "Mỗi vài năm chủ động nhận một việc mới để khỏi bị đứng yên."],
    "thai-am": ["Hợp việc cần tỉ mỉ, làm phía sau, dễ bị quên công.", "Tài chính, thiết kế, chăm sóc, nhà đất, hậu cần đều tốt. Làm kỹ và bền. Thiệt thòi vì người nói to hơn hay được ghi công.", "Mỗi việc xong nên báo lại rõ ràng mình đã làm phần nào."],
    "tham-lang": ["Hợp kinh doanh, ngoại giao, nghệ thuật, sống nhờ quan hệ.", "Mở mối nhanh, đàm phán có duyên. Việc giấy tờ đều đặn thì mau nản. Thành công khi gom các mối quan hệ về một hướng.", "Bớt một nửa số việc đang làm, giữ việc có tiền hoặc có tương lai."],
    "cu-mon": ["Hợp nghề nói và nghề chuyên môn, càng lâu càng có giá.", "Luật, giảng dạy, nghiên cứu, bán hàng cần tư vấn đều hợp. Mấy năm đầu hay bị ghét vì nói thẳng. Khi đã có chuyên môn thì chính cái thẳng đó thành uy tín.", "Góp ý riêng với người liên quan, đừng nói trước cả phòng."],
    "thien-tuong": ["Hợp làm người thứ hai được tin, hơn là người đứng đầu.", "Hành chính, nhân sự, trợ lý cấp cao, điều phối đều hợp. Sếp tốt thì lên nhanh, sếp tệ thì khổ. Công việc phụ thuộc nhiều vào người mình theo.", "Chọn sếp kỹ hơn chọn công ty."],
    "thien-luong": ["Hợp nghề có chuyên môn và đạo đức, lên theo năm tháng.", "Y dược, giáo dục, luật, thanh tra, công tác xã hội là hướng tốt. Không hợp chỗ chạy theo doanh số. Tuổi càng cao tiếng nói càng nặng.", "Đầu tư vào bằng cấp hoặc chứng chỉ nghề, về sau dùng được lâu."],
    "that-sat": ["Hợp việc khó, áp lực cao, lập công nhanh.", "Kinh doanh, xây dựng, quân đội, công an, cấp cứu, xử lý khủng hoảng đều hợp. Việc nhàn thì sinh chán. Sự nghiệp có lúc lên rất cao và có lúc rơi mạnh.", "Trước mỗi bước lớn, tính sẵn đường lui nếu không thành."],
    "pha-quan": ["Hợp mở cái mới, không hợp giữ cái cũ.", "Giỏi giai đoạn đầu của dự án, chán khi việc đã vào nếp. Đổi nghề hoặc đổi hướng ít nhất một lần lớn. Lần làm lại đó thường là lúc bắt đầu khá.", "Tìm một người giỏi giữ nếp để làm cùng."],
    "thien-phu+tu-vi": ["Hợp đứng đầu một nơi có nền sẵn, vừa có chức vừa có tiền.", "Cơ quan lớn, quản lý tài sản, điều hành đều tốt. Giỏi giữ và mở rộng hơn là làm từ con số không. Dễ lên tới một mức rồi thôi phấn đấu.", "Đặt mục tiêu mới ngay khi vừa đạt mục tiêu cũ."],
    "tham-lang+tu-vi": ["Tiến nhờ quan hệ và tài ngoại giao.", "Hợp đối ngoại, sự kiện, giải trí, thẩm mỹ, bán hàng cao cấp. Người trên thích nên có cơ hội sớm. Dễ mất uy tín nếu việc thật không theo kịp lời nói.", "Mỗi năm có một kết quả đo đếm được, để khỏi mang tiếng chỉ khéo nói."],
    "thien-tuong+tu-vi": ["Làm quản lý tốt nhưng hay va với cấp trên.", "Cấp dưới nể vì công bằng và có tình. Dễ kẹt ở vị trí phó vì không chịu nhún. Tách ra phụ trách mảng riêng thì khá hơn hẳn.", "Khi bất đồng với sếp, nói bằng số liệu, bỏ phần tự ái."],
    "that-sat+tu-vi": ["Có số nắm quyền, lập nghiệp nhanh trong áp lực.", "Hợp điều hành, khởi nghiệp, lực lượng vũ trang. Việc càng lớn càng có sức. Thành công đến kèm nhiều đối thủ.", "Giữ bên mình một người dám nói ngược ý."],
    "pha-quan+tu-vi": ["Hợp cải tổ, mở mảng mới, không hợp ngồi giữ ghế.", "Vào nơi trì trệ thì phát huy rõ. Chức vụ và thu nhập lên xuống theo từng dự án. Người cũ hay chống lại vì bị đổi nếp.", "Thuyết phục được hai, ba người cũ trước khi thay đổi cả nhóm."],
    "liem-trinh+thien-phu": ["Hợp nơi quy củ, lên chậm mà không tụt.", "Ngân hàng, thanh tra, hành chính, quản lý kỹ thuật đều hợp. Được giao việc nhạy cảm vì kín. Muốn đi nhanh thì sẽ sốt ruột.", "Tập giao bớt việc, bắt đầu từ việc nhỏ."],
    "liem-trinh+tham-lang": ["Công việc nhiều lối rẽ, cần tránh việc mập mờ.", "Có khiếu bán hàng, giải trí, làm việc với nhiều kiểu người. Cơ hội đến nhiều nhưng lẫn cả thứ không sạch. Sự nghiệp vững khi chọn được môi trường nghiêm túc.", "Việc nào phải giấu mới làm được thì nên bỏ từ đầu."],
    "liem-trinh+thien-tuong": ["Hợp pháp lý, hành chính, kỹ thuật, lên dần theo năm.", "Làm đúng và giữ kín nên được tin. Không giỏi tranh công. Bước tiến thường đến sau khi giữ vững một vị trí khó.", "Mỗi năm xin đánh giá chính thức một lần, đừng đợi được nhớ tới."],
    "liem-trinh+that-sat": ["Thành công nhờ lì hơn người khác, đổi bằng nhiều sức.", "Hợp xây dựng, cơ khí, quân đội, công an, nghề phẫu thuật, thi đấu. Môi trường cạnh tranh làm mạnh lên. Dễ dính tranh chấp với đối tác hoặc đồng nghiệp.", "Chọn trận đáng đánh, việc nhỏ thì cho qua."],
    "liem-trinh+pha-quan": ["Đổi nghề, đổi hướng nhiều lần, hợp việc người khác ngại.", "Kỹ thuật mới, vận tải, công trình, cứu hộ, kinh doanh lạ đều hợp. Khó ở lâu một chỗ dưới quyền người khác. Về sau vững nhờ một nghề ít người làm được.", "Mỗi lần đổi việc, mang theo ít nhất một kỹ năng dùng tiếp được."],
    "thien-phu+vu-khuc": ["Đi với nghề tiền bạc, quản trị là vững nhất.", "Ngân hàng, kế toán, đầu tư, quản lý kho, kinh doanh ổn định đều tốt. Được giao ngân quỹ. Lên nhờ con số đẹp chứ ít nhờ quan hệ.", "Học thêm cách dẫn dắt người, vì chuyên môn đã đủ."],
    "tham-lang+vu-khuc": ["Khởi đầu lận đận, càng về sau càng lên.", "Hợp kinh doanh, bán hàng, kỹ thuật có giao dịch. Mấy năm đầu làm nhiều mà thấy không tới đâu. Kinh nghiệm lúc đó về sau dùng được hết.", "Đừng so tốc độ với bạn cùng tuổi, đường của mình chín muộn."],
    "thien-tuong+vu-khuc": ["Làm ăn có người đỡ, hợp quản lý và hợp tác.", "Tài chính, vận hành, thương mại, làm đối tác đều hợp. Người trên tin, người dưới dễ làm cùng. Ít có cú nhảy lớn nhưng ít rủi ro.", "Khi hợp tác, viết rõ phần của mỗi bên ngay từ đầu."],
    "that-sat+vu-khuc": ["Làm nên bằng sức và gan, không hợp việc giấy tờ nhẹ nhàng.", "Kim khí, xây dựng, thu hồi nợ, bán hàng khó, lực lượng vũ trang đều hợp. Thành tích rõ, cách nói thì hay gây thù. Tự làm chủ hợp hơn làm thuê.", "Trước khi gửi một tin nhắn lúc bực, để lại đến hôm sau."],
    "pha-quan+vu-khuc": ["Phải rời nghề cũ hoặc nơi cũ thì sự nghiệp mới mở.", "Hợp kinh doanh, vận tải, kỹ thuật, việc xông ra thị trường mới. Có lần mất trắng một hướng. Hướng sau được chọn kỹ hơn nên bền hơn.", "Thử hướng mới ở quy mô nhỏ trước khi bỏ hẳn việc cũ."],
    "thai-am+thai-duong": ["Làm hai việc song song hợp hơn chỉ theo một.", "Truyền thông, giáo dục, thiết kế, công việc theo ca hoặc theo dự án đều hợp. Năng suất lên xuống theo tâm trạng. Lúc nổi tiếng lúc lại muốn lùi về sau.", "Xếp việc khó vào khung giờ mình tỉnh nhất, đừng ép đều cả ngày."],
    "cu-mon+thai-duong": ["Sống được bằng lời nói: dạy, luật, truyền thông, bán hàng.", "Danh đến trước, tiền theo sau vài năm. Hợp làm việc với người lạ hoặc người nước ngoài. Cạnh tranh nhiều vì hay nói trúng chỗ đau.", "Xây một chủ đề mà nhắc đến là người ta nhớ mình."],
    "thai-duong+thien-luong": ["Hợp giáo dục, y dược, việc công, có tiếng tốt.", "Được đề cử vì đáng tin. Không giỏi chỗ đấu đá. Danh nhiều hơn lợi, nên phải chủ động về thu nhập.", "Nói rõ mức công mình cần trước khi nhận lời."],
    "thai-am+thien-co": ["Hợp nghề trí óc tinh tế: thiết kế, kế toán, phân tích.", "Hay đi lại hoặc đổi chỗ làm. Làm tốt khi được yên và được tin. Môi trường ồn ào, nhiều phe thì xuống sức nhanh.", "Đổi việc vì hướng đi tốt hơn, đừng đổi vì một tuần tệ."],
    "cu-mon+thien-co": ["Hợp nghiên cứu, kỹ thuật, phân tích, phải thử vài nghề.", "Làm được việc người khác thấy rối. Không hợp nơi bắt nghe lời mà không giải thích. Đổi hai ba lần rồi mới gặp nghề đúng.", "Khi gần xong một việc, cấm mình thay đổi kế hoạch."],
    "thien-co+thien-luong": ["Hợp làm cố vấn, dạy học, y dược, không hợp giành ghế.", "Người ta trả tiền cho cách nhìn vấn đề của mình. Tự triển khai thì chậm. Đi cùng một người giỏi làm thì rất tốt.", "Mỗi ý tưởng chốt luôn việc đầu tiên và ngày làm."],
    "thai-am+thien-dong": ["Hợp dịch vụ, nghệ thuật, chăm sóc, đi lên từ từ.", "Khách hàng quý vì nhẹ nhàng. Nơi áp doanh số thì khổ. Phải làm lâu mới thấy rõ chỗ đứng.", "Chọn nơi có người quản lý tử tế, điều đó ảnh hưởng lớn tới kết quả."],
    "cu-mon+thien-dong": ["Công việc hay vướng lời ra tiếng vào, làm chuyên môn thì yên hơn.", "Hợp tư vấn, viết, chăm sóc, nghiên cứu nhỏ. Nơi nhiều phe phái dễ bị kéo vào. Có tay nghề riêng thì ít ai làm gì được.", "Có hiểu lầm thì nói ngay trong ngày."],
    "thien-dong+thien-luong": ["Hợp y tế, giáo dục, xã hội, ổn định hơn là giàu nhanh.", "Được giữ lại lâu vì dễ làm việc cùng. Ít khi tự đòi lên chức. Cơ hội tốt thường do người khác giới thiệu.", "Khi có vị trí mới, thử ứng tuyển dù thấy mình chưa đủ."]
};

exports.MONEY = {
    "tu-vi": ["Có chức thì có tiền, trung niên khá rõ.", "Thu nhập đi theo vị trí, không theo may rủi. Hao nhất ở khoản giữ thể diện: ăn uống, quà cáp, đồ dùng tốt.", "Thử cộng riêng khoản chi cho thể diện trong một tháng."],
    "liem-trinh": ["Khởi đầu khó, sau bật lên nhờ cạnh tranh được.", "Tiền đến từ việc người khác không trụ nổi. Khoản nào không rõ nguồn gốc thì sớm muộn cũng thành rắc rối.", "Tiền không rõ ràng thì thà không nhận."],
    "thien-dong": ["Lúc trẻ ít để dành, về sau mới có dư.", "Tiêu theo cảm xúc, cho mượn dễ. Tiền vào không ít nhưng cuối tháng không nhớ đã đi đâu.", "Để tự động trích tiết kiệm ngay ngày nhận lương."],
    "vu-khuc": ["Có số làm ra tiền và giữ được tiền.", "Hợp kinh doanh, đầu tư lâu dài, tài sản thật. Tính kỹ nên ít bị lừa. Giàu dần chứ không giàu một đêm.", "Đường của mình là bền, nên bỏ qua các mối lời nhanh."],
    "thai-duong": ["Kiếm khá nhưng tiền hay đi cùng lòng tốt.", "Bao bạn bè, giúp người thân, góp việc chung đều hào phóng. Người ngoài tưởng giàu hơn thực tế.", "Mỗi năm đặt trước một khoản để giúp người, hết thì thôi."],
    "thien-co": ["Tiền không đều, đến từ ý tưởng và nghề tay trái.", "Có tháng nhiều tháng ít. Lỗ thường do đổi hướng giữa chừng, dù ban đầu tính đúng.", "Đã chọn cách đầu tư nào thì ghi rõ lúc nào mới được đổi."],
    "thien-phu": ["Tài chính vững, ít khi túng, tài sản tăng đều.", "Hợp gửi tiết kiệm, nhà đất, việc có dòng tiền đều. Thận trọng nên ít lỗ, và cũng ít khi lãi lớn.", "Dành một phần nhỏ để thử, phần còn lại cứ giữ chắc."],
    "thai-am": ["Để dành giỏi, về sau có nhà đất.", "Tiền vào đều và ở lại. Ít khoe nên người khác không biết mình có. Hao vì chiều người thân.", "Tách riêng tiền của mình và tiền lo cho gia đình."],
    "tham-lang": ["Nhiều nguồn thu, có lúc phát bất ngờ, giữ thì khó.", "Kiếm nhanh nhờ quan hệ. Tiêu cũng nhanh vì thích hưởng thụ. Khoản lớn nhất thường đến lúc không ngờ.", "Có tiền bất ngờ thì khóa lại một nửa trước khi vui."],
    "cu-mon": ["Tiền đến từ chuyên môn và lời nói, tăng theo tay nghề.", "Lúc đầu ít, về sau tự định giá được. Rắc rối về tiền hầu hết từ lời hứa miệng.", "Thỏa thuận tiền nong với ai cũng viết ra."],
    "thien-tuong": ["Thu nhập đều, không thiếu, khó giàu nhanh.", "Ít mạo hiểm và tiêu có chừng mực. Hao vì đứng ra bảo lãnh hoặc trả hộ.", "Ai nhờ đứng tên hay bảo lãnh thì xin một ngày suy nghĩ."],
    "thien-luong": ["Tiền chậm mà bền, không hợp đầu cơ.", "Sống tốt bằng nghề của mình. Thử kiếm nhanh thì hay mất. Lúc kẹt thường có người giúp.", "Thấy người khác thắng nhanh, nhớ rằng đường đó không hợp mình."],
    "that-sat": ["Tiền đến từng đợt lớn, giữa các đợt là lúc trống.", "Dám làm nên có lúc rất khá. Khó chịu khi phải giữ tiền nằm yên. Một quyết định nóng có thể mất nhiều tháng công.", "Khi có đợt tiền lớn, để ra đủ sống sáu tháng."],
    "pha-quan": ["Kiếm được nhưng khó giữ, có lần hụt lớn mới khá.", "Có tiền lại dồn vào cái mới. Tiền vào ra đều lớn nên nhìn sôi động mà để dành ít.", "Trước khi làm việc mới, cất riêng phần không được động tới."],
    "thien-phu+tu-vi": ["Có của ăn của để, tiền theo địa vị.", "Nắm được tài sản và biết giữ. Chi lớn cho nhà cửa, đồ tốt. Ít lo thiếu, chỉ lo dừng lại quá sớm.", "Mỗi năm xem lại tài sản một lần, chỗ nào nằm im quá lâu thì tính lại."],
    "tham-lang+tu-vi": ["Tiền vào nhờ quan hệ, ra vì hình thức.", "Có người nâng đỡ nên thu nhập lên sớm. Mức sống cũng lên theo, nên luôn thấy vừa đủ.", "Thu nhập tăng thì giữ mức sống cũ thêm sáu tháng."],
    "thien-tuong+tu-vi": ["Thu nhập khá và ổn, hao vì lo cho người khác.", "Tiền theo vị trí quản lý. Người dưới, người quen nhờ là giúp. Trung niên có tài sản rõ.", "Giúp bằng công việc hoặc cơ hội sẽ bền hơn giúp bằng tiền."],
    "that-sat+tu-vi": ["Kiếm lớn, chơi lớn, thắng thua đều đáng kể.", "Hợp làm chủ hơn nhận lương. Có đợt phát mạnh rồi co lại. Giữ được hay không là do lúc đang thắng.", "Đang thắng thì rút một phần về, đừng dồn hết ván sau."],
    "pha-quan+tu-vi": ["Tiền lên xuống theo việc mình mở ra.", "Mỗi hướng mới tốn vốn trước, có lại sau. Phần lớn áp lực tiền do tự chọn. Đi được đường dài thì khá.", "Chỉ mở một hướng mới khi hướng trước đã tự nuôi được nó."],
    "liem-trinh+thien-phu": ["Tiền chậm mà chắc, giữ kín và giữ tốt.", "Không thích ai biết mình có bao nhiêu. Quản lý chi tiêu chặt. Càng lớn tuổi càng dư.", "Cho một người tin cậy biết mình giữ tiền ở đâu, phòng khi cần."],
    "liem-trinh+tham-lang": ["Tiền đến nhiều ngả, hao vì vui và vì tin nhầm người.", "Dễ gặp lời mời lãi cao. Có khoản mất do nể bạn. Khi dừng được thói quen tiêu lúc hứng thì khá lên ngay.", "Lời mời nào giục quyết trong ngày thì từ chối."],
    "liem-trinh+thien-tuong": ["Thu nhập ổn, tăng theo thâm niên, ít bất ngờ.", "Chi tiêu có kỷ luật. Tiền gắn với công việc chính nên cần giữ việc tốt. Giấy tờ sòng phẳng nên ít mất.", "Tạo thêm một nguồn thu nhỏ ngoài lương."],
    "liem-trinh+that-sat": ["Tiền kiếm bằng mồ hôi, tránh dính tranh chấp.", "Lao động nặng hoặc cạnh tranh mạnh mới có. Khoản mất lớn thường do kiện cáo, đền bù hoặc giận mà bỏ.", "Hợp đồng lớn thì nhờ người rành luật đọc trước."],
    "liem-trinh+pha-quan": ["Tiền đến trong lúc bất ổn, khó tụ lúc trẻ.", "Có lần vốn đi hết vì đổi hướng. Khi tìm được nghề riêng thì tiền vào mạnh. Mua sắm lúc bực là chỗ hao.", "Khoản chi lớn nào nghĩ ra lúc đang bực thì để tuần sau."],
    "thien-phu+vu-khuc": ["Thế tiền bạc rất tốt, kiếm được và giữ được.", "Có đầu óc kinh doanh lẫn tính cẩn thận. Tài sản tăng theo năm. Dễ thành người lo tiền cho cả nhà.", "Nói rõ với gia đình mình lo được đến đâu."],
    "tham-lang+vu-khuc": ["Tiền đến muộn, nhưng đến nhiều.", "Trước đó có bao nhiêu hết bấy nhiêu. Về sau kinh doanh có lộc, có khi phát nhanh. Tham thêm một ván là chỗ dễ mất.", "Đặt sẵn mức lãi đủ để dừng."],
    "thien-tuong+vu-khuc": ["Tiền ổn định, làm ăn có người góp sức.", "Hợp tác tốt thì có lời đều. Cả nể trong tiền bạc là chỗ hao. Trung niên trở đi thoải mái.", "Cho mượn khoản nào thì coi như có thể không lấy lại được."],
    "that-sat+vu-khuc": ["Kiếm tiền giỏi nhưng dễ mất tình vì tiền.", "Đòi rõ, trả rõ, không nhân nhượng. Có tranh chấp với người từng làm chung. Tiền giữ được nhờ cứng rắn.", "Làm chung với người quen thì ghi giấy ngay ngày đầu."],
    "pha-quan+vu-khuc": ["Tiền vào mạnh ra mạnh, có lần về vạch đầu.", "Vốn dồn hết vào việc mới là nguyên nhân chính. Sau lần hụt lớn thì biết giữ hơn. Tài sản bền thường đến muộn.", "Không bao giờ bỏ quá nửa số tiền mình có vào một việc."],
    "thai-am+thai-duong": ["Tiền có mùa, năm nhiều năm ít.", "Có hai nguồn thu thì yên tâm hơn. Lúc vui tiêu thoáng, lúc lo lại siết chặt. Tính theo cả năm mới thấy đúng.", "Lập ngân sách theo năm, đừng theo tháng."],
    "cu-mon+thai-duong": ["Có tiếng rồi mới có tiền, tiền từ tài ăn nói.", "Vài năm đầu công nhiều lợi ít. Khi đã có người biết thì giá tăng nhanh. Hao vì sĩ diện lúc tranh hơn thua.", "Mấy năm đầu giữ chi phí thấp để chờ tên tuổi lớn lên."],
    "thai-duong+thien-luong": ["Đủ sống thoải mái, giàu thì phải chủ động.", "Hay làm giúp rồi ngại nhắc tiền. Uy tín cao nhưng chưa đổi thành thu nhập. Lúc khó luôn có người đỡ.", "Đặt giá cho công của mình và nói ra trước."],
    "thai-am+thien-co": ["Tiền vào nhờ khéo tính, hay xê dịch chỗ để.", "Biết để dành nhưng hay đổi kênh đầu tư. Nhạy với cơ hội nhỏ. Bớt lo lắng thì lời nhiều hơn.", "Mỗi quý chỉ xem lại đầu tư một lần."],
    "cu-mon+thien-co": ["Tự tay làm nên của, đừng tự phá vào lúc đang được.", "Tiền từ chuyên môn hiếm. Lúc khá lại muốn thử thứ khác. Giữ được cái đã ổn là đã hơn nhiều người.", "Mảng nào đang có lãi thì để yên ít nhất một năm."],
    "thien-co+thien-luong": ["Tiền vừa phải, đến từ trí óc và lời khuyên.", "Không tham nên ít mất lớn. Biết cách làm giàu nhưng ít khi bắt tay làm. Thu nhập ổn khi có nghề rõ.", "Tư vấn cho người khác thì thu tiền như một công việc thật."],
    "thai-am+thien-dong": ["Có số được nhờ, tiền tăng dần theo tuổi.", "Gia đình hoặc bạn đời đỡ được phần nào. Tiêu cho nhà cửa, người thương. Về sau có tài sản riêng.", "Dù có người lo, vẫn giữ một khoản đứng tên mình."],
    "cu-mon+thien-dong": ["Tiền hay vướng hiểu lầm, đi chậm thì giữ được.", "Có khoản cho mượn khó đòi, có khoản chia không rõ. Ngại nói chuyện tiền nên thiệt.", "Nhắc chuyện tiền sớm, càng để lâu càng khó mở lời."],
    "thien-dong+thien-luong": ["Đủ dùng, ít sóng gió, khó giàu lớn.", "Bằng lòng với mức vừa phải. Lúc kẹt có người giúp. Tiền rỗi hay nằm yên.", "Tìm hiểu một kênh để tiền rỗi sinh lời, loại ít rủi ro."]
};

exports.LOVE = {
    "tu-vi": ["Cần người mình nể, và cần được nể lại.", "Dễ gặp người có năng lực, cá tính mạnh. Chuyện nhỏ thành to khi ai cũng muốn có tiếng nói cuối.", "Chia rõ việc nào ai quyết, cãi nhau sẽ bớt hẳn."],
    "liem-trinh": ["Yêu đậm, ghen nhiều, hay thử lòng người kia.", "Người bạn đời thẳng và nóng. Giận nhau thì lạnh lâu, ai cũng chờ người kia mở lời.", "Muốn biết điều gì thì hỏi thẳng, đừng thử."],
    "thien-dong": ["Dễ thương nhau, dễ tha thứ, ít ai lo việc lớn.", "Người bạn đời hiền, vui tính, hơi trẻ con. Sống chung êm nhưng tiền bạc, giấy tờ hay để đó.", "Ngồi lại mỗi tháng một buổi bàn chuyện tiền và việc nhà."],
    "vu-khuc": ["Duyên muộn, thương bằng việc làm hơn lời nói.", "Người bạn đời giỏi giang, ít lãng mạn. Hai người gần nhau nhất khi cùng lo một việc.", "Người kia không nói thương thì nhìn xem họ đã làm gì cho mình."],
    "thai-duong": ["Thương hết lòng, buồn nhất khi không được để ý.", "Người bạn đời sôi nổi, rộng rãi, bận việc ngoài. Nhà vui nhưng ít thời gian riêng.", "Giữ một buổi mỗi tuần chỉ có hai người."],
    "thien-co": ["Cần người nói chuyện được, hợp về đầu óc.", "Người bạn đời lanh, trẻ tính hoặc nhỏ tuổi hơn. Hay suy đoán rồi giận chuyện người kia không biết.", "Nghĩ gì về người kia thì hỏi lại trước khi kết luận."],
    "thien-phu": ["Hôn nhân chắc chắn, chọn người để sống lâu.", "Người bạn đời đảm, biết lo, giữ tiền tốt. Yên ổn đến mức có lúc nhạt.", "Thỉnh thoảng làm một việc khác thường ngày cùng nhau."],
    "thai-am": ["Yêu sâu, dễ tủi, cần được quan tâm từng việc nhỏ.", "Người bạn đời dịu dàng, tinh ý. Cả hai giận đều im, nên chuyện nhỏ để thành lớn.", "Đặt luật: buồn thì nói trong ngày."],
    "tham-lang": ["Nhiều người để ý, khó yên khi còn trẻ.", "Người bạn đời có duyên, thích vui. Vài mối trước khi cưới là thường. Cưới muộn thì bền hơn.", "Giữ khoảng cách rõ với người khác phái khi đã có đôi."],
    "cu-mon": ["Thương nhau thật nhưng hay cãi vì lời nói.", "Người bạn đời thẳng, nói nhiều, để ý từng chữ. Cãi xong vẫn sống với nhau, chỉ là mệt.", "Lúc cãi, chỉ nói chuyện đang xảy ra, đừng lôi chuyện cũ."],
    "thien-tuong": ["Hôn nhân đứng đắn, có trách nhiệm với hai bên.", "Người bạn đời chỉn chu, dễ nhìn, thường quen qua bạn bè hoặc chỗ làm. Hai bên gia đình dễ xen vào.", "Chuyện hai vợ chồng thì hai người quyết trước, rồi mới hỏi nhà."],
    "thien-luong": ["Hợp người chín chắn, hơn tuổi hoặc từng trải.", "Người bạn đời biết lo và hay dạy bảo. Có lúc thấy như sống với anh, chị hơn là người yêu.", "Khi người kia than thở, hỏi họ cần nghe hay cần khuyên."],
    "that-sat": ["Gặp là quyết, yêu mạnh, va cũng mạnh.", "Người bạn đời độc lập, nóng. Ở sát nhau cả ngày thì xung khắc, mỗi người có việc riêng thì hợp.", "Để cho nhau khoảng riêng, không coi đó là lạnh nhạt."],
    "pha-quan": ["Tình cảm có lần gãy rồi mới gặp người hợp.", "Người bạn đời khác thường, khó đoán. Lúc đầu cuốn hút, sống chung mới thấy lệch.", "Quen đủ lâu, qua một lần khó khăn cùng nhau rồi hãy cưới."],
    "thien-phu+tu-vi": ["Vợ chồng có của, có vị thế, phải bớt áp đặt.", "Người bạn đời giỏi và có chính kiến. Nhà cửa đàng hoàng. Tình cảm dễ thành chuyện trách nhiệm.", "Hỏi thăm người kia trước khi hỏi việc đã xong chưa."],
    "tham-lang+tu-vi": ["Đường tình nhiều màu, dễ bị chọn vì vẻ ngoài.", "Người bạn đời có sức hút, thích được chiều. Người ngoài hay xen vào.", "Nhìn cách họ cư xử lúc không vui, đừng chỉ nhìn lúc đẹp."],
    "thien-tuong+tu-vi": ["Hai người đều có tự trọng, thương mà ít chịu xin lỗi.", "Người bạn đời tử tế, có uy. Giận nhau vì thái độ nhiều hơn vì việc.", "Ai xin lỗi trước không thua, thử làm người trước một lần."],
    "that-sat+tu-vi": ["Yêu người mạnh, nhà có hai người chỉ huy.", "Người bạn đời quyết đoán, giỏi việc ngoài. Hợp nhau lúc khó, va nhau lúc nhàn.", "Có việc chung để làm cùng thì bớt cãi."],
    "pha-quan+tu-vi": ["Hôn nhân phải làm mới liên tục mới bền.", "Người bạn đời cá tính, không thích khuôn nếp. Có lúc muốn bỏ hết. Vượt qua được thì rất gắn.", "Khi muốn chia tay, chờ qua ba tháng rồi hãy quyết."],
    "liem-trinh+thien-phu": ["Tình cảm kín, lâu bền, ít nói lời hay.", "Người bạn đời nghiêm, đáng tin, lo cho nhà. Bề ngoài lạnh, có việc mới thấy thương.", "Mỗi tuần nói ra một điều mình biết ơn ở người kia."],
    "liem-trinh+tham-lang": ["Dễ say, dễ lầm, chọn người phải rất kỹ.", "Người bạn đời hấp dẫn nhưng phức tạp. Ghen và nghi là chỗ hao sức nhất.", "Hỏi ý bạn thân về người đó, vì lúc yêu mình khó thấy rõ."],
    "liem-trinh+thien-tuong": ["Nghiêm túc, giữ lời, giận thì lạnh lâu.", "Người bạn đời có trách nhiệm, sống theo khuôn. Ít vỡ, nhưng dễ sống chung mà xa nhau.", "Đừng để im lặng quá hai ngày."],
    "liem-trinh+that-sat": ["Hai người đều cứng, thương nhau mà khó ở gần.", "Người bạn đời gan, nóng, chịu khó. Lúc hoạn nạn rất đáng tin. Ngày thường hay hơn thua.", "Chọn trước chuyện nào không bao giờ lôi ra lúc cãi."],
    "liem-trinh+pha-quan": ["Duyên có hợp có tan, cưới muộn thì tốt.", "Người bạn đời khác mình nhiều. Có thể xa nhau một thời gian rồi quay lại.", "Bớt nói câu chia tay lúc giận."],
    "thien-phu+vu-khuc": ["Vợ chồng hợp làm ăn, giàu vật chất hơn lãng mạn.", "Người bạn đời giỏi tiền bạc, rạch ròi. Ít cãi nhau vì tiền, hay thiếu lời ngọt.", "Kỷ niệm và sinh nhật nên nhớ, với người kia nó quan trọng hơn mình nghĩ."],
    "tham-lang+vu-khuc": ["Mối đầu khó thành, cưới muộn thì yên hơn.", "Người bạn đời thực tế, có tham vọng. Tiền là chuyện hai người bàn nhiều nhất.", "Nói rõ mong muốn về tiền trước khi cưới."],
    "thien-tuong+vu-khuc": ["Lấy được người đứng đắn, giúp nhau thật.", "Người bạn đời chỉn chu, biết lo. Hôn nhân yên, có người hai bên giúp. Hay nhịn quá nên không ai biết mình buồn.", "Nói ra lúc còn hơi khó chịu, đừng đợi đến lúc ấm ức."],
    "that-sat+vu-khuc": ["Dễ mâu thuẫn vì tiền và vì lời nói cứng.", "Người bạn đời mạnh mẽ, độc lập. Tiền chung không rõ là cãi. Rõ ràng thì sống được lâu.", "Tách ba khoản: của anh, của em, của chung."],
    "pha-quan+vu-khuc": ["Tình cảm lên xuống theo tiền bạc và công việc.", "Người bạn đời thích thay đổi, tiêu mạnh. Có lần căng đến mức muốn dừng. Cưới muộn đỡ hơn cưới sớm.", "Đang thiếu tiền thì đừng quyết chuyện tình cảm."],
    "thai-am+thai-duong": ["Lúc rất gần lúc rất xa, cần kiên nhẫn.", "Người bạn đời có hai mặt, ngoài vui trong lặng. Lệch giờ giấc hoặc hay xa nhau.", "Báo cho người kia biết hôm nay mình cần yên hay cần nói chuyện."],
    "cu-mon+thai-duong": ["To tiếng rồi thôi, thương nhau không giấu.", "Người bạn đời nói nhiều, tốt bụng. Có thể quen người ở xa hoặc khác văn hóa. Người ngoài tưởng hay cãi nhưng nhà vẫn yên.", "Đừng cãi nhau trước mặt người khác."],
    "thai-duong+thien-luong": ["Gặp người tử tế, hay lo cho mình như người lớn.", "Người bạn đời ngay thẳng, có tiếng tốt. Bận lo việc người khác nên nhà có lúc bị bỏ sau.", "Nói thẳng khi thấy mình bị xếp sau người ngoài."],
    "thai-am+thien-co": ["Tinh tế với nhau, cũng dễ làm nhau tổn thương ngầm.", "Người bạn đời thông minh, dịu, hay nghĩ. Hai người đoán ý nhau nhiều hơn nói.", "Thay câu bóng gió bằng một câu nhờ rõ ràng."],
    "cu-mon+thien-co": ["Cần người đủ lý lẽ, và hay cãi lý với họ.", "Người bạn đời sắc sảo, không dễ chịu thua. Chuyện nhỏ cũng phân đúng sai.", "Tự hỏi mình muốn đúng hay muốn hai người yên."],
    "thien-co+thien-luong": ["Gặp người hiểu biết, sống như bạn và như thầy.", "Người bạn đời hiền, từng trải, cho lời khuyên tốt. Ít sóng gió, có lúc thiếu lửa.", "Cùng học hoặc cùng chơi một thứ mới."],
    "thai-am+thien-dong": ["Tình cảm êm, chiều nhau, hay giận dỗi.", "Người bạn đời đẹp nết, lãng mạn. Thương thì rất ngọt, tủi thì khóc. Việc cứng rắn thì né.", "Chọn một người đứng ra khi có việc khó."],
    "cu-mon+thien-dong": ["Giận nhau vì chuyện nhỏ, để lâu thành xa.", "Người bạn đời ngoài dễ, trong hay nghĩ. Không nói ra là chỗ hỏng.", "Khi người kia bảo không sao mà mặt buồn, hỏi thêm một lần."],
    "thien-dong+thien-luong": ["Gặp người tốt tính, hôn nhân bền và nhẹ.", "Người bạn đời hiền, chăm lo, thường hơn tuổi hoặc chín hơn. Ít cãi, dễ thành quen quá mà bỏ quên nhau.", "Đừng coi sự yên ổn là điều đương nhiên."]
};

// Kết cục chung của từng mặt, theo sức mạnh của cung. Ba biến thể để hai lá số gần nhau không ra cùng một câu.
exports.OUTCOME = {
    career: { good: ["Nhìn cả đời thì đường công việc thuận, có người đỡ lúc cần.", "Nghề nghiệp là chỗ dựa tốt, làm lâu sẽ có vị trí.", "Công việc đi lên khá đều, ít khi mất việc lâu."], mixed: ["Sự nghiệp có đoạn lên đoạn đứng, giữ được nghề thì trung niên vững.", "Có thành công nhưng phải trả bằng công sức nhiều hơn người khác tưởng.", "Lúc thuận lúc nghẽn, phần lớn do chọn đúng hay sai chỗ làm."], hard: ["Hay phải làm lại từ đầu, công sức chưa được trả đúng.", "Đường công việc nhiều chỗ nghẽn, thành muộn hơn bạn cùng lứa.", "Hay gặp người cản hoặc việc đổi giữa chừng, phải bền mới tới."] },
    money: { good: ["Nền tiền bạc tốt, về sau có của để dành rõ.", "Tiền có đường vào và có chỗ ở lại.", "Ít khi lâm cảnh túng, lúc cần thường xoay được."], mixed: ["Có năm dư có năm hụt, cộng lại thì đủ và hơn một chút.", "Tiền không thiếu nhưng không tự dư, phải chủ động giữ.", "Vào khá, ra cũng khá, cuối cùng hơn nhau ở kỷ luật."], hard: ["Chỗ khó nhất là giữ tiền, kiếm thêm chưa giải quyết được.", "Hay có khoản chi bất ngờ kéo tụt phần đã để dành.", "Tiền dễ mất vì tin người hoặc quyết nhanh."] },
    love: { good: ["Đường hôn nhân thuận, gặp được người hợp và giúp được nhau.", "Lập gia đình xong thường khá lên.", "Có va chạm cũng qua, tình nghĩa bền."], mixed: ["Hôn nhân ở mức bình thường, tốt lên hay xấu đi do cách hai người nói chuyện.", "Có quãng rất hợp, có quãng phải nhịn nhau.", "Duyên không thiếu, cái khó là giữ đều."], hard: ["Mối đầu khó thành, về sau chọn người chính xác hơn.", "Dễ gặp người không hợp trước, phải qua một lần buồn.", "Tình cảm hay lệch nhịp hoặc xa cách, không nên cưới vội."] }
};

// Đặt hai cung cạnh nhau để ra kết luận mà đọc riêng từng cung không thấy. Khóa: tông cung thứ nhất + tông cung thứ hai.
exports.CROSS = {
    careerMoney: {
        "good+good": "Làm tốt nghề chính là đủ giàu, không cần tìm thêm việc tay trái.", "good+mixed": "Vị trí thường lên trước thu nhập một nhịp, phải tự đề nghị thì lương mới theo kịp.", "good+hard": "Có chức, có tiếng nhưng tiền không tương xứng, vì giỏi làm mà yếu đòi quyền lợi.",
        "mixed+good": "Tiền kiếm được nhiều hơn mức người ngoài nhìn vào chức danh mà đoán.", "mixed+mixed": "Công việc yên thì tiền yên, đổi việc là thu nhập xáo trộn theo.", "mixed+hard": "Làm đều nhưng tiền không ở lại, chỗ cần sửa là cách tiêu hơn là chỗ làm.",
        "hard+good": "Tiền đến từ kinh doanh, tay nghề riêng hoặc việc ngoài giờ nhiều hơn từ chức vụ.", "hard+mixed": "Nên có một nguồn thu không phụ thuộc vào sếp hay công ty.", "hard+hard": "Hai mặt công việc và tiền kéo nhau xuống cùng lúc, nên khoản dự phòng rất quan trọng."
    },
    moneyHome: {
        "good+good": "Tiền thành nhà đất được, về già có tài sản để lại.", "good+mixed": "Mua nhà được, chỉ tốn thêm vì sửa sang hoặc đổi chỗ.", "good+hard": "Kiếm được nhưng nhà đất hay vướng giấy tờ, tranh chấp, mua xong mới thấy lỗi.",
        "mixed+good": "Tiền mặt không nhiều nhưng nhà đất giữ được giá, có tiền thì nên nghĩ tới nơi ở trước.", "mixed+mixed": "Có nhà bằng tích lũy từ từ, khoảng trung niên mới yên chỗ.", "mixed+hard": "Hay chuyển chỗ hoặc nhà cửa hư hỏng, tiền để dành hao vào đó.",
        "hard+good": "Tiền mặt khó giữ, gửi vào nhà đất thì lại giữ được.", "hard+mixed": "Mua nhà sớm quá sức sẽ thành gánh nặng, nên chờ thu nhập đều.", "hard+hard": "Tiền và nhà đều khó yên, tránh vay lớn để mua."
    },
    selfTravel: {
        "good+good": "Ở đâu cũng sống được, đi xa còn khá hơn.", "good+mixed": "Ở nhà hay đi xa đều được, quan trọng là làm đúng việc.", "good+hard": "Ở chỗ quen thì mạnh, ra nơi lạ dễ bị bắt nạt hoặc hụt việc.",
        "mixed+good": "Rời nơi quen thì khá lên rõ, quý nhân thường là người ở ngoài gia đình.", "mixed+mixed": "Môi trường ảnh hưởng nhiều, vào nhóm tốt thì tốt theo.", "mixed+hard": "Đi xa lập nghiệp vất vả, nên có người quen ở đó trước khi đi.",
        "hard+good": "Khổ lúc ở gần nhà, đổi môi trường là đổi được vận.", "hard+mixed": "Tuổi trẻ thiếu người dẫn, gặp được một người tốt thì khác hẳn.", "hard+hard": "Phải tự lo gần như mọi thứ, bù lại sức chịu đựng hơn người."
    },
    loveSelf: {
        "good+good": "Bản thân ổn và người bạn đời cũng tốt, nhà là chỗ nghỉ thật sự.", "good+mixed": "Người bạn đời giúp mình điềm hơn, nhiều việc nhờ họ mà thành.", "good+hard": "Người kia là chỗ tựa, có họ thì bớt khổ hẳn.",
        "mixed+good": "Giỏi việc ngoài, về nhà lại vụng, hay để người kia chờ.", "mixed+mixed": "Tâm trạng của mình hôm đó quyết định nửa không khí trong nhà.", "mixed+hard": "Lúc áp lực hay trút lên người thân nhất.",
        "hard+good": "Việc gì cũng làm được, riêng chuyện tình cảm thì chậm và hay chọn sai.", "hard+mixed": "Hay yêu người cần mình cứu, rồi mệt.", "hard+hard": "Phải thương được mình trước, nếu không sẽ chọn người chỉ vì sợ một mình."
    },
    healthMind: {
        "good+good": "Người khỏe và đầu óc yên, dễ sống thọ.", "good+mixed": "Thân khỏe hơn tâm, mệt thường do nghĩ.", "good+hard": "Khám không ra bệnh nhưng vẫn mệt, gốc là lo buồn kéo dài.",
        "mixed+good": "Sức vừa phải, nhờ tính thoải mái nên hồi phục nhanh.", "mixed+mixed": "Nếp sinh hoạt đều thì khỏe, lệch vài tuần là thấy ngay.", "mixed+hard": "Căng thẳng là thứ làm yếu người trước tiên, giấc ngủ báo hiệu sớm nhất.",
        "hard+good": "Sức khỏe hay trục trặc nhưng tinh thần tốt nên vượt qua được.", "hard+mixed": "Hay cố rồi mới nghỉ, đau rồi mới chịu dừng.", "hard+hard": "Thân và tâm cùng dễ mệt, không nên sống kiểu dồn sức rồi nghỉ bù."
    }
};

// [kết luận, giải thích, rút ra cho mình], khóa: tông Phụ Mẫu + tông Nô Bộc.
exports.FAMILY = {
    "good+good": ["Trong nhà có người đỡ, ra ngoài có bạn tốt.", "Cha mẹ giúp được và bạn bè cũng thật lòng. Khó khăn lớn hiếm khi phải chịu một mình.", "Quan hệ tốt cũng cần chăm, chủ động hỏi thăm trước khi cần nhờ."],
    "good+mixed": ["Nhà là chỗ dựa chắc hơn bạn bè.", "Cha mẹ thương và lo cho. Bạn bè thì đông nhưng lúc khó chỉ còn vài người.", "Đếm xem ai đã có mặt lúc mình khó, giữ kỹ những người đó."],
    "good+hard": ["Tin gia đình thì đúng, tin bạn thì phải chọn.", "Cha mẹ là nơi quay về được. Bạn bè, cộng sự lại hay làm hao tiền hoặc nói sau lưng.", "Chuyện tiền và chuyện riêng, kể với người nhà trước."],
    "mixed+good": ["Bạn bè hiểu mình hơn người nhà.", "Với cha mẹ thương nhưng khác ý, nói vài câu là lệch. Bù lại có bạn thân như ruột thịt.", "Với cha mẹ, kể việc đã làm xong thay vì xin ý kiến."],
    "mixed+mixed": ["Tình cảm với ai cũng ở mức vừa, gần hay xa do mình.", "Cha mẹ lo theo cách của họ, bạn bè đến rồi đi theo từng quãng đời. Ít người ghét, cũng ít người thật thân.", "Chọn hai, ba người và dành thời gian đều cho họ."],
    "mixed+hard": ["Phải cẩn thận nhất với bạn bè và người làm chung.", "Gia đình không giúp nhiều nhưng không hại. Người ngoài thì có lần làm mình thiệt.", "Làm chung thì có giấy, thân đến mấy cũng vậy."],
    "hard+good": ["Ít nhờ được cha mẹ, nhưng bạn bè là gia đình thứ hai.", "Sớm phải tự lo hoặc sống xa nhà. Quý nhân của đời mình là người ngoài.", "Không cần chờ cha mẹ hiểu mới sống theo ý mình."],
    "hard+mixed": ["Tự lập sớm, quan hệ với cha mẹ có khoảng cách.", "Có điều muốn nói với nhau mà khó mở lời. Bạn bè đỡ được phần nào.", "Có những việc cha mẹ không cho được vì chính họ cũng thiếu."],
    "hard+hard": ["Đường tình thân vất vả, phần lớn phải tự đứng.", "Cha mẹ khó giúp, bạn bè lại không bền. Vì vậy thường mạnh hơn và cũng khó tin người hơn.", "Tin lại từng chút một, bắt đầu bằng việc nhỏ."]
};

// Nói thêm về anh chị em.
exports.SIBLING = { good: "Anh chị em hòa thuận, có việc là giúp.", mixed: "Anh chị em mỗi người một nếp, có việc lớn mới ngồi lại.", hard: "Anh chị em dễ lệch ý, nhất là khi động đến tiền hoặc tài sản chung." };

exports.HEALTH_HEAD = { good: ["Sức khỏe là vốn tốt, ốm đau thường mau qua.", "Thể chất khá, ít lo bệnh nặng.", "Cơ thể bền, hồi phục nhanh."], mixed: ["Sức khỏe trung bình, lên xuống theo nếp sống.", "Không yếu, nhưng không chịu được kiểu sống thất thường.", "Khỏe khi đều đặn, mệt khi dồn việc."], hard: ["Sức khỏe là chỗ phải để ý hơn người khác.", "Cơ thể hay báo mệt trước khi mình chịu nghỉ.", "Dễ đau vặt hoặc va chạm, cần sống chậm lại một chút."] };
exports.HEALTH_TIP = { good: "Đang khỏe là lúc dễ chủ quan nhất. Giữ được giờ ngủ là giữ được phần lớn.", mixed: "Để ý lần gần nhất mình ốm: mấy tuần trước đó đã ngủ và ăn thế nào?", hard: "Xếp lịch nghỉ trước như xếp lịch làm, đừng đợi mệt mới nghỉ." };

// Khi cung không có chính tinh.
exports.EMPTY_NOTE = {
    self: "Nét này không lộ ngay từ đầu. Tính tình đổi khá nhiều theo nơi ở và người ở gần.", career: "Hướng nghề không rõ từ đầu, phải thử vài chỗ mới thấy.", money: "Tiền ít khi đến từ một nguồn cố định.", love: "Duyên đến chậm, hình mẫu người mình hợp cũng thay đổi theo tuổi."
};
exports.RESERVE = ["Người khác tả mình rất khác nhau, tùy họ gặp mình ở đâu.", "Vào chỗ mới hòa nhập nhanh nhưng ít ai biết mình thật sự nghĩ gì."];

// Nửa sau cuộc đời (cung an Thân) và mức hợp giữa mình với hoàn cảnh (Mệnh, Cục).
exports.SECOND_HALF = {
    "Mệnh": ["Trẻ thế nào, già vẫn thế, tính khó đổi.", "Mọi chuyện trong đời phần lớn do mình tự quyết. Ít đổ lỗi cho ai được, và cũng ít ai kéo mình xuống được."],
    "Phúc Đức": ["Càng về sau càng cần yên, bớt cần hơn thua.", "Sau ba mươi lăm tuổi, chuyện gia đình, họ hàng và tinh thần nặng hơn danh lợi. Lòng yên thì việc khác tự thuận."],
    "Quan Lộc": ["Nửa sau cuộc đời xoay quanh công việc.", "Có việc hợp thì mọi thứ khác ổn theo, mất việc hợp thì thấy mất cả phương hướng. Dễ bỏ quên người nhà vì bận."],
    "Thiên Di": ["Nửa sau cuộc đời ở ngoài nhiều hơn ở nhà.", "Hay đi, hay đổi chỗ, hoặc làm việc với người ở xa. Nơi mình chọn để sống ảnh hưởng rất lớn đến hậu vận."],
    "Tài Bạch": ["Càng về sau càng nặng chuyện tiền.", "Sau ba mươi lăm tuổi, các quyết định lớn đều dính tới tiền. Có tiền thì yên tâm, thiếu tiền thì mọi quan hệ đều căng."],
    "Phu Thê": ["Lấy ai sẽ quyết định nửa sau cuộc đời.", "Hôn nhân tốt thì mọi việc lên theo, hôn nhân tệ thì giỏi mấy cũng mệt. Đây là lựa chọn nên kỹ nhất đời."]
};
exports.FIT = {
    "same": "Sống khá thuận với hoàn cảnh, ít cảm giác lạc chỗ.", "source-generates-target": "Hay cho đi nhiều hơn nhận lại, công lao người khác biết muộn.", "target-generates-source": "Có số được nâng đỡ, lúc bí thường xuất hiện người hoặc dịp giúp.",
    "source-controls-target": "Phải tự tay xoay chuyển hoàn cảnh, mệt nhưng làm chủ được.", "target-controls-source": "Tuổi trẻ bị hoàn cảnh ép nhiều, càng lớn càng dễ thở.", "neutral": "Hoàn cảnh không giúp cũng không cản, được bao nhiêu là do mình."
};

// Chỗ dựa lớn nhất và chỗ hao sức nhất trong đời.
exports.ANCHOR = {
    "Mệnh": ["Chỗ dựa lớn nhất là chính mình. Có năng lực thật, đặt vào đâu cũng xoay xở được.", "Chỗ hao sức nhất là chính tính mình. Nhiều việc hỏng do nóng, do lo hoặc do nghĩ quá, chứ hoàn cảnh không đến nỗi."],
    "Phụ Mẫu": ["Chỗ dựa lớn nhất là cha mẹ và người trên. Nghe họ một chút thì đỡ đi đường vòng.", "Chỗ hao sức nhất là chuyện với cha mẹ hoặc cấp trên. Khác ý lâu ngày, nói ra thì cãi mà im thì nặng lòng."],
    "Phúc Đức": ["Chỗ dựa lớn nhất là phúc nhà và tinh thần vững. Nhiều lần tưởng hỏng lại qua được.", "Chỗ hao sức nhất là trong đầu. Lo trước quá nhiều, chuyện chưa xảy ra đã mệt."],
    "Điền Trạch": ["Chỗ dựa lớn nhất là nhà cửa, tài sản. Có chỗ ở yên là làm gì cũng tự tin.", "Chỗ hao sức nhất là nhà đất. Hay vướng giấy tờ, sửa chữa hoặc tranh chấp, mua bán phải thật kỹ."],
    "Quan Lộc": ["Chỗ dựa lớn nhất là nghề nghiệp. Gặp chuyện gì, còn việc là còn đứng được.", "Chỗ hao sức nhất là công việc. Bỏ công nhiều mà kết quả đến chậm, hay phải làm lại."],
    "Nô Bộc": ["Chỗ dựa lớn nhất là bạn bè, cộng sự. Việc lớn trong đời thường nhờ người quen mà thành.", "Chỗ hao sức nhất là bạn bè và người dưới. Tin nhanh, giúp nhiều, nhận lại ít."],
    "Thiên Di": ["Chỗ dựa lớn nhất nằm ở bên ngoài. Đi xa, gặp người mới thì vận mở ra.", "Chỗ hao sức nhất là lúc ra ngoài. Nơi lạ hay gặp trở ngại, đi xa phải chuẩn bị kỹ."],
    "Tật Ách": ["Chỗ dựa lớn nhất là sức khỏe và khả năng qua nạn. Ngã rồi dậy nhanh hơn người khác.", "Chỗ hao sức nhất là sức khỏe. Làm được nhiều hay ít phụ thuộc vào việc có biết nghỉ không."],
    "Tài Bạch": ["Chỗ dựa lớn nhất là khả năng kiếm tiền. Ở đâu cũng tìm ra cách sống được.", "Chỗ hao sức nhất là tiền. Vào được mà không ở lại, hay có khoản mất bất ngờ."],
    "Tử Tức": ["Chỗ dựa lớn nhất là con cái và những gì tự tay gây dựng. Về già được nhờ.", "Chỗ hao sức nhất là chuyện con cái hoặc việc gây dựng dài hơi. Chờ lâu, lo nhiều."],
    "Phu Thê": ["Chỗ dựa lớn nhất là người bạn đời. Có đôi rồi mọi thứ vững hơn.", "Chỗ hao sức nhất là tình cảm. Chọn người chưa hợp hoặc giữ một mối đã mệt quá lâu."],
    "Huynh Đệ": ["Chỗ dựa lớn nhất là anh chị em và người cùng lứa. Hợp sức thì việc gì cũng nhẹ.", "Chỗ hao sức nhất là chuyện anh chị em. Dễ so bì hoặc phải gánh phần của người khác."]
};

// Khi khiếu và kết quả trái nhau thì nói rõ, để hai câu đứng cạnh nhau không mâu thuẫn.
exports.BRIDGE = {
    career: { talented: "Năng lực thì có, chỗ thiếu là thời và người đỡ.", lifted: "Tính vốn dễ gặp trắc trở, nhưng có người đỡ nên kết quả khá hơn." },
    money: { talented: "Khiếu tiền bạc thì tốt, nhưng có nhiều thứ phá nên kết quả kém hơn khiếu.", lifted: "Tính tiêu tiền là vậy, nhưng nguồn vào mạnh nên thực tế khá hơn." },
    love: { talented: "Người gặp được thường tốt, cái khó nằm ở thời điểm và hoàn cảnh.", lifted: "Có sóng gió vì tính hai người, nhưng tình nghĩa đủ để qua được." }
};
exports.TALENTED = {
    career: ["tu-vi", "thien-phu", "thien-tuong", "thien-luong", "vu-khuc", "thien-phu+tu-vi", "tham-lang+tu-vi", "that-sat+tu-vi", "thien-phu+vu-khuc", "thien-tuong+vu-khuc", "liem-trinh+thien-phu", "thai-duong+thien-luong"],
    money: ["vu-khuc", "thien-phu", "thai-am", "tu-vi", "thien-tuong", "thien-phu+tu-vi", "thien-phu+vu-khuc", "thien-tuong+vu-khuc", "liem-trinh+thien-phu", "liem-trinh+thien-tuong", "thien-tuong+tu-vi", "thai-am+thien-dong"],
    love: ["thien-phu", "thien-tuong", "thien-luong", "thien-dong", "thien-dong+thien-luong", "thien-tuong+vu-khuc", "thai-duong+thien-luong", "thien-co+thien-luong", "liem-trinh+thien-phu", "thien-phu+tu-vi", "thien-phu+vu-khuc"]
};
exports.ROUGH = {
    career: ["pha-quan", "liem-trinh+tham-lang", "liem-trinh+pha-quan", "liem-trinh+that-sat", "pha-quan+vu-khuc", "tham-lang+vu-khuc", "cu-mon+thien-dong"],
    money: ["pha-quan", "that-sat", "thien-dong", "tham-lang", "thien-co", "pha-quan+vu-khuc", "liem-trinh+tham-lang", "liem-trinh+pha-quan", "pha-quan+tu-vi", "cu-mon+thien-dong"],
    love: ["pha-quan", "that-sat", "cu-mon", "tham-lang", "liem-trinh", "liem-trinh+tham-lang", "liem-trinh+that-sat", "liem-trinh+pha-quan", "that-sat+vu-khuc", "pha-quan+vu-khuc", "tham-lang+vu-khuc", "pha-quan+tu-vi", "cu-mon+thien-dong", "cu-mon+thien-co"]
};

// Lý do cụ thể khiến một năm tốt hoặc xấu, theo từng mặt.
exports.CAUSE = {
    "Quan Lộc": { "Hóa Lộc": "được tăng lương hoặc có lời mời tốt", "Lộc Tồn": "việc ổn và thu nhập chắc", "Hóa Quyền": "được giao quyền hoặc lên vị trí", "Hóa Khoa": "được ghi nhận, thi cử và xét duyệt thuận", "Thiên Mã": "đổi chỗ làm hoặc hay đi công tác", "Hóa Kỵ": "dễ bị hiểu lầm, giấy tờ sai sót, việc phải làm lại", "Kình Dương": "dễ va với cấp trên hoặc đối thủ", "Đà La": "việc kéo dài, chờ mãi chưa chốt", other: "áp lực nhiều, dễ nản" },
    "Tài Bạch": { "Hóa Lộc": "có thêm nguồn thu", "Lộc Tồn": "tiền vào đều và để dành được", "Hóa Quyền": "tự quyết được chuyện tiền, làm ăn có đà", "Hóa Khoa": "có người giúp vốn hoặc được trả đúng công", "Thiên Mã": "tiền đến từ chỗ xa hoặc việc đi lại", "Hóa Kỵ": "tiền dễ kẹt, nợ khó đòi, giấy tờ sai", "Kình Dương": "dễ mất tiền vì quyết vội hoặc tranh chấp", "Đà La": "khoản thu bị kéo dài, tiền về chậm", other: "có khoản chi ngoài dự tính" },
    "Phu Thê": { "Hóa Lộc": "hai người dễ chiều nhau, có người tốt để ý", "Lộc Tồn": "yên ấm, hợp tính chuyện lâu dài", "Hóa Quyền": "dám quyết chuyện lớn cùng nhau", "Hóa Khoa": "nói chuyện dễ hiểu nhau, có người tốt giới thiệu", "Thiên Mã": "hay xa nhau vì công việc", "Hóa Kỵ": "dễ hiểu lầm và nghi nhau", "Kình Dương": "dễ cãi to vì lời nói nóng", "Đà La": "giận ngầm kéo dài", other: "có chuyện buồn hoặc phải lo cho nhau" },
    "Tật Ách": { "Hóa Lộc": "người khỏe, ăn ngủ tốt", "Lộc Tồn": "sức bền, ít ốm", "Hóa Quyền": "có sức làm việc", "Hóa Khoa": "có bệnh cũng gặp đúng thầy", "Thiên Mã": "đi lại nhiều nên mau mệt", "Hóa Kỵ": "bệnh cũ dễ quay lại, hay mất ngủ", "Kình Dương": "dễ va chạm, đứt tay, té xe", "Đà La": "đau nhức dai dẳng", other: "dễ xuống sức vì lo buồn" },
    "Điền Trạch": { "Hóa Lộc": "mua bán có lời", "Lộc Tồn": "giữ được nhà, được đất", "Hóa Quyền": "tự quyết được việc nhà đất", "Hóa Khoa": "giấy tờ thuận", "Thiên Mã": "dễ chuyển chỗ ở", "Hóa Kỵ": "giấy tờ dễ vướng", "Kình Dương": "dễ tranh chấp", "Đà La": "thủ tục kéo dài", other: "nhà có việc phải sửa hoặc phải lo" }
};

// Lời khuyên mềm cho năm đang xem, theo mặt kém nhất và mặt tốt nhất của năm.
exports.YEAR_TIP = {
    "Quan Lộc": ["Có dịp tốt về công việc thì mạnh dạn nhận.", "Việc ở chỗ làm nên xác nhận bằng tin nhắn hoặc email, và để cơn bực qua rồi hãy trả lời."],
    "Tài Bạch": ["Tiền vào khá thì cất phần để dành trước.", "Khoản chi lớn hoặc cho vay nên để qua vài ngày rồi quyết."],
    "Phu Thê": ["Hợp để nói chuyện tương lai với người mình thương.", "Lúc giận nên hẹn giờ nói chuyện lại, đừng im luôn."],
    "Tật Ách": ["Đang khỏe, hợp bắt đầu một thói quen vận động.", "Đi đường chậm lại, ngủ đủ, người mệt lâu thì đi khám."]
};
exports.YEAR_TIP_YOUNG = { "Quan Lộc": ["Đang có đà học, thử sức với việc khó hơn một chút.", "Học hành nên chia nhỏ mỗi ngày, có người lớn ngồi cùng."], "Tài Bạch": ["Hợp tập cho con biết để dành tiền quà.", "Đồ đạc nên dán tên, dễ rơi mất."], "Phu Thê": ["Khuyến khích con rủ bạn về nhà chơi.", "Con buồn chuyện bạn bè thì nên hỏi nhẹ và nghe hết."], "Tật Ách": ["Đang khỏe, hợp học bơi hoặc chơi một môn thể thao.", "Để ý giấc ngủ của con và lúc con chạy xe, leo trèo."] };
exports.YEAR_TIP_OLD = { "Quan Lộc": ["Có người hỏi ý kiến thì cứ góp, lời mình đang có trọng lượng.", "Việc chung nên để người trẻ làm, mình góp ý là đủ."], "Tài Bạch": ["Hợp thu xếp giấy tờ, tài sản cho rõ ràng.", "Người lạ hỏi chuyện tiền bạc thì gọi con cháu trước."], "Phu Thê": ["Hợp đi chơi xa cùng nhau hoặc cùng con cháu.", "Thấy buồn thì gọi cho con cháu, bạn cũ, đừng giữ một mình."], "Tật Ách": ["Đang khỏe, giữ nếp đi bộ mỗi ngày.", "Đi đứng cẩn thận, khám định kỳ đúng hẹn."] };

exports.PALACE_STATE = { good: ["thuận, nhờ được", "khá tốt", "là chỗ mạnh"], mixed: ["lúc được lúc không", "ở mức trung bình", "có thuận có nghẽn"], hard: ["nhiều trở ngại", "là chỗ yếu", "khó như ý lúc đầu"] };
exports.BLOCK = { both: "Hay phải làm lại lần hai mới thành.", early: "Trước ba mươi tuổi hay trắc trở, sau đỡ dần.", late: "Kết quả đến chậm, ngoài trung niên mới rõ." };

exports.DECADE_HEAD = {
    good: ["Mười năm thuận, làm việc lớn được.", "Quãng này có đà, công sức bỏ ra được trả lại.", "Mười năm có người đỡ, khó khăn cũng qua nhanh."],
    mixed: ["Mười năm có lên có xuống, hơn nhau ở chỗ chọn đúng năm.", "Quãng này được việc nhưng tốn sức.", "Mười năm vừa làm vừa sửa, không quá tốt cũng không quá xấu."],
    hard: ["Mười năm vất vả, giữ được nền là tốt.", "Quãng này nhiều việc ngoài ý muốn, phải đi chậm.", "Mười năm thử sức, qua được thì vững hơn hẳn."]
};
exports.DECADE_EMPTY = ["Quãng này chưa có hướng rõ, tốt xấu theo nơi ở và người đi cùng.", "Công việc và chỗ ở hay thay đổi, nên giữ mọi thứ ở mức vừa phải.", "Khó đoán trước, có người đáng tin bên cạnh thì đỡ nhiều."];
exports.SIDE_YEAR = { good: "Việc này dễ thành.", mixed: "Việc này được nhưng tốn công.", hard: "Việc này nên tính kỹ trước khi làm." };
exports.QUIET_MONTH = { good: ["Mọi việc yên ổn.", "Tháng bình yên, làm việc thuận.", "Không có gì đáng lo.", "Hợp tính việc dài hạn."], mixed: ["Tháng bình thường.", "Ít biến động.", "Công việc đều đều.", "Hợp thu xếp việc nhỏ.", "Không có việc lớn."], hard: ["Ít việc mới, còn việc tồn phải lo.", "Việc cũ dễ quay lại.", "Nên giữ mức cũ, chưa mở thêm việc.", "Giữ lời nói và tiền bạc cẩn thận."] };

// Khi nền của cung và kết quả trái chiều nhau, dùng để nối hai phần cho khỏi mâu thuẫn.
exports.TURN = { good: "Tuy vậy, ", mixed: "Tuy vậy, ", hard: "Bù lại, " };
exports.SIDE_LABEL = { good: "Mặt phải để ý: ", mixed: "Mặt phải để ý: ", hard: "Mặt được: " };
exports.SIDE_ONLY = { good: "Có người đỡ nên chuyện khó rồi cũng qua.", mixed: "", hard: "Cái tốt có sẵn nhưng hay bị cản, kết quả đến chậm." };
exports.SIBLING_TURN = { good: "Anh chị em hay cãi nhau nhưng có việc vẫn giúp.", hard: "Anh chị em thương nhau nhưng khó đỡ đần được nhiều." };
exports.CHILDREN = { good: "Về sau được nhờ con.", mixed: "", hard: "Chuyện con cái phải lo nhiều hơn người khác." };

// Quãng mười năm mà câu chung không hợp với mức thuận, khó. [câu ngắn, câu dài]
exports.DECADE_TURN = {
    "Tài Bạch": {
        mixed: ["Tập trung kiếm tiền và quản lý tài sản. Thu tăng mà chi cũng tăng.", "Giai đoạn này tập trung kiếm tiền và quản lý tài sản. Thu tăng mà chi cũng tăng."],
        hard: ["Lo chuyện tiền là chính. Tiền vào ra thất thường, dễ có khoản hụt.", "Giai đoạn này lo chuyện tiền là chính. Tiền vào ra thất thường, dễ có khoản hụt."]
    },
    "Tật Ách": {
        good: ["Sức khỏe là chuyện chính, nhìn chung ổn. Công việc nên bớt dần cho vừa sức.", "Giai đoạn này sức khỏe là chuyện chính, nhìn chung ổn. Công việc nên bớt dần cho vừa sức."]
    }
};

// Lời rút ra theo tuổi, khi lời dành cho người đang đi làm không còn hợp.
exports.TAKEAWAY_YOUNG = {
    career: "Cho thử nhiều môn, nhiều hoạt động, rồi để ý việc nào làm mà quên cả giờ.",
    money: "Tập giữ tiền tiêu vặt và ghi lại đã tiêu vào đâu.",
    love: "Tập nói ra khi buồn và nghe người khác nói hết câu.",
    health: "Giữ giờ ngủ cố định, thiếu ngủ vài hôm là yếu đi thấy rõ."
};
exports.TAKEAWAY_OLD = {
    career: "Nghề đã làm cả đời thì nên dạy lại cho con cháu, để lâu dễ mất.",
    money: "Giấy tờ nhà đất, sổ tiết kiệm để một chỗ và cho một người trong nhà biết.",
    love: "Nếu còn hai vợ chồng thì mỗi ngày ngồi nói chuyện với nhau một lúc."
};
exports.TAKEAWAY_BLOCKED = "Chỗ mới chắc chắn rồi hãy rời chỗ cũ.";
exports.LATER = {
    self: "Tuổi này tính nết còn đang hình thành, những nét dưới đây sẽ rõ dần khi lớn.",
    career: "Phần này nói về sau này, khi đã đi làm.",
    money: "Phần này nói về sau này, khi đã tự kiếm tiền.",
    love: "Phần này nói về sau này, khi đã trưởng thành."
};

// Năm mà việc chính rơi đúng vào mặt đang xét nhưng sao trong năm không nghiêng về tốt hay xấu.
exports.YEAR_FOCUS = {
    "Quan Lộc": ["công việc có thay đổi nhưng không lớn.", "Có việc mới hoặc vị trí mới thì xem kỹ rồi nhận."],
    "Tài Bạch": ["tiền vào ra nhiều hơn mọi năm, tính lại thì ngang nhau.", "Ghi lại khoản lớn để cuối năm khỏi thắc mắc."],
    "Phu Thê": ["tình cảm có việc phải bàn, tốt hay xấu do hai người.", "Người độc thân dễ gặp người mới, người đã cưới có việc chung phải quyết."],
    "Tật Ách": ["sức khỏe cần để ý hơn mọi năm, nhưng chưa thấy điều đáng lo.", "Ăn ngủ đúng giờ là đủ."]
};
exports.DECADE_TIP = {
    young: "Tuổi này việc chính là học và giữ sức khỏe.",
    old: "Giữ nếp sinh hoạt đều, việc nặng để con cháu làm.",
    good: "Việc lớn định làm từ lâu thì nên làm trong quãng này, năm hợp nhất còn lại là {year}.",
    mixed: "Chọn một, hai việc quan trọng nhất, năm hợp nhất còn lại là {year}.",
    hard: "Tránh vay lớn và đổi hướng đột ngột, giữ sức cho quãng sau.",
    better: "Việc lớn mới thì để sau {age} tuổi, quãng đó thuận hơn.",
    worse: "Việc lớn nên xong trước {age} tuổi, vì quãng sau khó hơn.",
    same: "Làm xong việc đang dở rồi hãy mở việc mới."
};
exports.LOOK_BACK = "Nhìn lại cả đời thì như sau.";

});
define("tuvi/interpreter",function(require,module,exports){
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

});
define("tuvi/engine",function(require,module,exports){
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTuanPalaces = getTuanPalaces;
exports.getTrietPalaces = getTrietPalaces;
exports.buildTuviChart = buildTuviChart;
const constants_1 = require("./constants");
const core_1 = require("./core");
const fortune_1 = require("./fortune");
const interpreter_1 = require("./interpreter");
const nayin_1 = require("./nayin");
const profiles_1 = require("./profiles");
const stars_1 = require("./stars");

function getTuanPalaces(yearStem, yearBranch) {
    const end = (0, core_1.movePalace)(yearBranch, 10 - yearStem);
    const first = (0, core_1.movePalace)(end, 1);
    return [first, (0, core_1.movePalace)(first, 1)];
}

function getTrietPalaces(yearStem) {
    if ([1, 6].includes(yearStem))
        return [9, 10];
    if ([2, 7].includes(yearStem))
        return [7, 8];
    if ([3, 8].includes(yearStem))
        return [5, 6];
    if ([4, 9].includes(yearStem))
        return [3, 4];
    return [1, 2];
}

function buildPalaces(params) {
    const { normalized, input, lifePalace, bodyPalace, bureauNumber, stars, annualStars, monthlyStars, dailyStars, hourlyStars } = params;
    const direction = (0, fortune_1.getFortuneDirection)(normalized.yearStem, input.gender);
    const [tuanA, tuanB] = getTuanPalaces(normalized.yearStem, normalized.yearBranch);
    const [trietA, trietB] = getTrietPalaces(normalized.yearStem);
    return Array.from({ length: 12 }, (_, index) => {
        const id = index + 1;
        const palaceOffset = ((id - lifePalace) % 12 + 12) % 12;
        const name = constants_1.PALACE_NAMES[palaceOffset];
        const decadeOffset = direction === 1 ? palaceOffset : (12 - palaceOffset) % 12;
        const decadeStart = bureauNumber + decadeOffset * 10;
        return {
            id,
            branch: constants_1.BRANCHES[id],
            element: constants_1.BRANCH_ELEMENTS[id],
            name,
            isBody: id === bodyPalace,
            stars: stars.filter((item) => item.palace === id),
            annualStars: annualStars.filter((item) => item.palace === id),
            monthlyStars: monthlyStars.filter((item) => item.palace === id),
            dailyStars: dailyStars.filter((item) => item.palace === id),
            hourlyStars: hourlyStars.filter((item) => item.palace === id),
            decadeStart,
            decadeEnd: decadeStart + 9,
            hasTuan: id === tuanA || id === tuanB,
            hasTriet: id === trietA || id === trietB
        };
    });
}

function countGroups(stars, prefix) {
    return {
        supportive: stars.filter((item) => item.group === `${prefix}-support`).length,
        challenging: stars.filter((item) => item.group === `${prefix}-malefic`).length,
        cycle: stars.filter((item) => item.group === `${prefix}-cycle`).length
    };
}

const VIEW_SCOPES = new Set(["natal_overview", "yearly", "single_month", "all_months"]);

function monthlyPart(params) {
    const { month, isLeap, sampleDay, viewYear, viewYearStem, viewYearBranch, normalized, profile, stars } = params;
    const leapFortune = (0, fortune_1.resolveLeapFortuneMoment)(month, sampleDay, isLeap, profile.leapFortuneMode);
    const effectiveYearStem = isLeap && leapFortune.shifted && month === 12
        ? (0, core_1.getYearStem)(viewYear + 1)
        : viewYearStem;
    const palaceId = (0, fortune_1.getMonthlyFortunePalace)(viewYearBranch, normalized.lunar.month, normalized.hourBranch, leapFortune.month);
    const monthStem = (0, fortune_1.getMonthStem)(effectiveYearStem, leapFortune.month);
    return {
        phase: isLeap && profile.leapFortuneMode === "split-half-next"
            ? (sampleDay <= 15 ? "Nửa đầu tháng" : "Nửa sau tháng")
            : "Cả tháng",
        effectiveMonth: leapFortune.month,
        palaceId,
        monthStem,
        monthBranch: (0, fortune_1.getMonthBranch)(leapFortune.month),
        monthCanChi: (0, fortune_1.getMonthCanChi)(effectiveYearStem, leapFortune.month),
        stars: (0, fortune_1.placeMonthlyMovingStars)(monthStem, palaceId, stars)
    };
}

function buildMonthlyFortunes(params) {
    const { input, viewScope, viewYearStem, viewYearBranch, normalized, profile, stars } = params;
    if (!viewYearStem || !["single_month", "all_months"].includes(viewScope))
        return [];
    const selections = [];
    if (viewScope === "single_month") {
        selections.push({ month: input.viewMonth, isLeap: Boolean(input.viewLeap) });
    }
    else {
        for (let month = 1; month <= 12; month += 1) {
            selections.push({ month, isLeap: false });
            if (input.viewLeapMonth === month)
                selections.push({ month, isLeap: true });
        }
    }
    return selections.map(({ month, isLeap }) => {
        const sampleDays = isLeap && profile.leapFortuneMode === "split-half-next" ? [1, 16] : [1];
        return {
            month,
            isLeap,
            label: `Tháng ${month}${isLeap ? " nhuận" : ""}`,
            parts: sampleDays.map((sampleDay) => monthlyPart({
                month,
                isLeap,
                sampleDay,
                viewYear: input.viewYear,
                viewYearStem,
                viewYearBranch,
                normalized,
                profile,
                stars
            }))
        };
    });
}

function buildTuviChart(input, normalized) {
    const profile = (0, profiles_1.getCalculationProfile)(input.calculationProfileId);
    const explicitScope = input.viewScope !== undefined && input.viewScope !== null;
    const viewScope = explicitScope ? input.viewScope : "legacy";
    if (explicitScope && !VIEW_SCOPES.has(viewScope))
        throw new Error("Phạm vi luận giải không hợp lệ.");
    const hasYear = !explicitScope || viewScope !== "natal_overview";
    const hasSingleMonth = !explicitScope || viewScope === "single_month";
    if (hasYear && (!Number.isInteger(input.viewYear) || input.viewYear < 1900 || input.viewYear > 2199))
        throw new Error("Năm muốn xem phải nằm trong khoảng 1900 đến 2199.");
    if (explicitScope && hasSingleMonth && (!Number.isInteger(input.viewMonth) || input.viewMonth < 1 || input.viewMonth > 12))
        throw new Error("Tháng muốn xem phải từ 1 đến 12.");
    if (explicitScope && input.viewLeap && input.viewLeapMonth !== input.viewMonth)
        throw new Error("Tháng được chọn không phải tháng nhuận của năm âm lịch này.");
    const lifePalace = (0, core_1.getLifePalace)(normalized.lunar.month, normalized.hourBranch);
    const bodyPalace = (0, core_1.getBodyPalace)(normalized.lunar.month, normalized.hourBranch);
    const bureau = (0, nayin_1.getBureau)(lifePalace, normalized.yearStem);
    const birthElement = (0, nayin_1.getNayinElement)(normalized.yearStem, normalized.yearBranch);
    const major = (0, stars_1.placeMajorStars)(bureau.number, normalized.lunar.day);
    const support = (0, stars_1.placeSupportingStars)({
        yearStem: normalized.yearStem,
        yearBranch: normalized.yearBranch,
        lunarMonth: normalized.lunar.month,
        lunarDay: normalized.lunar.day,
        hourBranch: normalized.hourBranch,
        gender: input.gender,
        bureauNumber: bureau.number,
        lifeCycleMode: profile.lifeCycleMode,
        lifePalace,
        bodyPalace
    });
    const transforms = (0, stars_1.placeFourTransformations)(normalized.yearStem, [...major, ...support]);
    const stars = [...major, ...support, ...transforms];
    const viewYearStem = hasYear ? (0, core_1.getYearStem)(input.viewYear) : null;
    const viewYearBranch = hasYear ? (0, core_1.getYearBranch)(input.viewYear) : null;
    const annualStars = hasYear ? (0, fortune_1.placeAnnualMovingStars)(viewYearStem, viewYearBranch, stars) : [];
    let monthlyFortunes = [];
    let monthlyStars = [];
    let monthlyPalaceId = null;
    let monthStem = null;
    let monthBranch = null;
    let monthCanChi = null;
    let leapFortune = null;
    if (explicitScope) {
        monthlyFortunes = buildMonthlyFortunes({ input, viewScope, viewYearStem, viewYearBranch, normalized, profile, stars });
        if (viewScope === "single_month" && monthlyFortunes.length) {
            const selected = monthlyFortunes[0];
            monthlyStars = selected.parts.flatMap((part) => part.stars);
            monthlyPalaceId = selected.parts.length === 1 ? selected.parts[0].palaceId : null;
            monthStem = selected.parts[0].monthStem;
            monthBranch = selected.parts[0].monthBranch;
            monthCanChi = selected.parts.map((part) => part.monthCanChi).filter((value, index, list) => list.indexOf(value) === index).join(" / ");
        }
    }
    else {
        leapFortune = (0, fortune_1.resolveLeapFortuneMoment)(input.viewMonth, input.viewDay, Boolean(input.viewLeap), input.leapFortuneMode || profile.leapFortuneMode);
        const effectiveYearStem = input.viewLeap && leapFortune.shifted && input.viewMonth === 12 ? (0, core_1.getYearStem)(input.viewYear + 1) : viewYearStem;
        monthlyPalaceId = (0, fortune_1.getMonthlyFortunePalace)(viewYearBranch, normalized.lunar.month, normalized.hourBranch, leapFortune.month);
        monthStem = (0, fortune_1.getMonthStem)(effectiveYearStem, leapFortune.month);
        monthBranch = (0, fortune_1.getMonthBranch)(leapFortune.month);
        monthCanChi = (0, fortune_1.getMonthCanChi)(effectiveYearStem, leapFortune.month);
        monthlyStars = (0, fortune_1.placeMonthlyMovingStars)(monthStem, monthlyPalaceId, stars);
    }
    const hasLegacyDayHour = !explicitScope;
    const dailyPalaceId = hasLegacyDayHour ? (0, fortune_1.getDailyFortunePalace)(monthlyPalaceId, leapFortune.day) : null;
    const dailyStars = hasLegacyDayHour ? (0, fortune_1.placeDailyMovingStars)(input.viewDayStem, dailyPalaceId, stars) : [];
    const hourlyPalaceId = hasLegacyDayHour ? (0, fortune_1.getHourlyFortunePalace)(dailyPalaceId, input.viewHourBranch) : null;
    const viewHourStem = hasLegacyDayHour ? (0, fortune_1.getHourStem)(input.viewDayStem, input.viewHourBranch) : null;
    const hourlyStars = hasLegacyDayHour ? (0, fortune_1.placeHourlyMovingStars)(viewHourStem, hourlyPalaceId, stars) : [];
    const palaces = buildPalaces({ normalized, input, lifePalace, bodyPalace, bureauNumber: bureau.number, stars, annualStars, monthlyStars, dailyStars, hourlyStars });
    const nominalAge = hasYear ? input.viewYear - normalized.lunar.year + 1 : null;
    const activeDecade = palaces.find((palace) => nominalAge >= palace.decadeStart && nominalAge <= palace.decadeEnd) || null;
    const interpretationYear = hasYear ? input.viewYear : new Date().getFullYear();
    const interpretationAge = interpretationYear - normalized.lunar.year + 1;
    const interpretationActiveDecade = activeDecade || palaces.find((palace) => interpretationAge >= palace.decadeStart && interpretationAge <= palace.decadeEnd) || null;
    const fortuneDirection = (0, fortune_1.getFortuneDirection)(normalized.yearStem, input.gender);
    const annualDecadePalaceId = activeDecade
        ? (0, fortune_1.getAnnualDecadePalace)(activeDecade.id, activeDecade.decadeStart, nominalAge, fortuneDirection)
        : null;
    const minorFortunePalaceId = hasYear ? (0, fortune_1.getMinorFortunePalace)(normalized.yearBranch, viewYearBranch, input.gender) : null;
    const annualDecadePalace = annualDecadePalaceId ? palaces.find((palace) => palace.id === annualDecadePalaceId) : null;
    const minorFortunePalace = minorFortunePalaceId ? palaces.find((palace) => palace.id === minorFortunePalaceId) : null;
    const yearBranchPalace = viewYearBranch ? palaces.find((palace) => palace.id === viewYearBranch) : null;
    const monthlyPalace = monthlyPalaceId ? palaces.find((palace) => palace.id === monthlyPalaceId) : null;
    const dailyPalace = dailyPalaceId ? palaces.find((palace) => palace.id === dailyPalaceId) : null;
    const hourlyPalace = hourlyPalaceId ? palaces.find((palace) => palace.id === hourlyPalaceId) : null;
    const lifeStars = palaces.find((palace) => palace.id === lifePalace)?.stars || [];
    const analysis = {
        nominalAge,
        birthElement,
        viewScope: explicitScope ? viewScope : null,
        viewYearCanChi: hasYear ? (0, core_1.getYearCanChi)(input.viewYear) : null,
        viewYearStem,
        viewYearBranch,
        viewMonth: input.viewMonth,
        monthStem,
        monthBranch,
        monthCanChi,
        viewLeap: Boolean(input.viewLeap),
        leapFortuneMode: input.leapFortuneMode || profile.leapFortuneMode,
        effectiveViewMonth: leapFortune?.month || null,
        effectiveViewDay: leapFortune?.day || null,
        monthlyPalaceId,
        monthlyFortunes,
        monthlyLabel: monthlyFortunes.length === 1
            ? `${monthlyFortunes[0].label} âm lịch: ${monthlyFortunes[0].parts.map((part) => `${part.phase.toLowerCase()} tại cung ${palaces.find((palace) => palace.id === part.palaceId).name} ở ${palaces.find((palace) => palace.id === part.palaceId).branch}`).join(", ")}`
            : (monthlyPalace ? `Tháng ${input.viewMonth}${input.viewLeap ? " nhuận" : ""} âm lịch tại cung ${monthlyPalace.name} ở ${monthlyPalace.branch}` : null),
        viewDay: hasLegacyDayHour ? input.viewDay : null,
        viewDayStem: hasLegacyDayHour ? input.viewDayStem : null,
        viewDayBranch: hasLegacyDayHour ? input.viewDayBranch : null,
        viewDayCanChi: hasLegacyDayHour ? input.viewDayCanChi : null,
        viewSolarDate: hasLegacyDayHour ? input.viewSolarDate : null,
        dailyPalaceId,
        dailyLabel: dailyPalace ? `Ngày ${input.viewDay} âm lịch tại cung ${dailyPalace.name} ở ${dailyPalace.branch}` : null,
        viewHourBranch: hasLegacyDayHour ? input.viewHourBranch : null,
        viewHourStem,
        viewHourCanChi: hasLegacyDayHour ? (0, fortune_1.getHourCanChi)(input.viewDayStem, input.viewHourBranch) : null,
        hourlyPalaceId,
        hourlyLabel: hourlyPalace ? `Giờ ${constants_1.BRANCHES[input.viewHourBranch]} tại cung ${hourlyPalace.name} ở ${hourlyPalace.branch}` : null,
        activeDecadePalaceId: activeDecade?.id || null,
        activeDecadeLabel: activeDecade ? `${activeDecade.decadeStart}-${activeDecade.decadeEnd} tuổi tại cung ${activeDecade.name}` : (hasYear ? "Ngoài dải đại vận" : null),
        annualDecadePalaceId,
        annualDecadeLabel: annualDecadePalace ? `${annualDecadePalace.name} tại ${annualDecadePalace.branch}` : null,
        minorFortunePalaceId,
        minorFortuneLabel: minorFortunePalace ? `${minorFortunePalace.name} tại ${minorFortunePalace.branch}` : null,
        yearBranchPalaceId: viewYearBranch,
        yearBranchPalaceLabel: yearBranchPalace ? `${yearBranchPalace.name} tại ${yearBranchPalace.branch}` : null,
        supportiveCountAtLife: lifeStars.filter((item) => item.group === "support" || item.group === "transform").length,
        maleficCountAtLife: lifeStars.filter((item) => item.group === "malefic").length,
        annualStarCounts: countGroups(annualStars, "annual"),
        monthlyStarCounts: countGroups(monthlyStars, "monthly"),
        dailyStarCounts: countGroups(dailyStars, "daily"),
        hourlyStarCounts: countGroups(hourlyStars, "hourly"),
        annualFocusPalaceIds: Array.from(new Set([activeDecade?.id, annualDecadePalaceId, minorFortunePalaceId, viewYearBranch, monthlyPalaceId, dailyPalaceId, hourlyPalaceId].filter(Boolean)))
    };
    const publicInput = {
        fullName: input.fullName,
        gender: input.gender,
        calendarType: input.calendarType,
        lunarLeap: input.lunarLeap,
        timezone: input.timezone,
        ...(explicitScope ? { viewScope } : {}),
        ...(hasYear ? { viewYear: input.viewYear } : {}),
        ...(hasSingleMonth ? { viewMonth: input.viewMonth, viewLeap: Boolean(input.viewLeap) } : {}),
        ...(explicitScope && viewScope === "all_months" ? { viewLeapMonth: input.viewLeapMonth || null } : {}),
        ...(!explicitScope ? {
            viewMonth: input.viewMonth,
            viewLeap: Boolean(input.viewLeap),
            leapFortuneMode: input.leapFortuneMode || profile.leapFortuneMode,
            viewDay: input.viewDay,
            viewHourBranch: input.viewHourBranch
        } : {}),
        timePrecision: input.timePrecision || "exact",
        birthHourBranch: normalized.hourBranch,
        calculationMethod: profile.name
    };
    return {
        input: publicInput,
        normalized,
        lifePalace,
        bodyPalace,
        bureau,
        birthElement,
        palaces,
        annualStars,
        monthlyStars,
        monthlyFortunes,
        dailyStars,
        hourlyStars,
        analysis,
        interpretations: (0, interpreter_1.buildInterpretations)({
            palaces,
            stars,
            annualStars,
            monthlyStars,
            dailyStars,
            hourlyStars,
            viewScope: explicitScope ? viewScope : "legacy",
            monthlyFortunes,
            lifePalace,
            bodyPalace,
            nominalAge: interpretationAge,
            birthLunarYear: normalized.lunar.year,
            birthYearBranch: normalized.yearBranch,
            gender: input.gender,
            birthElement,
            bureauElement: bureau.element,
            bureauLabel: bureau.label,
            activeDecadePalaceId: interpretationActiveDecade?.id || null,
            annualDecadePalaceId,
            minorFortunePalaceId,
            yearBranchPalaceId: viewYearBranch,
            monthlyPalaceId,
            dailyPalaceId,
            hourlyPalaceId,
            viewYear: hasYear ? input.viewYear : null,
            viewYearCanChi: analysis.viewYearCanChi,
            viewMonth: input.viewMonth,
            viewLeap: Boolean(input.viewLeap),
            monthCanChi: analysis.monthCanChi,
            viewDay: hasLegacyDayHour ? input.viewDay : null,
            viewDayCanChi: hasLegacyDayHour ? input.viewDayCanChi : null,
            viewHourBranch: hasLegacyDayHour ? input.viewHourBranch : null,
            viewHourCanChi: analysis.viewHourCanChi
        })
    };
}

});
const core=load('tuvi/core'); const engine=load('tuvi/engine'); const profiles=load('tuvi/profiles'); const time=load('tuvi/time-correction'); const brightness=load('tuvi/brightness'); const stars=load('tuvi/stars'); const fortune=load('tuvi/fortune'); global.MXiaoTuviEngine=Object.freeze({...core,...engine,...profiles,...time,...brightness,...stars,...fortune});
})(typeof globalThis!=='undefined'?globalThis:window);
