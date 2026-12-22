"use strict";

// Đọc phông Gilroy và rút ra phần cần để nhúng vào PDF: bảng ký tự, bề rộng chữ và chương trình CFF.
const fs = require("node:fs");
const path = require("node:path");

function parseOpenTypeFont(buffer) {
    const view = new DataView(buffer);
    const tables = {};
    for (let index = 0; index < view.getUint16(4); index += 1) {
        const entry = 12 + index * 16;
        const tag = String.fromCharCode(...new Uint8Array(buffer, entry, 4));
        tables[tag] = { offset: view.getUint32(entry + 8), length: view.getUint32(entry + 12) };
    }
    const unitsPerEm = view.getUint16(tables.head.offset + 18);
    const scale = 1000 / unitsPerEm;
    const bbox = [36, 38, 40, 42].map((offset) => Math.round(view.getInt16(tables.head.offset + offset) * scale));
    const glyphCount = view.getUint16(tables.maxp.offset + 4);
    const metricCount = view.getUint16(tables.hhea.offset + 34);
    const advances = Array.from({ length: glyphCount }, (_, glyph) => view.getUint16(tables.hmtx.offset + Math.min(glyph, metricCount - 1) * 4) * scale);
    const cmap = tables.cmap.offset;
    let subtable = 0;
    for (let index = 0; index < view.getUint16(cmap + 2); index += 1) {
        const offset = cmap + view.getUint32(cmap + 4 + index * 8 + 4);
        if (view.getUint16(offset) === 4) subtable = offset;
    }
    if (!subtable) throw new Error("Phông chữ không có bảng ký tự phù hợp.");
    const glyphs = new Map();
    const segments = view.getUint16(subtable + 6) / 2;
    const ends = subtable + 14;
    const starts = ends + segments * 2 + 2;
    const deltas = starts + segments * 2;
    const ranges = deltas + segments * 2;
    for (let segment = 0; segment < segments; segment += 1) {
        const start = view.getUint16(starts + segment * 2);
        const end = view.getUint16(ends + segment * 2);
        const delta = view.getUint16(deltas + segment * 2);
        const rangeOffset = view.getUint16(ranges + segment * 2);
        for (let code = start; code <= end && code !== 0xFFFF; code += 1) {
            let glyph = code;
            if (rangeOffset) glyph = view.getUint16(ranges + segment * 2 + rangeOffset + (code - start) * 2);
            if (rangeOffset && !glyph) continue;
            glyph = (glyph + delta) & 0xFFFF;
            if (glyph) glyphs.set(code, glyph);
        }
    }
    return {
        glyphs: Array.from(glyphs), advances, bbox,
        ascent: Math.round(view.getInt16(tables.hhea.offset + 4) * scale),
        descent: Math.round(view.getInt16(tables.hhea.offset + 6) * scale),
        program: Buffer.from(buffer, tables["CFF "].offset, tables["CFF "].length).toString("base64")
    };
}

function loadPdfFonts(root) {
    const read = (name) => {
        const file = fs.readFileSync(path.join(root, "assets/fonts", name));
        return parseOpenTypeFont(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength));
    };
    return { 400: read("svn-gilroy-regular.otf"), 700: read("svn-gilroy-semibold.otf") };
}

module.exports = { loadPdfFonts };
