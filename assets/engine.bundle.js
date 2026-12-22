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
        return `${label}, đại hạn, tiểu hạn và lưu niên cùng gặp nhau ở ${formatList(network.exact.map((item) => `cung ${item.palace.name}`))}. Việc thuộc cung này là quan trọng nhất trong năm.`;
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
            if (combined.length >= 70) {
                paragraphs.push(combined);
            }
        });
        if (!paragraphs.length && item.paragraphs?.length) {
            const fallback = cleanSentence(`${item.title} được đặt trong chủ đề ${item.topic}. ${item.paragraphs[0]}`);
            paragraphs.push(fallback);
        }
        return { id: item.id, topic: item.topic, title: item.title, paragraphs, body: paragraphs.join("\n\n") };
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
        "Vũ Khúc ở Nô Bộc, bạn ít nhưng đáng tin. Người dưới quyền làm được việc, quan hệ thiên về công việc.",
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

exports.STAR_BORROW = {
    "tu-vi": "{opp} có Tử Vi chiếu về, thêm uy tín và quý nhân.",
    "liem-trinh": "{opp} có Liêm Trinh chiếu về, thêm phần cứng rắn, dễ có tranh chấp.",
    "thien-dong": "{opp} có Thiên Đồng chiếu về, thêm phúc, mọi việc bớt căng.",
    "vu-khuc": "{opp} có Vũ Khúc chiếu về, thêm tính quyết đoán và cơ hội tiền bạc.",
    "thai-duong": "{opp} có Thái Dương chiếu về, thêm danh tiếng và sự rộng rãi.",
    "thien-co": "{opp} có Thiên Cơ chiếu về, thêm mưu trí nhưng cũng thêm thay đổi.",
    "thien-phu": "{opp} có Thiên Phủ chiếu về, thêm sự ổn định và của cải.",
    "thai-am": "{opp} có Thái Âm chiếu về, thêm sự khéo léo và tích lũy.",
    "tham-lang": "{opp} có Tham Lang chiếu về, thêm giao thiệp và ham muốn.",
    "cu-mon": "{opp} có Cự Môn chiếu về, dễ có thị phi, cần giữ lời.",
    "thien-tuong": "{opp} có Thiên Tướng chiếu về, thêm người giúp đỡ.",
    "thien-luong": "{opp} có Thiên Lương chiếu về, thêm sự che chở của người lớn tuổi.",
    "that-sat": "{opp} có Thất Sát chiếu về, thêm biến động và áp lực.",
    "pha-quan": "{opp} có Phá Quân chiếu về, hay thay đổi, khó giữ nguyên lâu."
};

exports.STAR_BRIGHT = {
    "tu-vi": "Tử Vi sáng, uy quyền và quý nhân đều có thực lực.",
    "liem-trinh": "Liêm Trinh sáng, giữ được sự liêm chính, cứng rắn đúng chỗ.",
    "thien-dong": "Thiên Đồng sáng, phúc lộc tốt, ít sóng gió.",
    "vu-khuc": "Vũ Khúc sáng, làm ăn có kết quả, giữ được của.",
    "thai-duong": "Thái Dương sáng, danh tiếng tốt, công sức được ghi nhận.",
    "thien-co": "Thiên Cơ sáng, tính toán chính xác, thay đổi theo hướng tốt.",
    "thien-phu": "Thiên Phủ sáng, tài lộc vững, giữ của tốt.",
    "thai-am": "Thái Âm sáng, tiền tài và nhà đất đều thuận.",
    "tham-lang": "Tham Lang sáng, tài năng dùng đúng chỗ, dễ gặp thời.",
    "cu-mon": "Cự Môn sáng, lời nói có trọng lượng, thị phi giảm.",
    "thien-tuong": "Thiên Tướng sáng, được tin dùng, có người nâng đỡ.",
    "thien-luong": "Thiên Lương sáng, phúc thọ tốt, gặp khó có người giải.",
    "that-sat": "Thất Sát sáng, có uy, quyết đoán đúng lúc, dễ lập công.",
    "pha-quan": "Phá Quân sáng, thay đổi đem lại kết quả tốt hơn trước."
};

exports.STAR_DIM = {
    "tu-vi": "Tử Vi không sáng, có chí nhưng thiếu người phò tá, phải tự lo nhiều.",
    "liem-trinh": "Liêm Trinh hãm, dễ nóng giận, tranh chấp và vướng giấy tờ pháp lý.",
    "thien-dong": "Thiên Đồng hãm, hay thay đổi, thiếu quyết tâm, phúc giảm.",
    "vu-khuc": "Vũ Khúc hãm, làm nhiều nhưng khó giữ tiền, tính cứng nhắc.",
    "thai-duong": "Thái Dương hãm, vất vả, công nhiều mà ít được ghi nhận.",
    "thien-co": "Thiên Cơ hãm, tính nhiều mà quyết chậm, hay lỡ cơ hội.",
    "thien-phu": "Thiên Phủ yếu, giữ của kém hơn, hay lo thiếu.",
    "thai-am": "Thái Âm hãm, tiền khó tụ, hay buồn lo.",
    "tham-lang": "Tham Lang hãm, dễ ham vui, bỏ dở việc chính.",
    "cu-mon": "Cự Môn hãm, nhiều thị phi, nói đúng vẫn dễ mất lòng.",
    "thien-tuong": "Thiên Tướng hãm, cả nể, dễ chịu thiệt vì người khác.",
    "thien-luong": "Thiên Lương hãm, lo việc người nhiều, uy tín giảm.",
    "that-sat": "Thất Sát hãm, nóng vội, dễ thất bại hoặc bị thương vì liều.",
    "pha-quan": "Phá Quân hãm, hao tán nhiều, thay đổi hay gặp thất bại lúc đầu."
};

exports.TRANSFORM_PALACE = {
    "Hóa Lộc": byPalace(["Có Hóa Lộc, được nhiều người quý, tài lộc theo mình suốt đời.", "Có Hóa Lộc, được cha mẹ hoặc cấp trên giúp vốn, giúp việc.", "Có Hóa Lộc, đời sống sung túc, được hưởng thụ.", "Có Hóa Lộc, mua bán nhà đất có lời.", "Có Hóa Lộc, công việc đem lại thu nhập tốt, làm nghề nào cũng ra tiền.", "Có Hóa Lộc, nhờ bạn bè, đối tác mà có tiền.", "Có Hóa Lộc, đi xa có lộc, kiếm tiền bên ngoài dễ hơn ở nhà.", "Có Hóa Lộc, sức khỏe tốt, có bệnh cũng nhẹ. Dễ tăng cân.", "Có Hóa Lộc, tiền bạc dồi dào, có hơn một nguồn thu.", "Có Hóa Lộc, con cái đem lại may mắn, có con rồi làm ăn khá lên.", "Có Hóa Lộc, được nhờ vợ hoặc chồng, cưới xong khá hơn.", "Có Hóa Lộc, anh chị em khá giả, giúp được mình."]),
    "Hóa Quyền": byPalace(["Có Hóa Quyền, tính cứng, có tài chỉ huy, dễ nắm quyền.", "Có Hóa Quyền, cha mẹ quyết đoán, can thiệp nhiều vào việc của con.", "Có Hóa Quyền, tự đòi hỏi cao, khó nghỉ ngơi.", "Có Hóa Quyền, có quyền quyết định nhà đất trong gia đình.", "Có Hóa Quyền, dễ lên chức, nắm quyền thực tế trong công việc.", "Có Hóa Quyền, quen người có thế lực, cũng dễ bị họ lấn át.", "Có Hóa Quyền, ra ngoài có tiếng nói, được giao việc lớn.", "Có Hóa Quyền, sức mạnh nhưng dễ làm quá sức.", "Có Hóa Quyền, nắm được tiền, hợp tự kinh doanh.", "Có Hóa Quyền, con mạnh mẽ, có tài, khó bảo.", "Có Hóa Quyền, người phối ngẫu giỏi và nắm quyền trong nhà.", "Có Hóa Quyền, anh chị em có người nắm quyền, muốn mình theo ý."]),
    "Hóa Khoa": byPalace(["Có Hóa Khoa, học hành thi cử tốt, có danh tiếng, gặp nạn được giải.", "Có Hóa Khoa, cha mẹ có học, coi trọng việc học của con.", "Có Hóa Khoa, tinh thần thanh thản, có người trong họ đỗ đạt.", "Có Hóa Khoa, giấy tờ nhà đất rõ ràng, nơi ở văn minh.", "Có Hóa Khoa, có bằng cấp, uy tín nghề nghiệp tốt.", "Có Hóa Khoa, bạn bè có học thức, giúp bằng lời khuyên đúng.", "Có Hóa Khoa, ra ngoài có tiếng tốt, được giới thiệu.", "Có Hóa Khoa, là sao giải, có bệnh gặp thầy giỏi.", "Có Hóa Khoa, tiền đến từ chuyên môn, ổn định.", "Có Hóa Khoa, con học giỏi, có thành tích.", "Có Hóa Khoa, người phối ngẫu có học, cư xử đúng mực.", "Có Hóa Khoa, anh chị em có người học giỏi, thành danh."]),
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

exports.STAR_CLAUSE = {
    "Lộc Tồn": "giữ được tiền, có lộc lâu dài", "Tả Phù": "có người giúp sức", "Hữu Bật": "có người hỗ trợ", "Văn Xương": "lợi về học hành, giấy tờ", "Văn Khúc": "lợi về ăn nói, nghệ thuật", "Thiên Khôi": "có quý nhân bề trên", "Thiên Việt": "có quý nhân giúp đúng lúc", "Thiên Mã": "hay đi lại, thay đổi", "Quốc Ấn": "có chức danh, được tin cậy", "Đào Hoa": "có duyên với người khác phái", "Hồng Loan": "dễ có tin vui về tình cảm, cưới hỏi", "Thiên Hỷ": "có tin vui", "Thiên Giải": "gặp khó được giải", "Địa Giải": "giảm bớt tai họa", "Giải Thần": "hóa giải được bất hòa", "Ân Quang": "được giúp đỡ nhờ ơn nghĩa cũ", "Thiên Quý": "được người khác quý mến", "Thiên Thọ": "bền sức, điềm đạm", "Thiên Phúc": "có phúc che chở", "Thiên Quan": "được người có chức trách giúp", "Thiên Đức": "sống có đức, tránh được điều xấu", "Nguyệt Đức": "tính ôn hòa, bớt xung đột", "Bát Tọa": "vị trí vững", "Tam Thai": "tiến từng bước", "Thai Phụ": "lợi bằng cấp, giấy tờ", "Phong Cáo": "được khen thưởng, công nhận", "Long Trì": "được nể trọng", "Phượng Các": "có khiếu thẩm mỹ", "Hoa Cái": "thích cái đẹp, hơi kiêu", "Đường Phù": "nền nếp, đàng hoàng", "Thiên Tài": "nhanh trí", "Thiên Trù": "có lộc ăn uống", "Thiên Y": "gặp thầy gặp thuốc", "Lưu Niên Văn Tinh": "lợi việc học và viết", "Đẩu Quân": "tính kỹ, nghiêm", "Kình Dương": "dễ xung đột, tranh giành", "Đà La": "việc chậm trễ, dây dưa", "Địa Không": "dễ hụt việc đang tính", "Địa Kiếp": "dễ hao tốn, mất mát bất ngờ", "Hỏa Tinh": "nóng nảy, việc gấp", "Linh Tinh": "bực bội ngấm ngầm", "Thiên Hình": "nghiêm khắc, tránh phạm luật", "Thiên Khốc": "hay buồn phiền", "Thiên Hư": "lo lắng, dễ thất vọng", "Cô Thần": "hay một mình, khó chia sẻ", "Quả Tú": "dễ cô đơn", "Kiếp Sát": "có việc bất ngờ, gấp gáp", "Phá Toái": "hao tốn lặt vặt", "Thiên Không": "việc gần xong dễ hỏng", "Lưu Hà": "dễ gặp rủi ro khi đi lại, sông nước", "Thiên La": "bị ràng buộc, khó bứt ra", "Địa Võng": "vướng trách nhiệm cũ", "Thiên Riêu": "đa nghi, dễ vướng tình cảm phức tạp", "Thiên Sứ": "phải giải quyết việc tồn đọng", "Thiên Thương": "hao sức vì người khác", "Hóa Lộc": "có lộc, có cơ hội kiếm tiền", "Hóa Quyền": "có quyền, nhiều trách nhiệm", "Hóa Khoa": "có danh tiếng, được giải nạn", "Hóa Kỵ": "dễ trắc trở, hiểu lầm", "Thái Tuế": "chú ý lời nói, giấy tờ", "Tang Môn": "dễ có chuyện buồn trong nhà", "Bạch Hổ": "dễ có tranh chấp, thương tích", "Nguyệt": "là nơi tập trung việc của tháng", "Nhật": "là nơi tập trung việc của ngày", "Thời": "là nơi tập trung việc của giờ"
};

exports.PORTRAIT = {
    "tu-vi": "Người này có tư cách, tự trọng cao, thích nắm quyền quyết định. Rộng rãi với người dưới, biết lo việc lớn. Nhược điểm là chủ quan, thích được khen, ít chịu nghe góp ý.",
    "liem-trinh": "Người này thẳng tính, có nguyên tắc, trọng danh dự. Làm việc nghiêm túc, chịu được cạnh tranh. Nhược điểm là nóng, cố chấp, giận lâu và dễ làm mất lòng người khác.",
    "thien-dong": "Người này tính hiền, dễ gần, được nhiều người quý. Thích thoải mái, không thích tranh giành. Nhược điểm là hay thay đổi, thiếu kiên trì, việc khó dễ bỏ giữa chừng.",
    "vu-khuc": "Người này thực tế, chăm làm, quyết đoán, giữ lời. Giỏi tính toán và quản lý tiền bạc. Nhược điểm là cứng nhắc, ít tình cảm, nói năng khô khan.",
    "thai-duong": "Người này nhiệt tình, hào phóng, ngay thẳng, thích giúp người. Có chí tiến thủ và muốn có danh tiếng. Nhược điểm là nóng vội, ôm việc, thích thể hiện.",
    "thien-co": "Người này thông minh, nhanh trí, khéo tay, giỏi tính toán. Thích học cái mới, biết lo xa. Nhược điểm là nghĩ quá nhiều, hay do dự, dễ thay đổi ý định.",
    "thien-phu": "Người này điềm đạm, cẩn thận, bao dung, biết giữ của. Được tin cậy, hợp giao việc lâu dài. Nhược điểm là bảo thủ, ngại mạo hiểm, đôi khi tính toán quá kỹ.",
    "thai-am": "Người này dịu dàng, tinh tế, kín đáo, sống tình cảm. Có khiếu thẩm mỹ, biết chăm lo cho gia đình. Nhược điểm là hay buồn, đa cảm, giận thì để trong lòng.",
    "tham-lang": "Người này hoạt bát, khéo giao tiếp, nhiều tài lẻ, ham học hỏi. Dễ thích nghi với mọi hoàn cảnh. Nhược điểm là ham vui, tham nhiều việc, thiếu tập trung.",
    "cu-mon": "Người này có tài ăn nói, giỏi phân tích, nghiên cứu kỹ. Không dễ tin người. Nhược điểm là đa nghi, hay tranh cãi, nói thẳng nên dễ gây mất lòng.",
    "thien-tuong": "Người này đứng đắn, lịch sự, trung thành, hay giúp đỡ người khác. Làm việc cẩn thận, giữ chữ tín. Nhược điểm là cả nể, thiếu quyết đoán, dễ bị người khác chi phối.",
    "thien-luong": "Người này nhân hậu, chính trực, chín chắn, thích giúp đỡ và khuyên bảo. Được người khác tôn trọng. Nhược điểm là bảo thủ, hay lo việc người, thích dạy bảo.",
    "that-sat": "Người này mạnh mẽ, gan dạ, quyết đoán, chịu được áp lực. Thích tự lập, không muốn bị quản. Nhược điểm là nóng nảy, liều lĩnh, ít chia sẻ với người thân.",
    "pha-quan": "Người này dám nghĩ dám làm, thích đổi mới, không ngại khó. Có sức sáng tạo và khả năng làm lại từ đầu. Nhược điểm là bướng, thiếu kiên nhẫn, làm việc theo cảm hứng."
};
exports.EMPTY_PORTRAIT = "Mệnh vô chính diệu, người này linh hoạt, dễ thích nghi, học hỏi nhanh. Tính cách thay đổi theo môi trường và người ở gần. Nhược điểm là thiếu chủ kiến, dễ bị người khác tác động.";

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

exports.BODY = {
    "Mệnh": "Thân cư Mệnh, trước sau tính tình không đổi nhiều. Cuộc đời do mình tự quyết là chính, tốt hay xấu đều rõ rệt.",
    "Phúc Đức": "Thân cư Phúc Đức, sau ba mươi tuổi chịu ảnh hưởng nhiều của gia đình, dòng họ và phúc phần. Coi trọng sự bình yên hơn danh lợi.",
    "Quan Lộc": "Thân cư Quan Lộc, sau ba mươi tuổi dồn sức cho sự nghiệp. Công việc thuận thì mọi mặt khác cũng thuận theo.",
    "Thiên Di": "Thân cư Thiên Di, hay đi xa, làm việc bên ngoài nhiều. Hậu vận chịu ảnh hưởng lớn của môi trường xã hội và nơi sinh sống.",
    "Tài Bạch": "Thân cư Tài Bạch, sau ba mươi tuổi coi trọng việc kiếm tiền và quản lý tài sản. Các quyết định lớn thường gắn với tiền bạc.",
    "Phu Thê": "Thân cư Phu Thê, cuộc đời chịu ảnh hưởng lớn của vợ hoặc chồng. Hôn nhân tốt thì hậu vận tốt, nên chọn người kỹ."
};
exports.BUREAU = {
    "same": "Mệnh và Cục cùng hành, bản thân hợp với hoàn cảnh, đời ít trắc trở lớn.",
    "source-generates-target": "Mệnh sinh Cục, phải bỏ nhiều công sức cho hoàn cảnh và người khác, thành quả đến chậm.",
    "target-generates-source": "Cục sinh Mệnh, được hoàn cảnh nâng đỡ, gặp khó thường có người giúp. Đây là thế tốt.",
    "source-controls-target": "Mệnh khắc Cục, phải phấn đấu nhiều nhưng làm chủ được hoàn cảnh.",
    "target-controls-source": "Cục khắc Mệnh, hoàn cảnh gây nhiều trở ngại, nhất là tuổi trẻ. Càng về sau càng đỡ.",
    "neutral": "Mệnh và Cục không sinh khắc rõ, tốt xấu do các cung khác quyết định."
};

exports.BEST = byPalace(["Cung tốt nhất là Mệnh. Bản thân có năng lực, tự lập được, đi đâu làm gì cũng xoay xở tốt.", "Cung tốt nhất là Phụ Mẫu. Được cha mẹ và người trên nâng đỡ, đây là chỗ dựa lâu dài.", "Cung tốt nhất là Phúc Đức. Phúc nhà dày, gặp khó thường qua, hậu vận yên ổn.", "Cung tốt nhất là Điền Trạch. Có số mua được nhà đất và giữ được tài sản.", "Cung tốt nhất là Quan Lộc. Đường sự nghiệp thuận, có chức vụ hoặc uy tín trong nghề.", "Cung tốt nhất là Nô Bộc. Bạn bè, cộng sự giúp đỡ nhiều, hợp làm ăn chung.", "Cung tốt nhất là Thiên Di. Ra ngoài gặp quý nhân, đi xa làm ăn thuận lợi.", "Cung tốt nhất là Tật Ách. Sức khỏe tốt, ít bệnh nặng, gặp nạn dễ qua.", "Cung tốt nhất là Tài Bạch. Đường tiền bạc tốt, kiếm được và có dư.", "Cung tốt nhất là Tử Tức. Con cái ngoan, thành đạt, về già được nhờ.", "Cung tốt nhất là Phu Thê. Hôn nhân tốt, vợ chồng giúp nhau làm ăn.", "Cung tốt nhất là Huynh Đệ. Anh chị em hòa thuận, giúp được nhau."]);
exports.WORST = byPalace(["Cung yếu nhất là Mệnh. Tuổi trẻ vất vả, phải sửa tính nóng vội hoặc hay lo thì mới khá.", "Cung yếu nhất là Phụ Mẫu. Ít nhờ được cha mẹ, hoặc có bất đồng lâu ngày.", "Cung yếu nhất là Phúc Đức. Hay lo nghĩ, tinh thần khó yên, phải tự vun đắp phúc.", "Cung yếu nhất là Điền Trạch. Nhà đất có trắc trở, mua bán phải cẩn thận giấy tờ.", "Cung yếu nhất là Quan Lộc. Sự nghiệp nhiều thay đổi, thành công đến muộn.", "Cung yếu nhất là Nô Bộc. Dễ bị bạn bè, cấp dưới làm phiền hoặc làm hao tiền.", "Cung yếu nhất là Thiên Di. Ra ngoài hay gặp trở ngại, đi xa cần chuẩn bị kỹ.", "Cung yếu nhất là Tật Ách. Sức khỏe cần giữ gìn, tránh làm quá sức.", "Cung yếu nhất là Tài Bạch. Tiền khó giữ, tránh đầu cơ và cho vay lớn.", "Cung yếu nhất là Tử Tức. Đường con cái chậm hoặc phải lo nhiều.", "Cung yếu nhất là Phu Thê. Tình duyên trắc trở, nên lập gia đình muộn.", "Cung yếu nhất là Huynh Đệ. Anh chị em ít giúp được nhau, dễ bất hòa."]);

exports.JOB = { "tu-vi": "việc quản lý, lãnh đạo", "liem-trinh": "nghề kỷ luật, cạnh tranh", "thien-dong": "dịch vụ, giáo dục, y tế", "vu-khuc": "tài chính, kinh doanh, kỹ thuật", "thai-duong": "việc công, giáo dục, truyền thông", "thien-co": "kế hoạch, công nghệ, tư vấn", "thien-phu": "quản trị, kho quỹ, tài chính", "thai-am": "bất động sản, thiết kế, chăm sóc", "tham-lang": "kinh doanh, ngoại giao, nghệ thuật", "cu-mon": "luật, giảng dạy, bán hàng", "thien-tuong": "hành chính, nhân sự, trợ lý", "thien-luong": "y dược, giáo dục, luật", "that-sat": "quân đội, xây dựng, kinh doanh", "pha-quan": "nghề khai phá, vận tải, xây dựng" };
exports.MONEY = { "tu-vi": "tiền đến theo chức vụ", "liem-trinh": "tiền đến từ cạnh tranh", "thien-dong": "tiền tăng dần, tiêu dễ dãi", "vu-khuc": "giỏi làm ra tiền và giữ tiền", "thai-duong": "kiếm được nhưng tiêu nhiều", "thien-co": "thu nhập không đều", "thien-phu": "giữ tiền tốt, tích lũy chắc", "thai-am": "tiền vào đều, có của để dành", "tham-lang": "nhiều nguồn thu, chi tiêu cũng lớn", "cu-mon": "kiếm tiền bằng chuyên môn, lời nói", "thien-tuong": "thu nhập ổn định", "thien-luong": "tiền đến chậm nhưng bền", "that-sat": "tiền đến từng đợt", "pha-quan": "tiền vào ra đều lớn" };
exports.LOVE = { "tu-vi": "tự trọng cao, chọn người có năng lực", "liem-trinh": "yêu mạnh, hay ghen", "thien-dong": "tình cảm, dễ chiều", "vu-khuc": "ít lời, có trách nhiệm", "thai-duong": "rộng rãi, chủ động", "thien-co": "hay lo, hay đoán ý", "thien-phu": "thực tế, coi trọng ổn định", "thai-am": "dịu dàng, kín đáo", "tham-lang": "đào hoa, có duyên", "cu-mon": "hay tranh cãi", "thien-tuong": "đứng đắn, giữ nghĩa", "thien-luong": "chín chắn, hay lo cho nhau", "that-sat": "dứt khoát, nóng tính", "pha-quan": "thất thường, thích đổi mới" };
exports.BODYSTYLE = { "tu-vi": "sức khá, dễ làm quá sức", "liem-trinh": "nóng trong, khó ngủ", "thien-dong": "bệnh nhẹ, mau khỏi", "vu-khuc": "khỏe, chịu đựng tốt", "thai-duong": "hay mỏi mắt, đau đầu", "thien-co": "thần kinh căng, dễ mất ngủ", "thien-phu": "sức khỏe tốt, dễ tăng cân", "thai-am": "nhạy với thời tiết, giấc ngủ kém", "tham-lang": "dễ yếu vì sinh hoạt thất thường", "cu-mon": "yếu đường tiêu hóa", "thien-tuong": "ít bệnh nặng", "thien-luong": "gặp thầy gặp thuốc", "that-sat": "dễ bị thương, va chạm", "pha-quan": "sức khỏe lên xuống" };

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
        "thien-luong": "Có sao giải nên bệnh thường qua. Tuổi thọ tốt.",
        "that-sat": "Dễ bị va chạm, thương tích. Ít ốm vặt nhưng khi bệnh thì nặng hơn người.",
        "pha-quan": "Sức khỏe lên xuống theo từng thời kỳ. Làm quá sức thì lâu hồi phục."
    }
};

exports.RELATED = {
    career: {
        "Thiên Di": { good: "Thiên Di tốt, ra ngoài gặp quý nhân, đi xa có lợi cho sự nghiệp.", mixed: "Thiên Di trung bình, đổi chỗ làm có được có mất.", hard: "Thiên Di xấu, chuyển việc hoặc đi xa hay gặp trở ngại, nên tính kỹ." },
        "Tài Bạch": { good: "Tài Bạch cũng tốt, công việc và tiền bạc đi cùng nhau.", mixed: "Tài Bạch trung bình, thu nhập tương xứng với công sức.", hard: "Tài Bạch yếu, có danh nhưng tiền chưa nhiều." }
    },
    money: {
        "Quan Lộc": { good: "Quan Lộc tốt, nghề nghiệp ổn định nên nguồn thu vững.", mixed: "Quan Lộc trung bình, đổi việc thì thu nhập cũng thay đổi.", hard: "Quan Lộc yếu, công việc trục trặc thường kéo theo thiếu tiền." },
        "Điền Trạch": { good: "Điền Trạch tốt, nên chuyển tiền thành nhà đất để giữ.", mixed: "Điền Trạch trung bình, mua nhà được nhưng tốn thêm chi phí sửa sang, giấy tờ.", hard: "Điền Trạch yếu, mua bán nhà đất dễ lỗ hoặc vướng thủ tục." }
    },
    love: {
        "Phúc Đức": { good: "Phúc Đức tốt, hôn nhân được phúc nhà che chở.", mixed: "Phúc Đức trung bình, tâm trạng thất thường ảnh hưởng đến tình cảm.", hard: "Phúc Đức yếu, hay buồn phiền, dễ mang chuyện cũ vào hôn nhân." },
        "Mệnh": { good: "Mệnh tốt, bản thân có sức hút và biết giữ gìn quan hệ.", mixed: "Mệnh có tốt có xấu, tính tình lúc dễ lúc khó.", hard: "Mệnh nhiều sao xấu, tính nóng hoặc cố chấp, cần nhường nhịn hơn." }
    },
    family: {
        "Phụ Mẫu": { good: "Phụ Mẫu tốt, được cha mẹ thương và giúp đỡ.", mixed: "Phụ Mẫu trung bình, với cha mẹ có lúc bất đồng nhưng vẫn quan tâm nhau.", hard: "Phụ Mẫu xấu, xa cách cha mẹ hoặc phải tự lập sớm." },
        "Huynh Đệ": { good: "Huynh Đệ tốt, anh chị em giúp được nhau.", mixed: "Huynh Đệ trung bình, anh chị em ít qua lại nhưng có việc vẫn có mặt.", hard: "Huynh Đệ xấu, anh chị em dễ bất hòa, khó nhờ cậy." },
        "Nô Bộc": { good: "Nô Bộc tốt, có bạn bè thân thiết giúp đỡ.", mixed: "Nô Bộc trung bình, bạn bè có người tốt người xấu, nên chọn lọc.", hard: "Nô Bộc xấu, dễ bị bạn bè làm phiền, không nên tin vội." }
    },
    health: {
        "Mệnh": { good: "Mệnh tốt, thể chất bẩm sinh khá.", mixed: "Mệnh trung bình, sức khỏe tùy cách giữ gìn.", hard: "Mệnh nhiều sao xấu, dễ căng thẳng và hao sức." },
        "Phúc Đức": { good: "Phúc Đức tốt, tinh thần yên ổn, sống thọ.", mixed: "Phúc Đức trung bình, có lúc lo nghĩ nhiều.", hard: "Phúc Đức yếu, hay lo buồn, tinh thần ảnh hưởng đến sức khỏe." }
    }
};

exports.VERDICT = {
    career: { good: "Quan Lộc có {s}, tính chung là tốt. Sự nghiệp thuận, có cơ hội thăng tiến, làm lâu trong một nghề thì có vị trí.", mixed: "Quan Lộc có tốt có xấu. Sự nghiệp có lúc lên lúc xuống, từ trung niên ổn định hơn.", hard: "Quan Lộc gặp {c}, tính chung là vất vả. Công việc hay thay đổi, bị cản trở, sau bốn mươi tuổi mới vững." },
    money: { good: "Tài Bạch có {s}, tính chung là tốt. Có số giữ được tiền, về sau khá giả.", mixed: "Tài Bạch có tốt có xấu. Tiền đủ dùng, có năm dư có năm thiếu.", hard: "Tài Bạch gặp {c}, tiền khó tụ. Tránh đầu cơ, cho vay và bảo lãnh cho người khác." },
    love: { good: "Phu Thê có {s}, tính chung là tốt. Gặp được người hợp, hôn nhân bền.", mixed: "Phu Thê có tốt có xấu. Vợ chồng có lúc cãi vã, biết nhường nhau thì ở được lâu dài.", hard: "Phu Thê gặp {c}, tình duyên trắc trở. Mối đầu khó thành, kết hôn muộn thì tốt hơn." },
    family: { good: "Phúc Đức có {s}, phúc nhà dày. Họ hàng hòa thuận, có người làm nên.", mixed: "Phúc Đức có tốt có xấu. Họ hàng có người giúp được, có người phải lo cho họ.", hard: "Phúc Đức gặp {c}, họ hàng ít nhờ cậy được. Bản thân phải tự lập và tự vun đắp phúc." },
    health: { good: "Tật Ách có {s}, tính chung là tốt. Ít bệnh nặng, đau ốm mau khỏi.", mixed: "Tật Ách có tốt có xấu. Sức khỏe trung bình, giữ nếp sinh hoạt đều thì ổn.", hard: "Tật Ách gặp {c}, dễ đau ốm hoặc bị thương. Không nên làm quá sức." }
};
exports.OVERVIEW_TOPIC = {
    career: { good: "Đường công danh thuận, lên đều.", mixed: "Sự nghiệp có lên có xuống, trung niên mới vững.", hard: "Sự nghiệp vất vả, thành công muộn." },
    money: { good: "Tiền bạc khá, có tích lũy.", mixed: "Tiền đủ dùng, có năm dư năm thiếu.", hard: "Tiền khó giữ, dễ hao bất ngờ." },
    love: { good: "Hôn nhân thuận, vợ chồng giúp nhau.", mixed: "Hôn nhân bình thường, có lúc va chạm.", hard: "Tình duyên trắc trở, nên cưới muộn." },
    family: { good: "Phúc nhà dày, họ hàng hòa thuận.", mixed: "Họ hàng bình thường, có tốt có xấu.", hard: "Ít nhờ được họ hàng, phải tự lập." }
};

exports.DECADE_LONG = byPalace(["Giai đoạn thơ ấu, chịu ảnh hưởng chính từ gia đình và người nuôi dạy.", "Giai đoạn này gắn với cha mẹ, việc học và người dạy dỗ. Chưa tự quyết được nhiều, hay bất đồng với người lớn.", "Giai đoạn này chú trọng đời sống tinh thần và chuyện gia đình, dòng họ. Hay suy nghĩ về hướng đi của mình.", "Giai đoạn này có việc nhà cửa như mua, xây, sửa hoặc chuyển chỗ. Dễ phải chi khoản lớn cho nhà đất.", "Giai đoạn này sự nghiệp là chính. Có thay đổi về chức vụ, vai trò hoặc nơi làm việc.", "Giai đoạn này gặp nhiều người, có cộng sự và cấp dưới mới. Tốt xấu phụ thuộc vào việc chọn người.", "Giai đoạn này hay đi xa, đổi chỗ ở hoặc môi trường làm việc. Quan hệ xã hội mở rộng.", "Giai đoạn này cần giữ sức khỏe. Công việc nên giảm bớt, tránh ôm nhiều.", "Giai đoạn này tập trung kiếm tiền và quản lý tài sản. Thu chi đều tăng.", "Giai đoạn này phải lo cho con cái hoặc một công việc gây dựng lâu dài.", "Giai đoạn này có chuyện yêu đương, kết hôn hoặc hợp tác lâu dài. Vợ chồng, đối tác ảnh hưởng lớn đến công việc.", "Giai đoạn này gắn với anh chị em, bạn bè cùng lứa. Có hợp tác và cũng có cạnh tranh."]);
exports.DECADE_SHORT = byPalace(["Tuổi nhỏ, tính cách hình thành. Chịu ảnh hưởng nhiều của gia đình và người nuôi dạy.", "Lo học hành, còn phụ thuộc cha mẹ. Có lúc bất đồng với người lớn trong nhà.", "Hay suy nghĩ về hướng đi của mình. Có việc liên quan đến gia đình, dòng họ.", "Có việc mua, sửa hoặc chuyển nhà. Bắt đầu tích lũy tài sản, chi khoản lớn.", "Sự nghiệp là chính. Có thay đổi về chức vụ, vai trò hoặc nơi làm việc.", "Có nhiều quan hệ mới. Việc tốt hay xấu phần lớn do chọn cộng sự.", "Hay đi xa, đổi môi trường sống hoặc làm việc. Quan hệ xã hội mở rộng.", "Cần giữ sức khỏe. Nên giảm bớt công việc, không ôm nhiều trách nhiệm.", "Tập trung kiếm tiền và quản lý tài sản. Thu chi đều tăng so với trước.", "Lo cho con cái hoặc một việc gây dựng lâu dài. Phải bỏ nhiều thời gian.", "Có chuyện yêu đương, kết hôn hoặc hợp tác lâu dài. Việc riêng ảnh hưởng đến công việc.", "Gắn với anh chị em, bạn cùng lứa. Có hợp tác làm ăn và cũng có cạnh tranh."]);
exports.CHILD = { "tu-vi": "Tử Vi: từ nhỏ đã có chủ kiến, tự ái cao, thích được khen.", "liem-trinh": "Liêm Trinh: thẳng tính, hay cãi khi thấy bất công, khó nuôi lúc nhỏ.", "thien-dong": "Thiên Đồng: ngoan, ham chơi, được nhiều người chiều.", "vu-khuc": "Vũ Khúc: cứng cỏi, ít khóc, sớm biết tự làm.", "thai-duong": "Thái Dương: hiếu động, nhiệt tình, hay bênh bạn.", "thien-co": "Thiên Cơ: thông minh, tò mò, hay hỏi, khó ngủ.", "thien-phu": "Thiên Phủ: điềm đạm, dễ nuôi, biết giữ đồ.", "thai-am": "Thái Âm: nhút nhát, tình cảm, gần mẹ, dễ tủi thân.", "tham-lang": "Tham Lang: lanh lợi, thích văn nghệ, ham vui.", "cu-mon": "Cự Môn: hay lý sự, nói nhiều với người quen, lúc nhỏ hay ốm vặt.", "thien-tuong": "Thiên Tướng: lễ phép, sạch sẽ, hòa đồng với bạn.", "thien-luong": "Thiên Lương: già dặn trước tuổi, biết nghe lời, có người lớn che chở.", "that-sat": "Thất Sát: gan, bướng, dễ bị ngã, bị thương.", "pha-quan": "Phá Quân: nghịch, hay phá đồ, có thể phải chuyển chỗ ở hoặc chuyển trường." };
exports.EMPTY_CHILD = "Mệnh vô chính diệu nên lúc nhỏ hay thay đổi theo người nuôi dạy, sức khỏe chưa vững.";
exports.STAR_DECADE = { "tu-vi": "Tử Vi chủ quyền lực, dễ lên chức hoặc tự đứng ra làm chủ, có quý nhân giúp.", "liem-trinh": "Liêm Trinh chủ cạnh tranh, công việc tiến nhanh nhưng dễ vướng tranh chấp, giấy tờ.", "thien-dong": "Thiên Đồng chủ sự thay đổi nhẹ nhàng, đời sống dễ chịu, dễ sinh lười.", "vu-khuc": "Vũ Khúc chủ tiền bạc, làm nhiều có của, ít thời gian cho gia đình.", "thai-duong": "Thái Dương chủ danh tiếng, có vị trí, nhưng việc nhiều và vất vả.", "thien-co": "Thiên Cơ chủ thay đổi, dễ đổi việc, đổi kế hoạch, phải tính toán nhiều.", "thien-phu": "Thiên Phủ chủ tích lũy, ổn định, tài sản tăng dần.", "thai-am": "Thái Âm chủ nhà đất và tiền để dành, mọi việc đi chậm mà chắc.", "tham-lang": "Tham Lang chủ giao thiệp, nhiều cơ hội và nhiều cám dỗ, dễ có chuyện tình cảm.", "cu-mon": "Cự Môn chủ thị phi, được việc nhờ ăn nói, cũng dễ bị hiểu lầm.", "thien-tuong": "Thiên Tướng chủ sự giúp đỡ, được tin dùng, công việc ổn định.", "thien-luong": "Thiên Lương chủ che chở, gặp khó có người giúp, uy tín tăng.", "that-sat": "Thất Sát chủ biến động, có bước ngoặt lớn, thành bại đều nhanh.", "pha-quan": "Phá Quân chủ thay đổi, bỏ cái cũ làm cái mới, hao tiền trước rồi mới có lại." };
exports.EMPTY_DECADE = ["Cung vô chính diệu, vận chưa ổn định, tốt xấu theo hoàn cảnh bên ngoài.", "Không có chính tinh, công việc hay thay đổi, nên giữ mức vừa phải.", "Vô chính diệu nên khó đoán trước, cần có người đáng tin giúp đỡ.", "Cung trống chính tinh, nên đi chậm, không quyết việc lớn vội vàng."];
exports.ELDER = byPalace(["Tuổi già tính tình ít thay đổi. Sống theo ý mình, ít nhờ con cháu.", "Tuổi già hay nhớ cha mẹ, quê hương. Lo việc thờ cúng, giỗ chạp trong họ.", "Tuổi già nhờ phúc con cháu. Tinh thần thoải mái thì sức khỏe cũng tốt.", "Tuổi già lo việc nhà đất. Nên sắp xếp sớm phần để lại cho con cháu.", "Tuổi già đã nghỉ việc nhưng vẫn được người trong nghề kính trọng, hỏi ý kiến.", "Tuổi già vui với bạn bè cùng lứa. Có người qua lại thăm hỏi thường xuyên.", "Tuổi già vẫn thích đi lại, thăm hỏi người quen. Đi xa cần có người đi cùng.", "Tuổi già cần chú ý sức khỏe. Sinh hoạt điều độ, tránh lao lực và lo nghĩ.", "Tuổi già lo sắp xếp tiền bạc, tài sản cho gia đình. Nên giữ phần dưỡng già.", "Tuổi già gần gũi con cháu. Được con cháu chăm sóc, trong nhà đông vui.", "Tuổi già nặng tình nghĩa vợ chồng. Hai người nương tựa nhau là chính.", "Tuổi già gần lại với anh chị em trong nhà. Chuyện bất hòa cũ dễ bỏ qua."]);
exports.NOUN = byPalace(["bản thân", "cha mẹ, gia đình", "tinh thần, họ hàng", "nhà cửa", "sự nghiệp", "bạn bè, cộng sự", "việc bên ngoài, đi lại", "sức khỏe", "tiền bạc", "con cái", "tình cảm, hôn nhân", "anh chị em"]);
exports.YEAR_PALACE = byPalace(["Tiểu hạn vào Mệnh, năm có thay đổi về bản thân như công việc, chỗ ở hoặc cách sống.", "Tiểu hạn vào Phụ Mẫu, năm có việc liên quan đến cha mẹ, cấp trên hoặc giấy tờ.", "Tiểu hạn vào Phúc Đức, năm có việc họ hàng, giỗ chạp, mồ mả. Tinh thần cần được nghỉ ngơi.", "Tiểu hạn vào Điền Trạch, năm có việc nhà cửa như mua, bán, sửa hoặc chuyển nhà.", "Tiểu hạn vào Quan Lộc, năm công việc có thay đổi, dễ nhận thêm trách nhiệm hoặc đổi vị trí.", "Tiểu hạn vào Nô Bộc, năm nhiều quan hệ mới. Cẩn thận khi hợp tác và cho mượn tiền.", "Tiểu hạn vào Thiên Di, năm hay đi xa, đi công tác hoặc đổi chỗ làm.", "Tiểu hạn vào Tật Ách, năm cần giữ sức khỏe, tránh làm quá sức.", "Tiểu hạn vào Tài Bạch, năm tiền bạc vào ra nhiều, có khoản thu và khoản chi lớn.", "Tiểu hạn vào Tử Tức, năm có việc về con cái, hoặc khởi đầu một công việc riêng.", "Tiểu hạn vào Phu Thê, năm có chuyện tình cảm, cưới hỏi, hoặc việc giữa hai vợ chồng.", "Tiểu hạn vào Huynh Đệ, năm có việc của anh chị em, bạn bè cần giúp."]);
exports.MONTH_PALACE = byPalace(["có việc riêng của bản thân, dễ thay đổi ý định.", "có việc với cha mẹ, cấp trên hoặc giấy tờ.", "có việc gia đình, họ hàng, tinh thần cần nghỉ ngơi.", "có việc nhà cửa, sửa chữa hoặc mua sắm.", "công việc nhiều, có việc mới được giao.", "nhiều gặp gỡ, bạn bè nhờ vả.", "hay đi lại, có việc ở xa.", "sức khỏe kém hơn thường ngày, nên nghỉ ngơi.", "tiền vào ra nhiều, cần tính toán chi tiêu.", "có việc của con cái hoặc kế hoạch riêng.", "có chuyện tình cảm, vợ chồng cần bàn bạc.", "có việc của anh chị em, đồng nghiệp."]);
exports.MOVE_TILT = {
    good: ["Tháng này thuận.", "Có người giúp, việc dễ xong.", "Hợp làm việc đã định sẵn.", "Có tin tốt.", "Cầu việc dễ được."],
    hard: ["Tháng này có trở ngại, nên cẩn thận.", "Không nên quyết việc lớn.", "Dễ bực mình, cần giữ bình tĩnh.", "Việc hay chậm, nên kiên nhẫn.", "Hạn chế tranh cãi."],
    mixed: ["Tốt xấu ngang nhau.", "Có người giúp nhưng cũng có người cản.", "Việc xong nhưng tốn công.", "Được việc này, mất việc kia.", "Nên làm từng việc một."]
};
exports.QUIET_MOVE = {
    good: ["Không có sao lưu xấu, cung gốc tốt, mọi việc yên ổn.", "Cung gốc tốt, ít biến động.", "Tháng bình yên, làm việc thuận.", "Không có việc gì đáng lo.", "Yên ổn, có thể tính việc dài hạn."],
    hard: ["Không có sao lưu, nhưng cung gốc xấu nên vẫn cần cẩn thận.", "Cung gốc yếu, việc cũ dễ trở lại.", "Ít việc mới, còn việc tồn đọng phải lo.", "Nên giữ mức cũ, không mở thêm việc.", "Cẩn thận trong lời nói và tiền bạc."],
    mixed: ["Không có sao lưu đáng kể, tháng bình thường.", "Ít biến động, không tốt không xấu.", "Công việc đều đều.", "Bình thường, hợp thu xếp việc nhỏ.", "Không có việc lớn."]
};
exports.YEAR_TOPIC = {
    "Quan Lộc": { good: "Năm nay công việc thuận, có quý nhân, dễ được đề bạt hoặc có việc mới tốt hơn.", hard: "Năm nay công việc nhiều trở ngại, dễ bất đồng với cấp trên, đồng nghiệp. Không nên đổi việc vội.", mixed: "Năm nay công việc có cơ hội nhưng áp lực cũng tăng, phải cạnh tranh mới được.", quiet: "Quan Lộc không có sao lưu, công việc năm nay ít thay đổi. Nên giữ việc đang làm, chưa phải lúc mở rộng." },
    "Tài Bạch": { good: "Năm nay tài lộc tốt, thu nhập tăng, có khoản để dành.", hard: "Năm nay dễ hao tiền vì việc bất ngờ. Tránh đầu tư lớn và cho vay.", mixed: "Năm nay tiền vào nhiều nhưng chi cũng nhiều, cuối năm khó dư.", quiet: "Tài Bạch không có sao lưu, tiền bạc năm nay như mọi năm. Thu nhập theo công sức, ít có khoản bất ngờ." },
    "Phu Thê": { good: "Năm nay tình cảm thuận, người độc thân dễ gặp duyên, vợ chồng hòa hợp.", hard: "Năm nay tình cảm dễ cãi vã, xa cách. Người đang yêu không nên quyết định vội.", mixed: "Năm nay tình cảm có vui có buồn, giận nhau rồi lại hòa.", quiet: "Phu Thê không có sao lưu, tình cảm năm nay ít thay đổi. Người độc thân chưa có duyên rõ, vợ chồng sống như cũ." },
    "Tật Ách": { good: "Năm nay sức khỏe tốt, bệnh cũ thuyên giảm.", hard: "Năm nay dễ mệt mỏi, đau ốm hoặc va chạm khi đi lại. Cần giữ gìn hơn mọi năm.", mixed: "Năm nay sức khỏe lúc tốt lúc kém, mệt khi nhiều việc.", quiet: "Tật Ách không có sao lưu, sức khỏe năm nay bình thường. Giữ nếp ăn ngủ như cũ là được, ít lo bệnh mới." }
};
exports.YEAR_HIT = { "Lưu Lộc Tồn": "Lưu Lộc Tồn ở cung {p}, có lộc về {n}.", "Lưu Hóa Lộc": "Lưu Hóa Lộc ở {p}, thêm cơ hội về {n}.", "Lưu Hóa Quyền": "Lưu Hóa Quyền ở {p}, thêm quyền và trách nhiệm về {n}.", "Lưu Hóa Khoa": "Lưu Hóa Khoa ở {p}, có tiếng tốt, có người giúp về {n}.", "Lưu Hóa Kỵ": "Lưu Hóa Kỵ ở {p}, dễ trắc trở về {n}.", "Lưu Thiên Mã": "Lưu Thiên Mã ở {p}, có thay đổi, di chuyển liên quan đến {n}.", "Lưu Kình Dương": "Lưu Kình Dương ở {p}, dễ xung đột về {n}.", "Lưu Đà La": "Lưu Đà La ở {p}, việc chậm trễ về {n}." };
exports.YEAR_NATURE = {
    "Quan Lộc": { good: "Cung gốc tốt, gặp năm xấu cũng không ảnh hưởng nhiều.", mixed: "Cung gốc trung bình, tốt xấu theo vận từng năm.", hard: "Cung gốc yếu, gặp năm xấu thì vất vả hơn." },
    "Tài Bạch": { good: "Cung gốc tốt, tiền bạc có nền vững.", mixed: "Cung gốc trung bình, tiền bạc lên xuống theo từng năm.", hard: "Cung gốc yếu, năm nào cũng nên giữ khoản dự phòng." },
    "Phu Thê": { good: "Cung gốc tốt, có bất hòa cũng dễ qua.", mixed: "Cung gốc trung bình, tình cảm thay đổi theo từng năm.", hard: "Cung gốc yếu, gặp năm xấu dễ mâu thuẫn." },
    "Tật Ách": { good: "Cung gốc tốt, ít lo bệnh nặng.", mixed: "Cung gốc trung bình, cần giữ sinh hoạt điều độ.", hard: "Cung gốc yếu, gặp năm xấu dễ đau ốm." }
};

// Hai chính tinh đồng cung: self dùng cho Mệnh, work cho Quan Lộc, Tài Bạch, Điền Trạch, people cho các cung chỉ người thân, bạn bè.
exports.MAJOR_PAIR = {
    "thien-phu+tu-vi": { self: "Tử Phủ đồng cung, vừa có uy vừa biết giữ của, hợp làm người đứng đầu. Dễ tự mãn và ngại thay đổi.", work: "Tử Phủ đồng cung, có quyền và có của, hợp cơ quan lớn hoặc quản lý tài sản.", people: "Tử Phủ đồng cung, người thân có địa vị, giúp được mình nhưng hay áp đặt." },
    "tham-lang+tu-vi": { self: "Tử Tham đồng cung, tài hoa, khéo giao thiệp nhưng ham vui. Có kỷ luật thì mới thành việc lớn.", work: "Tử Tham đồng cung, tiến nhờ quan hệ và tài ngoại giao, cần tránh chạy theo hình thức.", people: "Tử Tham đồng cung, quan hệ sôi nổi, nhiều người vây quanh, khó giữ được lâu." },
    "thien-tuong+tu-vi": { self: "Tử Tướng đồng cung, có uy, có tình nghĩa nhưng bướng. Không thích bị người khác sai bảo.", work: "Tử Tướng đồng cung, làm quản lý tốt, được cấp dưới nể. Hay bất đồng với cấp trên.", people: "Tử Tướng đồng cung, người thân có tự trọng, giúp nhau lúc khó nhưng ít chịu nhường." },
    "that-sat+tu-vi": { self: "Tử Sát đồng cung, quyết đoán, nhiều tham vọng, dám làm lớn. Dễ độc đoán, cần nghe thêm người khác.", work: "Tử Sát đồng cung, có quyền lực, lập nghiệp nhanh. Thành công đi kèm áp lực lớn.", people: "Tử Sát đồng cung, ai cũng muốn quyết nên hay va chạm, phân rõ việc thì yên." },
    "pha-quan+tu-vi": { self: "Tử Phá đồng cung, thích đổi mới, không chịu theo lối cũ. Đời nhiều thay đổi, phải tự gây dựng.", work: "Tử Phá đồng cung, hợp mở cái mới, cải tổ việc cũ. Tiền và chức đều có lúc lên lúc xuống.", people: "Tử Phá đồng cung, quan hệ có hợp có tan, người thân cá tính mạnh." },
    "liem-trinh+thien-phu": { self: "Liêm Phủ đồng cung, bề ngoài cứng, bên trong cẩn thận. Làm việc chắc chắn, giữ được của.", work: "Liêm Phủ đồng cung, công việc ổn định, tiền vào chậm nhưng bền.", people: "Liêm Phủ đồng cung, quan hệ có nguyên tắc, ít lời nhưng giúp thật." },
    "liem-trinh+tham-lang": { self: "Liêm Tham đồng cung, nhiều ham muốn, dễ bị lôi kéo. Tuổi trẻ lận đận, giữ mình nghiêm thì khá.", work: "Liêm Tham đồng cung, công việc và tiền bạc nhiều trắc trở, cần tránh việc sai quy định.", people: "Liêm Tham đồng cung, quan hệ dễ rắc rối, giận hờn, tình cảm phải rõ ràng." },
    "liem-trinh+thien-tuong": { self: "Liêm Tướng đồng cung, nghiêm túc, trung thành, biết giữ khuôn phép. Hơi cứng và hay để bụng.", work: "Liêm Tướng đồng cung, hợp việc hành chính, pháp lý, kỹ thuật, lên dần theo năm.", people: "Liêm Tướng đồng cung, đối với nhau có trách nhiệm, giận thì im lặng lâu." },
    "liem-trinh+that-sat": { self: "Liêm Sát đồng cung, gan dạ, chịu khổ được, lập nghiệp bằng sức mình. Tính nóng, dễ gây xung đột.", work: "Liêm Sát đồng cung, thành công nhờ cạnh tranh và chịu khó, phải đề phòng tranh chấp.", people: "Liêm Sát đồng cung, tính nhau đều cứng, ở gần hay xung khắc, ở xa thì tốt hơn." },
    "liem-trinh+pha-quan": { self: "Liêm Phá đồng cung, ngang tàng, dám bỏ cái cũ. Tuổi trẻ nhiều vấp váp, về sau mới vững.", work: "Liêm Phá đồng cung, đổi nghề, đổi hướng nhiều lần, hợp việc khó người khác ngại làm.", people: "Liêm Phá đồng cung, quan hệ khó bền, có lúc cắt đứt rồi mới nối lại." },
    "thien-phu+vu-khuc": { self: "Vũ Phủ đồng cung, giỏi tiền bạc, chắc chắn, có số giàu. Hơi khô khan và tính toán.", work: "Vũ Phủ đồng cung, là thế tốt về tiền bạc, kiếm được và giữ được.", people: "Vũ Phủ đồng cung, người thân khá giả, giúp nhau bằng việc thực tế." },
    "tham-lang+vu-khuc": { self: "Vũ Tham đồng cung, tham vọng lớn, chịu làm. Tuổi trẻ chưa thành, sau ba mươi tuổi mới phát.", work: "Vũ Tham đồng cung, tiền đến muộn mà nhiều, sau ba mươi tuổi kinh doanh có lợi.", people: "Vũ Tham đồng cung, quan hệ gắn với lợi ích, tiền bạc cần nói rõ." },
    "thien-tuong+vu-khuc": { self: "Vũ Tướng đồng cung, thực tế mà biết điều, có người giúp. Đời ít thiếu thốn.", work: "Vũ Tướng đồng cung, làm ăn có người hỗ trợ, thu nhập ổn định.", people: "Vũ Tướng đồng cung, người thân đứng đắn, có việc thì giúp nhau được." },
    "that-sat+vu-khuc": { self: "Vũ Sát đồng cung, cứng rắn, quyết liệt, ít nhượng bộ. Lập thân vất vả nhưng tự làm nên.", work: "Vũ Sát đồng cung, kiếm tiền bằng sức và gan, tránh tranh chấp tiền bạc.", people: "Vũ Sát đồng cung, dễ mâu thuẫn vì tiền, nên phân minh từ đầu." },
    "pha-quan+vu-khuc": { self: "Vũ Phá đồng cung, làm nhiều nhưng tiêu cũng nhiều, thích tự làm chủ. Phải rời quê hoặc rời nghề cũ mới khá.", work: "Vũ Phá đồng cung, tiền khó tụ, có lần phá sản vốn cũ rồi mới gây lại.", people: "Vũ Phá đồng cung, tình cảm và tiền bạc đều hay thay đổi, khó nhờ cậy lâu dài." },
    "thai-am+thai-duong": { self: "Nhật Nguyệt đồng cung, lúc sôi nổi lúc trầm lặng, tính thay đổi trong ngày. Có tài nhưng hay phân vân.", work: "Nhật Nguyệt đồng cung, việc và tiền lúc nhiều lúc ít, làm hai nghề cùng lúc cũng được.", people: "Nhật Nguyệt đồng cung, tình cảm khi gần khi xa, cần kiên nhẫn với nhau." },
    "cu-mon+thai-duong": { self: "Cự Nhật đồng cung, nói năng có sức thuyết phục, thích tranh luận. Có danh nhờ tài ăn nói.", work: "Cự Nhật đồng cung, hợp giảng dạy, luật, truyền thông, có danh trước, có tiền sau.", people: "Cự Nhật đồng cung, thương nhau nhưng hay to tiếng, nói xong rồi thôi." },
    "thai-duong+thien-luong": { self: "Dương Lương đồng cung, ngay thẳng, thích giúp đời, có danh tiếng. Ít coi trọng tiền bạc.", work: "Dương Lương đồng cung, hợp giáo dục, y dược, việc công, danh nhiều hơn lợi.", people: "Dương Lương đồng cung, người thân tốt bụng, che chở nhau, hay dạy bảo." },
    "thai-am+thien-co": { self: "Cơ Nguyệt đồng cung, thông minh, nhạy cảm, khéo tính. Hay lo và dễ đổi ý.", work: "Cơ Nguyệt đồng cung, hợp việc trí óc, thiết kế, kế toán, hay đi lại hoặc đổi chỗ làm.", people: "Cơ Nguyệt đồng cung, quan tâm nhau tinh tế nhưng hay đoán ý, dễ hiểu lầm." },
    "cu-mon+thien-co": { self: "Cơ Cự đồng cung, đầu óc sắc bén, giỏi nghiên cứu, hay tranh luận. Tay trắng làm nên, đừng tự phá thành quả.", work: "Cơ Cự đồng cung, hợp nghiên cứu, kỹ thuật, phân tích, phải đổi vài lần mới định được nghề.", people: "Cơ Cự đồng cung, hay cãi lý với nhau, ít người chịu nhận sai." },
    "thien-co+thien-luong": { self: "Cơ Lương đồng cung, có mưu trí và lòng tốt, hợp làm cố vấn. Nói hay, cần làm nhiều hơn.", work: "Cơ Lương đồng cung, hợp tư vấn, giáo dục, y dược, không hợp tranh giành quyền lực.", people: "Cơ Lương đồng cung, người thân có hiểu biết, cho lời khuyên tốt." },
    "thai-am+thien-dong": { self: "Đồng Âm đồng cung, hiền, tình cảm, có duyên. Sống theo cảm xúc, cần cứng rắn hơn.", work: "Đồng Âm đồng cung, hợp dịch vụ, nghệ thuật, chăm sóc, tiền tăng dần theo tuổi.", people: "Đồng Âm đồng cung, tình cảm êm đềm, chiều nhau, hay tủi thân." },
    "cu-mon+thien-dong": { self: "Đồng Cự đồng cung, ngoài vui trong buồn, có chuyện ít nói ra. Dễ bị hiểu lầm.", work: "Đồng Cự đồng cung, công việc và tiền bạc hay vướng thị phi, đi chậm thì chắc.", people: "Đồng Cự đồng cung, giận nhau vì chuyện nhỏ, để lâu thì thành xa cách." },
    "thien-dong+thien-luong": { self: "Đồng Lương đồng cung, hiền hậu, thích giúp người, đời ít sóng gió. Thiếu ý chí tranh đua.", work: "Đồng Lương đồng cung, hợp y tế, giáo dục, công tác xã hội, ổn định hơn là giàu nhanh.", people: "Đồng Lương đồng cung, người thân tốt tính, giúp đỡ nhau lâu dài." }
};

// Tổ hợp phụ tinh trong cùng một cung. Mỗi phần tử của all là một nhóm, chỉ cần có một sao trong nhóm. Xếp theo độ ưu tiên.
exports.STAR_COMBO = [
    { all: [["Hóa Lộc"], ["Hóa Kỵ"]], self: "Lộc Kỵ đồng cung, được rồi lại mất, vui buồn đi liền nhau.", work: "Lộc Kỵ đồng cung, có tiền vào nhưng cũng có khoản kẹt, đừng tính là lãi khi chưa cầm tiền.", people: "Lộc Kỵ đồng cung, có giúp nhau nhưng cũng dễ giận nhau vì quyền lợi." },
    { all: [["Lộc Tồn", "Hóa Lộc"], ["Địa Không", "Địa Kiếp"]], self: "{a} gặp {b}, của đến tay dễ hao, không nên dựa vào may mắn.", work: "{a} gặp {b}, kiếm được mà khó giữ, nên đổi thành tài sản chắc chắn.", people: "{a} gặp {b}, giúp nhau tiền bạc thì dễ mất cả tiền lẫn tình." },
    { all: [["tham-lang"], ["Hỏa Tinh", "Linh Tinh"]], self: "Tham Lang gặp {b}, có lúc phát bất ngờ, phải biết dừng.", work: "Tham Lang gặp {b}, có vận phát nhanh, phát rồi phải giữ ngay.", people: "Tham Lang gặp {b}, thân nhanh mà giận cũng nhanh." },
    { all: [["cu-mon"], ["Hóa Kỵ"]], self: "Cự Môn gặp Hóa Kỵ, dễ mang tiếng vì lời nói, nên nói ít.", work: "Cự Môn gặp Hóa Kỵ, dễ vướng tranh cãi, giấy tờ phải rõ ràng.", people: "Cự Môn gặp Hóa Kỵ, lời nói gây tổn thương, giận nhau lâu." },
    { all: [["liem-trinh"], ["Hóa Kỵ", "Thiên Hình"]], self: "Liêm Trinh gặp {b}, phải tránh việc trái quy định.", work: "Liêm Trinh gặp {b}, công việc và tiền bạc cần đúng luật, đủ giấy tờ.", people: "Liêm Trinh gặp {b}, bất hòa dễ thành kiện cáo hoặc đoạn tuyệt." },
    { all: [["Văn Xương", "Văn Khúc"], ["Hóa Kỵ"]], self: "{a} gặp Hóa Kỵ, học được nhưng thi cử, giấy tờ hay trục trặc.", work: "{a} gặp Hóa Kỵ, hợp đồng dễ sai sót, cần đọc kỹ trước khi ký.", people: "{a} gặp Hóa Kỵ, hứa hẹn với nhau hay không thành." },
    { all: [["Thiên Mã"], ["Địa Không", "Địa Kiếp"]], self: "Thiên Mã gặp {b}, đi nhiều mà ít kết quả.", work: "Thiên Mã gặp {b}, chạy nhiều nơi nhưng thu về không tương xứng.", people: "Thiên Mã gặp {b}, hay phải xa nhau, hẹn ước dễ lỡ." },
    { all: [["Lộc Tồn", "Hóa Lộc"], ["Thiên Mã"]], self: "Lộc Mã giao trì, đi xa thì khá, càng năng động càng có lộc.", work: "Lộc Mã giao trì, tiền đến từ việc đi lại, buôn bán hoặc làm ăn xa.", people: "Lộc Mã giao trì, người thân ở xa lại giúp được nhiều." },
    { all: [["Hóa Quyền"], ["Hóa Kỵ"]], self: "Quyền Kỵ đồng cung, muốn nắm quyền nhưng hay bị chống đối.", work: "Quyền Kỵ đồng cung, có chức thì có người ganh, quyết việc phải có lý lẽ.", people: "Quyền Kỵ đồng cung, tranh nhau quyền quyết định nên sinh bất hòa." },
    { all: [["Hóa Khoa"], ["Hóa Kỵ"]], self: "Khoa Kỵ đồng cung, có lúc mang tiếng oan nhưng rồi được minh oan.", work: "Khoa Kỵ đồng cung, gặp trục trặc nhưng có người gỡ giúp.", people: "Khoa Kỵ đồng cung, có hiểu lầm nhưng nói ra thì hết." },
    { all: [["Hóa Lộc"], ["Hóa Quyền"]], self: "Lộc Quyền đồng cung, vừa có của vừa có quyền, là thế tốt.", work: "Lộc Quyền đồng cung, chức vụ và tiền bạc cùng lên.", people: "Lộc Quyền đồng cung, người thân có thế lực và chịu giúp." },
    { all: [["Hóa Lộc"], ["Hóa Khoa"]], self: "Lộc Khoa đồng cung, có của và có tiếng tốt.", work: "Lộc Khoa đồng cung, kiếm tiền nhờ danh tiếng, chuyên môn.", people: "Lộc Khoa đồng cung, người thân có học, đối xử với nhau tử tế." },
    { all: [["Hóa Quyền"], ["Hóa Khoa"]], self: "Quyền Khoa đồng cung, có thực quyền và được nể trọng.", work: "Quyền Khoa đồng cung, lên chức nhờ năng lực thật.", people: "Quyền Khoa đồng cung, người thân giỏi, nói thì có người nghe." },
    { all: [["Hóa Kỵ"], ["Địa Không", "Địa Kiếp"]], self: "Hóa Kỵ gặp {b}, xui đến dồn dập, lúc đó nên đứng yên.", work: "Hóa Kỵ gặp {b}, dễ mất trắng nếu làm liều.", people: "Hóa Kỵ gặp {b}, dễ mất lòng tin, khó hàn gắn." },
    { all: [["that-sat"], ["Kình Dương", "Đà La"]], self: "Thất Sát gặp {b}, hung tính tăng, phải bớt nóng.", work: "Thất Sát gặp {b}, cạnh tranh gay gắt, dễ đổ vỡ giữa chừng.", people: "Thất Sát gặp {b}, xung khắc nặng, nên giữ khoảng cách." },
    { all: [["Kình Dương", "Đà La"], ["Hỏa Tinh", "Linh Tinh"]], self: "{a} gặp {b}, dễ nóng giận sinh chuyện.", work: "{a} gặp {b}, việc gấp mà lại vướng, dễ làm hỏng.", people: "{a} gặp {b}, cãi nhau to, khó nhường nhau." },
    { all: [["Tả Phù", "Hữu Bật"], ["Địa Không", "Địa Kiếp", "Kình Dương", "Đà La", "Hóa Kỵ"]], self: "{a} gặp {b}, người giúp có mà người hại cũng có.", work: "{a} gặp {b}, có cộng sự nhưng phải chọn kỹ.", people: "{a} gặp {b}, trong số người thân có người tốt, có người lợi dụng." },
    { all: [["Văn Xương", "Văn Khúc"], ["Hóa Khoa"]], self: "{a} gặp Hóa Khoa, học hành thi cử rất thuận.", work: "{a} gặp Hóa Khoa, thành danh nhờ bằng cấp, chuyên môn.", people: "{a} gặp Hóa Khoa, người thân học giỏi, có tiếng." },
    { all: [["Đào Hoa", "Hồng Loan"], ["Thiên Riêu"]], only: ["Mệnh", "Phúc Đức", "Phu Thê", "Nô Bộc"], self: "{a} gặp Thiên Riêu, nhiều duyên nhưng dễ vướng tình cảm phức tạp.", work: "", people: "{a} gặp Thiên Riêu, dễ có người thứ ba, cần rõ ràng." },
    { all: [["Thiên Khôi", "Thiên Việt"], ["Địa Không", "Địa Kiếp"]], self: "{a} gặp {b}, quý nhân có nhưng giúp không trọn.", work: "{a} gặp {b}, được hứa giúp mà hay lỡ.", people: "{a} gặp {b}, người muốn giúp lại không đủ sức." }
];

// Câu kết khi tốt xấu trong cung trái chiều nhau: {m} chính tinh, {s} sao tốt, {c} sao xấu, {n} việc của cung (AREA).
exports.CONFLICT = {
    saved: ["{m} ở đây vốn kém, nhờ {s} nâng đỡ nên {n} vẫn khá.", "Có {s} hóa giải cho {m}, tính chung {n} tốt nhiều hơn xấu.", "{m} gây khó lúc đầu, có {s} nên {n} về sau thuận."],
    spoiled: ["{m} tốt nhưng gặp {c}, {n} giảm tốt.", "Vì {c}, cái tốt của {m} về {n} chỉ còn một nửa.", "{m} vẫn giữ được nền, nhưng {c} làm {n} hay trục trặc."],
    crowded: ["Cung này vừa có {s} vừa gặp {c}, {n} khi thuận khi trở ngại.", "Sao tốt là {s}, sao xấu là {c}, về {n} được mất ngang nhau.", "Có {s} đỡ, có {c} cản, {n} phải qua trắc trở mới thành."]
};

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
exports.YEAR_PALACE_YOUNG = { "Quan Lộc": "Tiểu hạn vào Quan Lộc, năm việc học là chính, có thi cử hoặc chuyển lớp.", "Phu Thê": "Tiểu hạn vào Phu Thê, năm có chuyện vui buồn với bạn bè thân.", "Tử Tức": "Tiểu hạn vào Tử Tức, năm có sở thích mới, thích tự làm việc của mình.", "Tài Bạch": "Tiểu hạn vào Tài Bạch, năm gia đình chi nhiều cho việc học và sinh hoạt.", "Điền Trạch": "Tiểu hạn vào Điền Trạch, năm gia đình có việc nhà cửa hoặc chuyển chỗ ở.", "Nô Bộc": "Tiểu hạn vào Nô Bộc, năm có nhiều bạn mới, cần chọn bạn.", "Thiên Di": "Tiểu hạn vào Thiên Di, năm hay đi chơi xa hoặc đổi trường, đổi môi trường." };
exports.YEAR_PALACE_OLD = { "Quan Lộc": "Tiểu hạn vào Quan Lộc, năm có người nhờ góp ý, giúp việc chung của họ hàng, làng xóm.", "Phu Thê": "Tiểu hạn vào Phu Thê, năm phải để ý sức khỏe và tâm trạng của vợ hoặc chồng.", "Tử Tức": "Tiểu hạn vào Tử Tức, năm có việc của con cháu cần lo.", "Thiên Di": "Tiểu hạn vào Thiên Di, năm có dịp đi xa thăm người thân.", "Tài Bạch": "Tiểu hạn vào Tài Bạch, năm có việc sắp xếp tiền bạc, tài sản cho con cháu.", "Nô Bộc": "Tiểu hạn vào Nô Bộc, năm nhiều người qua lại thăm hỏi, cẩn thận khi cho mượn tiền." };
exports.MONTH_PALACE_YOUNG = { "Quan Lộc": "việc học nhiều, có bài kiểm tra hoặc việc được giao.", "Phu Thê": "có chuyện với bạn thân, nên nói rõ với nhau.", "Tử Tức": "có sở thích mới, muốn tự làm.", "Tài Bạch": "gia đình có khoản chi cho học hành, sinh hoạt.", "Huynh Đệ": "có việc với anh chị em, bạn cùng lớp." };
exports.MONTH_PALACE_OLD = { "Quan Lộc": "có người đến hỏi ý kiến, nhờ góp sức việc chung.", "Phu Thê": "hai vợ chồng cần quan tâm nhau hơn.", "Tử Tức": "con cháu có việc cần đến mình.", "Huynh Đệ": "có việc của anh chị em trong họ." };
exports.NOUN_YOUNG = { "Quan Lộc": "học hành", "Phu Thê": "bạn bè thân", "Tử Tức": "sở thích riêng", "Nô Bộc": "bạn bè" };
exports.NOUN_OLD = { "Quan Lộc": "uy tín, việc chung", "Phu Thê": "nghĩa vợ chồng", "Tử Tức": "con cháu" };

exports.AREA = byPalace(["cuộc đời", "quan hệ với cha mẹ", "đời sống tinh thần", "nhà đất", "sự nghiệp", "quan hệ bạn bè", "việc ra ngoài", "sức khỏe", "tiền bạc", "đường con cái", "hôn nhân", "tình anh em"]);

// Sao lưu gặp lại sao cùng loại đã có sẵn trong cung gốc.
exports.YEAR_COMBO = [
    { natal: ["Hóa Kỵ"], moving: ["Hóa Kỵ"], line: "Lưu Hóa Kỵ gặp Hóa Kỵ gốc, chuyện cũ về {n} dễ tái diễn, năm nay phải cẩn thận gấp đôi." },
    { natal: ["Lộc Tồn", "Hóa Lộc"], moving: ["Lộc Tồn", "Hóa Lộc"], line: "Lộc lưu gặp lộc gốc, năm nay {n} có lộc rõ hơn các năm khác." },
    { natal: ["Kình Dương", "Đà La"], moving: ["Kình Dương", "Đà La"], line: "Kình Đà lưu gặp Kình Đà gốc, năm nay {n} dễ va chạm, nên nhịn." },
    { natal: ["Lộc Tồn", "Hóa Lộc"], moving: ["Hóa Kỵ"], line: "Cung gốc có lộc mà gặp Lưu Hóa Kỵ, {n} được rồi dễ mất, nên giữ hơn là mở rộng." },
    { natal: ["Hóa Kỵ"], moving: ["Lộc Tồn", "Hóa Lộc"], line: "Cung gốc có Hóa Kỵ, năm nay gặp lộc nên vướng mắc cũ về {n} được gỡ bớt." }
];

// Lời riêng cho cung Tật Ách, vì nghĩa chung của các sao này nói về danh, lợi hoặc tranh chấp.
exports.HEALTH_CLAUSE = {
    "Lộc Tồn": "thể chất được bồi đắp, ít bệnh nặng", "Hóa Lộc": "sức khỏe được chăm lo, bệnh mau khỏi", "Hóa Quyền": "sức chịu đựng tốt nhưng hay cố quá", "Hóa Khoa": "là sao giải, có bệnh gặp thầy giỏi", "Hóa Kỵ": "bệnh cũ dễ trở lại, cần theo dõi", "Thiên Mã": "đi lại nhiều nên dễ mệt", "Kình Dương": "dễ trầy xước, va chạm", "Đà La": "bệnh lâu khỏi, hay tái lại", "Hỏa Tinh": "dễ nóng sốt, bỏng", "Linh Tinh": "hay bứt rứt, khó ngủ", "Địa Không": "sức khỏe xuống bất ngờ", "Địa Kiếp": "dễ hao sức", "Thiên Hình": "dễ bị thương, đứt tay chân", "Thái Tuế": "hay mệt vì chuyện bên ngoài", "Tang Môn": "tinh thần buồn, ăn ngủ kém", "Bạch Hổ": "đi lại phải cẩn thận kẻo bị thương", "Thiên Hư": "người hay mệt, thiếu sức", "Thiên Khốc": "hay buồn nên ăn ngủ kém", "Thiên Sứ": "có bệnh nên chữa sớm", "Thiên Thương": "dễ xuống sức vì lo cho người khác", "Thiên La": "bệnh hay dây dưa", "Địa Võng": "bệnh cũ khó dứt", "Kiếp Sát": "đau ốm hay đến đột ngột", "Thiên Không": "sức khỏe thất thường", "Nguyệt Đức": "bệnh tật được giảm nhẹ", "Thiên Đức": "gặp nạn thường qua", "Thiên Quý": "ốm đau có người thương", "Thiên Phúc": "có phúc nên bệnh dễ qua", "Tả Phù": "ốm đau có người chăm", "Hữu Bật": "ốm đau có người giúp", "Văn Xương": "biết cách giữ gìn sức khỏe", "Văn Khúc": "tinh thần dễ chịu nên khỏe hơn", "Thiên Khôi": "gặp được thầy thuốc tốt", "Thiên Việt": "được chỉ đúng chỗ chữa"
};
exports.YEAR_HIT_HEALTH = { "Lưu Lộc Tồn": "Lưu Lộc Tồn ở Tật Ách, sức khỏe khá hơn.", "Lưu Hóa Lộc": "Lưu Hóa Lộc ở Tật Ách, bệnh cũ dễ thuyên giảm.", "Lưu Hóa Quyền": "Lưu Hóa Quyền ở Tật Ách, khỏe nhưng hay cố quá sức.", "Lưu Hóa Khoa": "Lưu Hóa Khoa ở Tật Ách, có bệnh gặp thầy giỏi.", "Lưu Hóa Kỵ": "Lưu Hóa Kỵ ở Tật Ách, bệnh cũ dễ trở lại.", "Lưu Thiên Mã": "Lưu Thiên Mã ở Tật Ách, đi lại nhiều nên dễ mệt.", "Lưu Kình Dương": "Lưu Kình Dương ở Tật Ách, dễ va chạm, trầy xước.", "Lưu Đà La": "Lưu Đà La ở Tật Ách, bệnh vặt lâu khỏi." };
// Sao sáng, hãm ở các cung chỉ người thân và sức khỏe.
exports.STATE_PALACE = {
    "Tật Ách": ["{m} sáng, bệnh nhẹ và mau khỏi.", "{m} hãm, bệnh dễ kéo dài hơn."],
    "Phụ Mẫu": ["{m} sáng, cha mẹ khỏe mạnh, làm ăn được.", "{m} hãm, cha mẹ vất vả."],
    "Phu Thê": ["{m} sáng, người bạn đời có năng lực.", "{m} hãm, vợ chồng phải nhường nhau nhiều."],
    "Tử Tức": ["{m} sáng, con cái khỏe mạnh, có tương lai.", "{m} hãm, nuôi dạy con vất vả hơn."],
    "Nô Bộc": ["{m} sáng, bạn bè, cấp dưới được việc.", "{m} hãm, bạn bè, cấp dưới khó nhờ."],
    "Huynh Đệ": ["{m} sáng, anh chị em khá giả.", "{m} hãm, anh chị em vất vả."]
};

});
define("tuvi/interpreter",function(require,module,exports){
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
