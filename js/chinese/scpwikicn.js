"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var cheerio_1 = require("cheerio");
var fetch_1 = require("@libs/fetch");
var filterInputs_1 = require("@libs/filterInputs");
var novelStatus_1 = require("@libs/novelStatus");
var fetchOptions = {
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:137.0) Gecko/20100101 Firefox/137.0',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    },
};
var SERIES_PAGES = 5;
var TALES_PAGES = 9;
function normalizeSearch(value) {
    return value
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}
var HUB_BLOCKLIST = /(scp-series|foundation-tales|tales-edition|joke-scps|explained-scps|canon-hub|incident-reports|creepy-pasta|user-curated|log-of-|goi-format|audio-adapt|contest-archive|about-the-scp|object-classes|secure-facilities|task-forces|security-clearance|departments|new-pages|random|search|forum|nav|component|theme|system:)/i;
var ScpWikiCn = /** @class */ (function () {
    function ScpWikiCn() {
        var _this = this;
        this.id = 'scpwikicn';
        this.name = 'SCP基金会';
        this.icon = 'src/cn/scpwikicn/icon.png';
        this.site = 'https://scp-wiki-cn.wikidot.com';
        this.version = '1.0.2';
        this.siteCover = 'https://scp-int.wdfiles.com/local--files/main/scp-logo-zh-400.png';
        this.filters = {
            catalog: {
                label: '目录',
                type: filterInputs_1.FilterTypes.Picker,
                value: 'scp',
                options: [
                    { label: 'SCP 条目', value: 'scp' },
                    { label: '故事 Tales', value: 'tales' },
                ],
            },
        };
        this.resolveUrl = function (path) { return _this.site + path; };
    }
    ScpWikiCn.prototype.seriesUrl = function (pageNo) {
        return pageNo === 1
            ? "".concat(this.site, "/scp-series-cn")
            : "".concat(this.site, "/scp-series-cn-").concat(pageNo);
    };
    ScpWikiCn.prototype.popularNovels = function (pageNo_1, _a) {
        return __awaiter(this, arguments, void 0, function (pageNo, _b) {
            var catalog;
            var showLatestNovels = _b.showLatestNovels, filters = _b.filters;
            return __generator(this, function (_c) {
                catalog = showLatestNovels ? 'tales' : filters.catalog.value;
                if (catalog === 'tales') {
                    return [2 /*return*/, this.fetchTales(pageNo)];
                }
                return [2 /*return*/, this.fetchScpPage(pageNo)];
            });
        });
    };
    ScpWikiCn.prototype.fetchScpPage = function (pageNo) {
        return __awaiter(this, void 0, void 0, function () {
            var body, $, novels;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (pageNo < 1 || pageNo > SERIES_PAGES)
                            return [2 /*return*/, []];
                        return [4 /*yield*/, (0, fetch_1.fetchText)(this.seriesUrl(pageNo), fetchOptions)];
                    case 1:
                        body = _a.sent();
                        $ = (0, cheerio_1.load)(body);
                        novels = [];
                        $('#page-content li > a').each(function (_, el) {
                            var $a = $(el);
                            var href = $a.attr('href');
                            if (!href || !/^\/scp-cn-\d+/i.test(href))
                                return;
                            var parentText = $(el)
                                .parent()
                                .text()
                                .replace(/\s+/g, ' ')
                                .trim();
                            var name = parentText || $a.text().trim();
                            novels.push({ name: name, path: href, cover: _this.siteCover });
                        });
                        return [2 /*return*/, novels];
                }
            });
        });
    };
    ScpWikiCn.prototype.fetchTales = function (pageNo) {
        return __awaiter(this, void 0, void 0, function () {
            var body, $, novels, seen;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (pageNo < 1 || pageNo > TALES_PAGES)
                            return [2 /*return*/, []];
                        return [4 /*yield*/, (0, fetch_1.fetchText)("".concat(this.site, "/scp-series-").concat(pageNo, "-tales-edition"), fetchOptions)];
                    case 1:
                        body = _a.sent();
                        $ = (0, cheerio_1.load)(body);
                        novels = [];
                        seen = new Set();
                        $('#page-content a').each(function (_, el) {
                            var $a = $(el);
                            var href = $a.attr('href');
                            if (!href || !href.startsWith('/'))
                                return;
                            if (!/^\/[^/]+$/.test(href))
                                return;
                            if (/^\/(scp|spc)-/i.test(href))
                                return;
                            if (HUB_BLOCKLIST.test(href))
                                return;
                            if (seen.has(href))
                                return;
                            var name = $a.text().replace(/\s+/g, ' ').trim();
                            if (!name || name.length < 2)
                                return;
                            if (/^SCP-CN-/i.test(name))
                                return;
                            seen.add(href);
                            novels.push({ name: name, path: href, cover: _this.siteCover });
                        });
                        return [2 /*return*/, novels];
                }
            });
        });
    };
    ScpWikiCn.prototype.allScp = function () {
        return __awaiter(this, void 0, void 0, function () {
            var pages, seen, list;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.scpCache)
                            return [2 /*return*/, this.scpCache];
                        return [4 /*yield*/, Promise.all(Array.from({ length: SERIES_PAGES }, function (_, i) {
                                return _this.fetchScpPage(i + 1).catch(function () { return []; });
                            }))];
                    case 1:
                        pages = _a.sent();
                        seen = new Set();
                        list = [];
                        pages.forEach(function (page) {
                            return page.forEach(function (novel) {
                                if (seen.has(novel.path))
                                    return;
                                seen.add(novel.path);
                                list.push(novel);
                            });
                        });
                        this.scpCache = list;
                        return [2 /*return*/, list];
                }
            });
        });
    };
    ScpWikiCn.prototype.parseNovel = function (novelPath) {
        return __awaiter(this, void 0, void 0, function () {
            var body, $, title, summary, cover, fallbackCover, novel;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, (0, fetch_1.fetchText)(this.site + novelPath, fetchOptions)];
                    case 1:
                        body = _a.sent();
                        $ = (0, cheerio_1.load)(body);
                        title = $('#page-title').text().trim() || novelPath.replace('/', '');
                        summary = '';
                        $('#page-content p').each(function (_, el) {
                            if (summary)
                                return;
                            var text = $(el).text().replace(/\s+/g, ' ').trim();
                            if (text.length > 20)
                                summary = text;
                        });
                        cover = '';
                        fallbackCover = '';
                        $('#page-content img').each(function (_, el) {
                            var $img = $(el);
                            var src = $img.attr('data-src') || $img.attr('src');
                            if (!src || /^data:/i.test(src))
                                return;
                            var url = _this.absoluteUrl(src);
                            if (!fallbackCover)
                                fallbackCover = url;
                            if (/local--files\//i.test(url)) {
                                cover = url;
                                return false;
                            }
                        });
                        novel = {
                            path: novelPath,
                            name: title,
                            cover: cover || fallbackCover || this.siteCover,
                            status: novelStatus_1.NovelStatus.Completed,
                            summary: summary,
                            chapters: [
                                {
                                    name: '阅读',
                                    path: novelPath,
                                },
                            ],
                        };
                        return [2 /*return*/, novel];
                }
            });
        });
    };
    ScpWikiCn.prototype.parseChapter = function (chapterPath) {
        return __awaiter(this, void 0, void 0, function () {
            var body, $, content;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, (0, fetch_1.fetchText)(this.site + chapterPath, fetchOptions)];
                    case 1:
                        body = _a.sent();
                        $ = (0, cheerio_1.load)(body);
                        content = $('#page-content');
                        content
                            .find('.page-rate-widget-box, .footer-wikiwalk-nav, .scpnet-interwiki-frame, ' +
                            'iframe[src*="interwiki"], #page-info-break, script, .creditRate, ' +
                            '.licensebox, .rate-box-with-credit-button')
                            .remove();
                        content.find('img').each(function (_, el) {
                            var $img = $(el);
                            var src = $img.attr('data-src') || $img.attr('src');
                            if (!src)
                                return;
                            $img.attr('src', _this.absoluteUrl(src));
                            $img.removeAttr('data-src');
                            $img.removeAttr('srcset');
                        });
                        return [2 /*return*/, content.html() || ''];
                }
            });
        });
    };
    ScpWikiCn.prototype.searchNovels = function (searchTerm, pageNo) {
        return __awaiter(this, void 0, void 0, function () {
            var term, all, matches, perPage, start;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        term = normalizeSearch(searchTerm);
                        if (!term)
                            return [2 /*return*/, []];
                        return [4 /*yield*/, this.allScp()];
                    case 1:
                        all = _a.sent();
                        matches = all.filter(function (novel) {
                            return normalizeSearch(novel.name).includes(term);
                        });
                        perPage = 30;
                        start = (pageNo - 1) * perPage;
                        return [2 /*return*/, matches.slice(start, start + perPage)];
                }
            });
        });
    };
    ScpWikiCn.prototype.absoluteUrl = function (src) {
        if (/^https?:\/\//i.test(src))
            return src;
        if (src.startsWith('//'))
            return 'https:' + src;
        if (src.startsWith('/'))
            return this.site + src;
        return "".concat(this.site, "/").concat(src);
    };
    return ScpWikiCn;
}());
exports.default = new ScpWikiCn();
