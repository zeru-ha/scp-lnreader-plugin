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
        'Accept-Language': 'en-US,en;q=0.9',
    },
};
var SERIES_PAGES = 10;
var COLLECTIONS = [
    { label: 'Experiment Logs · 实验记录', value: 'experiment-logs' },
    { label: 'Special · Joke SCPs', value: '/joke-scps' },
    { label: 'Special · Explained SCPs', value: '/scp-ex' },
    { label: 'Special · Archived SCPs', value: '/archived-scps' },
    { label: 'Special · GoI Formats', value: '/goi-formats' },
    { label: 'Special · Logs', value: 'logs' },
    { label: 'Canon · End of Death', value: '/end-of-death-hub' },
    { label: 'Canon · Ad Astra Per Aspera', value: '/ad-astra-per-aspera-hub' },
    { label: 'Canon · Broken Masquerade', value: '/broken-masquerade-hub' },
    { label: 'Canon · Daybreak', value: '/daybreak' },
    { label: 'Canon · ΩK', value: '/omega-k' },
    { label: 'Canon · Bellerverse', value: '/bellerverse' },
    { label: 'Canon · Apotheosis', value: '/apotheosis-hub' },
    { label: 'Canon · Dread & Circuses', value: '/dread-circuses-hub' },
    { label: 'Canon · Competitive Eschatology', value: '/competitive-eschatology-hub' },
    { label: 'Canon · Codename: Green King', value: '/codename-green-king-hub' },
    { label: 'Canon · From 120s Archives', value: '/from-120-s-archives-hub' },
    { label: 'Canon · Fading Stars', value: '/fading-stars-hub' },
    { label: 'Canon · Black Diamond Billions', value: '/black-diamond-billions-hub' },
    { label: 'Canon · Cool War 2', value: '/cool-war-2-hub' },
    { label: 'Canon · Doctors of the Church', value: '/doctors-of-the-church-hub' },
    { label: 'Canon · Forgotten Memories', value: '/forgotten-memories-hub' },
    { label: 'Canon · Et Ecce', value: '/et-ecce' },
    { label: 'Tales · Et Decem Pedes', value: '/etdp-hub-page' },
    { label: 'Tales · Like Clockwork', value: '/like-clockwork-hub' },
    { label: 'Tales · What Would You Do', value: '/wwydftltimd-hub' },
    { label: 'Tales · The Man in the White Suit', value: '/the-man-in-the-white-suit-hub' },
    { label: 'Tales · Saffron Sands', value: '/saffronsands-hub' },
    { label: 'Tales · Anastasis', value: '/anastasis-hub' },
    { label: 'Tales · Cack', value: '/cack-hub' },
    { label: 'Tales · Florence Thorne', value: '/florence-thorne-hub' },
    { label: 'Tales · Undervegas', value: '/undervegas-hub' },
    { label: 'Series · Antimemetics Division', value: '/antimemetics-division-hub' },
    { label: 'Contest · 173 Festival', value: '/173-festival' },
    { label: 'Contest · 144 Hour Jam', value: '/144-hour-jam-contest' },
    { label: 'Contest · 72 Hour Jam', value: '/72-hour-jam-contest' },
    { label: 'Contest · Canon Renaissance', value: '/canon-renaissance-contest' },
    { label: 'Contest · Cliche-Con 2019', value: '/cliche-con-2019' },
    { label: 'Contest · Coldpostcon', value: '/coldpostcon' },
    { label: 'Contest · Collaboration', value: '/collaboration-contest' },
    { label: 'Contest · D-Class', value: '/d-class-contest' },
    { label: 'Contest · Doomsday', value: '/doomsday-contest' },
    { label: 'Contest · Dystopia', value: '/dystopia-contest' },
];
var COLLECTION_BLOCKLIST = /^\/(canon-hub|foundation-tales|contest-archive|series-archive|curated-tale-series|scp-series(?:-\d+)?|scp-series-\d+-tales-edition|scp-ex|joke-scps|about-the-scp-foundation|guide-hub|faq|contact-staff|licensing-guide|criticism-policy|deletions-guide|new-pages-feed|random:random-page|search:site|forum|nav|component|theme|system:|artwork-hub|authors-pages|artist-directory|curated-lists|goi-formats|groups-of-interest|scp-international|chat-guide|contribute|lost-scp-series|lowest-rated-pages|top-rated-pages|news|featured|qntm-s-author-page)/i;
var COLLECTION_PAGE_SIZE = 50;
var EXPERIMENT_LOGS = [
    { name: 'Experiment Log 914', path: '/experiment-log-914' },
    { name: 'Experiment Log 826', path: '/experiment-log-826' },
    {
        name: 'Termination Log T-98816-OC108/682',
        path: '/experiment-log-t-98816-oc108-682',
    },
];
var LOGS = [
    { name: 'Log of Anomalous Items', path: '/log-of-anomalous-items' },
    { name: 'Log of Extranormal Events', path: '/log-of-extranormal-events' },
    {
        name: 'Incident Reports, Interviews & Personal Logs',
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
var ScpWiki = /** @class */ (function () {
    function ScpWiki() {
        var _this = this;
        this.id = 'scpwiki';
        this.name = 'SCP Foundation';
        this.icon = 'src/en/scpwiki/icon.png';
        this.site = 'https://scp-wiki.wikidot.com';
        this.version = '1.0.6';
        this.siteCover = 'https://scp-wiki.wdfiles.com/local--files/main/logo_250.png';
        this.filters = {
            catalog: {
                label: 'Catalog',
                type: filterInputs_1.FilterTypes.Picker,
                value: 'scp',
                options: [
                    { label: 'SCP entries', value: 'scp' },
                    { label: 'Tales', value: 'tales' },
                ],
            },
            collection: {
                label: 'Series / 专题系列',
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
    ScpWiki.prototype.seriesUrl = function (pageNo) {
        return pageNo === 1
            ? "".concat(this.site, "/scp-series")
            : "".concat(this.site, "/scp-series-").concat(pageNo);
    };
    ScpWiki.prototype.popularNovels = function (pageNo_1, _a) {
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
    ScpWiki.prototype.fetchCollection = function (collectionPath, pageNo) {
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
    ScpWiki.prototype.fetchScpPage = function (pageNo) {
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
                            if (!href || !/^\/scp-\d+/i.test(href))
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
    ScpWiki.prototype.fetchTales = function (pageNo) {
        return __awaiter(this, void 0, void 0, function () {
            var body, $, novels, seen;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (pageNo < 1)
                            return [2 /*return*/, []];
                        return [4 /*yield*/, (0, fetch_1.fetchText)("".concat(this.site, "/foundation-tales/p/").concat(pageNo), fetchOptions)];
                    case 1:
                        body = _a.sent();
                        $ = (0, cheerio_1.load)(body);
                        novels = [];
                        seen = new Set();
                        $('.tale-block .title a').each(function (_, el) {
                            var $a = $(el);
                            var href = ($a.attr('href') || '').trim();
                            var name = $a.text().replace(/\s+/g, ' ').trim();
                            if (!href.startsWith('/') || !name)
                                return;
                            if (seen.has(href))
                                return;
                            seen.add(href);
                            novels.push({ name: name, path: href, cover: _this.siteCover });
                        });
                        return [2 /*return*/, novels];
                }
            });
        });
    };
    ScpWiki.prototype.allScp = function () {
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
    ScpWiki.prototype.parseNovel = function (novelPath) {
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
                            if (text.length > 40)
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
                                    name: 'Read',
                                    path: novelPath,
                                },
                            ],
                        };
                        return [2 /*return*/, novel];
                }
            });
        });
    };
    ScpWiki.prototype.parseChapter = function (chapterPath) {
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
    ScpWiki.prototype.searchNovels = function (searchTerm, pageNo) {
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
    ScpWiki.prototype.absoluteUrl = function (src) {
        if (/^https?:\/\//i.test(src))
            return src;
        if (src.startsWith('//'))
            return 'https:' + src;
        if (src.startsWith('/'))
            return this.site + src;
        return "".concat(this.site, "/").concat(src);
    };
    return ScpWiki;
}());
exports.default = new ScpWiki();
