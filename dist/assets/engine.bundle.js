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
        return `${label} chưa có cung nào nổi lên riêng, nên nhìn vào nền lá số gốc là chính.`;
    if (network.exact.length)
        return `${label}, nhiều mốc vận hạn cùng dồn về ${formatList(network.exact.map((item) => `cung ${item.palace.name}`))}. Chuyện ở đó khó tránh mặt, xử lý xong thì các mặt khác nhẹ theo.`;
    const [linked] = [...network.relations.opposite, ...network.relations.triad];
    if (linked)
        return `${label}, ${linked.a.name} và ${linked.b.name} kéo nhau: động vào chuyện bên này thì bên kia đổi theo. Quyết việc gì liên quan tới một trong hai cung, nhìn luôn sang cung còn lại sẽ đỡ bất ngờ.`;
    return `${label}, các mốc vận hạn nằm rải ra nhiều cung. Sẽ không có một biến cố lớn chi phối cả năm, mà là nhiều việc vừa vừa đến lần lượt.`;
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
        "Tử Vi thủ Mệnh, bạn quen đứng ở vị trí người quyết. Ai xếp chỗ hộ bạn thường thấy khó chịu, còn khi được giao toàn quyền thì bạn làm đâu ra đấy.",
        "Tử Vi ở cung cha mẹ là hình ảnh người bề trên có uy, nói một là một. Bạn được che chở nhiều, nhưng cũng lớn lên với cảm giác phải xứng đáng.",
        "Tử Vi vào Phúc Đức cho bạn lòng tự trọng cao. Bạn chịu được vất vả, chịu thiếu thốn cũng được, nhưng khó chịu nhất là bị xem thường.",
        "Tử Vi ở Điền Trạch hợp với nhà cửa đàng hoàng, vị trí tốt. Bạn thà đợi lâu hơn để có chỗ ở ưng ý chứ không mua tạm cho xong.",
        "Tử Vi ở Quan Lộc sinh ra để gánh vai trò đứng đầu. Làm lính lâu quá bạn dễ chán, phải có phần việc do chính mình cầm lái mới bền.",
        "Tử Vi nằm ở Nô Bộc nên bạn bè, cộng sự của bạn nhiều người giỏi và cũng nhiều người có cái tôi lớn. Nhờ được họ thì tốt, sai khiến họ thì khó.",
        "Tử Vi ở Thiên Di khiến bạn ra ngoài được nể hơn ở nhà. Người lạ thường tin bạn ngay từ lần gặp đầu, và quý nhân hay là người có chức vị.",
        "Tử Vi ở Tật Ách là tướng người có sức đề kháng khá. Chỗ hao sức nhất là gánh trách nhiệm quá lâu mà không chịu để ai đỡ một tay.",
        "Tử Vi ở Tài Bạch kiếm tiền bằng vị thế: có chức danh, có uy tín thì tiền theo sau. Bạn cũng tiêu sang, nhất là những khoản liên quan đến thể diện.",
        "Tử Vi ở Tử Tức báo con cái có chủ kiến từ nhỏ. Dạy bằng mệnh lệnh ít tác dụng, nói lý lẽ và cho con quyền chọn thì con nghe hơn.",
        "Tử Vi ở Phu Thê đưa đến người bạn đời có bản lĩnh, quen được tôn trọng. Hai người cùng muốn làm chủ thì cần chia rõ việc nào ai quyết.",
        "Tử Vi ở Huynh Đệ cho thấy trong nhà có người anh hoặc chị nổi trội. Bạn nhờ được người ấy, đôi khi cũng phải sống dưới cái bóng của họ."
    ]),
    "liem-trinh": byPalace([
        "Liêm Trinh thủ Mệnh, bạn sòng phẳng và có vạch giới hạn rất rõ. Bình thường dễ gần, nhưng ai bước qua vạch ấy thì bạn cắt nhanh và ít khi nối lại.",
        "Liêm Trinh ở Phụ Mẫu là nếp nhà nghiêm, đúng sai phân minh. Tình cảm có đủ nhưng ít được nói ra, nên lúc nhỏ bạn dễ thấy mình bị xét nét.",
        "Liêm Trinh vào Phúc Đức làm lòng bạn khó yên khi có chuyện chưa công bằng. Một câu nói từ lâu bạn vẫn nhớ, và nhớ cả giọng điệu.",
        "Liêm Trinh ở Điền Trạch đi cùng giấy tờ, ranh giới và thủ tục. Nhà đất của bạn càng rõ ràng trên văn bản thì càng nhẹ đầu về sau.",
        "Liêm Trinh ở Quan Lộc hợp nơi có kỷ luật và cạnh tranh thật. Bạn làm tốt khi luật chơi rõ, và bực bội khi người khác được châm chước.",
        "Liêm Trinh ở Nô Bộc cho những mối quan hệ khá phân cực: thân thì rất thân, mất lòng thì khó cứu. Chuyện tiền nong với bạn bè là chỗ dễ sứt mẻ nhất.",
        "Liêm Trinh ở Thiên Di khiến bạn ra ngoài sắc sảo hơn hẳn. Người ta nể cách bạn làm việc, cũng có người ngại vì bạn nói thẳng.",
        "Liêm Trinh ở Tật Ách là người nén bực bội vào trong. Cơn nóng không nói ra thường chuyển thành mất ngủ, căng người hoặc mệt mà không rõ lý do.",
        "Liêm Trinh ở Tài Bạch kiếm tiền nhờ cạnh tranh và biết giữ nguyên tắc. Tiền vào có lúc rất nhanh, nên thứ cần nhất là kỷ luật khi chi.",
        "Liêm Trinh ở Tử Tức cho con cái cá tính, nhạy với sự công bằng. Con sẽ cãi nếu thấy bị xử oan, và cũng rất giữ lời nếu được tin.",
        "Liêm Trinh ở Phu Thê làm tình cảm vừa nồng vừa căng. Hai bên để ý lẽ phải trái nhiều, nên có khi thắng một cuộc cãi nhau mà mất cả buổi tối.",
        "Liêm Trinh ở Huynh Đệ là kiểu anh em rạch ròi. Mỗi người một tính, giúp nhau thật lòng nhưng không thích ai can thiệp vào việc mình."
    ]),
    "thien-dong": byPalace([
        "Thiên Đồng thủ Mệnh, bạn hiền tính, dễ chan hòa và ngại va chạm. Bạn đổi ý không hẳn vì thiếu lập trường, phần nhiều vì thấy cách khác nhẹ nhàng hơn cho mọi người.",
        "Thiên Đồng ở Phụ Mẫu cho không khí gia đình thoải mái, cha mẹ thương nhiều hơn ép. Bù lại, bạn ít khi được nhắc rằng đời có lúc phải gồng.",
        "Thiên Đồng vào Phúc Đức là phúc biết vui với những thứ nhỏ. Buồn thì có buồn, nhưng một bữa ăn ngon hay vài ngày đi chơi là bạn gượng lại được.",
        "Thiên Đồng ở Điền Trạch hay đổi chỗ ở hoặc sửa sang nhà cửa. Bạn chọn nhà theo cảm giác dễ chịu trước, tính đến chuyện lời lỗ sau.",
        "Thiên Đồng ở Quan Lộc hợp việc có con người và có đổi mới. Công việc quá cứng nhắc làm bạn nản sớm, nhiều khi đổi nghề vài lần mới thấy chỗ của mình.",
        "Thiên Đồng ở Nô Bộc đông bạn, dễ kết thân, ít kẻ thù. Bạn vui thì nhiều, bạn cùng gánh việc lúc khó thì cần thời gian mới lọc ra.",
        "Thiên Đồng ở Thiên Di đi đâu cũng dễ hòa nhập. Người ta quý bạn vì cảm giác nhẹ nhõm, nhờ vậy cơ hội thường đến qua một lời giới thiệu.",
        "Thiên Đồng ở Tật Ách là cơ thể phản ứng theo tâm trạng. Vui thì khỏe, buồn thì ăn uống thất thường, sinh hoạt lệch giờ là thấy mệt ngay.",
        "Thiên Đồng ở Tài Bạch tiền đến từ nhiều nguồn nhỏ và hay đổi cách kiếm. Bạn không quá tham, nhưng tay cũng rộng, tiêu cho niềm vui là chính.",
        "Thiên Đồng ở Tử Tức cho con hiền, tình cảm, thích được chơi cùng hơn được dạy. Bạn dễ chiều con, và biết rõ là mình đang chiều.",
        "Thiên Đồng ở Phu Thê mong một mái ấm nhẹ nhàng, có tiếng cười. Người bạn đời dễ thương nhưng đôi lúc trẻ con, chuyện lớn vẫn cần một người chịu ngồi xuống tính.",
        "Thiên Đồng ở Huynh Đệ là anh em hòa thuận, chơi với nhau như bạn. Giận nhau không lâu, có điều việc khó thì hay đùn qua đẩy lại."
    ]),
    "vu-khuc": byPalace([
        "Vũ Khúc thủ Mệnh, bạn thực tế, làm nhiều hơn nói và quý sự rõ ràng. Lời hứa của bạn chắc, chỉ là cách bạn quan tâm hơi khô nên người thân có lúc tưởng bạn lạnh.",
        "Vũ Khúc ở Phụ Mẫu là cha mẹ chăm lo bằng việc làm. Cơm áo học hành không thiếu, còn những câu hỏi han thì bạn phải tự hiểu ngầm.",
        "Vũ Khúc vào Phúc Đức khiến bạn khó ngồi yên. Nghỉ một ngày đã thấy có lỗi, và chỉ thật sự an tâm khi trong tay còn khoản để dành.",
        "Vũ Khúc ở Điền Trạch có tay giữ của. Bạn tính kỹ từng khoản khi mua nhà đất, mua rồi thì ít khi chịu bán rẻ.",
        "Vũ Khúc ở Quan Lộc hợp việc đo được bằng con số và kết quả. Bạn không giỏi lấy lòng cấp trên, bạn để thành quả nói thay.",
        "Vũ Khúc ở Nô Bộc chọn bạn theo sự đáng tin. Vòng bạn bè không rộng, nhưng người ở lại đều là người từng cùng làm hoặc cùng vượt qua việc khó.",
        "Vũ Khúc ở Thiên Di ra ngoài thẳng thắn, bàn việc vào ngay trọng tâm. Bạn đi xa để làm ăn hợp hơn đi để giao du.",
        "Vũ Khúc ở Tật Ách là người lì đòn, mệt cũng ít kêu. Chính vì thế khi cơ thể lên tiếng thì thường đã quá sức được một thời gian.",
        "Vũ Khúc ở Tài Bạch là sao tiền đóng đúng chỗ. Bạn có đầu óc tính toán, tiền làm ra bằng công sức thật và giữ được nhờ không tiêu theo cảm hứng.",
        "Vũ Khúc ở Tử Tức cho con tính độc lập, ít mè nheo. Bạn dạy con bằng kỷ luật; đứa trẻ sẽ cần nghe thêm rằng bạn thương nó.",
        "Vũ Khúc ở Phu Thê là hôn nhân xây trên trách nhiệm. Hai người cùng lo làm ăn rất hợp, chỉ cần nhớ rằng nhà không phải nơi họp giao ban.",
        "Vũ Khúc ở Huynh Đệ là anh em ít lời, ai lo phần nấy. Khi có việc lớn thì góp tiền góp sức rất nhanh, xong việc lại ai về nhà nấy."
    ]),
    "thai-duong": byPalace([
        "Thái Dương thủ Mệnh, bạn rộng rãi, nhiệt tình và không giấu được cảm xúc. Bạn hay nhận việc vì thấy mình nên làm, rồi mới nhận ra không ai chia với mình.",
        "Thái Dương ở Phụ Mẫu cho thấy vai trò người cha rất đậm trong đời bạn, dù theo nghĩa nương tựa hay khoảng cách. Bạn học được cách sống ngay thẳng từ đó.",
        "Thái Dương vào Phúc Đức khiến bạn vui khi thấy mình có ích. Giúp được người khác thì khỏe ra, còn bị gạt sang bên thì xuống tinh thần rất nhanh.",
        "Thái Dương ở Điền Trạch hợp nhà thoáng, sáng, gần đường lớn hoặc chỗ đông người. Của cải nhà cửa hay có dấu tay của người cha hoặc bên nội.",
        "Thái Dương ở Quan Lộc cần sân khấu. Bạn hợp việc đứng trước người khác: giảng dạy, quản lý, truyền thông, việc công, và làm tốt nhất khi được ghi nhận.",
        "Thái Dương ở Nô Bộc hay cho đi trước. Bạn bè nhờ bạn được nhiều, vì vậy cũng có lúc bạn tủi vì lúc mình cần lại ít người có mặt.",
        "Thái Dương ở Thiên Di ra ngoài là sáng. Bạn dễ được chú ý, có tiếng nói ở nơi xa quê, và thường khá lên nhờ dám xuất hiện.",
        "Thái Dương ở Tật Ách là người hay làm quá giờ. Đầu, mắt và giấc ngủ thường báo mệt trước tiên, nhất là vào những đợt phải lo cho nhiều người.",
        "Thái Dương ở Tài Bạch kiếm được nhưng tay tiêu cũng thoáng. Danh thường đến trước tiền, và bạn hay chi cho người khác nhiều hơn cho mình.",
        "Thái Dương ở Tử Tức cho con hoạt bát, thích thể hiện. Con cần được khen đúng lúc; bạn là khán giả quan trọng nhất của nó.",
        "Thái Dương ở Phu Thê đưa đến người bạn đời rộng lượng, bận bịu việc ngoài. Tình cảm ấm khi cả hai có thời gian cho nhau, nguội đi khi chỉ còn báo cáo lịch làm việc.",
        "Thái Dương ở Huynh Đệ là có người trong nhà đứng ra lo cho các em, và người đó rất có thể là bạn. Cho nhiều thành quen, nên đôi lúc cũng cần nói mình mệt."
    ]),
    "thien-co": byPalace([
        "Thiên Cơ thủ Mệnh, đầu óc bạn luôn chạy trước một bước. Bạn nhìn ra vấn đề rất sớm, cũng vì vậy mà đêm nằm còn tính, quyết xong rồi vẫn muốn tính lại.",
        "Thiên Cơ ở Phụ Mẫu là cha mẹ lanh lợi, hay lo xa. Nhà có thể từng thay đổi chỗ ở hoặc cách làm ăn, nên bạn quen thích nghi từ nhỏ.",
        "Thiên Cơ vào Phúc Đức làm tâm trí ít khi nghỉ hẳn. Bạn cần một việc cho tay làm, như nấu ăn, trồng cây, sửa đồ, thì đầu mới chịu yên.",
        "Thiên Cơ ở Điền Trạch hay có chuyện dời đổi. Nhà cửa thời trẻ khó cố định, càng về sau càng biết chọn, và mua bán có tính toán chứ không theo phong trào.",
        "Thiên Cơ ở Quan Lộc sống bằng cái đầu: phân tích, lập kế hoạch, kỹ thuật, giảng dạy, tư vấn. Việc lặp đi lặp lại là cách nhanh nhất để mất bạn.",
        "Thiên Cơ ở Nô Bộc quen người lanh trí, nhiều ý tưởng. Quan hệ thay đổi theo từng giai đoạn, mỗi chỗ làm lại có một nhóm bạn khác.",
        "Thiên Cơ ở Thiên Di ra ngoài rất biết xoay. Bạn đọc tình huống nhanh, hợp đi nhiều, và thường tìm được đường vòng khi đường chính bị tắc.",
        "Thiên Cơ ở Tật Ách mệt vì nghĩ trước khi mệt vì làm. Suy nghĩ dồn lại hay lộ ra ở giấc ngủ, vai gáy hoặc cái dạ dày.",
        "Thiên Cơ ở Tài Bạch kiếm tiền bằng ý tưởng và khả năng xoay xở. Thu nhập lên xuống theo từng dự án, nên quen ghi chép thì đỡ hụt hơn.",
        "Thiên Cơ ở Tử Tức cho con thông minh, hỏi nhiều, chóng chán. Con học nhanh khi được tự mày mò, và chán ngay khi phải chép lại.",
        "Thiên Cơ ở Phu Thê cần người nói chuyện được. Đẹp hay giàu đều đứng sau việc hai người có hiểu ý nhau không, và im lặng kéo dài là dấu hiệu đáng lo nhất.",
        "Thiên Cơ ở Huynh Đệ là anh em khéo léo, mỗi người một hướng. Hỏi nhau lời khuyên thì hay, làm ăn chung thì dễ rối vì ai cũng có kế hoạch riêng."
    ]),
    "thien-phu": byPalace([
        "Thiên Phủ thủ Mệnh, bạn điềm tĩnh, biết giữ và biết lo xa. Người ta tin giao của, giao việc cho bạn; đổi lại bạn ngại liều, có dịp tốt vẫn đứng ngắm thêm một lúc.",
        "Thiên Phủ ở Phụ Mẫu là nền nhà vững, cha mẹ biết thu vén. Bạn có chỗ để quay về, và cũng thừa hưởng luôn tính cẩn thận.",
        "Thiên Phủ vào Phúc Đức cho tâm tính ổn định. Bạn chỉ cần biết trong nhà còn đủ và việc ngày mai đã xếp xong là ngủ được.",
        "Thiên Phủ ở Điền Trạch là kho đặt đúng nhà. Bạn có duyên tích lũy bất động sản, hợp mua để ở và để dành hơn là lướt sóng.",
        "Thiên Phủ ở Quan Lộc hợp vị trí quản lý, tài chính, vận hành, những chỗ cần người đáng tin. Bạn lên chậm nhưng ít khi phải lùi.",
        "Thiên Phủ ở Nô Bộc có bạn bè chững chạc, vài người khá giả. Bạn đối đãi tử tế nên lúc cần nhờ, người ta không nề hà.",
        "Thiên Phủ ở Thiên Di đi xa vẫn có chỗ tựa. Dáng vẻ đàng hoàng giúp bạn dễ được tin, nhất là trong chuyện hợp tác và tiền bạc.",
        "Thiên Phủ ở Tật Ách là nền sức khỏe khá, hồi phục tốt. Điểm yếu nằm ở ăn uống và ít vận động, vì bạn thích sự dễ chịu.",
        "Thiên Phủ ở Tài Bạch giữ tiền giỏi hơn kiếm tiền nhanh. Của cải dày lên theo năm tháng, và bạn khó chịu khi thấy tài khoản tụt dưới mức mình đã định.",
        "Thiên Phủ ở Tử Tức cho con ngoan, chắc chắn, biết giữ đồ. Con không ồn ào khoe thành tích, để ý kỹ mới thấy nó làm được nhiều.",
        "Thiên Phủ ở Phu Thê đưa đến người bạn đời biết lo toan. Cuộc sống chung no đủ, đều đặn; cái cần thêm là đôi lúc làm điều gì đó không nằm trong kế hoạch.",
        "Thiên Phủ ở Huynh Đệ là anh em có của ăn của để, đỡ nhau được khi túng. Tình nghĩa bền vì ít ai đòi hỏi quá phần."
    ]),
    "thai-am": byPalace([
        "Thái Âm thủ Mệnh, bạn tinh ý và kín đáo. Có chuyện buồn bạn thường im trước, đợi người khác nhận ra, rồi buồn thêm vì họ không nhận ra.",
        "Thái Âm ở Phụ Mẫu là bóng dáng người mẹ rất đậm. Bạn được nuôi bằng sự chăm chút, và đến giờ vẫn để ý xem mẹ vui hay buồn.",
        "Thái Âm vào Phúc Đức cho đời sống nội tâm phong phú. Bạn cần những buổi tối ở một mình để lòng lắng lại; đông người quá lâu là cạn sức.",
        "Thái Âm ở Điền Trạch rất có duyên với nhà đất. Bạn thích nhà yên, có cây, có nước, và của cải thường tích dần chứ không đến một lúc.",
        "Thái Âm ở Quan Lộc hợp việc cần sự tỉ mỉ, thẩm mỹ hoặc chăm sóc con người. Bạn làm tốt ở phía sau, và nhiều khi người khác lên nhận lời khen.",
        "Thái Âm ở Nô Bộc có những người bạn âm thầm mà bền, đặc biệt là bạn nữ. Họ giúp bạn bằng cách lắng nghe nhiều hơn bằng lời khuyên.",
        "Thái Âm ở Thiên Di ra ngoài nhẹ nhàng, tạo cảm giác an tâm. Bạn đi xa thì nhớ nhà, nhưng chính nơi xa lại hay cho bạn cơ hội tích góp.",
        "Thái Âm ở Tật Ách nhạy với thời tiết, giấc ngủ và cảm xúc. Bạn thường mệt theo đợt, và mỗi đợt đều có một chuyện chưa nói ra ở phía sau.",
        "Thái Âm ở Tài Bạch tiền vào lặng lẽ mà đều. Bạn có khiếu để dành, ít khoe, và người ngoài thường đoán bạn có ít hơn thực tế.",
        "Thái Âm ở Tử Tức cho con dịu dàng, nhạy cảm, có khiếu nghệ thuật. Một câu nặng lời con nhớ rất lâu, dù ngoài mặt chỉ thấy nó im.",
        "Thái Âm ở Phu Thê mong được hiểu mà không phải giải thích. Người bạn đời tinh tế, chu đáo; hai bên cùng giữ ý thì chuyện nhỏ dễ thành khoảng lặng.",
        "Thái Âm ở Huynh Đệ là anh chị em thương nhau kín đáo, chị em gái thường gần hơn. Có giận cũng không nói thẳng, phải để ý mới biết."
    ]),
    "tham-lang": byPalace([
        "Tham Lang thủ Mệnh, bạn ham sống, ham biết và có duyên với người khác. Cái gì cũng muốn thử, nên biết nhiều thứ trước khi thật sự giỏi một thứ.",
        "Tham Lang ở Phụ Mẫu là cha mẹ khéo giao thiệp, nhiều mối quan tâm. Bạn học được sự hoạt bát từ nhà, có lúc cũng thèm được chú ý nhiều hơn.",
        "Tham Lang vào Phúc Đức khiến bạn chóng chán khi đời quá phẳng. Bạn cần cái mới để thấy mình đang sống, và cần một điểm dừng để khỏi mệt vì nó.",
        "Tham Lang ở Điền Trạch hay thay đổi, thích nhà đẹp, chỗ sầm uất. Tài sản đến phần nhiều do tự tay gây dựng hơn là được để lại.",
        "Tham Lang ở Quan Lộc hợp kinh doanh, giải trí, đối ngoại, sáng tạo. Bạn bán được ý tưởng, thuyết phục được người; việc phải kiên trì một mình mới là chỗ thử sức.",
        "Tham Lang ở Nô Bộc quen biết rất rộng. Tiệc nào cũng có người gọi, chỉ cần nhớ rằng số người cùng vui luôn nhiều hơn số người cùng làm.",
        "Tham Lang ở Thiên Di ra ngoài như cá gặp nước. Bạn bắt chuyện nhanh, nắm cơ hội nhanh, và cũng dễ bị kéo vào những cuộc vui ngoài dự tính.",
        "Tham Lang ở Tật Ách là sức khỏe tùy thuộc vào mức điều độ. Bạn vui quá đà, thức quá khuya là hôm sau cơ thể tính sổ ngay.",
        "Tham Lang ở Tài Bạch thấy cơ hội kiếm tiền ở nhiều nơi. Tiền vào có duyên, tiền ra cũng có duyên, nhất là với những thứ mới và lạ.",
        "Tham Lang ở Tử Tức cho con lanh, đa tài, thích được chú ý. Con thử nhiều môn một lúc; việc của bạn là giúp nó chọn ra một môn để đi xa.",
        "Tham Lang ở Phu Thê cần sức hút và sự mới mẻ. Yêu nhanh thì dễ, giữ lửa khi cuộc sống thành nếp mới là phần hai người phải cùng cố gắng.",
        "Tham Lang ở Huynh Đệ là anh em vui tính, nhiều sở thích. Rủ nhau đi chơi thì hợp, hùn vốn thì nên nói rõ từ đầu."
    ]),
    "cu-mon": byPalace([
        "Cự Môn thủ Mệnh, bạn hay hỏi vì sao và không dễ tin ngay. Lời nói là thế mạnh của bạn, cũng là thứ khiến bạn mất lòng người khác lúc không ngờ nhất.",
        "Cự Môn ở Phụ Mẫu là nhà có nhiều điều không nói thẳng. Bạn và cha mẹ thương nhau nhưng dễ hiểu lầm vì cách nói, nhiều khi phải lớn rồi mới gỡ được.",
        "Cự Môn vào Phúc Đức khiến bạn hay tự tranh luận trong đầu. Chuyện đã qua vẫn lật lại xem mình nói thế có đúng không, nên lòng ít khi yên hẳn.",
        "Cự Môn ở Điền Trạch dễ có bàn cãi quanh nhà cửa, từ hàng xóm đến người trong nhà. Mọi thỏa thuận viết ra giấy sẽ đỡ được nhiều lời qua tiếng lại.",
        "Cự Môn ở Quan Lộc kiếm sống bằng lời: dạy học, luật, tư vấn, bán hàng, nghiên cứu, báo chí. Bạn giỏi tìm ra lỗ hổng, chỉ cần chọn lúc để chỉ nó ra.",
        "Cự Môn ở Nô Bộc hay gặp chuyện lời ra tiếng vào. Bạn thân của bạn là người chịu được sự thẳng thắn, số còn lại nên giữ ở mức lịch sự.",
        "Cự Môn ở Thiên Di ra ngoài hay phải giải thích về mình. Lần đầu gặp người ta có thể hiểu sai, làm việc cùng một thời gian thì họ mới thấy bạn có lý.",
        "Cự Môn ở Tật Ách là chuyện từ miệng mà ra: ăn uống, tiêu hóa, cổ họng. Lời phải nuốt vào cũng làm bạn mệt không kém.",
        "Cự Môn ở Tài Bạch tiền làm ra nhờ kiến thức và tài ăn nói. Chỗ dễ mất tiền là những thỏa thuận miệng mà mỗi người nhớ một kiểu.",
        "Cự Môn ở Tử Tức cho con hay lý sự, hỏi đến cùng. Trả lời qua loa là con biết ngay; chịu khó giải thích thì con lại rất nể.",
        "Cự Môn ở Phu Thê thương nhau mà hay cãi. Hai người đều có lý, nên cái cần giữ là giọng nói chứ đúng sai thì hiếm khi phân được.",
        "Cự Môn ở Huynh Đệ là anh em hay tranh luận, dễ giận vì một câu nói. Người ngoài tưởng bất hòa, thật ra việc chung vẫn lo cho nhau."
    ]),
    "thien-tuong": byPalace([
        "Thiên Tướng thủ Mệnh, bạn chỉn chu, trọng chữ tín và hay đứng ra hòa giải. Bạn thấy được cái khó của cả hai phía, nên đến lượt mình phải chọn thì lại chậm.",
        "Thiên Tướng ở Phụ Mẫu là cha mẹ tử tế, trọng thể diện và phép tắc. Bạn được dạy cách cư xử từ sớm, kể cả việc phải giữ ý khi không vui.",
        "Thiên Tướng vào Phúc Đức khiến bạn yên lòng khi mọi người quanh mình yên ổn. Nhà có người giận nhau là bạn ăn không ngon.",
        "Thiên Tướng ở Điền Trạch thích nhà gọn, đồ nào chỗ nấy. Của cải có được thường nhờ làm ăn đứng đắn hoặc có người đứng ra giúp.",
        "Thiên Tướng ở Quan Lộc là cánh tay phải mà ai cũng muốn có. Bạn hợp vai trò phó, trợ lý, điều phối, pháp chế, và lên cao nhờ uy tín tích từng năm.",
        "Thiên Tướng ở Nô Bộc có bạn bè lịch sự, biết điều. Bạn hay được mời làm người đứng giữa, nên cũng dễ mang việc của người khác về nhà mình.",
        "Thiên Tướng ở Thiên Di ra ngoài được tin nhờ cách ăn nói đúng mực. Gặp khó thường có người bênh, vì bạn đã từng bênh họ.",
        "Thiên Tướng ở Tật Ách ít bệnh nặng nhưng hay mệt vì cả nể. Cơ thể bạn thường phản đối trước cả khi bạn dám nói lời từ chối.",
        "Thiên Tướng ở Tài Bạch tiền bạc rõ ràng, có vay có trả. Thu nhập thiên về lương, hoa hồng, phần chia chính đáng; những khoản mập mờ làm bạn mất ngủ.",
        "Thiên Tướng ở Tử Tức cho con lễ phép, biết nghĩ cho người khác. Con ngoan đến mức dễ bị bỏ quên, nên thỉnh thoảng cần hỏi con thật sự muốn gì.",
        "Thiên Tướng ở Phu Thê cần sự tôn trọng trước tình cảm. Người bạn đời đứng đắn, biết lo cho hai bên gia đình; cãi nhau cũng ít khi nói lời nặng.",
        "Thiên Tướng ở Huynh Đệ là anh em biết nhường nhau. Nhà có việc thì bàn được, và bạn hay là người cầm trịch cho cuộc bàn ấy."
    ]),
    "thien-luong": byPalace([
        "Thiên Lương thủ Mệnh, bạn già dặn hơn tuổi và hay được hỏi ý kiến. Lòng tốt của bạn là thật, chỉ có điều nó thường đi kèm một bài giảng.",
        "Thiên Lương ở Phụ Mẫu là phúc có bề trên che chở. Lời cha mẹ dạy có thể nghe cũ, nhưng nhiều năm sau bạn vẫn dùng đến.",
        "Thiên Lương vào Phúc Đức cho bạn chỗ dựa về đạo lý. Gặp chuyện xấu bạn vẫn tin rồi sẽ qua, và thường nó qua thật, có khi vào phút chót.",
        "Thiên Lương ở Điền Trạch hợp nhà cũ, đất cũ, của ông bà. Bạn quý chỗ ở có ký ức, và ít khi bán đi thứ đã gắn với gia đình.",
        "Thiên Lương ở Quan Lộc hợp giáo dục, y tế, luật, công tác xã hội, thanh tra, những việc cần lương tâm nghề. Bạn khó làm lâu ở nơi bắt mình nói khác điều mình nghĩ.",
        "Thiên Lương ở Nô Bộc có bạn lớn tuổi hoặc chín chắn. Bạn bè tìm đến khi gặp chuyện, đến mức có lúc bạn thấy mình là phòng tư vấn miễn phí.",
        "Thiên Lương ở Thiên Di ra ngoài hay gặp người đi trước nâng đỡ. Gặp nạn thường có lối thoát, nhờ từng giúp ai đó mà chính bạn đã quên.",
        "Thiên Lương ở Tật Ách là sao giải, bệnh hay gặp thầy gặp thuốc. Bạn cũng hay để ý sức khỏe của cả nhà mà quên mất phần mình.",
        "Thiên Lương ở Tài Bạch không hợp kiếm tiền kiểu chụp giật. Tiền đến từ chuyên môn và uy tín, chậm mà sạch, cho vay thì hay ngại đòi.",
        "Thiên Lương ở Tử Tức cho con hiểu chuyện sớm. Con nhìn bạn sống thế nào nhiều hơn nghe bạn dạy, nên lời nói và việc làm lệch nhau là nó nhận ra.",
        "Thiên Lương ở Phu Thê hợp người chín chắn, có khi hơn tuổi hoặc cách nghĩ già dặn. Hai người chăm nhau như bạn đồng hành, chỉ cần bớt vai thầy trò.",
        "Thiên Lương ở Huynh Đệ có người anh, người chị ra dáng cha mẹ. Được lo thì nhiều, bị khuyên cũng nhiều."
    ]),
    "that-sat": byPalace([
        "Thất Sát thủ Mệnh, bạn quyết nhanh, chịu đòn giỏi và không thích bị hối. Việc càng khó bạn càng tỉnh, còn những ngày bình yên quá lại làm bạn bứt rứt.",
        "Thất Sát ở Phụ Mẫu là tình thân có khoảng cách, hoặc bạn ra ở riêng, tự lo từ sớm. Thương cha mẹ nhưng sống gần thì dễ va nhau.",
        "Thất Sát vào Phúc Đức khiến bạn khó chịu ngồi không. Bạn quen giải tỏa bằng hành động, và ít ai biết có lúc bạn cô đơn vì tỏ ra quá cứng.",
        "Thất Sát ở Điền Trạch nhà cửa có vài phen dời đổi mạnh. Bạn tự tay làm nên chỗ ở của mình, mua cũng dứt khoát mà bỏ cũng dứt khoát.",
        "Thất Sát ở Quan Lộc hợp việc áp lực cao, nơi cần người dám quyết: khởi nghiệp, kinh doanh, kỹ thuật, quân ngũ, cứu hộ. Bạn đi lên bằng vài trận lớn hơn là từng bậc nhỏ.",
        "Thất Sát ở Nô Bộc ít bạn mà chất. Bạn thử người bằng việc khó, ai ở lại qua lần đó thì bạn coi như người nhà.",
        "Thất Sát ở Thiên Di ra ngoài có khí thế, người lạ thấy bạn hơi khó gần. Bạn hợp lập nghiệp xa nhà, càng ở chỗ lạ càng bật lên.",
        "Thất Sát ở Tật Ách là khỏe theo kiểu bất cần. Hay va quệt, làm quá sức rồi đổ một trận, nên những lần phải nằm nghỉ thường đến đột ngột.",
        "Thất Sát ở Tài Bạch tiền đến từng đợt lớn chứ ít khi rỉ rả. Bạn dám xuống tay khi thấy cửa, vì vậy có năm rất khá và cũng có năm phải làm lại.",
        "Thất Sát ở Tử Tức cho con bướng, gan và tự lập. Càng ép con càng cứng, giao việc và để con chịu kết quả thì con lớn rất nhanh.",
        "Thất Sát ở Phu Thê đến nhanh, mạnh và nhiều va chạm. Người bạn đời có cá tính; lập gia đình muộn một chút, khi cả hai đã bớt góc cạnh, thường êm hơn.",
        "Thất Sát ở Huynh Đệ là anh em ai cũng mạnh. Nhà ít người hoặc mỗi người một nơi, xa thì thương, ở gần lại dễ đụng."
    ]),
    "pha-quan": byPalace([
        "Phá Quân thủ Mệnh, bạn không chịu được sự cũ kỹ. Thấy sai là muốn đập đi làm lại, nên đời bạn có nhiều lần bắt đầu và ít khi hối tiếc.",
        "Phá Quân ở Phụ Mẫu là gia đình từng có biến động, hoặc bạn đi con đường khác hẳn mong đợi của cha mẹ. Khoảng cách ấy thường ngắn lại khi bạn đã tự đứng được.",
        "Phá Quân vào Phúc Đức khiến lòng khó yên một chỗ. Bạn cần thấy đời mình đang đi tới đâu đó, dừng lâu quá sẽ tự tìm chuyện để thay đổi.",
        "Phá Quân ở Điền Trạch hay sửa nhà, đổi nhà, bán rồi mua lại. Của cũ khó giữ nguyên, cái tự làm ra ở nửa sau cuộc đời mới bền.",
        "Phá Quân ở Quan Lộc hợp mở đường, dọn đống đổ nát, dựng cái mới. Bạn giỏi giai đoạn đầu, còn khi việc đã vào nếp thì bạn bắt đầu nhìn ra cửa sổ.",
        "Phá Quân ở Nô Bộc bạn bè đến và đi theo từng chặng. Có người giúp bạn rất lớn, cũng có người khiến bạn trả giá, nên chọn người hùn vốn phải chậm lại.",
        "Phá Quân ở Thiên Di đi xa là đổi vận. Bạn không ngại chỗ lạ, chỉ là đường đi ít khi thẳng, kế hoạch thường phải viết lại giữa chừng.",
        "Phá Quân ở Tật Ách dễ hao sức vì sống theo từng đợt cao trào. Dốc hết rồi cạn, cơ thể cần nhịp đều hơn mức bạn đang cho nó.",
        "Phá Quân ở Tài Bạch tiền vào mạnh, ra cũng mạnh. Bạn dám bỏ vốn cho cái mới, có tiền mà để yên lại thấy phí.",
        "Phá Quân ở Tử Tức cho con phá cách, không theo khuôn. Nuôi con kiểu này mệt hơn, nhưng đứa trẻ thường làm được điều bạn không nghĩ tới.",
        "Phá Quân ở Phu Thê dễ có những lần hợp tan hoặc phải làm lại từ đầu, có khi với chính người cũ. Hôn nhân bền khi hai người cho phép nhau thay đổi.",
        "Phá Quân ở Huynh Đệ là anh em khác tính, khác đường. Có thể từng xích mích lớn, sau này mỗi người yên phận rồi lại dễ nói chuyện hơn."
    ])
};

exports.EMPTY_PALACE = byPalace([
    "Mệnh không có chính tinh, nghĩa là bạn không bị đóng khung vào một mẫu tính cách. Bạn chịu ảnh hưởng của môi trường nhiều hơn người khác, ở với ai lâu thì giống người ấy một phần.",
    "Cung Phụ Mẫu để trống chính tinh: quan hệ với cha mẹ không theo một khuôn cố định, gần hay xa tùy từng giai đoạn. Bạn phải tự tìm nhiều thứ mà nhà khác có sẵn.",
    "Phúc Đức không có chính tinh nên tâm trạng bạn dễ đổi theo hoàn cảnh. Ở chỗ yên thì yên, vào chỗ rối là rối theo, vì thế chọn nơi sống và người ở cạnh rất quan trọng.",
    "Điền Trạch trống chính tinh: nhà cửa đến muộn hoặc qua vài lần thay đổi mới định. Của ông bà để lại không phải chỗ dựa chính.",
    "Quan Lộc không có chính tinh, đường nghề nghiệp vì vậy ít khi rõ từ đầu. Bạn thường đi qua vài công việc rồi mới biết mình hợp gì, và điều đó không phải là chậm.",
    "Nô Bộc trống chính tinh: bạn bè thay đổi theo từng chặng đời. Bạn thích nghi được với nhiều kiểu người, bù lại khó gọi tên ai là tri kỷ.",
    "Thiên Di không có chính tinh, ra ngoài bạn khá linh hoạt, người ta nhìn bạn mỗi nơi một kiểu. Gặp môi trường tốt thì lên rất nhanh, gặp chỗ không hợp cũng nhạt đi nhanh.",
    "Tật Ách trống chính tinh lại là điều nhẹ nhõm, vì không có khuynh hướng nào quá nặng. Sức khỏe tốt hay kém chủ yếu theo nếp sống bạn đang có.",
    "Tài Bạch không có chính tinh: tiền không đến từ một nguồn duy nhất. Có giai đoạn dư, có giai đoạn chỉ vừa đủ, và cách bạn quản lý quyết định nhiều hơn cách bạn kiếm.",
    "Tử Tức trống chính tinh: chuyện con cái ít theo dự tính, có thể muộn hoặc đến lúc bạn chưa sẵn sàng. Con chịu ảnh hưởng của nếp nhà rất mạnh.",
    "Phu Thê không có chính tinh nên bạn khó nói trước mình hợp kiểu người nào. Tình cảm định hình dần qua va chạm, và người đến sau thường khác hẳn người đến trước.",
    "Huynh Đệ trống chính tinh: anh em không quá gắn, cũng không hẳn xa. Có việc thì tìm đến nhau, bình thường mỗi người sống đời mình."
]);

exports.STAR_BORROW = {
    "tu-vi": "Tử Vi từ {opp} chiếu sang, nên tuy cung trống mà vẫn có nét tự trọng, không chịu lép vế.",
    "liem-trinh": "Liêm Trinh từ {opp} chiếu sang thêm vào sự rạch ròi, có lúc hơi gắt.",
    "thien-dong": "Thiên Đồng từ {opp} chiếu sang làm mọi chuyện mềm đi, dễ thương lượng và cũng dễ đổi ý.",
    "vu-khuc": "Vũ Khúc từ {opp} chiếu sang đem theo tính thực tế, đã làm là muốn thấy kết quả.",
    "thai-duong": "Thái Dương từ {opp} chiếu sang cho thêm hơi ấm và sự hào phóng, kèm một chút thích được công nhận.",
    "thien-co": "Thiên Cơ từ {opp} chiếu sang khiến bạn tính toán nhiều phương án trước khi chọn.",
    "thien-phu": "Thiên Phủ từ {opp} chiếu sang giữ cho mọi thứ không đi quá xa, có gì cũng chừa lại một phần.",
    "thai-am": "Thái Âm từ {opp} chiếu sang đưa vào sự tinh tế, nhiều điều cảm thấy mà không nói.",
    "tham-lang": "Tham Lang từ {opp} chiếu sang làm chỗ này thêm màu sắc, nhiều cơ hội và cũng nhiều cám dỗ.",
    "cu-mon": "Cự Môn từ {opp} chiếu sang nên lời ăn tiếng nói ở đây có sức nặng, nói khéo thì được việc, nói hớ thì mất công gỡ.",
    "thien-tuong": "Thiên Tướng từ {opp} chiếu sang cho sự đứng đắn, việc gì cũng muốn vẹn cả đôi bên.",
    "thien-luong": "Thiên Lương từ {opp} chiếu sang như có người lớn đứng sau lưng, khó thì khó nhưng hay có lối ra.",
    "that-sat": "Thất Sát từ {opp} chiếu sang thêm sự quyết liệt, đã đến lúc là làm chứ không chờ.",
    "pha-quan": "Phá Quân từ {opp} chiếu sang khiến chỗ này hay thay đổi, cái mới đến khi cái cũ còn chưa dọn xong."
};

exports.STAR_BRIGHT = {
    "tu-vi": "Tử Vi sáng nên cái uy của bạn là uy thật, người ta nghe vì phục.",
    "liem-trinh": "Liêm Trinh sáng thì sự cứng rắn trở thành bản lĩnh, ít khi quá lời.",
    "thien-dong": "Thiên Đồng sáng cho thấy sự mềm mỏng này là phúc, đi đến đâu cũng có người thương.",
    "vu-khuc": "Vũ Khúc sáng nên công sức bỏ ra thường thu lại được thành của cải thấy rõ.",
    "thai-duong": "Thái Dương sáng nên lòng nhiệt tình được đáp lại, danh tiếng lên cùng công việc.",
    "thien-co": "Thiên Cơ sáng thì cái tính toán ấy sắc bén, nhiều việc bạn đoán được trước khi nó tới.",
    "thien-phu": "Thiên Phủ sáng là kho đầy, tính cẩn thận của bạn có thành quả đi kèm.",
    "thai-am": "Thái Âm sáng nên sự nhạy cảm thành trực giác tốt, ít khi nhìn lầm người.",
    "tham-lang": "Tham Lang sáng giúp cái ham muốn có đích đến, tài lẻ cũng dùng được vào việc lớn.",
    "cu-mon": "Cự Môn sáng thì lời nói có trọng lượng, tranh luận mà người nghe vẫn nể.",
    "thien-tuong": "Thiên Tướng sáng nên sự tử tế này có lực, bạn bênh ai là bênh được.",
    "thien-luong": "Thiên Lương sáng là phúc ấm dày, trong rủi thường có may.",
    "that-sat": "Thất Sát sáng nên sự liều lĩnh có tính toán, đánh đâu ra đấy.",
    "pha-quan": "Phá Quân sáng thì phá rồi dựng được, sau mỗi lần thay đổi bạn đều khá hơn trước."
};

exports.STAR_DIM = {
    "tu-vi": "Tử Vi ở đây không được sáng, nên có lúc bạn muốn quyền mà thiếu người theo, phải tự làm nhiều hơn chỉ đạo.",
    "liem-trinh": "Liêm Trinh hãm khiến sự thẳng thắn dễ thành gay gắt, chuyện nhỏ cũng có thể đi tới chỗ phân thắng thua.",
    "thien-dong": "Thiên Đồng yếu thế nên sự dễ tính đôi khi thành buông xuôi, việc cần quyết lại cứ để đó.",
    "vu-khuc": "Vũ Khúc hãm nghĩa là làm nhiều mà giữ khó, có những năm công một đằng tiền một nẻo.",
    "thai-duong": "Thái Dương không sáng nên bạn làm ơn mà ít được nhắc tới, mệt vì cho đi nhiều hơn nhận.",
    "thien-co": "Thiên Cơ hãm thì tính nhiều mà quyết không kịp, cơ hội đi qua trong lúc còn đang cân nhắc.",
    "thien-phu": "Thiên Phủ yếu nên sự cẩn thận dễ thành lo thiếu, có rồi vẫn thấy chưa đủ.",
    "thai-am": "Thái Âm hãm khiến nỗi buồn ở lại lâu hơn bình thường, và bạn hay tự đoán ý người khác theo hướng xấu.",
    "tham-lang": "Tham Lang hãm nên dễ bị cái vui trước mắt kéo đi, việc chính phải làm bù vào ban đêm.",
    "cu-mon": "Cự Môn hãm thì thị phi nhiều hơn, có khi mình nói đúng mà vẫn mang tiếng.",
    "thien-tuong": "Thiên Tướng hãm khiến sự cả nể thành gánh nặng, bênh người mà chính mình chịu thiệt.",
    "thien-luong": "Thiên Lương yếu thế nên lời khuyên của bạn ít người nghe, còn việc người khác thì bạn vẫn cứ lo.",
    "that-sat": "Thất Sát hãm thì nóng vội thắng tính toán, vài lần vấp đau mới học được cách chờ.",
    "pha-quan": "Phá Quân hãm khiến việc đập bỏ dễ hơn việc dựng lại, có lúc bạn trắng tay rồi mới thấy mình hơi vội."
};

exports.TRANSFORM_PALACE = {
    "Hóa Lộc": byPalace([
        "Hóa Lộc ngay tại Mệnh là lộc đi theo người: bạn dễ được yêu mến, đói kém mấy cũng có người đưa tay ra.",
        "Hóa Lộc ở đây cho bạn hưởng được từ cha mẹ, không hẳn là tiền, có khi là một mối quan hệ hay một nghề.",
        "Hóa Lộc vào Phúc Đức là người biết hưởng. Của ngon vật lạ, chuyến đi vui, bạn đều có duyên gặp.",
        "Hóa Lộc ở Điền Trạch là lộc về nhà, mua bán đất đai có lời hoặc nhà càng ở càng khá.",
        "Hóa Lộc làm công việc sinh tiền thật sự, nghề chọn đúng thì thu nhập lên nhanh.",
        "Hóa Lộc ở cung bạn bè nghĩa là bạn khá lên nhờ người khác, và cũng hay chi tiền cho họ.",
        "Hóa Lộc ở ngoài đường: càng đi, càng gặp gỡ, càng có tiền. Ngồi nhà chờ thì lộc này không tới.",
        "Hóa Lộc ở Tật Ách đỡ cho sức khỏe, có bệnh cũng gặp may, chỉ hơi dễ lên cân vì ăn ngon.",
        "Hóa Lộc đóng ngay cung tiền là điều nhiều người mong, tiền đến khá tự nhiên và thường từ hơn một nguồn.",
        "Hóa Lộc ở Tử Tức cho con có lộc, nhà thường khá lên từ khi có con.",
        "Hóa Lộc ở Phu Thê là được nhờ bạn đời, cưới xong làm ăn dễ thở hơn.",
        "Hóa Lộc ở Huynh Đệ cho anh em làm ăn được và không tính toán với bạn."
    ]),
    "Hóa Quyền": byPalace([
        "Hóa Quyền tại Mệnh làm bạn cứng cỏi hơn vẻ ngoài. Đã nhận là làm tới, và rất khó chịu nếu phải xin phép từng việc.",
        "Hóa Quyền cho cha mẹ tiếng nói lớn trong đời bạn, kể cả khi bạn đã trưởng thành.",
        "Hóa Quyền vào Phúc Đức khiến bạn khắt khe với chính mình, chưa làm xong thì chưa cho phép vui.",
        "Hóa Quyền ở Điền Trạch là bạn nắm quyền quyết trong chuyện nhà cửa, và thường quyết đúng.",
        "Hóa Quyền nằm đúng cung công việc, chức vụ và trách nhiệm của bạn tăng cùng nhau, khó có cái này mà thiếu cái kia.",
        "Hóa Quyền ở Nô Bộc đưa bạn đến cạnh những người có thế lực; nhờ được, nhưng họ cũng muốn bạn theo ý họ.",
        "Hóa Quyền ở Thiên Di khiến bạn ra ngoài mạnh dạn hẳn, dám nhận việc lớn trước mặt người lạ.",
        "Hóa Quyền ở Tật Ách là kiểu cố thêm chút nữa. Sức có thật, nhưng bị dùng quá tay.",
        "Hóa Quyền cho bạn quyền quyết về tiền, hợp tự cầm vốn hơn là chờ người khác chia phần.",
        "Hóa Quyền ở Tử Tức thì con mạnh mẽ, có lúc nắm quyền cả nhà.",
        "Hóa Quyền ở Phu Thê cho người bạn đời giỏi giang và có tiếng nói, hai người cần thống nhất ai quyết việc gì.",
        "Hóa Quyền ở Huynh Đệ là có người anh em rất có bản lĩnh, giúp bạn nhưng muốn bạn nghe."
    ]),
    "Hóa Khoa": byPalace([
        "Hóa Khoa tại Mệnh cho bạn cái danh sáng sủa, học hành thi cử có duyên, gặp nạn cũng có người gỡ giúp.",
        "Hóa Khoa cho thấy cha mẹ coi trọng việc học, và tên tuổi gia đình có lúc giúp bạn mở cửa.",
        "Hóa Khoa vào Phúc Đức làm bạn thanh thản hơn nhờ hiểu biết, đọc một cuốn sách hay cũng đủ nguôi.",
        "Hóa Khoa giúp giấy tờ nhà đất sáng rõ, nhà gần trường học hoặc nơi dân trí cao thì hợp.",
        "Hóa Khoa đưa tên bạn đi trước công việc, bằng cấp và chuyên môn là thứ mở cửa thăng tiến.",
        "Hóa Khoa ở Nô Bộc cho bạn quen người có học, một lời giới thiệu của họ đáng giá hơn tiền.",
        "Hóa Khoa ở Thiên Di để lại tiếng tốt ở nơi bạn đi qua, người ta nhớ bạn như một người đàng hoàng.",
        "Hóa Khoa ở Tật Ách là sao giải, có chuyện thì gặp đúng người đúng lúc.",
        "Hóa Khoa ở Tài Bạch cho tiền từ chuyên môn, không ào ạt nhưng sạch sẽ và ổn định.",
        "Hóa Khoa ở Tử Tức thì con sáng dạ, có thành tích để cha mẹ nở mày nở mặt.",
        "Hóa Khoa ở Phu Thê đem lại người bạn đời hiểu biết, giận nhau vẫn giữ được phép lịch sự.",
        "Hóa Khoa ở Huynh Đệ là anh em có người học giỏi, làm gương hoặc chỉ đường cho bạn."
    ]),
    "Hóa Kỵ": byPalace([
        "Hóa Kỵ tại Mệnh khiến bạn hay tự làm khó mình. Người khác quên rồi bạn vẫn còn nghĩ, và ít khi thấy mình làm đủ tốt.",
        "Hóa Kỵ ở Phụ Mẫu để lại một nút thắt với cha mẹ, thường là chuyện kỳ vọng mà không bên nào nói hẳn ra.",
        "Hóa Kỵ vào Phúc Đức làm lòng khó thảnh thơi, đang vui vẫn thấp thỏm sợ có chuyện.",
        "Hóa Kỵ ở Điền Trạch hay vướng thủ tục hoặc bất đồng về nhà cửa, việc này đáng làm chậm và kỹ.",
        "Hóa Kỵ ở Quan Lộc là chỗ gai nhất của đường công việc: có năng lực nhưng hay gặp thay đổi nhân sự, hiểu lầm, việc làm rồi phải làm lại.",
        "Hóa Kỵ ở Nô Bộc nhắc bạn từng hoặc sẽ có lúc buồn vì bạn bè, phần nhiều do tiền hoặc do nói hộ nhau.",
        "Hóa Kỵ ở Thiên Di khiến việc bên ngoài hay trục trặc phút chót, đi lại và thỏa thuận nên chừa phần dự phòng.",
        "Hóa Kỵ ở Tật Ách là những mệt mỏi dai dẳng, không nặng nhưng cứ trở lại khi bạn lo nghĩ.",
        "Hóa Kỵ ở Tài Bạch làm tiền hay kẹt đúng lúc cần, hoặc kiếm được mà lo âu nhiều hơn vui.",
        "Hóa Kỵ ở Tử Tức là nỗi lo về con, thường nhiều hơn mức thực tế cần lo.",
        "Hóa Kỵ ở Phu Thê báo có những điều nghẹn lại giữa hai người, để lâu thì nặng, nói ra sớm thì nhẹ.",
        "Hóa Kỵ ở Huynh Đệ có chuyện khó nói trong nhà, hay dính tới tiền bạc hoặc cảm giác bên trọng bên khinh."
    ])
};

exports.PAIR_PALACE = [
    { names: ["Địa Không", "Địa Kiếp"], tone: "challenge", lines: byPalace([
        "{s} khiến đời bạn có những khúc rẽ không báo trước. Được mất đều nhanh, nên bạn sớm hiểu chẳng có gì là giữ được mãi.",
        "{s} làm sự giúp đỡ từ cha mẹ lúc có lúc không, có những việc bạn phải tự xoay một mình.",
        "{s} đem lại những lúc trống rỗng khó gọi tên. Cũng nhờ vậy bạn nghĩ sâu và hợp với những thứ thuộc về tinh thần.",
        "{s} cảnh báo chuyện nhà đất dễ hụt, thứ tưởng nắm chắc có thể tuột vào phút cuối.",
        "{s} làm đường công danh có lần đứt gánh, đang yên lại phải bắt đầu ở chỗ khác. Việc sáng tạo, công nghệ thì đỡ bị ảnh hưởng hơn.",
        "{s} nhắc chuyện tin nhầm người. Cho mượn tiền và hùn vốn là hai cửa hao nhất.",
        "{s} làm chuyến đi, chuyến chuyển chỗ hay có biến, kế hoạch A thường phải nhường cho kế hoạch B.",
        "{s} khiến sức khỏe lên xuống thất thường, những lúc mệt hay đến khi bạn chủ quan nhất.",
        "{s} là túi thủng: tiền vào rồi ra lúc nào không hay. Những khoản đầu tư hứa lời nhanh là chỗ mất nặng nhất.",
        "{s} làm chuyện con cái có lúc hụt hẫng, hoặc kế hoạch bạn đặt cho con không đi như ý.",
        "{s} để lại khoảng trống trong tình cảm, có người đi rồi mà mãi sau bạn mới hiểu vì sao.",
        "{s} khiến anh em khó nhờ nhau lâu dài, có giúp cũng từng lúc."
    ]) },
    { names: ["Kình Dương", "Đà La"], tone: "challenge", lines: byPalace([
        "{s} làm tính bạn có góc cạnh. Bị ép là phản ứng, còn đã giận thì giận lâu hơn mình muốn.",
        "{s} tạo va chạm với cha mẹ, nhất là những năm bạn muốn tự quyết.",
        "{s} khiến bạn khó tha cho mình, chuyện cũ như cái dằm, thỉnh thoảng lại nhói.",
        "{s} làm việc nhà đất chậm và lắm tranh cãi, ít khi suôn sẻ ngay lần đầu.",
        "{s} đưa cạnh tranh vào công việc. Bạn có đối thủ thật, có việc bị trì hoãn thật, và cũng nhờ vậy mà lì hơn người.",
        "{s} cho thấy trong đám bạn có người ganh ngầm hoặc hứa rồi để đó.",
        "{s} khiến ra ngoài dễ đụng chạm, đi đường và lời ăn tiếng nói đều cần chậm một nhịp.",
        "{s} hay để lại dấu vết nhỏ: va quệt, đau mỏi, chỗ đau cũ gặp trời trở là nhắc.",
        "{s} làm đồng tiền phải giành mới có, và hay bị chậm trả.",
        "{s} khiến cha mẹ con cái dễ gắt nhau, thương mà nói câu nào cũng thành trách.",
        "{s} là những trận cãi nhau không ai chịu nhường, hoặc im lặng kéo cả tuần.",
        "{s} làm anh em khắc khẩu, bàn chuyện chung là dễ to tiếng."
    ]) },
    { names: ["Hỏa Tinh", "Linh Tinh"], tone: "challenge", lines: byPalace([
        "{s} cho bạn cái nóng bên trong. Có người thấy ngay, có người chỉ biết khi nó đã bùng.",
        "{s} làm không khí với cha mẹ lúc ấm lúc gắt, chuyện nhỏ cũng bốc lên nhanh.",
        "{s} khiến tâm trạng chuyển rất nhanh, sáng hăng hái mà tối đã muốn bỏ hết.",
        "{s} ở Điền Trạch nhắc chuyện điện, lửa, đồ đạc hư hỏng bất ngờ, và những lần chuyển nhà gấp.",
        "{s} đẩy công việc thành từng đợt cháy hạn, bạn làm được nhưng cái giá là kiệt sức sau đó.",
        "{s} làm quan hệ bạn bè nóng lạnh thất thường, thân nhanh mà cạch mặt cũng nhanh.",
        "{s} khiến ra ngoài dễ nóng nảy, một câu khó nghe là đủ hỏng cả buổi.",
        "{s} hay gây những cơn mệt, sốt, viêm đến nhanh đi nhanh, nhất là khi thiếu ngủ.",
        "{s} làm bạn tiêu tiền theo cơn, mua lúc bực hoặc lúc vui đều khó dừng.",
        "{s} cho con hiếu động, nóng tính, dỗ thì được chứ dọa thì càng hăng.",
        "{s} làm tình yêu bùng lên rất nhanh và cũng hay cháy sém vì một phút nóng giận.",
        "{s} khiến anh em dễ cáu với nhau rồi lại thôi, chỉ sợ câu nói lúc nóng."
    ]) },
    { names: ["Tả Phù", "Hữu Bật"], tone: "support", lines: byPalace([
        "{s} bên cạnh nên bạn hiếm khi phải làm một mình, có việc là tự nhiên có người ghé vai.",
        "{s} cho cha mẹ hoặc họ hàng đứng sau đỡ bạn, có khi họ giúp mà không kể.",
        "{s} giúp bạn lúc xuống tinh thần vẫn có người để gọi.",
        "{s} làm chuyện nhà cửa có người góp tay, từ góp vốn đến trông nom.",
        "{s} cho bạn cộng sự tốt, làm nhóm hơn hẳn làm lẻ.",
        "{s} đóng ở Nô Bộc là đúng chỗ nhất: bạn bè giúp thật, giúp cả khi không có lợi gì.",
        "{s} khiến đi đâu cũng có người dẫn đường, chỗ lạ thành quen rất nhanh.",
        "{s} đỡ cho lúc đau ốm, luôn có người chăm và đưa đi khám.",
        "{s} giúp tiền bạc có người mách nước, lúc kẹt xoay được.",
        "{s} khiến việc nuôi con có nhiều tay đỡ, con cũng dễ được người ngoài quý.",
        "{s} làm hai người biết đỡ việc cho nhau; mặt khác, người ngoài góp ý vào chuyện của hai bạn hơi nhiều.",
        "{s} cho anh em biết đùm bọc, một người có chuyện là cả nhà xúm vào."
    ]) },
    { names: ["Thiên Khôi", "Thiên Việt"], tone: "support", lines: byPalace([
        "{s} là quý nhân đi cùng Mệnh. Ở những khúc khó nhất thường có một người lớn hơn, giỏi hơn chìa tay ra.",
        "{s} cho cha mẹ hoặc thầy cô là người mở đường đầu tiên của bạn.",
        "{s} khiến bạn hay gặp đúng cuốn sách, đúng người thầy vào lúc cần.",
        "{s} giúp mua nhà gặp mối tốt, có người đáng tin chỉ chỗ.",
        "{s} cho bạn được cấp trên để mắt, đề bạt đến từ việc có người nhắc tên bạn.",
        "{s} đưa vào danh bạ của bạn vài người có tầm, giữ quan hệ tử tế là đủ.",
        "{s} làm ra ngoài hay gặp quý nhân, đôi khi chỉ là người ngồi cạnh trên một chuyến đi.",
        "{s} giúp có bệnh thì gặp thầy giỏi.",
        "{s} đem đến cơ hội kiếm tiền qua người giới thiệu, ít phải tự đi gõ cửa.",
        "{s} cho con được thầy cô quý, học hành có người dìu.",
        "{s} khiến duyên thường đến qua mai mối, bạn bè hoặc người lớn giới thiệu.",
        "{s} là trong anh em có người làm nên, kéo được bạn lên cùng."
    ]) },
    { names: ["Văn Xương", "Văn Khúc"], tone: "support", lines: byPalace([
        "{s} cho bạn khiếu chữ nghĩa, nói viết có duyên, học cái gì cũng vào.",
        "{s} là nếp nhà quý sự học, bạn được khuyến khích đọc và nói lên ý mình.",
        "{s} khiến bạn tìm thấy sự yên lòng trong âm nhạc, sách vở hoặc một môn nghệ thuật.",
        "{s} làm nhà cửa có gu, thế nào cũng có một góc sách hoặc vài món đồ đẹp.",
        "{s} hợp nghề dùng chữ, dùng lời, dùng giấy tờ. Một bản trình bày tốt có thể thay đổi vị trí của bạn.",
        "{s} đưa đến những người bạn hay chữ, nói chuyện mãi không hết.",
        "{s} giúp bạn ra ngoài ăn nói lưu loát, dễ ghi điểm khi phỏng vấn hoặc thuyết trình.",
        "{s} cho thấy bạn nhạy cảm, đầu óc mệt trước chân tay.",
        "{s} đưa tiền đến từ kiến thức, hợp đồng, bản quyền, dạy học.",
        "{s} cho con sáng, có năng khiếu ngôn ngữ hoặc nghệ thuật.",
        "{s} làm tình cảm có chữ nghĩa, thư từ, những câu nói nhớ lâu.",
        "{s} là anh em có học, nói chuyện hợp."
    ]) }
];

exports.STAR_CLAUSE = {
    "Lộc Tồn": "giữ phần lộc chắc, đến chậm nhưng ở lại",
    "Tả Phù": "đưa người tới giúp",
    "Hữu Bật": "cho thêm một người đỡ việc",
    "Văn Xương": "giúp giấy tờ, học hành sáng sủa",
    "Văn Khúc": "cho lời nói có duyên",
    "Thiên Khôi": "mang tới quý nhân lớn tuổi",
    "Thiên Việt": "cho gặp quý nhân đúng lúc",
    "Thiên Mã": "thúc phải đi, phải đổi chỗ",
    "Quốc Ấn": "đem lại sự tin cậy và danh phận chính thức",
    "Đào Hoa": "tăng duyên và sức hút",
    "Hồng Loan": "đánh thức chuyện tình cảm, cưới hỏi",
    "Thiên Hỷ": "báo tin vui",
    "Thiên Giải": "gỡ bớt việc rắc rối",
    "Địa Giải": "làm nhẹ những chuyện nặng nề",
    "Giải Thần": "mở đường hòa giải",
    "Ân Quang": "cho ơn nghĩa được đáp lại",
    "Thiên Quý": "đem tới người quý mến mà giúp",
    "Thiên Thọ": "cho sức bền và sự điềm đạm",
    "Thiên Phúc": "để lại phúc đỡ lúc khó",
    "Thiên Quan": "cho người có chức trách đỡ lời",
    "Thiên Đức": "giữ mọi chuyện trong lẽ phải",
    "Nguyệt Đức": "làm dịu những lúc căng",
    "Bát Tọa": "giữ được chỗ ngồi vững",
    "Tam Thai": "giúp lên dần từng bậc",
    "Thai Phụ": "giúp giấy tờ, bằng cấp trọn vẹn",
    "Phong Cáo": "đem lại lời khen và sự công nhận",
    "Long Trì": "thêm vẻ sang và sự nể trọng",
    "Phượng Các": "thêm nét đẹp và khiếu thẩm mỹ",
    "Hoa Cái": "cho gu riêng và chút kiêu hãnh",
    "Đường Phù": "làm mọi thứ đường hoàng, có nền nếp",
    "Thiên Tài": "cho tài ứng biến",
    "Thiên Trù": "thêm lộc ăn uống",
    "Thiên Y": "giúp chăm sóc và hồi phục",
    "Lưu Niên Văn Tinh": "khơi chuyện học và viết lách",
    "Đẩu Quân": "khiến việc gì cũng phải kỹ càng, chắc chắn",
    "Kình Dương": "gây va chạm trực diện",
    "Đà La": "kéo mọi việc chậm lại",
    "Địa Không": "làm hụt điều đang tính",
    "Địa Kiếp": "gây hao tổn bất ngờ",
    "Hỏa Tinh": "châm vào chỗ nóng nảy",
    "Linh Tinh": "để cơn bực âm ỉ bên trong",
    "Thiên Hình": "đòi kỷ luật và đúng luật lệ",
    "Thiên Khốc": "gợi chuyện buồn cũ",
    "Thiên Hư": "gây cảm giác lo hão, được rồi vẫn thấy thiếu",
    "Cô Thần": "khiến bạn hay thu mình",
    "Quả Tú": "khiến bạn giữa đông người vẫn thấy lẻ",
    "Kiếp Sát": "đưa tới việc gấp không kịp trở tay",
    "Phá Toái": "gây hao vặt, đổ vỡ nhỏ",
    "Thiên Không": "khiến việc sắp xong lại đổi",
    "Lưu Hà": "cuốn vào những chuyện trôi nổi khó giữ",
    "Thiên La": "tạo cảm giác bị vây, muốn bung ra mà chưa được",
    "Địa Võng": "níu lại bởi trách nhiệm cũ",
    "Thiên Riêu": "làm lòng dễ xao động, đa nghi",
    "Thiên Sứ": "để lại việc tồn phải dọn",
    "Thiên Thương": "gây mệt vì chuyện của người khác",
    "Hóa Lộc": "mở đường cho tiền bạc và cơ hội",
    "Hóa Quyền": "trao thêm quyền và thêm việc",
    "Hóa Khoa": "cho tiếng tốt và người gỡ rối",
    "Hóa Kỵ": "gây vướng mắc, nói một đằng người ta hiểu một nẻo",
    "Thái Tuế": "khiến lời nói và giấy tờ phải cẩn thận hơn",
    "Tang Môn": "dễ đem lại chuyện buồn lo trong nhà",
    "Bạch Hổ": "gây căng thẳng, tranh chấp",
    "Nguyệt": "đánh dấu nơi việc của tháng tụ về",
    "Nhật": "đánh dấu nơi việc của ngày tụ về",
    "Thời": "đánh dấu nơi việc của giờ này tụ về"
};

exports.PORTRAIT = {
    "tu-vi": "Bạn là người có trục riêng. Trong một nhóm, dù không ai bầu, người ta vẫn quay sang nhìn bạn khi cần quyết. Bạn thích điều đó hơn bạn thừa nhận, và cũng mệt vì điều đó hơn bạn thừa nhận.",
    "liem-trinh": "Bạn sống có nguyên tắc và không giấu chuyện đó. Người hợp thì quý sự thẳng thắn, người không hợp thì thấy bạn khó. Sau vẻ cứng ấy là một người rất để tâm chuyện mình có bị đối xử công bằng không.",
    "thien-dong": "Bạn là người dễ thương theo đúng nghĩa: ở gần thấy nhẹ. Bạn biết lùi, biết làm hòa, biết tìm niềm vui trong ngày thường. Cái khó là khi bạn bực thật thì ít ai nhận ra, vì bạn vẫn cười.",
    "vu-khuc": "Bạn tin vào việc làm hơn lời nói. Hứa ít, giữ lời nhiều, và đánh giá người khác cũng theo cách ấy. Người ở cạnh lâu mới biết bạn sống tình cảm, vì bạn thể hiện bằng cách lo cho họ chứ ít khi nói.",
    "thai-duong": "Bạn sống hướng ra ngoài và cho đi khá tự nhiên. Ai nhờ cũng khó từ chối, thấy chuyện bất bình thì lên tiếng. Bạn cần được ghi nhận, và chẳng có gì phải ngại khi thừa nhận điều đó.",
    "thien-co": "Bạn là người nghĩ nhiều, nghĩ nhanh và nghĩ trước. Trong khi người khác còn hỏi chuyện gì xảy ra, bạn đã có ba phương án. Phương án nào cũng có lý, nên cái khó nhất của bạn là chọn.",
    "thien-phu": "Bạn cho người ta cảm giác yên tâm. Việc giao cho bạn thì không phải nhắc, tiền gửi bạn thì không phải đếm. Bạn không thích mạo hiểm, và thường đúng, trừ vài lần đáng ra nên bước sớm hơn.",
    "thai-am": "Bạn để ý những điều người khác bỏ qua: một thoáng đổi giọng, một ánh mắt. Bạn ít nói ra mình thấy gì, chỉ lặng lẽ điều chỉnh. Vì vậy ai cũng thấy bạn dịu, còn bạn thì nhiều hôm mệt mà không kể.",
    "tham-lang": "Bạn có sức sống và có duyên. Chỗ có bạn thường vui hơn chỗ không có bạn. Bạn tò mò với gần như mọi thứ, và lần nào bắt đầu cũng hào hứng thật, dù không phải lần nào cũng đi tới cùng.",
    "cu-mon": "Bạn có con mắt nhìn ra chỗ chưa ổn. Nghe ai nói xong, trong đầu bạn tự động có câu hỏi thứ hai. Đó là tài, và cũng là lý do người mới quen hay nghĩ bạn khó tính.",
    "thien-tuong": "Bạn là người tử tế có chừng mực. Ăn mặc, lời nói, cách làm việc đều muốn cho tươm tất. Người ta tìm đến bạn khi cần một người công bằng, và bạn ít khi kể rằng đứng giữa thật ra rất mệt.",
    "thien-luong": "Bạn có vẻ chín chắn của người từng trải, kể cả khi còn trẻ. Bạn lo cho người khác theo bản năng và khó làm ngơ trước chuyện sai. Có điều bạn cũng hay mang chuyện của họ về nghĩ tiếp.",
    "that-sat": "Bạn là người của những lúc khó. Khi mọi người hoảng thì bạn bình tĩnh, việc cần quyết thì bạn quyết. Đổi lại, bạn không giỏi chờ, không giỏi vòng vo, và ít khi nói rằng mình cũng cần được đỡ.",
    "pha-quan": "Bạn không sợ bắt đầu lại, thậm chí thích thế. Cái gì đã hết hợp thì bạn bỏ, kể cả khi người khác tiếc hộ. Đời bạn vì vậy nhiều chương, mỗi chương gần như một người khác."
};

exports.EMPTY_PORTRAIT = "Bạn khó gói trong một câu. Với người này bạn sôi nổi, với người kia bạn trầm, và cả hai đều thật. Bạn học nhanh từ những người ở quanh mình, nên chọn ở cạnh ai chính là chọn mình sẽ thành người thế nào.";

exports.STRESS = {
    "tu-vi": "Lúc bị dồn, bạn thu quyền về tay mình và tự làm hết. Việc vẫn xong, nhưng người xung quanh thấy mình thừa.",
    "liem-trinh": "Lúc bị dồn, bạn trở nên lạnh và rất chính xác. Bạn nói đúng chỗ đau của người khác, rồi về nhà lại nghĩ mãi về câu đó.",
    "thien-dong": "Lúc bị dồn, phản xạ đầu tiên của bạn là tránh đi cho qua chuyện. Chỉ khi không tránh được nữa bạn mới ngồi xuống giải quyết, và thường giải quyết khá ổn.",
    "vu-khuc": "Lúc bị dồn, bạn vùi vào việc. Bận rộn giúp bạn khỏi phải nói mình đang buồn, còn người thân thì chỉ thấy bạn đi sớm về muộn.",
    "thai-duong": "Lúc bị dồn, bạn càng tỏ ra ổn và càng lo cho người khác. Đến khi kiệt thì nổi nóng một lần, làm ai cũng bất ngờ.",
    "thien-co": "Lúc bị dồn, bạn nghĩ vòng quanh. Mỗi phương án lại mở ra một nỗi lo mới, và thứ kéo bạn ra thường là một hạn chót.",
    "thien-phu": "Lúc bị dồn, bạn co lại, giữ chắc những gì đang có và không quyết gì thêm. Cách đó an toàn, nhưng có việc càng để càng đắt.",
    "thai-am": "Lúc bị dồn, bạn im. Trong đầu thì đã nói cả một cuộc đối thoại dài, chỉ có người kia là không được nghe.",
    "tham-lang": "Lúc bị dồn, bạn tìm chỗ vui để quên. Vài hôm thì tốt, lâu hơn thì chuyện cũ vẫn nằm nguyên đó chờ.",
    "cu-mon": "Lúc bị dồn, lời của bạn sắc hẳn lên. Bạn thắng lý, nhưng cái bạn thật sự muốn là được hiểu thì lại xa thêm.",
    "thien-tuong": "Lúc bị dồn, bạn cố làm vừa lòng tất cả. Đến khi không thể, bạn chọn cách tự nhận phần thiệt rồi buồn một mình.",
    "thien-luong": "Lúc bị dồn, bạn quay sang phân tích đúng sai. Lý lẽ giúp bạn đứng vững, có điều người bên cạnh lúc ấy có khi chỉ cần một cái ôm.",
    "that-sat": "Lúc bị dồn, bạn đánh thẳng. Nhiều lần nhờ vậy mà thoát, cũng vài lần cắt luôn cả những thứ đáng giữ.",
    "pha-quan": "Lúc bị dồn, bạn muốn bỏ hết để làm lại. Có khi đó là quyết định đúng nhất đời, có khi chỉ cần ngủ một giấc là thấy chưa đến mức ấy."
};

exports.EMPTY_STRESS = "Lúc bị dồn, bạn hay hỏi ý nhiều người và càng hỏi càng rối, vì ai nói cũng có phần đúng. Khi được ở yên một mình vài hôm, bạn thường tự biết phải làm gì.";

exports.BODY = {
    "Mệnh": "Mệnh và Thân ở cùng một cung nên trong ngoài của bạn khá thống nhất. Bạn nghĩ sao sống vậy, trước sau ít đổi. Ưu điểm rõ mà nhược điểm cũng rõ, và những bài học lớn thường lặp lại cho tới khi bạn chịu sửa đúng chỗ.",
    "Phúc Đức": "Thân đóng ở Phúc Đức: càng có tuổi, bạn càng sống theo điều làm mình yên lòng. Tiền và chức nhìn cũng thích, nhưng cái giữ bạn lại sau cùng là gia đình, gốc rễ và cảm giác sống không hổ thẹn.",
    "Quan Lộc": "Thân đóng ở Quan Lộc: từ khoảng ngoài ba mươi, công việc trở thành nơi bạn định nghĩa mình. Bạn khó vui nếu nghề nghiệp đứng yên, và người thân sẽ phải quen với việc đầu bạn luôn để một phần ở chỗ làm.",
    "Thiên Di": "Thân đóng ở Thiên Di: đời bạn mở ra nhờ đi. Ở nhà lâu thì bí, ra ngoài gặp người gặp việc là sáng ra. Nửa sau cuộc đời, bạn chịu ảnh hưởng của nơi mình đến nhiều hơn nơi mình sinh.",
    "Tài Bạch": "Thân đóng ở Tài Bạch: về sau, chuyện tiền chiếm một chỗ lớn trong các quyết định của bạn. Chưa hẳn vì tham, mà vì bạn thấy có tiền thì mới có quyền chọn. Bạn yên tâm về đời mình khi yên tâm về túi tiền.",
    "Phu Thê": "Thân đóng ở Phu Thê: người bạn đời ảnh hưởng tới bạn nhiều hơn bạn tưởng. Lấy đúng người, bạn khá lên trông thấy; ở với người không hợp, mọi mặt khác cũng ì theo. Nửa sau cuộc đời xoay quanh chuyện hai người."
};

exports.BUREAU = {
    "same": "Mệnh và Cục cùng hành, bạn với hoàn cảnh của mình khá hợp nhau. Bạn ít có cảm giác sinh nhầm chỗ, việc gì tới thì xử lý việc ấy.",
    "source-generates-target": "Mệnh sinh Cục, nghĩa là bạn cho đời nhiều hơn đời cho bạn. Làm gì cũng phải bỏ công trước, thành quả tới sau, và thường tới tay người khác một phần.",
    "target-generates-source": "Cục sinh Mệnh, hoàn cảnh đứng về phía bạn. Những lúc tưởng hết đường lại có một cửa mở, và bạn nên biết đó là may chứ không chỉ do mình giỏi.",
    "source-controls-target": "Mệnh khắc Cục, bạn phải vật lộn với hoàn cảnh nhưng là người thắng thế. Những gì có được đều do tự tay làm, nên bạn cũng khó thông cảm với người hay than.",
    "target-controls-source": "Cục khắc Mệnh, hoàn cảnh hay làm khó bạn. Nửa đầu cuộc đời vất vả hơn bạn bè cùng tuổi, đổi lại bạn chịu đòn tốt và ít khi bị chuyện nhỏ quật ngã.",
    "neutral": "Mệnh và Cục không sinh cũng không khắc nhau rõ, hoàn cảnh ít đẩy mà cũng ít cản. Đi nhanh hay chậm phần lớn do bạn."
};

exports.BEST = byPalace([
    "Chỗ thuận nhất của lá số nằm ngay ở chính bạn. Tính cách và khả năng tự xoay là vốn lớn nhất, đặt ở đâu cũng dùng được.",
    "Chỗ thuận nhất là cung Phụ Mẫu. Bạn có người đi trước đỡ lưng, và lời dạy từ nhà là thứ dùng được cả đời.",
    "Chỗ thuận nhất là cung Phúc Đức. Phúc nhà dày và nội tâm bền, nên bạn ngã được mà cũng đứng dậy được.",
    "Chỗ thuận nhất là cung Điền Trạch. Nhà cửa, tài sản lâu dài là nơi công sức của bạn đọng lại rõ nhất.",
    "Chỗ thuận nhất là cung Quan Lộc. Công việc là nơi bạn sáng nhất, đầu tư vào nghề gần như không phí.",
    "Chỗ thuận nhất là cung Nô Bộc. Bạn hơn người ở chỗ có người: bạn bè, cộng sự là của để dành thật sự.",
    "Chỗ thuận nhất là cung Thiên Di. Bạn hợp đi ra ngoài, vận may thường chờ ở nơi lạ hơn là nơi quen.",
    "Chỗ thuận nhất là cung Tật Ách. Có sức, hồi phục tốt là cái nền mà nhiều người phải ghen.",
    "Chỗ thuận nhất là cung Tài Bạch. Bạn có duyên với tiền, lúc túng cũng không túng lâu.",
    "Chỗ thuận nhất là cung Tử Tức. Con cái, học trò hoặc những thứ bạn tự tay gây dựng sẽ là niềm vui bền nhất.",
    "Chỗ thuận nhất là cung Phu Thê. Bạn có duyên gặp người biết sống cùng, và hai người đi với nhau thì khá hơn đi một mình.",
    "Chỗ thuận nhất là cung Huynh Đệ. Anh em ruột thịt hoặc người thân như ruột thịt là chỗ dựa thật khi có chuyện."
]);

exports.WORST = byPalace([
    "Chỗ phải để tâm nhất lại là chính mình. Phần lớn cái khó trong đời bạn bắt đầu từ việc bạn đòi hỏi ở mình quá nhiều hoặc phản ứng quá nhanh.",
    "Chỗ phải để tâm nhất là cung Phụ Mẫu. Có những điều với cha mẹ mà bạn hiểu bằng lý trí rồi nhưng lòng vẫn chưa xong.",
    "Chỗ phải để tâm nhất là cung Phúc Đức. Bạn lo nhiều hơn mức cần, và khó cho phép mình được nghỉ.",
    "Chỗ phải để tâm nhất là cung Điền Trạch. Nhà cửa, giấy tờ là việc sẽ lấy của bạn nhiều công sức hơn dự tính.",
    "Chỗ phải để tâm nhất là cung Quan Lộc. Đường nghề có những đoạn gãy khúc, năng lực có mà thời điểm chưa chiều.",
    "Chỗ phải để tâm nhất là cung Nô Bộc. Bạn tốt với bạn bè, nhưng những lần thiệt lớn cũng thường từ đó mà ra.",
    "Chỗ phải để tâm nhất là cung Thiên Di. Ra ngoài bạn hay gặp trục trặc và phải chứng minh mình nhiều lần hơn người khác.",
    "Chỗ phải để tâm nhất là cung Tật Ách. Bạn dễ dùng sức khỏe để trả cho những việc khác, đến lúc cơ thể đòi lại thì đòi một lần khá nặng.",
    "Chỗ phải để tâm nhất là cung Tài Bạch. Kiếm được là một chuyện, giữ được mới là bài khó của bạn.",
    "Chỗ phải để tâm nhất là cung Tử Tức. Chuyện con cái, hoặc những dự án bạn coi như con, cần nhiều kiên nhẫn hơn bạn nghĩ.",
    "Chỗ phải để tâm nhất là cung Phu Thê. Tình cảm là nơi bạn học nhiều nhất, và phần lớn học bằng cách vấp.",
    "Chỗ phải để tâm nhất là cung Huynh Đệ. Chuyện anh em có chỗ khó nói, để lâu thành thói quen tránh nhau."
]);

exports.JOB = {
    "tu-vi": "việc có quyền quyết định", "liem-trinh": "nơi kỷ luật rõ, cạnh tranh sòng phẳng", "thien-dong": "việc gần gũi con người, có đổi mới", "vu-khuc": "việc gắn với con số và kết quả", "thai-duong": "việc đứng trước đông người", "thien-co": "việc cần suy tính và kỹ thuật", "thien-phu": "vị trí quản lý, giữ của, giữ sổ", "thai-am": "việc tỉ mỉ, thẩm mỹ hoặc chăm sóc", "tham-lang": "việc giao thiệp, buôn bán, sáng tạo", "cu-mon": "nghề dùng lời nói và lý lẽ", "thien-tuong": "vai trò điều phối, trợ lực", "thien-luong": "nghề cần uy tín và lương tâm", "that-sat": "việc khó, áp lực cao, phải dám quyết", "pha-quan": "việc khai phá, làm mới"
};
exports.MONEY = {
    "tu-vi": "tiền đi theo vị thế", "liem-trinh": "tiền đến từ cạnh tranh", "thien-dong": "tiền đến nhẹ nhàng, tiêu cũng nhẹ tay", "vu-khuc": "tiền làm ra bằng công sức và giữ khá chắc", "thai-duong": "kiếm được và rộng tay với người khác", "thien-co": "tiền lên xuống theo ý tưởng, theo dự án", "thien-phu": "giỏi giữ hơn giỏi kiếm", "thai-am": "tiền tích lặng lẽ mà đều", "tham-lang": "nhiều cửa kiếm, nhiều cửa tiêu", "cu-mon": "tiền từ kiến thức và lời nói", "thien-tuong": "tiền bạc rõ ràng, có vay có trả", "thien-luong": "tiền đến chậm, từ chuyên môn", "that-sat": "tiền đến từng đợt lớn", "pha-quan": "tiền vào mạnh ra mạnh"
};
exports.LOVE = {
    "tu-vi": "cần được nể trọng", "liem-trinh": "yêu nồng nhưng rạch ròi", "thien-dong": "thích êm ấm, ngại cãi vã", "vu-khuc": "thương bằng trách nhiệm, ít lời", "thai-duong": "cho đi nhiều và mong được thấy", "thien-co": "cần người nói chuyện hợp", "thien-phu": "tìm sự ổn định, no đủ", "thai-am": "sâu và kín, mong được hiểu ngầm", "tham-lang": "mê sự mới mẻ và sức hút", "cu-mon": "hay lý sự với người mình thương", "thien-tuong": "trọng nghĩa, giữ thể diện cho nhau", "thien-luong": "hợp người chín chắn", "that-sat": "đến nhanh, va chạm nhiều", "pha-quan": "nhiều thay đổi, có lần phải làm lại"
};
exports.BODYSTYLE = {
    "tu-vi": "hao vì gánh vác", "liem-trinh": "hao vì nén giận", "thien-dong": "khỏe hay yếu theo tâm trạng", "vu-khuc": "quen chịu đựng, ít kêu", "thai-duong": "hay làm quá giờ", "thien-co": "mệt vì nghĩ", "thien-phu": "nền tốt nhưng ít vận động", "thai-am": "nhạy với giấc ngủ và cảm xúc", "tham-lang": "vui quá đà là mệt", "cu-mon": "yếu ở chuyện ăn uống", "thien-tuong": "mệt vì cả nể", "thien-luong": "hay gặp may khi ốm đau", "that-sat": "khỏe nhưng liều", "pha-quan": "sống theo từng đợt dốc sức"
};

exports.TOPIC = {
    career: {
        "tu-vi": "Trong công việc, bạn cần một mảnh đất của riêng mình, dù nhỏ. Tử Vi không hợp ngồi chờ phân công; được giao một mảng trọn vẹn thì bạn làm như làm cho nhà mình.",
        "liem-trinh": "Trong công việc, bạn giỏi giữ chuẩn. Liêm Trinh cho bạn sự gan lì để đi qua những vị trí khó, miễn là nơi đó thưởng phạt đúng người.",
        "thien-dong": "Trong công việc, bạn cần thấy vui thì mới giỏi. Thiên Đồng hợp dịch vụ, giáo dục, sáng tạo nội dung, những việc mà sự dễ gần của bạn tạo ra giá trị thật.",
        "vu-khuc": "Trong công việc, bạn là người chốt được việc. Vũ Khúc hợp tài chính, kỹ thuật, sản xuất, kinh doanh; nói chuyện bằng số liệu bạn thoải mái hơn nói chuyện bằng cảm xúc.",
        "thai-duong": "Trong công việc, bạn hợp vị trí có người nhìn vào. Thái Dương hợp nghề truyền cảm hứng, dẫn dắt, phục vụ cộng đồng; làm trong bóng tối lâu quá bạn sẽ héo.",
        "thien-co": "Trong công việc, bạn là người nghĩ ra cách. Thiên Cơ hợp vai trò lên kế hoạch, cải tiến quy trình, tham mưu; phần đứng ra ép người khác làm thì nên có người khác lo.",
        "thien-phu": "Trong công việc, người ta giữ bạn lại vì sự chắc chắn. Thiên Phủ hợp quản trị, vận hành, tài chính; tổ chức càng lớn, sự kỹ tính của bạn càng có giá.",
        "thai-am": "Trong công việc, bạn mạnh ở chất lượng và sự tinh tế. Thái Âm hợp thiết kế, chăm sóc, kế toán, nghiên cứu, bất động sản; chỗ yếu là ngại nói về thành quả của mình.",
        "tham-lang": "Trong công việc, bạn bán được cả ý tưởng lẫn chính mình. Tham Lang hợp kinh doanh, sự kiện, truyền thông, nghệ thuật; một nghề có nhiều gương mặt mới giữ chân bạn lâu nhất.",
        "cu-mon": "Trong công việc, lời nói là công cụ kiếm sống của bạn. Cự Môn hợp đứng lớp, tư vấn, luật, ngoại ngữ, phân tích; bạn càng chuyên sâu thì lời càng được nghe.",
        "thien-tuong": "Trong công việc, bạn là người giữ cho guồng máy chạy êm. Thiên Tướng hợp nhân sự, hành chính, pháp lý, đối ngoại; sếp nào có bạn cũng nhẹ đầu, chỉ cần họ nhớ nói ra.",
        "thien-luong": "Trong công việc, bạn cần thấy việc mình làm là đúng. Thiên Lương hợp dạy học, y dược, tư vấn, công quyền; lương cao mà trái lương tâm thì bạn cũng khó ở lâu.",
        "that-sat": "Trong công việc, bạn sinh ra cho những dự án khó. Thất Sát hợp nơi trao quyền nhanh và đánh giá bằng kết quả; họp nhiều, trình ký nhiều sẽ mài mòn bạn.",
        "pha-quan": "Trong công việc, bạn là người đi mở. Phá Quân hợp dựng chi nhánh mới, cải tổ, khởi nghiệp, thi công; đường nghề vì vậy ngoằn ngoèo nhưng kể lại rất hay."
    },
    money: {
        "tu-vi": "Tiền của bạn lớn theo vai trò. Khi còn nhỏ chức nhỏ quyền thì chỉ đủ dùng, đến lúc có vị trí rồi thu nhập nhảy một bậc rõ rệt.",
        "liem-trinh": "Bạn kiếm tiền trong môi trường nhiều cạnh tranh, có lúc thắng đậm. Liêm Trinh kỵ nhất tiền không minh bạch, dính vào là phiền dài.",
        "thien-dong": "Bạn không bị tiền ám, đó là phúc và cũng là lỗ hổng. Thiên Đồng cho tiền tự đến tự đi, về trung niên mới thật sự để dành được.",
        "vu-khuc": "Bạn có tay làm ra tiền và có gan giữ tiền. Vũ Khúc đi đường dài: tích từng khoản, đầu tư vào thứ mình hiểu, ít bị đám đông kéo.",
        "thai-duong": "Bạn kiếm tiền công khai và tiêu cũng công khai. Thái Dương hay trả tiền cho cả bàn, nên thu nhập khá mà cuối năm nhìn lại chưa thấy dày.",
        "thien-co": "Bạn kiếm tiền bằng đầu óc, và tiền cũng thay đổi nhanh như đầu óc bạn. Thiên Cơ hợp nhiều nguồn nhỏ hơn một nguồn lớn; đổi hướng đầu tư liên tục là chỗ mất phí nhiều nhất.",
        "thien-phu": "Bạn là người mà gia đình yên tâm giao tay hòm chìa khóa. Thiên Phủ cho của tích lũy dày dần, năm nào cũng nhích lên một chút.",
        "thai-am": "Bạn giàu ngầm. Thái Âm hợp tích sản, nhà đất, tiền gửi, thứ gì lớn chậm mà không cần canh hằng ngày.",
        "tham-lang": "Bạn nhìn đâu cũng thấy cơ hội, và vài cơ hội trong đó là thật. Tham Lang phát mạnh khi biết chọn một cửa để đi sâu, thay vì mỗi nơi thử một ít.",
        "cu-mon": "Bạn bán hiểu biết của mình lấy tiền. Cự Môn cho thu nhập tăng theo độ sâu nghề nghiệp, và những rắc rối tiền bạc thường bắt đầu từ một câu hứa miệng.",
        "thien-tuong": "Bạn hợp đồng tiền có danh nghĩa rõ ràng: lương, thưởng, phần góp. Thiên Tướng ít khi giàu xổi, bù lại ngủ ngon.",
        "thien-luong": "Bạn không coi tiền là đích, nên tiền tới chậm hơn người khác. Thiên Lương bền về lâu dài, chỉ là hay giúp người rồi ngại nhắc nợ.",
        "that-sat": "Bạn kiếm tiền theo kiểu đánh trận. Thất Sát có năm bằng ba năm người khác, cũng có năm chỉ lo gỡ lại.",
        "pha-quan": "Bạn xem tiền là vật để tạo ra cái mới. Phá Quân dám đầu tư lớn, nên trong đời thế nào cũng có một lần đi xuống rồi làm lại, và lần sau thường khôn hơn."
    },
    love: {
        "tu-vi": "Trong tình cảm, bạn bị hút bởi người có khí chất. Tử Vi đòi sự tôn trọng ngang tầm; bị coi nhẹ trước mặt người khác là điều rất khó bỏ qua.",
        "liem-trinh": "Trong tình cảm, bạn yêu hết mình và cũng ghi nhớ hết mình. Liêm Trinh cần sự chung thủy rõ ràng, mập mờ một lần là lòng tin nứt.",
        "thien-dong": "Trong tình cảm, bạn tìm người để cùng cười. Thiên Đồng dễ yêu, dễ tha thứ, và cần một người đủ vững để không phải lúc nào cũng làm người lớn.",
        "vu-khuc": "Trong tình cảm, bạn chậm và chắc. Vũ Khúc thường có duyên muộn hoặc yêu qua công việc; hai người thân nhau nhờ cùng lo một mục tiêu.",
        "thai-duong": "Trong tình cảm, bạn là người chủ động cho. Thái Dương hạnh phúc khi được cần đến, và tổn thương khi sự quan tâm bị xem là đương nhiên.",
        "thien-co": "Trong tình cảm, bạn yêu qua những cuộc trò chuyện. Thiên Cơ hay suy đoán ý người kia, nên phần lớn hiểu lầm nằm ở điều bạn nghĩ chứ chưa phải điều họ nói.",
        "thien-phu": "Trong tình cảm, bạn chọn người để sống cùng hơn là để say. Thiên Phủ cho mái nhà ổn định, tiền bạc rõ, bữa cơm đều.",
        "thai-am": "Trong tình cảm, bạn chờ được đọc ra. Thái Âm yêu dịu dàng, chăm từ cái nhỏ, và buồn rất lâu nếu người kia vô tâm.",
        "tham-lang": "Trong tình cảm, bạn có nhiều người để ý hơn mức bạn cần. Tham Lang yêu bằng sự hào hứng, thử thách nằm ở năm thứ ba, thứ tư, khi mọi thứ đã quen.",
        "cu-mon": "Trong tình cảm, bạn thân ai mới cãi người ấy. Cự Môn cần người hiểu rằng bạn nói nhiều vì còn quan tâm, im hẳn mới là lúc đáng ngại.",
        "thien-tuong": "Trong tình cảm, bạn cư xử đẹp từ đầu đến cuối. Thiên Tướng chọn người biết điều, hợp với hai bên gia đình, đôi khi quên hỏi mình có thật sự vui không.",
        "thien-luong": "Trong tình cảm, bạn thương bằng cách lo. Thiên Lương hợp người cách biệt tuổi tác hoặc từng trải, cẩn thận kẻo quan tâm thành dạy bảo.",
        "that-sat": "Trong tình cảm, bạn dứt khoát đến mức người kia choáng. Thất Sát hợp người độc lập, hai người cho nhau khoảng riêng thì lại gần nhau hơn.",
        "pha-quan": "Trong tình cảm, bạn hiếm khi đi đường thẳng. Phá Quân có thể qua một lần đổ vỡ mới biết mình cần gì, và cuộc sống chung nào cũng cần thỉnh thoảng làm mới."
    },
    health: {
        "tu-vi": "Bạn có nền sức khá nhưng ít chịu nghỉ. Tử Vi hay coi mệt mỏi là chuyện không nên để người khác biết.",
        "liem-trinh": "Cơ thể bạn giữ hộ những cơn giận bạn không nói. Liêm Trinh dễ căng cơ, khó ngủ sau những ngày phải nhịn.",
        "thien-dong": "Cơ thể bạn đi theo niềm vui. Thiên Đồng khỏe lên khi đời sống nhẹ nhàng và xuống rõ khi buồn chán kéo dài.",
        "vu-khuc": "Bạn quen lờ đi những dấu hiệu nhỏ. Vũ Khúc bền sức thật, nên khi thấy mệt thì cái mệt ấy đã tích từ lâu.",
        "thai-duong": "Bạn đốt năng lượng như thể lúc nào cũng còn. Thái Dương hay mỏi mắt, nặng đầu, mất ngủ vào những đợt lo việc chung.",
        "thien-co": "Đầu bạn chạy cả khi người đã nằm. Thiên Cơ thường mệt từ giấc ngủ trước, rồi mới tới vai gáy và tiêu hóa.",
        "thien-phu": "Bạn có vốn sức khỏe tốt và hơi ỷ vào nó. Thiên Phủ dễ nặng nề vì ăn ngon mà ngồi nhiều.",
        "thai-am": "Sức của bạn lên xuống như con nước. Thái Âm chịu ảnh hưởng của giấc ngủ, thời tiết và những chuyện giữ trong lòng.",
        "tham-lang": "Bạn khỏe khi có chừng mực. Tham Lang mệt vì vui, vì thức, vì tham thêm một việc nữa trong ngày.",
        "cu-mon": "Dạ dày và cổ họng hay lên tiếng thay bạn. Cự Môn ăn uống thất thường mỗi khi có chuyện phải nói mà chưa nói.",
        "thien-tuong": "Bạn mệt vì người nhiều hơn vì việc. Thiên Tướng thường nhận thêm phần của người khác rồi về nhà không còn sức.",
        "thien-luong": "Bạn có phúc về sức khỏe, ốm đau hay gặp người tốt. Thiên Lương chỉ dở ở chỗ lo cho cả nhà trước rồi mới tới mình.",
        "that-sat": "Bạn dùng sức như đi mượn. Thất Sát ít ốm vặt, nhưng những lần phải dừng thường dừng đột ngột.",
        "pha-quan": "Bạn sống theo từng đợt: dốc cạn, đổ gục, rồi lại dốc. Phá Quân hồi nhanh khi trẻ, càng về sau khoảng hồi phục càng dài."
    }
};

exports.RELATED = {
    career: {
        "Thiên Di": { good: "Cung Thiên Di đẹp, nên cơ hội nghề nghiệp hay đến từ bên ngoài: một lời mời, một chuyến đi, một nơi làm mới.", mixed: "Thiên Di nửa thuận nửa khó. Đổi môi trường có thể giúp bạn lên, nhưng tháng đầu ở chỗ mới thường không dễ chịu.", hard: "Thiên Di hơi gập ghềnh, nên mỗi lần chuyển chỗ làm bạn phải chứng minh lại từ đầu." },
        "Tài Bạch": { good: "Tài Bạch cũng sáng, làm việc và kiếm tiền đi cùng nhau, ít cảnh giỏi mà nghèo.", mixed: "Tài Bạch ở mức vừa, lương thưởng có lúc xứng, có lúc phải tự lên tiếng mới xứng.", hard: "Tài Bạch lại yếu hơn, thành ra có giai đoạn tiếng thơm nhiều mà tiền chưa tương xứng." }
    },
    money: {
        "Quan Lộc": { good: "Quan Lộc đỡ rất tốt cho túi tiền, nghề nghiệp ổn thì thu nhập khó tụt sâu.", mixed: "Quan Lộc lúc thuận lúc không, mỗi lần đổi việc là một lần sổ thu chi phải tính lại.", hard: "Quan Lộc nhiều trắc trở, nên những khúc nghề nghiệp chững lại sẽ thấy ngay ở ví." },
        "Điền Trạch": { good: "Điền Trạch đẹp, tiền đổ vào nhà đất thường ở lại, thậm chí sinh thêm.", mixed: "Điền Trạch bình thường, nhà cửa giữ được tiền nhưng cũng ngốn kha khá cho sửa sang, thủ tục.", hard: "Điền Trạch lại kém, tiền gom mãi mới đủ mà mua nhà thì hay phát sinh." }
    },
    love: {
        "Phúc Đức": { good: "Phúc Đức tốt giúp bạn nguôi nhanh sau mỗi lần giận, nhờ đó quan hệ có đường quay lại.", mixed: "Phúc Đức khi yên khi động, bạn dễ mang tâm trạng ở nơi khác về trút nhầm lên người thương.", hard: "Phúc Đức không được yên, có những nỗi buồn cũ chen vào chuyện hiện tại mà người kia không biết." },
        "Mệnh": { good: "Mệnh vững nên bạn yêu mà không đánh mất mình, đây là điều người ta quý ở bạn.", mixed: "Mệnh vừa có chỗ mạnh vừa có chỗ gai, người thương bạn sẽ thấy cả hai, thường là trong cùng một ngày.", hard: "Mệnh nhiều sao gai góc, bạn dễ thủ thế ngay cả khi người kia chỉ muốn hỏi thăm." }
    },
    family: {
        "Phụ Mẫu": { good: "Cha mẹ là chỗ dựa tốt. Bạn có thể không đồng ý với họ nhiều chuyện, nhưng lúc khó thì cửa nhà vẫn mở.", mixed: "Với cha mẹ, bạn vừa thương vừa thấy ngột. Ở xa một chút, nói chuyện ít hơn mà thật hơn thì lại thân.", hard: "Với cha mẹ có một khoảng khó gọi tên, có khi vì xa cách, có khi vì bạn phải lớn quá sớm." },
        "Huynh Đệ": { good: "Anh chị em nhờ được. Có người cùng gánh chuyện nhà nên bạn không phải lo một mình.", mixed: "Anh chị em lúc gần lúc xa, việc lớn có nhau, việc nhỏ thì mỗi người một ý.", hard: "Anh chị em ít đỡ được nhau, chuyện chung thường dồn về người chịu khó nhất, và người đó hay là bạn." },
        "Nô Bộc": { good: "Ngoài gia đình, bạn có những người bạn thân như ruột thịt, đôi khi còn hiểu bạn hơn người nhà.", mixed: "Bạn bè thì có người tốt có người không, vòng thân nhất nên nhỏ thôi.", hard: "Bạn bè lại là chỗ dễ thất vọng, nên chuyện nhà kể với người mới thân dễ thành chuyện dở." }
    },
    health: {
        "Mệnh": { good: "Mệnh tốt cho bạn ý chí, muốn chỉnh nếp sống là chỉnh được.", mixed: "Mệnh có lúc hăng lúc lười, nếp sinh hoạt vì vậy tốt được vài tuần rồi lại trượt.", hard: "Mệnh hay căng nên cơ thể ít khi được nghỉ thật sự." },
        "Phúc Đức": { good: "Phúc Đức yên, tinh thần đỡ cho thể xác, mệt rồi cũng lại sức nhanh.", mixed: "Phúc Đức khi yên khi không, tuần nào nhiều chuyện nghĩ là tuần ấy người uể oải.", hard: "Phúc Đức nặng lo nghĩ, tinh thần thường mệt trước và kéo cơ thể theo sau." }
    }
};

exports.VERDICT = {
    career: {
        good: "Nhìn chung đường công danh của bạn thuận. {s} đóng ở Quan Lộc là lực đẩy tốt, càng làm lâu trong một nghề càng lên.",
        mixed: "Nhìn chung công việc của bạn đi được xa nhưng không đi thẳng. Lên một đoạn, chững một đoạn, và những lúc chững thường là lúc bạn học thêm nghề.",
        hard: "Nhìn chung công việc là nơi bạn phải trả giá nhiều. {c} ở Quan Lộc khiến thành quả đến muộn hơn năng lực; qua khoảng tuổi bốn mươi thường dễ thở hơn vì đã quen gió."
    },
    money: {
        good: "Nhìn chung bạn không phải lo thiếu. {s} giữ cho Tài Bạch có gốc, việc còn lại là đừng để tiền nằm ở quá nhiều chỗ.",
        mixed: "Nhìn chung tiền bạc của bạn đủ dùng và có dư, với điều kiện tháng nào cũng biết mình tiêu vào đâu. Năm dư bù năm thiếu là hình ảnh đúng nhất.",
        hard: "Nhìn chung tiền là bài học dài. {c} ở Tài Bạch làm của dễ tan, thường vì tin người hoặc vì vội, nên khoản để dành ít ai biết tới lại là khoản cứu bạn."
    },
    love: {
        good: "Nhìn chung bạn có phúc về đường tình cảm. {s} ở Phu Thê cho duyên lành, gặp đúng người thì ở được lâu.",
        mixed: "Nhìn chung chuyện hai người có ngọt có mặn. Quan hệ của bạn bền nhờ sau mỗi lần va, cả hai hiểu nhau thêm một chút.",
        hard: "Nhìn chung tình cảm của bạn nhiều thử thách. {c} ở Phu Thê làm duyên đầu khó thành hoặc phải qua sóng gió, người đến khi bạn đã chín chắn thường ở lại."
    },
    family: {
        good: "Phúc Đức có {s} nên gốc nhà bạn khá dày. Bạn nhận được từ gia đình nhiều hơn những gì kể ra được.",
        mixed: "Phúc Đức ở mức vừa phải: họ hàng có chuyện vui có chuyện buồn, và bạn là người nhớ cả hai.",
        hard: "Phúc Đức có {c}, trong họ có thể có những chuyện ít người muốn nhắc. Bạn không gây ra chúng, nhưng có thể là người đầu tiên chịu nói về chúng."
    },
    health: {
        good: "Nhìn chung sức khỏe là điểm cộng. {s} ở Tật Ách đỡ cho bạn, ốm đau thường qua nhanh.",
        mixed: "Nhìn chung bạn không yếu, chỉ là hay dùng quá sức rồi mới nhớ ra mình cần nghỉ.",
        hard: "Nhìn chung cơ thể bạn nhạy với sự quá tải. {c} ở Tật Ách khiến những đợt căng thẳng để lại dấu vết lâu hơn ở người khác."
    }
};

exports.OVERVIEW_TOPIC = {
    career: { good: "Đây là mảng sáng, đi đúng nghề thì lên khá đều.", mixed: "Có tài nhưng đường đi nhiều khúc rẽ, nghề sau thường hợp hơn nghề đầu.", hard: "Mảng này nhiều sức cản, kết quả đến muộn hơn công sức." },
    money: { good: "Chuyện tiền nong nhìn chung dễ thở, có của để dành.", mixed: "Tiền có vào có ra, dư hay thiếu tùy năm.", hard: "Kiếm không khó bằng giữ, và những lần hao thường bất ngờ." },
    love: { good: "Duyên khá lành, sống với nhau được lâu.", mixed: "Có thương có giận, hiểu nhau nhờ va chạm.", hard: "Đường tình có sóng, người đến muộn thường hợp hơn." },
    family: { good: "Gốc nhà vững, có chuyện thì người thân đỡ được nhau.", mixed: "Tình thân có đủ, chỉ là mỗi người thương theo một kiểu nên hay lệch nhịp.", hard: "Có những khoảng cách trong nhà mà bạn cảm nhận rõ hơn mọi người." }
};

exports.DECADE_LONG = byPalace([
    "Đây là những năm đầu đời, tính nết của bạn hình thành và người lớn đã nhìn thấy khá rõ bạn là đứa trẻ thế nào.",
    "Chuyện với cha mẹ, thầy cô chiếm phần lớn mười năm này. Bạn vừa cần họ, vừa bắt đầu muốn tự quyết, và nhiều tranh cãi trong nhà thật ra xoay quanh đúng một điều ấy.",
    "Mười năm này bạn quay vào trong nhiều hơn. Câu hỏi mình thật sự muốn gì cứ trở lại, và chuyện gia đình, gốc gác cũng tác động tới bạn mạnh hơn trước.",
    "Nhà cửa là việc lớn của mười năm này: mua, xây, sửa, chuyển hoặc chia. Bạn muốn có một chỗ gọi là của mình, và nhiều quyết định khác phải xếp sau chuyện đó.",
    "Công việc đứng ở giữa mười năm này. Vị trí, trách nhiệm, cách người ta gọi tên bạn trong nghề đều thay đổi, và phần lớn sức lực của bạn dồn vào đây.",
    "Mười năm này bạn sống nhiều với người ngoài: cộng sự, nhân viên, bạn làm ăn. Được giúp và bị phụ đều có thể đến trong cùng quãng này, nên con mắt nhìn người đáng giá nhất.",
    "Mười năm này có gió. Đi xa, đổi chỗ, đổi môi trường hoặc bước ra gặp nhiều người hơn, và bạn khó giữ nguyên nếp cũ dù có muốn.",
    "Mười năm này cơ thể bắt đầu có ý kiến. Nhịp sống từng quen có thể không còn hợp, bạn phải chọn lại xem điều gì đáng để mệt.",
    "Tiền là câu chuyện chính của mười năm này: kiếm thế nào, giữ thế nào, chia cho ai. Những thói quen tiền bạc hình thành ở đây sẽ theo bạn rất lâu.",
    "Con cái, học trò hoặc một thứ bạn tự tay gây dựng sẽ lấy phần lớn thời gian của mười năm này. Kết quả đến chậm, nhưng đây là loại kết quả bạn nhớ nhất.",
    "Mười năm này xoay quanh một người khác: yêu, cưới, chung sống hoặc hợp tác lâu dài. Bạn học cách cam kết, và học cả cách phân chia vai trò để không ai thấy mình thiệt.",
    "Anh chị em và bạn cùng lứa có mặt nhiều trong mười năm này. Bạn so mình với họ, cạnh tranh với họ, rồi dựa vào họ, có khi trong cùng một năm."
]);

exports.DECADE_SHORT = byPalace([
    "Tính nết lộ rõ từ sớm, người lớn trong nhà nhớ nhiều chuyện về bạn ở tuổi này.",
    "Lớn lên trong vòng tay và cả khuôn phép của người lớn, bắt đầu muốn cãi lại.",
    "Nhiều lúc tự hỏi mình muốn sống thế nào, chuyện gia đình cũng chạm tới bạn sâu hơn.",
    "Chuyện nhà cửa nổi lên, có nhu cầu ổn định chỗ ở và gây dựng tài sản.",
    "Công việc bước vào giai đoạn gánh vai trò lớn, tiếng tăm trong nghề định hình ở đây.",
    "Cộng sự và bạn bè tác động mạnh, đúng người thì lên, sai người thì mất công sửa.",
    "Có dịch chuyển, đổi môi trường, gặp nhiều người lạ có ảnh hưởng tới hướng đi.",
    "Phải học cách giữ sức, chọn việc đáng làm và bỏ bớt việc cho có.",
    "Tiền bạc là chuyện hàng đầu, cả phần kiếm lẫn phần giữ.",
    "Con cái hoặc một công trình tâm huyết cần bạn dành nhiều năm.",
    "Tình cảm và chuyện chung sống đứng ở giữa, có những cam kết lớn.",
    "Bạn đồng lứa, anh chị em ảnh hưởng nhiều tới lựa chọn của bạn."
]);

exports.CHILD = {
    "tu-vi": "Tử Vi cho đứa trẻ có tự ái cao, thích được giao việc như người lớn và rất nhớ lời khen.",
    "liem-trinh": "Liêm Trinh cho đứa trẻ thẳng tính, bị oan thì cãi đến cùng, được tin thì ngoan hẳn.",
    "thien-dong": "Thiên Đồng cho đứa trẻ dễ thương, ham chơi, được nhiều người bế bồng cưng chiều.",
    "vu-khuc": "Vũ Khúc cho đứa trẻ ít khóc, biết giữ đồ, thích tự làm và ghét bị giúp khi chưa nhờ.",
    "thai-duong": "Thái Dương cho đứa trẻ hiếu động, nhiệt tình, hay đứng ra bênh bạn.",
    "thien-co": "Thiên Cơ cho đứa trẻ lắm câu hỏi, tháo đồ chơi ra xem bên trong rồi không lắp lại được.",
    "thien-phu": "Thiên Phủ cho đứa trẻ điềm, dễ nuôi, có gì ngon cũng để dành một ít.",
    "thai-am": "Thái Âm cho đứa trẻ nhút nhát, tình cảm, quấn mẹ và dễ tủi thân.",
    "tham-lang": "Tham Lang cho đứa trẻ lanh lợi, thích múa hát, chơi gì cũng muốn chơi thử.",
    "cu-mon": "Cự Môn cho đứa trẻ sớm biết lý sự, nói nhiều với người quen và im thin thít với người lạ.",
    "thien-tuong": "Thiên Tướng cho đứa trẻ lễ phép, thích quần áo gọn gàng, hay đi dàn hòa cho các bạn.",
    "thien-luong": "Thiên Lương cho đứa trẻ ông cụ non, thích ngồi nghe người lớn nói chuyện.",
    "that-sat": "Thất Sát cho đứa trẻ gan lì, ngã không khóc, càng cấm càng làm.",
    "pha-quan": "Phá Quân cho đứa trẻ nghịch, hay làm hỏng đồ, chuyển trường hay đổi chỗ đều thích nghi nhanh."
};
exports.EMPTY_CHILD = "Mệnh không có chính tinh nên đứa trẻ này chịu ảnh hưởng của người chăm sóc rất nhiều, ở với ai thì học nết người ấy.";

exports.STAR_DECADE = {
    "tu-vi": "Tử Vi đưa bạn lên vị trí phải đứng mũi chịu sào. Có người theo, có tiếng nói, và cũng không còn ai để đổ lỗi khi việc hỏng.",
    "liem-trinh": "Liêm Trinh đem tới cạnh tranh và những cuộc phân định rõ đúng sai. Giữ được kỷ luật thì tiến nhanh, nóng lên thì dễ vướng chuyện giấy tờ, lời lẽ.",
    "thien-dong": "Thiên Đồng cho một quãng dễ chịu hơn, có đổi thay nhưng không đau. Chỉ sợ êm quá mà bỏ lỡ lúc nên cố.",
    "vu-khuc": "Vũ Khúc là quãng cày cuốc. Bạn làm nhiều, ít vui chơi, và cuối chặng có được thứ gì đó cầm nắm được.",
    "thai-duong": "Thái Dương đẩy bạn ra trước đám đông. Tên tuổi lên, việc cũng dồn về, và bạn sẽ phải học cách từ chối.",
    "thien-co": "Thiên Cơ mang tới nhiều thay đổi về kế hoạch. Bạn đổi hướng vài lần, và cái đầu nhanh là thứ giúp bạn không bị cuốn đi.",
    "thien-phu": "Thiên Phủ là quãng gom góp. Không ồn ào, nhưng mỗi năm chắc thêm một chút, về sau nhìn lại mới thấy dày.",
    "thai-am": "Thái Âm cho một quãng trầm và tích lũy. Bạn làm được nhiều việc mà ít kể, chuyện nhà và phụ nữ trong nhà có vai trò lớn.",
    "tham-lang": "Tham Lang mở ra nhiều cuộc gặp và nhiều ham muốn. Cơ hội là thật, cám dỗ cũng là thật, khác nhau ở chỗ sáng hôm sau còn thấy muốn không.",
    "cu-mon": "Cự Môn khiến lời nói thành con dao hai lưỡi trong quãng này. Bạn được việc nhờ nói đúng, và cũng mệt vì phải giải thích.",
    "thien-tuong": "Thiên Tướng đặt bạn vào vai người đứng giữa. Uy tín tăng, việc nhờ vả cũng tăng theo.",
    "thien-luong": "Thiên Lương như có người đỡ sau lưng. Có chuyện đáng lo rồi lại qua, và bạn bắt đầu trở thành người để người khác hỏi.",
    "that-sat": "Thất Sát là quãng phải đánh trận thật. Có bước ngoặt lớn, quyết rồi thì khó quay lại, nhưng bạn trưởng thành rất nhanh.",
    "pha-quan": "Phá Quân dọn cái cũ đi, kể cả khi bạn chưa sẵn sàng. Nửa đầu xáo trộn, nửa sau mới thấy rõ cái mới đang thành hình."
};

exports.EMPTY_DECADE = [
    "Cung không có chính tinh nên quãng này chưa có hướng định sẵn. Gặp người nào, vào môi trường nào sẽ quyết định nhiều, và bạn có thể đổi ý giữa chừng mà không sao.",
    "Đại hạn đi qua cung trống, mọi thứ mở và hơi lỏng. Bạn thử được nhiều điều, chỉ là khó thấy ngay điều nào sẽ ở lại.",
    "Cung này vắng chính tinh, quãng đời đi qua nó thường êm hoặc rối tùy hoàn cảnh bên ngoài. Có một người đáng tin ở cạnh thì khác hẳn.",
    "Không có chính tinh dẫn đường, bạn sẽ dò dẫm một thời gian. Bù lại, đây là lúc ít bị khuôn cũ trói buộc nhất."
];

exports.ELDER = byPalace([
    "Tuổi này nhìn lại chính mình là chính, tính nết đã rõ và chẳng cần chứng minh với ai.",
    "Tuổi này hay nhớ về cha mẹ, chuyện ngày nhỏ hiện ra rõ hơn chuyện hôm qua.",
    "Tuổi này phúc nhà là chỗ dựa, vui buồn theo con cháu và nếp nhà.",
    "Tuổi này gắn với ngôi nhà mình ở, thích quanh quẩn chỗ quen, chuyện để lại nhà đất cho ai cũng là điều nghĩ tới.",
    "Tuổi này công việc đã thành kỷ niệm, nhưng người trong nghề có thể vẫn tìm đến hỏi chuyện cũ.",
    "Tuổi này quý bạn già. Một người bạn còn ghé chơi đáng hơn nhiều thứ khác.",
    "Tuổi này vẫn thích ra ngoài, gặp người, chỉ là đường đi ngắn lại.",
    "Tuổi này cơ thể cần được chiều, sống chậm và đều thì nhẹ người.",
    "Tuổi này tiền bạc là chuyện sắp xếp, chia phần cho yên lòng cả nhà.",
    "Tuổi này niềm vui nằm ở con cháu, được chúng hỏi han là đủ.",
    "Tuổi này nghĩa vợ chồng, tình bạn đời hoặc ký ức về người ấy là điều ấm nhất.",
    "Tuổi này anh chị em còn lại với nhau thì quý, chuyện hờn giận ngày trước nhẹ đi nhiều."
]);

exports.NOUN = byPalace(["bản thân", "cha mẹ, gia đình", "đời sống tinh thần", "nhà cửa", "sự nghiệp", "bạn bè, cộng sự", "đi lại, giao thiệp bên ngoài", "sức khỏe", "tiền bạc", "con cái, việc tự gây dựng", "tình cảm lứa đôi", "anh em, bạn đồng lứa"]);

exports.WHERE = byPalace(["Ở chính con người bạn", "Với cha mẹ", "Trong lòng bạn", "Về chuyện nhà đất", "Trong công việc", "Trong vòng bạn bè", "Khi ra ngoài", "Về sức khỏe", "Quanh chuyện tiền bạc", "Với con cái", "Giữa hai vợ chồng", "Giữa anh chị em"]);

exports.YEAR_PALACE = byPalace([
    "Tiểu hạn về Mệnh, năm nay chuyện nào cũng quay lại chính bạn. Bạn muốn đổi điều gì đó ở mình, từ cách sống tới cách ăn mặc, và người quen sẽ nhận ra.",
    "Tiểu hạn vào Phụ Mẫu, năm nay cha mẹ, bề trên hoặc giấy tờ nhà nước chiếm nhiều thời gian của bạn. Có việc phải xin ý kiến người trên mới xong.",
    "Tiểu hạn vào Phúc Đức, năm nay bạn cần yên hơn cần hơn thua. Chuyện họ hàng, giỗ chạp, mồ mả hay tinh thần của bạn đều có dịp nhắc tới.",
    "Tiểu hạn vào Điền Trạch, năm nay có chuyện nhà: sửa, thuê, mua, dọn hoặc sắp lại chỗ ở. Tiền và thời gian đổ vào đó nhiều hơn dự tính.",
    "Tiểu hạn vào Quan Lộc, năm nay công việc lên tiếng trước. Vai trò mới, sếp mới hoặc một dự án lớn khiến bạn phải sắp lại các thứ khác.",
    "Tiểu hạn vào Nô Bộc, năm nay bạn gặp và lọc lại nhiều người. Có người mới đến đáng tin, có người cũ lộ ra không như bạn nghĩ.",
    "Tiểu hạn vào Thiên Di, năm nay khó ngồi yên. Đi công tác, chuyển chỗ hoặc bước vào môi trường lạ đều dễ xảy ra, và phần nhiều cơ hội nằm ở đó.",
    "Tiểu hạn vào Tật Ách, năm nay sức bạn có hạn hơn bạn nghĩ. Những việc ôm thêm sẽ phải trả bằng giấc ngủ.",
    "Tiểu hạn vào Tài Bạch, năm nay tiền là chuyện nghĩ tới mỗi ngày. Có khoản vào đáng kể và cũng có khoản phải chi không tránh được.",
    "Tiểu hạn vào Tử Tức, năm nay con cái hoặc một dự án riêng đòi bạn để mắt. Nhà nào mong con thì chuyện ấy cũng được nhắc tới nhiều.",
    "Tiểu hạn vào Phu Thê, năm nay chuyện hai người đứng ở giữa. Đang yêu thì bàn tới bước tiếp, đã cưới thì có điều cần nói cho rõ.",
    "Tiểu hạn vào Huynh Đệ, năm nay anh chị em hoặc bạn đồng lứa kéo bạn vào chuyện của họ. Giúp được, miễn là nói trước mình giúp tới đâu."
]);

exports.MONTH_PALACE = byPalace([
    "bạn hay nghĩ về mình, dễ có một quyết định riêng tư mà vài tháng sau mới kể.",
    "có việc liên quan tới cha mẹ, cấp trên hoặc giấy tờ, nên chừa sẵn thời gian.",
    "lòng muốn yên, bớt ham việc, hợp gặp lại người thân hoặc nghỉ vài ngày.",
    "chuyện nhà cửa đòi để mắt, từ hỏng hóc nhỏ tới việc dời dọn.",
    "công việc dồn lại, có dịp cho người khác thấy bạn làm được tới đâu.",
    "gặp gỡ nhiều, bạn bè nhờ vả nhiều, tiền tiêu cho giao thiệp cũng nhiều.",
    "đi lại nhiều hơn thường lệ, tin tức tốt hay đến từ nơi khác.",
    "người dễ mệt, việc nào hoãn được thì hoãn sẽ nhẹ hơn cố.",
    "tiền ra tiền vào nhộn nhịp, là lúc nên nhìn lại sổ sách.",
    "con cái hoặc việc riêng bạn ấp ủ cần thêm kiên nhẫn.",
    "chuyện tình cảm nổi lên, có lời cần nói và có lời nên nghe.",
    "anh chị em, đồng nghiệp cùng lứa có việc cần bàn, dễ vui mà cũng dễ cãi."
]);

exports.MOVE_TILT = {
    good: ["Thuận nhiều hơn khó, việc đang dở có thể đẩy tới.", "Gió đang xuôi, hỏi ai nhờ ai cũng dễ hơn.", "Có lực đỡ, những chỗ trước đây kẹt sẽ nhúc nhích.", "Làm ít mà được nhiều hơn mọi khi.", "Có tin tốt, dù có thể chưa lớn như bạn mong."],
    hard: ["Khó nhiều hơn thuận, làm chậm lại một chút thì đỡ sai.", "Có sức cản, việc lớn đợi qua quãng này vẫn chưa muộn.", "Dễ mệt vì chuyện ngoài ý muốn, giữ bình tĩnh đã là được nửa phần.", "Có chuyện ngược ý, qua rồi sẽ thấy nó nhỏ.", "Nói ít đi một câu thì nhẹ được cả tháng."],
    mixed: ["Được và mất đi liền nhau, vui một chuyện thì cũng phải lo một chuyện.", "Có cửa mở và có cửa đóng, đừng vội kết luận từ tuần đầu.", "Vừa có người giúp vừa có việc vướng, kết quả tùy cách bạn chọn việc trước việc sau.", "Việc chạy nhưng tốn sức hơn dự tính.", "Vui buồn đan nhau, cuối quãng nhìn lại vẫn thấy ổn."]
};

exports.QUIET_MOVE = {
    good: ["Không có sao lưu nào chen vào, cung này vốn đẹp nên mọi việc êm.", "Sao lưu không ghé qua, nhờ nền sẵn tốt nên bạn thấy khá nhẹ.", "Quãng này yên ắng theo nghĩa tốt, cứ làm việc đang làm.", "Ít chuyện lạ, lòng nhẹ, làm gì cũng thong thả.", "Mọi thứ vào nếp, có thể tranh thủ lo việc dài hơi."],
    hard: ["Không có sao lưu, nhưng cung này vốn có chỗ gai nên chuyện cũ dễ quay lại.", "Sao lưu không ghé qua; cái khó nếu có là cái khó quen mặt, bạn đã biết cách đi vòng.", "Quãng này không thêm chuyện mới, chủ yếu xử lý nốt phần còn tồn.", "Ngoài mặt yên, trong lòng vẫn còn chút lấn cấn từ trước.", "Chưa có gì gấp, hợp để gỡ từng việc nhỏ đang vướng."],
    mixed: ["Không có sao lưu nào đáng kể, mọi việc trôi theo nếp thường ngày.", "Sao lưu vắng mặt, vui buồn đều ở mức vừa phải.", "Quãng này bình thường, hợp để dọn dẹp và chuẩn bị.", "Không vội được mà cũng chẳng cần vội.", "Chuyện đến đâu lo đến đó là vừa sức."]
};

exports.YEAR_TOPIC = {
    "Quan Lộc": {
        good: "Đây là năm công việc có người đẩy và có dịp để lên. Nếu đang chờ một lời đề nghị hay một vị trí, khả năng nó đến trong năm khá cao.",
        hard: "Đây là năm công việc nhiều va vấp. Kế hoạch dễ bị sửa, người trên người dưới dễ hiểu lầm, làm xong phần mình cho gọn đã là tốt.",
        mixed: "Công việc năm nay vừa có cơ hội vừa có cái giá đi kèm: thêm trách nhiệm, thêm va chạm, và cuối năm nhìn lại vẫn thấy mình tiến.",
        quiet: "Quan Lộc không có sao lưu, công việc năm nay ít biến động lớn. Nếu có đổi thay thì phần nhiều do bạn chủ động, không phải do thời thế đẩy."
    },
    "Tài Bạch": {
        good: "Tiền năm nay dễ thở. Có khoản vào thêm hoặc món cũ được trả, đủ để để dành chứ không chỉ để tiêu.",
        hard: "Tiền năm nay hay ra ngoài kế hoạch: đồ hỏng, việc nhà, người mượn. Thu có thể không giảm, chỉ là khó thấy nó đọng lại.",
        mixed: "Tiền năm nay vào khá mà ra cũng khá. Khoản được và khoản mất thường sát nhau, vì vậy cảm giác bận hơn là giàu.",
        quiet: "Tài Bạch không có sao lưu, tiền bạc năm nay đi theo mức quen thuộc. Thu nhập tăng hay giảm chủ yếu nhìn vào chuyện công việc."
    },
    "Phu Thê": {
        good: "Tình cảm năm nay ấm hơn. Người độc thân dễ được giới thiệu, người có đôi dễ có việc vui làm chung.",
        hard: "Tình cảm năm nay dễ căng vì những chuyện nhỏ dồn lại. Có buồn, có xa nhau ít lâu vì công việc hoặc vì giận, chưa hẳn là hết.",
        mixed: "Tình cảm năm nay có lúc rất gần, có lúc như người lạ. Điều nói ra được trong năm này thường gỡ được chuyện của nhiều năm trước.",
        quiet: "Phu Thê không có sao lưu, chuyện tình cảm giữ nếp cũ. Ai đang yên thì yên tiếp, ai đang chờ thì năm nay chưa hẳn là lúc bùng lên."
    },
    "Tật Ách": {
        good: "Sức khỏe năm nay khá hơn, hợp để gây lại một thói quen tốt đã bỏ dở.",
        hard: "Người năm nay dễ mệt, dễ va quệt, giấc ngủ thất thường vào những đợt căng. Đây là năm cơ thể ít chiều bạn hơn mọi khi.",
        mixed: "Sức khỏe năm nay lên xuống theo việc. Đợt nào dồn dập thì đợt ấy uể oải, nghỉ được là lại sức.",
        quiet: "Tật Ách không có sao lưu, sức khỏe năm nay không có gì đột ngột. Người khỏe hay mệt chủ yếu theo giờ giấc sinh hoạt."
    }
};

exports.YEAR_HIT = {
    "Lưu Lộc Tồn": "Lộc của năm nằm ở {n}, đây là nơi công sức bỏ ra dễ thu lại nhất.",
    "Lưu Hóa Lộc": "Cơ hội mới hay ló ra quanh {n}.",
    "Lưu Hóa Quyền": "Bạn có thêm quyền, và cũng thêm việc, về mặt {n}.",
    "Lưu Hóa Khoa": "Tiếng tốt và người gỡ rối gắn với {n}.",
    "Lưu Hóa Kỵ": "Nút thắt của năm nằm ở {n}, có việc tưởng xong rồi lại phải làm lại.",
    "Lưu Thiên Mã": "Sự dịch chuyển trong năm gắn với {n}.",
    "Lưu Kình Dương": "Va chạm dễ xảy ra nhất ở {n}.",
    "Lưu Đà La": "Còn chuyện {n} thì chậm, sốt ruột cũng không nhanh hơn."
};

exports.YEAR_NATURE = {
    "Quan Lộc": { good: "Nghề của bạn có gốc tốt, năm nào khó cũng chỉ là chậm lại.", mixed: "Đường nghề vốn có đoạn thông đoạn tắc, nên chuyện trong năm tác động khá rõ.", hard: "Đường nghề vốn đã nhiều đoạn dốc, nên một năm yên cũng là một năm được." },
    "Tài Bạch": { good: "Túi tiền có đáy, năm hao cũng không tới mức cạn.", mixed: "Túi tiền này đầy vơi theo thời, nên sao lưu của năm nói lên khá nhiều.", hard: "Túi tiền này vốn khó giữ, gặp năm hao thì thấy ngay." },
    "Phu Thê": { good: "Nền tình cảm lành, giận nhau rồi cũng có đường quay về.", mixed: "Nền tình cảm có ngọt có mặn, năm nào nghiêng bên nào thì thấy rõ bên ấy.", hard: "Nền tình cảm vốn nhạy, một chuyện nhỏ trong năm cũng dễ thành lớn." },
    "Tật Ách": { good: "Vốn sức khỏe tốt, mệt rồi cũng hồi nhanh.", mixed: "Vốn sức khỏe vừa phải, giữ được hay không tùy nhịp sống của năm.", hard: "Vốn sức khỏe hơi mỏng, những đợt dồn việc sẽ thấy ngay trên người." }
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
