"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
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
var COLLECTIONS = [
    { label: '实验记录 Experiment Logs', value: 'experiment-logs' },
    { label: '特殊｜搞笑SCP（译）', value: '/joke-scps' },
    { label: '特殊｜搞笑SCP-CN', value: '/joke-scps-cn' },
    { label: '特殊｜已解明SCP', value: '/scp-ex-cn' },
    { label: '特殊｜GoI格式', value: '/goi-formats' },
    { label: '特殊｜记录 Logs', value: 'logs' },
    { label: '设定｜Nirvana', value: '/nirvana-hub' },
    { label: '设定｜丰饶公社', value: '/the-society-of-cornucopia' },
    { label: '设定｜再难遗忘', value: '/zai-nan-yi-wang' },
    { label: '设定｜镜面闪点', value: '/mirror-flashpoint' },
    { label: '设定｜深渊之光', value: '/abyssal-light' },
    { label: '设定｜基金会4K', value: '/f4k' },
    { label: '设定｜人类，收容失效', value: '/human-containment-breach' },
    { label: '设定｜公款旅游', value: '/travel-by-public-funds-hub' },
    { label: '设定｜医院', value: '/hospital-hub' },
    { label: '设定｜爱蒂塔计划', value: '/project-aidita-hub' },
    { label: '设定｜linkAge', value: '/linkage-hub' },
    { label: '设定｜港．城．江', value: '/k-s-g-hub' },
    { label: '设定｜刑侦处', value: '/criminal-investigation-department-hub' },
    { label: '设定｜边界勘定人', value: '/demarcaters-of-the-edge-center' },
    { label: '设定｜冷启动', value: '/cold-start-hub' },
    { label: '设定｜灰调', value: '/grey-tune-hub' },
    { label: '设定｜祈冀', value: '/wish-for-miracle-hub' },
    { label: '设定｜学校、孩子们和基金会', value: '/next-generation-hub' },
    { label: '故事｜1111事件', value: '/1111event' },
    { label: '故事｜云销雨霁', value: '/acarc-hub' },
    { label: '故事｜终无信仰', value: '/belief' },
    { label: '故事｜吾等即战争', value: '/bellum-sumus-hub' },
    { label: '故事｜活人入棺', value: '/buried-hub' },
    { label: '故事｜刺杀深红之王', value: '/cishashenhongzhiwang' },
    { label: '故事｜海葬', value: '/deep-six-event' },
    { label: '故事｜双车错', value: '/double-chariot-misalignment' },
    { label: '故事｜拥有名字的妖精们', value: '/fae-with-name' },
    { label: '故事｜UIU城市檔案：香城', value: '/hong-shing-hub' },
    { label: '故事｜在深红之王的宫殿中', value: '/in-the-court-of-the-crimson-king' },
    { label: '故事｜天国降临', value: '/kindom-coming' },
    { label: '故事｜Live计划', value: '/live-project-hub' },
    { label: '故事｜镜中虚影', value: '/mirrorshade-hub' },
    { label: '系列｜逆模因部', value: '/antimemetics-division-hub' },
    { label: '竞赛｜春节主题外围文档', value: '/chinese-new-year-contest' },
    { label: '竞赛｜2014年暑期征文', value: '/summer-contest-2014' },
    { label: '竞赛｜2015年春节征文', value: '/chinese-new-year-contest-2015' },
    { label: '竞赛｜平行世界基金会', value: '/summer-contest-2015' },
    { label: '竞赛｜住手', value: '/winter-contest-2016' },
];
var COLLECTION_BLOCKLIST = /^\/(canon-hub|canon-hub-cn|foundation-tales|foundation-tales-cn|contest-archive|contest-archive-cn|series-archive|series-archive-cn|curated-tale-series|featured-tale-archive|scp-series(?:-cn)?(?:-\d+)?|scp-series(?:-cn)?-\d+-tales-edition|joke-scps|explained-scps|about-the-scp|guide-hub|faq|contact|licensing|criticism|deletions|new-pages|random|search|forum|nav|component|theme|system:|artwork-hub|authors-pages|artist-directory|curated-lists|goi-format|groups-of-interest|scp-international|chat-guide|contribute|news|featured|qntm-s-author-page)/i;
var COLLECTION_PAGE_SIZE = 50;
var EXPERIMENT_LOGS = [
    { name: '实验记录 914', path: '/experiment-log-914' },
    { name: '实验记录 826', path: '/experiment-log-826' },
    {
        name: '实验记录 T-98816-OC108-682',
        path: '/experiment-log-t-98816-oc108-682',
    },
];
var LOGS = [
    { name: '异常项目记录', path: '/log-of-anomalous-items' },
    { name: '中国分部异常项目', path: '/log-of-anomalous-items-cn' },
    { name: '超常事件记录', path: '/log-of-extranormal-events' },
    { name: '中国分部超常事件记录', path: '/log-of-extranormal-events-cn' },
    {
        name: '事故记录、采访与个人记录',
        path: '/incident-reports-eye-witness-interviews-and-personal-logs',
    },
];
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
        this.version = '1.0.6';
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
            collection: {
                label: '专题系列',
                type: filterInputs_1.FilterTypes.Picker,
                value: '',
                options: __spreadArray([
                    { label: '（不使用专题）', value: '' }
                ], COLLECTIONS, true),
            },
        };
        this.collectionCache = new Map();
        this.resolveUrl = function (path) { return _this.site + path; };
    }
    ScpWikiCn.prototype.seriesUrl = function (pageNo) {
        return pageNo === 1
            ? "".concat(this.site, "/scp-series-cn")
            : "".concat(this.site, "/scp-series-cn-").concat(pageNo);
    };
    ScpWikiCn.prototype.popularNovels = function (pageNo_1, _a) {
        return __awaiter(this, arguments, void 0, function (pageNo, _b) {
            var collection, catalog;
            var showLatestNovels = _b.showLatestNovels, filters = _b.filters;
            return __generator(this, function (_c) {
                collection = filters.collection.value;
                if (collection) {
                    return [2 /*return*/, this.fetchCollection(collection, pageNo)];
                }
                catalog = showLatestNovels ? 'tales' : filters.catalog.value;
                if (catalog === 'tales') {
                    return [2 /*return*/, this.fetchTales(pageNo)];
                }
                return [2 /*return*/, this.fetchScpPage(pageNo)];
            });
        });
    };
    ScpWikiCn.prototype.fetchCollection = function (collectionPath, pageNo) {
        return __awaiter(this, void 0, void 0, function () {
            var items_1, isGoi, items, body, $_1, seen_1, list_1, start;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (pageNo < 1)
                            return [2 /*return*/, []];
                        if (collectionPath === 'experiment-logs' || collectionPath === 'logs') {
                            items_1 = (collectionPath === 'logs' ? LOGS : EXPERIMENT_LOGS).map(function (item) { return (__assign(__assign({}, item), { cover: _this.siteCover })); });
                            return [2 /*return*/, items_1.slice((pageNo - 1) * COLLECTION_PAGE_SIZE, pageNo * COLLECTION_PAGE_SIZE)];
                        }
                        isGoi = /\/goi-formats$/.test(collectionPath);
                        items = this.collectionCache.get(collectionPath);
                        if (!!items) return [3 /*break*/, 2];
                        return [4 /*yield*/, (0, fetch_1.fetchText)(this.site + collectionPath, fetchOptions)];
                    case 1:
                        body = _a.sent();
                        $_1 = (0, cheerio_1.load)(body);
                        seen_1 = new Set();
                        list_1 = [];
                        $_1(isGoi ? '#page-content li a[href]' : '#page-content a[href]').each(function (_, el) {
                            var $a = $_1(el);
                            var href = ($a.attr('href') || '').trim();
                            if (href.startsWith(_this.site))
                                href = href.slice(_this.site.length);
                            if (!/^\/[^/]+$/.test(href))
                                return;
                            if (isGoi && /-hub$/.test(href))
                                return;
                            if (COLLECTION_BLOCKLIST.test(href))
                                return;
                            if (seen_1.has(href))
                                return;
                            var name = $a.text().replace(/\s+/g, ' ').trim();
                            if (!name)
                                return;
                            seen_1.add(href);
                            list_1.push({ name: name, path: href, cover: _this.siteCover });
                        });
                        items = list_1;
                        this.collectionCache.set(collectionPath, items);
                        _a.label = 2;
                    case 2:
                        start = (pageNo - 1) * COLLECTION_PAGE_SIZE;
                        return [2 /*return*/, items.slice(start, start + COLLECTION_PAGE_SIZE)];
                }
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
                        content.find('a[href]').each(function (_, el) {
                            var $a = $(el);
                            var href = ($a.attr('href') || '').trim();
                            if (!href || href.startsWith('#') || /^(javascript|mailto|tel):/i.test(href)) {
                                return;
                            }
                            $a.attr('href', _this.absoluteUrl(href));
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
