(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  // src/domain/errors.js
  var ERROR_CODES = Object.freeze({
    INVALID_MEDIA_CARD: "INVALID_MEDIA_CARD",
    INVALID_EPISODE: "INVALID_EPISODE",
    INVALID_VOICE_GROUP: "INVALID_VOICE_GROUP",
    INVALID_STREAM: "INVALID_STREAM",
    NETWORK_BLOCKED: "NETWORK_BLOCKED",
    CHALLENGE: "CHALLENGE",
    PARSE_CHANGED: "PARSE_CHANGED",
    AUTH_REQUIRED: "AUTH_REQUIRED",
    STREAM_NOT_FOUND: "STREAM_NOT_FOUND",
    PLAYBACK_FAILED: "PLAYBACK_FAILED",
    TIMEOUT: "TIMEOUT",
    UNSUPPORTED_TIZEN: "UNSUPPORTED_TIZEN",
    NO_RESULTS: "NO_RESULTS",
    PLAYLIST_UNAVAILABLE: "PLAYLIST_UNAVAILABLE"
  });
  var USER_MESSAGES = Object.freeze({
    INVALID_MEDIA_CARD: "UAKino \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0432 \u043D\u0435\u043F\u043E\u0432\u043D\u0443 \u043A\u0430\u0440\u0442\u043A\u0443.",
    INVALID_EPISODE: "UAKino \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0432 \u043D\u0435\u043A\u043E\u0440\u0435\u043A\u0442\u043D\u0443 \u0441\u0435\u0440\u0456\u044E.",
    INVALID_VOICE_GROUP: "\u0414\u043B\u044F \u0446\u0456\u0454\u0457 \u043E\u0437\u0432\u0443\u0447\u043A\u0438 \u043D\u0435\u043C\u0430\u0454 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0445 \u0441\u0435\u0440\u0456\u0439.",
    INVALID_STREAM: "\u041F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F \u043D\u0430 \u0432\u0456\u0434\u0435\u043E \u043C\u0430\u0454 \u043D\u0435\u043F\u0456\u0434\u0442\u0440\u0438\u043C\u0443\u0432\u0430\u043D\u0438\u0439 \u0444\u043E\u0440\u043C\u0430\u0442.",
    NETWORK_BLOCKED: "Tizen \u0437\u0430\u0431\u043B\u043E\u043A\u0443\u0432\u0430\u0432 \u043C\u0435\u0440\u0435\u0436\u0435\u0432\u0438\u0439 \u0437\u0430\u043F\u0438\u0442 \u0434\u043E UAKino.",
    CHALLENGE: "UAKino \u043F\u043E\u0442\u0440\u0435\u0431\u0443\u0454 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u043A\u0438 \u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0456.",
    PARSE_CHANGED: "\u0421\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0438 UAKino \u0437\u043C\u0456\u043D\u0438\u043B\u0430\u0441\u044F.",
    AUTH_REQUIRED: "\u0414\u043B\u044F \u0446\u044C\u043E\u0433\u043E \u043A\u043E\u043D\u0442\u0435\u043D\u0442\u0443 \u043F\u043E\u0442\u0440\u0456\u0431\u043D\u0430 \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0456\u044F UAKino.",
    STREAM_NOT_FOUND: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u043D\u0430\u0439\u0442\u0438 \u0432\u0456\u0434\u0435\u043E\u043F\u043E\u0442\u0456\u043A.",
    PLAYBACK_FAILED: "\u0422\u0435\u043B\u0435\u0432\u0456\u0437\u043E\u0440 \u043D\u0435 \u0437\u043C\u0456\u0433 \u0432\u0456\u0434\u0442\u0432\u043E\u0440\u0438\u0442\u0438 \u0432\u0456\u0434\u0435\u043E\u043F\u043E\u0442\u0456\u043A.",
    TIMEOUT: "UAKino \u043D\u0435 \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0432 \u0432\u0447\u0430\u0441\u043D\u043E.",
    UNSUPPORTED_TIZEN: "\u0426\u044F \u0444\u0443\u043D\u043A\u0446\u0456\u044F \u043D\u0435 \u043F\u0456\u0434\u0442\u0440\u0438\u043C\u0443\u0454\u0442\u044C\u0441\u044F \u043D\u0430 \u0446\u044C\u043E\u043C\u0443 Tizen.",
    NO_RESULTS: "\u0417\u0430 \u0446\u0438\u043C \u0437\u0430\u043F\u0438\u0442\u043E\u043C \u043D\u0435\u043C\u0430\u0454 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0433\u043E \u0432\u0456\u0434\u0435\u043E.",
    PLAYLIST_UNAVAILABLE: "\u0421\u0430\u0439\u0442 UAKino \u043D\u0435 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0432 \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0435\u0440\u0456\u0439."
  });
  var UakinoError = class _UakinoError extends Error {
    constructor(code, detail) {
      super(detail || code);
      this.name = "UakinoError";
      this.code = code;
      this.detail = detail || "";
      Object.setPrototypeOf(this, _UakinoError.prototype);
    }
  };
  function userMessage(error) {
    if (error && USER_MESSAGES[error.code]) return USER_MESSAGES[error.code];
    return "\u0421\u0442\u0430\u043B\u0430\u0441\u044F \u043D\u0435\u0432\u0456\u0434\u043E\u043C\u0430 \u043F\u043E\u043C\u0438\u043B\u043A\u0430 UAKino.";
  }
  function isUakinoError(error, code) {
    return Boolean(error && error.name === "UakinoError" && (!code || error.code === code));
  }

  // src/domain/contracts.js
  var UAKINO_BASE_URL = "https://uakino.best/";
  function text(value) {
    return typeof value === "string" ? value.trim() : "";
  }
  function requiredText(value, code, label) {
    const result = text(String(value == null ? "" : value));
    if (!result) throw new UakinoError(code, label + " is required");
    return result;
  }
  function normalizeHttpsUrl(value, code, base) {
    const raw = requiredText(value, code, "url");
    let parsed;
    try {
      parsed = new URL(raw, base || UAKINO_BASE_URL);
    } catch (error) {
      throw new UakinoError(code, "Invalid URL");
    }
    if (parsed.protocol !== "https:") {
      throw new UakinoError(code, "HTTPS URL required");
    }
    return parsed.href;
  }
  function optionalText(value) {
    const result = text(value);
    return result || void 0;
  }
  function optionalYear(value) {
    if (value === void 0 || value === null || value === "") return void 0;
    const year = Number(value);
    return Number.isInteger(year) && year > 1800 && year < 3e3 ? year : void 0;
  }
  function optionalPositiveInteger(value) {
    if (value === void 0 || value === null || value === "") return void 0;
    const number = Number(value);
    return Number.isInteger(number) && number > 0 ? number : void 0;
  }
  function mediaCard(input) {
    const source = input || {};
    const id = requiredText(source.id, ERROR_CODES.INVALID_MEDIA_CARD, "id");
    const title = requiredText(source.title, ERROR_CODES.INVALID_MEDIA_CARD, "title");
    const kind = source.kind;
    if (kind !== "movie" && kind !== "series") {
      throw new UakinoError(ERROR_CODES.INVALID_MEDIA_CARD, "kind is invalid");
    }
    return {
      id,
      title,
      originalTitle: optionalText(source.originalTitle),
      url: normalizeHttpsUrl(source.url, ERROR_CODES.INVALID_MEDIA_CARD),
      poster: source.poster ? normalizeHttpsUrl(source.poster, ERROR_CODES.INVALID_MEDIA_CARD) : void 0,
      year: optionalYear(source.year),
      kind
    };
  }
  function episode(input) {
    const source = input || {};
    const id = requiredText(source.id, ERROR_CODES.INVALID_EPISODE, "id");
    const title = requiredText(source.title, ERROR_CODES.INVALID_EPISODE, "title");
    const number = Number(source.number);
    if (!Number.isInteger(number) || number < 1) {
      throw new UakinoError(ERROR_CODES.INVALID_EPISODE, "number is invalid");
    }
    const result = {
      id,
      title,
      number,
      resolverUrl: normalizeHttpsUrl(source.resolverUrl, ERROR_CODES.INVALID_EPISODE)
    };
    const season = optionalPositiveInteger(source.season);
    if (season !== void 0) result.season = season;
    return result;
  }
  function voiceGroup(input) {
    const source = input || {};
    const id = requiredText(source.id, ERROR_CODES.INVALID_VOICE_GROUP, "id");
    const title = requiredText(source.title, ERROR_CODES.INVALID_VOICE_GROUP, "title");
    if (!Array.isArray(source.episodes) || !source.episodes.length) {
      throw new UakinoError(ERROR_CODES.INVALID_VOICE_GROUP, "episodes are required");
    }
    return {
      id,
      title,
      episodes: source.episodes.map((item) => episode(item))
    };
  }
  function resolvedStream(input) {
    const source = input || {};
    if (source.protocol !== "hls") {
      throw new UakinoError(ERROR_CODES.INVALID_STREAM, "Only HLS is supported");
    }
    const result = {
      url: normalizeHttpsUrl(source.url, ERROR_CODES.INVALID_STREAM),
      protocol: "hls"
    };
    if (source.headers && typeof source.headers === "object") result.headers = source.headers;
    if (source.expiresAt) result.expiresAt = String(source.expiresAt);
    return result;
  }

  // src/parsers/dom.js
  function parseDocument(html) {
    if (typeof DOMParser === "undefined") {
      throw new UakinoError(ERROR_CODES.PARSE_CHANGED, "DOMParser is unavailable");
    }
    return new DOMParser().parseFromString(String(html || ""), "text/html");
  }
  function absoluteUrl(value, baseUrl) {
    const raw = String(value || "").trim();
    if (!raw) return "";
    try {
      return new URL(raw, baseUrl || "https://uakino.best/").href;
    } catch (error) {
      return "";
    }
  }
  function nodeText(node) {
    return node && typeof node.textContent === "string" ? node.textContent.trim().replace(/\s+/g, " ") : "";
  }
  function firstAttribute(node, names) {
    if (!node || !Array.isArray(names)) return "";
    for (const name of names) {
      const value = node.getAttribute(name);
      if (value && value.trim()) return value.trim();
    }
    return "";
  }

  // src/parsers/detail.js
  function slug(value) {
    const raw = String(value || "").trim().toLowerCase();
    const ascii = raw.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (ascii && !/[^\x00-\x7f]/.test(raw)) return ascii;
    let hash = 2166136261;
    for (let index = 0; index < raw.length; index += 1) {
      hash = (hash ^ raw.charCodeAt(index)) * 16777619;
    }
    return (ascii || "voice") + "-" + (hash >>> 0).toString(36);
  }
  function cardId(root, pageUrl) {
    const declared = root.getAttribute("data-news_id") || root.getAttribute("data-id");
    if (declared) return declared;
    const match = new URL(pageUrl).pathname.match(/(?:^|\/)(\d+)(?:-[^/]*)?\.html$/i);
    return match ? match[1] : "";
  }
  function parseDetail(html, pageUrl) {
    const rawHtml = String(html || "");
    if (/just a moment|challenge-platform|cf-chl-|managed challenge|checking your browser/i.test(rawHtml)) {
      throw new UakinoError(ERROR_CODES.CHALLENGE, "Cloudflare challenge");
    }
    const document2 = parseDocument(rawHtml);
    const titleNode = document2.querySelector("h1, .fullstory__title");
    const root = titleNode && (titleNode.closest(".fullstory") || titleNode.closest("article") || titleNode.closest("#dle-content")) || document2.querySelector(".fullstory") || document2.querySelector("article") || document2.querySelector("#dle-content");
    const playlistRoot = root && root.querySelector(".playlists-ajax, [data-playlist-url]") || document2.querySelector(".playlists-ajax, [data-playlist-url]");
    const detailUrl = absoluteUrl(pageUrl, "https://uakino.best/");
    const playerSelector = "iframe[src], iframe[data-player-url], iframe[data-src]";
    const directPlayerNodes = root ? Array.from(root.querySelectorAll(playerSelector)).filter((node) => isDirectPlayer(node, detailUrl)) : [];
    if (!directPlayerNodes.length && root !== document2) {
      directPlayerNodes.push(...Array.from(document2.querySelectorAll(playerSelector)).filter((node) => isDirectPlayer(node, detailUrl)));
    }
    if (!root || !titleNode) {
      throw new UakinoError(ERROR_CODES.PARSE_CHANGED, "Detail fields changed");
    }
    if (!playlistRoot && !directPlayerNodes.length) {
      throw new UakinoError(ERROR_CODES.STREAM_NOT_FOUND, "Detail player is unavailable");
    }
    const url = detailUrl;
    const id = cardId(root, url);
    if (!id || !url) throw new UakinoError(ERROR_CODES.PARSE_CHANGED, "Detail identity changed");
    const metadataRoot = root.querySelector(".movie-right") || root;
    const image = root.querySelector(".film-poster img") || root.querySelector('[itemprop="image"]') || root.querySelector(".fullstory__poster") || root.querySelector(".movie-right img") || root.querySelector(".poster") || root.querySelector("img");
    const yearText = extractYearText(root, metadataRoot, titleNode);
    const yearMatch = yearText.match(/\b(\d{4})\b/);
    const sourceNodes = playlistRoot ? Array.from(playlistRoot.querySelectorAll(".playlist-source, [data-player-url]")) : [];
    const sourceIds = {};
    const addSource = (voice, resolverUrl) => {
      if (!resolverUrl) throw new UakinoError(ERROR_CODES.PARSE_CHANGED, "Player resolver changed");
      const sourceId = slug(voice);
      const duplicateCount = sourceIds[sourceId] || 0;
      sourceIds[sourceId] = duplicateCount + 1;
      return {
        id: sourceId + (duplicateCount ? "-" + duplicateCount : ""),
        title: voice || "\u041E\u0437\u0432\u0443\u0447\u0435\u043D\u043D\u044F",
        resolverUrl
      };
    };
    const sources = sourceNodes.map((node) => addSource(
      firstAttribute(node, ["data-voice", "data-translation", "data-name"]) || firstAttribute(node.closest("[data-voice]"), ["data-voice"]) || nodeText(node),
      absoluteUrl(firstAttribute(node, ["data-file", "data-player-url", "href"]), url)
    ));
    directPlayerNodes.forEach((node) => {
      const section = node.closest(".players-section");
      const voice = firstAttribute(node, ["data-voice", "data-translation", "data-name"]) || section && nodeText(section.querySelector(".tabs li.current, .tabs li")) || "\u041E\u0437\u0432\u0443\u0447\u0435\u043D\u043D\u044F";
      sources.push(addSource(voice, absoluteUrl(firstAttribute(node, ["src", "data-player-url", "data-src"]), url)));
    });
    const seasonNodes = Array.from((root || document2).querySelectorAll(".seasons li"));
    if (!seasonNodes.length && root !== document2) seasonNodes.push(...Array.from(document2.querySelectorAll(".seasons li")));
    const seasons = seasonNodes.map((node) => {
      const anchor = node.querySelector("a[href]");
      const title = nodeText(node);
      const match = title.match(/\d+/);
      const seasonUrl = anchor ? absoluteUrl(anchor.getAttribute("href"), url) : url;
      return seasonUrl && match ? {
        number: Number(match[0]),
        title,
        url: seasonUrl,
        active: !anchor || node.classList.contains("season-active")
      } : null;
    }).filter(Boolean);
    return {
      card: mediaCard({
        id,
        title: nodeText(titleNode),
        originalTitle: nodeText(root.querySelector(".original-title, .orig-title, .origintitle")) || void 0,
        url,
        poster: absoluteUrl(firstAttribute(image, ["data-src", "data-original", "src"]), url),
        year: yearMatch ? yearMatch[1] : void 0,
        kind: /series|serial|tv/i.test(new URL(url).pathname) ? "series" : "movie"
      }),
      sources,
      seasons,
      playlistUrl: playlistRoot ? absoluteUrl(playlistRoot.getAttribute("data-playlist-url") || "/engine/ajax/playlists.php", url) : void 0,
      playlistParams: {
        newsId: playlistRoot ? playlistRoot.getAttribute("data-news_id") || id : id,
        xfield: playlistRoot ? playlistRoot.getAttribute("data-xfname") || "playlist" : "playlist",
        time: extractEditTime(document2) || void 0
      }
    };
  }
  function isDirectPlayer(node, baseUrl) {
    if (!node || node.classList.contains("vdd-element")) return false;
    const value = absoluteUrl(firstAttribute(node, ["src", "data-player-url", "data-src"]), baseUrl);
    if (!value) return false;
    try {
      const host = new URL(value).hostname.toLowerCase();
      return host === "ashdi.vip" || host.endsWith(".ashdi.vip");
    } catch (error) {
      return false;
    }
  }
  function extractYearText(root, metadataRoot, titleNode) {
    const yearLink = Array.from(root.querySelectorAll('a[href*="/find/year/"]')).find((node) => /^\d{4}$/.test(nodeText(node)));
    if (yearLink) return nodeText(yearLink);
    const labeled = Array.from(root.querySelectorAll('.fi-item, .movie-desk-item, .full-info-item, [class*="info-item"]')).find((node) => /Рік\s+виходу/i.test(nodeText(node)));
    if (labeled) return nodeText(labeled);
    return firstAttribute(metadataRoot, ["data-year"]) || nodeText(metadataRoot.querySelector(".year, [data-year]")) || nodeText(metadataRoot) || nodeText(titleNode);
  }
  function extractEditTime(document2) {
    const scripts = Array.from(document2.querySelectorAll("script")).map((node) => node.textContent || "").join("\n");
    const match = scripts.match(/dle_edittime\s*=\s*(['"])(\d{1,20})\1/i);
    return match ? match[2] : "";
  }

  // src/parsers/catalog.js
  var CARD_SELECTOR = "[data-uakino-card], .shortstory, .movie-item, article[data-kind]";
  var TITLE_SELECTOR = ".shortstory__title, .shortstory-title, .movie-title, .title, h2 a, h3 a";
  function cardId2(url) {
    const match = new URL(url).pathname.match(/(?:^|\/)(\d+)(?:-[^/]*)?\.html$/i);
    return match ? match[1] : "";
  }
  function cardKind(node, url) {
    const declared = node.getAttribute("data-kind");
    if (declared === "movie" || declared === "series") return declared;
    return /cartoonseries|series|serial|tv/i.test(new URL(url).pathname) ? "series" : "movie";
  }
  function parseCatalog(html, baseUrl) {
    const document2 = parseDocument(html);
    const nodes = Array.from(document2.querySelectorAll(CARD_SELECTOR));
    if (!nodes.length) throw new UakinoError(ERROR_CODES.PARSE_CHANGED, "No catalog cards found");
    const cards = nodes.map((node) => {
      const link = node.querySelector(TITLE_SELECTOR) || node.querySelector("a[href]");
      const url = absoluteUrl(
        link && link.getAttribute("href") || firstAttribute(node.querySelector(".go-watch"), ["data-link"]),
        baseUrl
      );
      if (!url || isNonContentUrl(url)) return null;
      const titleNode = node.querySelector(TITLE_SELECTOR);
      const image = node.querySelector("img");
      const poster = firstAttribute(image, ["data-src", "data-original", "src"]);
      const yearText = firstAttribute(node, ["data-year"]) || nodeText(node.querySelector(".shortstory__year, .year, [data-year], .movie-desc"));
      const yearMatch = yearText.match(/\b(\d{4})\b/);
      if (!titleNode) throw new UakinoError(ERROR_CODES.PARSE_CHANGED, "Catalog card fields changed");
      const id = cardId2(url);
      if (!id) throw new UakinoError(ERROR_CODES.PARSE_CHANGED, "Catalog card identity changed");
      return mediaCard({
        id,
        title: nodeText(titleNode),
        url,
        poster: absoluteUrl(poster, baseUrl),
        year: yearMatch ? yearMatch[1] : void 0,
        kind: cardKind(node, url)
      });
    }).filter(Boolean);
    if (!cards.length) throw new UakinoError(ERROR_CODES.NO_RESULTS, "No playable content cards found");
    return cards;
  }
  function isNonContentUrl(rawUrl) {
    try {
      return /^\/(?:news|advice|lastcomm|orderdesc|anonsi)(?:\/|$)/i.test(new URL(rawUrl).pathname);
    } catch (error) {
      return true;
    }
  }

  // src/transport/direct.js
  var DEFAULT_TIMEOUT_MS = 15e3;
  var DEFAULT_HOSTS = ["uakino.best", "ashdi.vip"];
  var CHALLENGE_MARKERS = /just a moment|challenge-platform|cf-chl-|managed challenge|checking your browser/i;
  function hostMatches(host, allowedHost) {
    return host === allowedHost || host.slice(-(allowedHost.length + 1)) === "." + allowedHost;
  }
  function allowedUrl(rawUrl, extraHosts) {
    let parsed;
    try {
      parsed = new URL(rawUrl);
    } catch (error) {
      return false;
    }
    if (parsed.protocol !== "https:") return false;
    const hosts = DEFAULT_HOSTS.concat(Array.isArray(extraHosts) ? extraHosts : []);
    const host = parsed.hostname.toLowerCase();
    return hosts.some((item) => hostMatches(host, String(item).toLowerCase()));
  }
  function isChallengeContent(value) {
    return CHALLENGE_MARKERS.test(String(value || ""));
  }
  function responseBody(response) {
    if (typeof response === "string") return response;
    if (response && typeof response.body === "string") return response.body;
    if (response && typeof response.responseText === "string") return response.responseText;
    if (response && typeof response.response === "string") return response.response;
    if (response && typeof response.data === "string") return response.data;
    return String(response == null ? "" : response);
  }
  function classifyFailure(error) {
    if (isUakinoError(error)) return error;
    const status = Number(error && error.status) || 0;
    const body = error && (error.responseText || error.body || error.message);
    if (isChallengeContent(body)) {
      return new UakinoError(ERROR_CODES.CHALLENGE, "Cloudflare challenge");
    }
    if (String(error && error.exception || "").toLowerCase() === "timeout" || /timeout/i.test(String(error && error.message || ""))) {
      return new UakinoError(ERROR_CODES.TIMEOUT, "Request timeout");
    }
    if (status === 401 || status === 403) {
      return new UakinoError(ERROR_CODES.AUTH_REQUIRED, "HTTP " + status);
    }
    return new UakinoError(ERROR_CODES.NETWORK_BLOCKED, String(error && error.message || "Network request failed"));
  }
  var DirectTransport = class {
    constructor(request, options) {
      const settings = options || {};
      this.request = request;
      this.timeoutMs = Number(settings.timeoutMs) || DEFAULT_TIMEOUT_MS;
      this.extraHosts = settings.extraHosts || [];
    }
    getText(url) {
      if (!allowedUrl(url, this.extraHosts)) {
        return Promise.reject(new UakinoError(ERROR_CODES.NETWORK_BLOCKED, "URL host is not allowlisted"));
      }
      if (typeof this.request !== "function") {
        return Promise.reject(new UakinoError(ERROR_CODES.NETWORK_BLOCKED, "Request function is unavailable"));
      }
      const options = {
        dataType: "text",
        timeout: this.timeoutMs,
        withCredentials: true
      };
      return new Promise((resolve, reject) => {
        let settled = false;
        const timer = setTimeout(() => finishReject(new UakinoError(ERROR_CODES.TIMEOUT, "Request timeout")), this.timeoutMs);
        const finishResolve = (value) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve(value);
        };
        const finishReject = (error) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(error);
        };
        const success = (response) => {
          const body = responseBody(response);
          if (isChallengeContent(body)) {
            finishReject(new UakinoError(ERROR_CODES.CHALLENGE, "Cloudflare challenge"));
            return;
          }
          const status = Number(response && response.status) || 200;
          if (status >= 400) {
            finishReject(classifyFailure(response));
            return;
          }
          finishResolve(body);
        };
        const failure = (error, exception) => {
          const value = error || {};
          if (exception && !value.exception) value.exception = exception;
          finishReject(classifyFailure(value));
        };
        try {
          this.request(url, success, failure, options);
        } catch (error) {
          finishReject(classifyFailure(error));
        }
      });
    }
  };
  function createLampaDirectTransport(Lampa) {
    const network = new Lampa.Reguest();
    return new DirectTransport((url, success, failure, options) => {
      network.native(url, success, failure, false, options);
    });
  }

  // src/lampa/catalog-view.js
  var BASE_URL = "https://uakino.best/";
  function catalogUrl(params) {
    const source = params || {};
    const search = typeof source.search === "string" ? source.search.trim() : "";
    const page = Math.max(1, Number(source.page) || 1);
    if (search) {
      return BASE_URL + "index.php?do=search&subaction=search&story=" + encodeURIComponent(search);
    }
    return page === 1 ? BASE_URL : BASE_URL + "page/" + page + "/";
  }
  function toLampaCard(card) {
    const year = card && Number.isInteger(card.year) ? ("0000" + card.year).slice(-4) : "";
    const title = card.title;
    const date = year ? year + "-01-01" : void 0;
    return {
      id: card.id,
      title,
      name: title,
      url: card.url,
      img: card.poster,
      release_date: date,
      first_air_date: date,
      uakino_kind: card.kind,
      source: "uakino"
    };
  }

  // src/lampa/detail-action.js
  function detailActivity(card) {
    return {
      url: card.url,
      title: card.title,
      component: "uakino",
      mode: "detail",
      page: 1,
      card
    };
  }
  function openDetail(Lampa, card) {
    if (Lampa && Lampa.Activity && typeof Lampa.Activity.push === "function") {
      Lampa.Activity.push(detailActivity(card));
    }
  }
  function episodesActivity(card, source) {
    return {
      url: source.resolverUrl,
      title: card.title + " \xB7 " + source.title,
      component: "uakino",
      mode: "episodes",
      page: 1,
      card,
      source
    };
  }
  function openEpisodes(Lampa, card, source) {
    if (Lampa && Lampa.Activity && typeof Lampa.Activity.push === "function") {
      Lampa.Activity.push(episodesActivity(card, source));
    }
  }

  // src/lampa/error-ui.js
  var DETAIL_MESSAGES = Object.freeze({
    "Detail fields changed": "\u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043D\u0430\u0437\u0432\u0443, \u043E\u0441\u043D\u043E\u0432\u043D\u0438\u0439 \u043A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440 \u0430\u0431\u043E \u0431\u043B\u043E\u043A \u0432\u0456\u0434\u0435\u043E",
    "Detail identity changed": "\u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0432\u0438\u0437\u043D\u0430\u0447\u0438\u0442\u0438 ID \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0438",
    "Player resolver changed": "\u0443 \u043A\u0430\u0440\u0442\u0446\u0456 \u043D\u0435\u043C\u0430\u0454 \u043A\u043E\u0440\u0435\u043A\u0442\u043D\u043E\u0433\u043E \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F \u043D\u0430 resolver",
    "Playlist request was rejected": "AJAX-\u0437\u0430\u043F\u0438\u0442 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442\u0430 \u0432\u0456\u0434\u0445\u0438\u043B\u0435\u043D\u043E \u0441\u0430\u0439\u0442\u043E\u043C",
    "Playlist endpoint returned error": "endpoint \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0432 \u0431\u0443\u043A\u0432\u0430\u043B\u044C\u043D\u0443 \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u044C error",
    "Voice groups not found": "\u0443 \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u0456 \u043D\u0435\u043C\u0430\u0454 \u0433\u0440\u0443\u043F \u043E\u0437\u0432\u0443\u0447\u0435\u043D\u043D\u044F",
    "Voice episodes changed": "\u0443 \u0433\u0440\u0443\u043F\u0456 \u043E\u0437\u0432\u0443\u0447\u0435\u043D\u043D\u044F \u043D\u0435\u043C\u0430\u0454 \u043A\u043E\u0440\u0435\u043A\u0442\u043D\u0438\u0445 \u0441\u0435\u0440\u0456\u0439",
    "Player URL not found": "\u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F \u043D\u0430 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443 \u043F\u043B\u0435\u0454\u0440\u0430 \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E"
  });
  function safeReason(error) {
    const raw = String(error && (error.detail || error.message || "") || "").trim();
    if (!raw) return "";
    const translated = DETAIL_MESSAGES[raw] || raw;
    return translated.length > 180 ? translated.slice(0, 177) + "..." : translated;
  }
  function errorText(error, context) {
    const message = userMessage(error);
    const stage = error && error.stage || context && context.stage;
    if (!stage) return message;
    const code = error && error.code ? String(error.code) : "UNKNOWN";
    const reason = safeReason(error);
    const parts = [message, "\u0415\u0442\u0430\u043F: " + stage, "\u041A\u043E\u0434: " + code];
    if (reason && reason !== message) parts.push("\u041F\u0440\u0438\u0447\u0438\u043D\u0430: " + reason);
    return parts.join(" \xB7 ");
  }
  function showError(Lampa, error) {
    const message = errorText(error);
    if (Lampa && Lampa.Noty && typeof Lampa.Noty.show === "function") Lampa.Noty.show(message);
    return message;
  }

  // src/parsers/playlist.js
  function slug2(value) {
    const raw = String(value || "").trim().toLowerCase();
    const ascii = raw.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (ascii && !/[^\x00-\x7f]/.test(raw)) return ascii;
    let hash = 2166136261;
    for (let index = 0; index < raw.length; index += 1) {
      hash = (hash ^ raw.charCodeAt(index)) * 16777619;
    }
    return (ascii || "voice") + "-" + (hash >>> 0).toString(36);
  }
  function episodeNumber(node, title) {
    const declared = firstAttribute(node, ["data-number", "data-episode"]);
    const match = String(declared || title || "").match(/\d+/);
    return match ? Number(match[0]) : NaN;
  }
  function seasonNumber(node) {
    if (!node || typeof node.getAttribute !== "function") return void 0;
    const declared = firstAttribute(node, ["data-season", "data-season-number", "data-season-id"]);
    const match = String(declared || "").match(/\d+/);
    return match ? Number(match[0]) : void 0;
  }
  function parsePlaylist(html, baseUrl) {
    const document2 = parseDocument(html);
    const legacyGroups = Array.from(document2.querySelectorAll(".playlist[data-voice], [data-voice-group]"));
    if (legacyGroups.length) return legacyGroups.map((group) => parseGroup(group, baseUrl));
    const modernEpisodes = Array.from(document2.querySelectorAll(".playlists-videos .playlists-items [data-file]"));
    const grouped = /* @__PURE__ */ new Map();
    modernEpisodes.forEach((node) => {
      const title = firstAttribute(node, ["data-voice", "data-translation", "data-name"]);
      if (!title) return;
      const key = slug2(title);
      if (!grouped.has(key)) grouped.set(key, { title, nodes: [] });
      grouped.get(key).nodes.push(node);
    });
    if (!grouped.size) throw new UakinoError(ERROR_CODES.PARSE_CHANGED, "Voice groups not found");
    return Array.from(grouped.values()).map(({ title, nodes }) => parseGroup({ title, nodes }, baseUrl));
  }
  function parseGroup(group, baseUrl) {
    const title = group.title || firstAttribute(group, ["data-voice", "data-name"]) || nodeText(group.querySelector(".voice-title, .playlist-title"));
    const nodes = group.nodes || Array.from(group.querySelectorAll(".episode, [data-episode], [data-file]"));
    if (!title || !nodes.length) throw new UakinoError(ERROR_CODES.PARSE_CHANGED, "Voice episodes changed");
    const voiceId = slug2(title);
    const groupSeason = seasonNumber(group);
    const parsedNodes = nodes.map((node) => ({
      node,
      title: nodeText(node) || "\u0421\u0435\u0440\u0456\u044F " + firstAttribute(node, ["data-number", "data-episode"]),
      season: seasonNumber(node) || groupSeason
    }));
    const seasons = new Set(parsedNodes.map((item) => item.season).filter((value) => value !== void 0));
    const includeSeasonInId = seasons.size > 1;
    return voiceGroup({
      id: voiceId,
      title,
      episodes: parsedNodes.map(({ node, title: episodeTitle, season }) => {
        const resolverUrl = absoluteUrl(firstAttribute(node, ["data-file", "data-player-url", "href"]), baseUrl);
        const number = episodeNumber(node, episodeTitle);
        return episode({
          id: voiceId + (includeSeasonInId && season !== void 0 ? "-" + season : "") + "-" + number,
          title: episodeTitle,
          number,
          resolverUrl,
          season: seasonNumber(node) || groupSeason
        });
      })
    });
  }

  // src/parsers/stream.js
  function candidatesFromText(text2) {
    const result = [];
    const expression = /(?:https?:)?\/\/[^\s"'<>]+\.m3u8(?:\?[^\s"'<>]*)?/gi;
    let match;
    while (match = expression.exec(String(text2 || ""))) result.push(match[0]);
    return result;
  }
  function candidatesFromDocument(html) {
    const document2 = parseDocument(html);
    const result = [];
    Array.from(document2.querySelectorAll("video[src], source[src], [data-file], [data-src]")).forEach((node) => {
      const value = firstAttribute(node, ["src", "data-file", "data-src"]);
      if (value) result.push(value);
    });
    return result.concat(candidatesFromText(html));
  }
  function parseStream(html, baseUrl) {
    const raw = String(html || "");
    const candidates = raw.indexOf("#EXTM3U") >= 0 ? candidatesFromText(raw) : candidatesFromDocument(raw);
    for (const candidate of candidates) {
      const url = absoluteUrl(candidate, baseUrl || "https://ashdi.vip/");
      if (!allowedUrl(url)) continue;
      try {
        return resolvedStream({ url, protocol: "hls" });
      } catch (error) {
      }
    }
    throw new UakinoError(ERROR_CODES.STREAM_NOT_FOUND, "No allowlisted HLS stream found");
  }

  // src/player/resolver.js
  function isParseChanged(error) {
    return error && error.code === ERROR_CODES.PARSE_CHANGED;
  }
  function loadSource(transport, source) {
    return __async(this, null, function* () {
      if (!transport || typeof transport.getText !== "function") {
        throw new UakinoError(ERROR_CODES.NETWORK_BLOCKED, "Transport is unavailable");
      }
      if (source.playlistUrl) {
        const body2 = yield transport.getText(buildPlaylistUrl(source.playlistUrl, source.playlistParams));
        const voices = parsePlaylist(playlistResponseHtml(body2), source.playlistUrl);
        const selected = voices.filter((group) => group.id === source.id || group.title === source.title);
        return { source, voices: selected.length ? selected : voices };
      }
      const body = yield transport.getText(source.resolverUrl);
      try {
        return {
          source,
          voices: parsePlaylist(body, source.resolverUrl)
        };
      } catch (error) {
        if (!isParseChanged(error)) throw error;
        const stream = parseStream(body, source.resolverUrl);
        const oneEpisode = episode({
          id: source.id + "-movie",
          title: source.title || "\u0424\u0456\u043B\u044C\u043C",
          number: 1,
          resolverUrl: source.resolverUrl
        });
        return {
          source,
          voices: [voiceGroup({ id: source.id, title: source.title || "\u041E\u0437\u0432\u0443\u0447\u0435\u043D\u043D\u044F", episodes: [oneEpisode] })],
          inlineStream: stream
        };
      }
    });
  }
  function playlistResponseHtml(body) {
    const raw = String(body || "").trim();
    if (/^(?:error|forbidden|denied)$/i.test(raw)) {
      throw new UakinoError(ERROR_CODES.PLAYLIST_UNAVAILABLE, "Playlist endpoint returned " + raw);
    }
    if (!raw || raw[0] !== "{") return raw;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.success === false) {
        throw new UakinoError(ERROR_CODES.PARSE_CHANGED, "Playlist request was rejected");
      }
      if (parsed && typeof parsed.response === "string") return parsed.response;
    } catch (error) {
      if (isParseChanged(error)) throw error;
    }
    return raw;
  }
  function buildPlaylistUrl(rawUrl, params) {
    const url = new URL(rawUrl);
    const source = params || {};
    if (source.newsId !== void 0) url.searchParams.set("news_id", String(source.newsId));
    if (source.xfield) url.searchParams.set("xfield", String(source.xfield));
    if (source.time) url.searchParams.set("time", String(source.time));
    return url.href;
  }
  function resolveEpisode(transport, item) {
    return __async(this, null, function* () {
      if (!transport || typeof transport.getText !== "function") {
        throw new UakinoError(ERROR_CODES.NETWORK_BLOCKED, "Transport is unavailable");
      }
      const body = yield transport.getText(item.resolverUrl);
      return parseStream(body, item.resolverUrl);
    });
  }

  // src/player/play.js
  function titleFor(episode2, card) {
    const base = card && (card.title || card.name);
    if (base && episode2 && episode2.title) return base + " \xB7 " + episode2.title;
    return episode2 && episode2.title || base || "UAKino";
  }
  function playerItem(stream, episode2, card) {
    return {
      url: stream.url,
      title: titleFor(episode2, card),
      uakino_episode_id: episode2 && episode2.id,
      uakino_protocol: stream.protocol
    };
  }
  function lazyPlayerItem(resolve, episode2, card) {
    const item = {
      title: titleFor(episode2, card),
      uakino_episode_id: episode2 && episode2.id,
      url: (done) => {
        Promise.resolve().then(() => resolve(episode2)).then((stream) => {
          item.url = stream.url;
          item.uakino_protocol = stream.protocol;
          if (typeof done === "function") done();
        }).catch(() => {
          item.url = "";
          if (typeof done === "function") done();
        });
      }
    };
    return item;
  }
  function playResolved(Lampa, first, rest) {
    if (!Lampa || !Lampa.Player || typeof Lampa.Player.play !== "function") {
      throw new UakinoError(ERROR_CODES.PLAYBACK_FAILED, "Lampa Player is unavailable");
    }
    const playlist = [first].concat(Array.isArray(rest) ? rest : []);
    Lampa.Player.play(first);
    if (typeof Lampa.Player.playlist === "function") Lampa.Player.playlist(playlist);
    return playlist;
  }

  // src/lampa/online-component.js
  function element(tag, className, text2) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text2 !== void 0) node.textContent = text2;
    return node;
  }
  function selector(className, text2, onEnter) {
    const node = element("div", "selector " + className, text2);
    node.addEventListener("hover:enter", onEnter);
    node.addEventListener("click", onEnter);
    return node;
  }
  function seasonGroups(episodes) {
    const groups = [];
    const byKey = /* @__PURE__ */ new Map();
    (episodes || []).forEach((item) => {
      const key = Number.isInteger(item.season) ? String(item.season) : "default";
      if (!byKey.has(key)) {
        const group = { key, number: Number.isInteger(item.season) ? item.season : void 0, episodes: [] };
        byKey.set(key, group);
        groups.push(group);
      }
      byKey.get(key).episodes.push(item);
    });
    return groups;
  }
  function renderEpisodes(items, onEpisode, group) {
    const root = element("div", "uakino-season__episodes");
    (items || []).forEach((item) => {
      const button = selector("uakino-episode", item.title, () => onEpisode(item, group));
      button.setAttribute("data-episode-id", item.id);
      root.appendChild(button);
    });
    return root;
  }
  function renderEpisodeGroups(groups, onEpisode) {
    const root = element("div", "uakino-voice-groups");
    (groups || []).forEach((group) => {
      const voice = element("div", "uakino-voice");
      voice.setAttribute("data-voice-id", group.id);
      voice.appendChild(element("h2", "uakino-voice__title", group.title));
      const seasons = seasonGroups(group.episodes);
      const showSeasonSections = seasons.length > 1 || seasons.length === 1 && seasons[0].number !== void 0;
      if (!showSeasonSections) {
        voice.appendChild(renderEpisodes(group.episodes, onEpisode, group));
        root.appendChild(voice);
        return;
      }
      seasons.forEach((season) => {
        const section = element("section", "uakino-season");
        section.setAttribute("data-season-number", season.number === void 0 ? "default" : String(season.number));
        if (season.number !== void 0) section.appendChild(element("h3", "uakino-season__title", "\u0421\u0435\u0437\u043E\u043D " + season.number));
        section.appendChild(renderEpisodes(season.episodes, onEpisode, group));
        voice.appendChild(section);
      });
      root.appendChild(voice);
    });
    return root;
  }

  // src/lampa/auth-settings.js
  function authLabel(session) {
    const state = session && typeof session.get === "function" ? session.get() : { authenticated: false };
    return state.authenticated ? "UAKino: \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u043E\u0432\u0430\u043D\u043E" : "UAKino: \u0433\u0456\u0441\u0442\u044C";
  }
  function createAuthSettings(Lampa, session) {
    return {
      title: authLabel(session),
      mode: session && typeof session.get === "function" ? session.get().mode : "guest",
      clear() {
        if (session && typeof session.clear === "function") session.clear();
        if (Lampa && Lampa.Noty && typeof Lampa.Noty.show === "function") Lampa.Noty.show("\u0421\u0435\u0441\u0456\u044E UAKino \u043E\u0447\u0438\u0449\u0435\u043D\u043E.");
      }
    };
  }

  // src/lampa/component.js
  function element2(tag, className, text2) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text2 !== void 0) node.textContent = text2;
    return node;
  }
  function markStage(error, stage) {
    if (!error || typeof error !== "object") return error;
    try {
      if (!error.stage) error.stage = stage;
    } catch (ignored) {
    }
    return error;
  }
  function atStage(stage, action) {
    return __async(this, null, function* () {
      try {
        return yield action();
      } catch (error) {
        throw markStage(error, stage);
      }
    });
  }
  function createCard(Lampa, card, onEnter, onFocus) {
    const data = toLampaCard(card);
    if (typeof Lampa.Card === "function") {
      const instance = new Lampa.Card(data, { card_category: true });
      instance.onEnter = onEnter;
      instance.onFocus = onFocus;
      instance.create();
      if (typeof instance.visible === "function") instance.visible();
      return instance.render(true);
    }
    if (Lampa.Maker && typeof Lampa.Maker.make === "function") {
      const instance = Lampa.Maker.make("Card", data);
      if (instance && typeof instance.use === "function") instance.use({ onEnter, onFocus });
      if (instance && typeof instance.create === "function") instance.create();
      if (instance && typeof instance.visible === "function") instance.visible();
      if (instance && typeof instance.render === "function") return instance.render(true);
    }
    const fallback = element2("div", "selector uakino-card");
    fallback.style.cssText = "width:180px;min-height:270px;display:flex;flex-direction:column;align-items:stretch;overflow:hidden;";
    const poster = element2("img", "uakino-card__poster");
    poster.src = data.img || "";
    poster.alt = data.title || "";
    poster.loading = "lazy";
    poster.style.cssText = "display:block;width:100%;height:250px;object-fit:cover;background:#222;";
    fallback.appendChild(poster);
    fallback.appendChild(element2("div", "uakino-card__title", data.title));
    fallback.addEventListener("hover:focus", onFocus);
    fallback.addEventListener("click", onEnter);
    return fallback;
  }
  function activityLoader(component, value) {
    if (component.activity && typeof component.activity.loader === "function") component.activity.loader(value);
  }
  function actionButton(className, text2, onEnter) {
    const button = element2("div", "selector " + className, text2);
    button.addEventListener("hover:enter", onEnter);
    button.addEventListener("click", onEnter);
    return button;
  }
  function openCatalogPage(Lampa, params, page) {
    if (!Lampa.Activity || typeof Lampa.Activity.push !== "function") return;
    const activity = { component: "uakino", title: "UAKino", page };
    if (params.search) activity.search = params.search;
    if (params.searchTwo) activity.searchTwo = params.searchTwo;
    Lampa.Activity.push(activity);
  }
  function authStatus(runtime) {
    return authLabel(runtime && runtime.uakinoSession);
  }
  function createUakinoComponent(Lampa, suppliedTransport, runtime) {
    return function UakinoComponent(object) {
      const params = object || {};
      let transport = suppliedTransport;
      let html;
      let scroll;
      let lastFocused;
      let requestId = 0;
      let controllerInstalled = false;
      const getTransport = () => {
        if (!transport) transport = createLampaDirectTransport(Lampa);
        return transport;
      };
      this.create = () => {
        if (!html) {
          if (typeof Lampa.Scroll === "function") {
            scroll = new Lampa.Scroll({ mask: true, over: true });
            html = scroll.render(true);
            html.classList.add("uakino-page");
          } else {
            html = element2("div", "uakino-page");
          }
        }
        return html;
      };
      this.render = () => this.create();
      this.initialize = () => {
        this.create();
        this.start();
      };
      this.start = () => __async(this, null, function* () {
        const current = ++requestId;
        activityLoader(this, true);
        this.create();
        if (scroll && typeof scroll.clear === "function") scroll.clear();
        else html.innerHTML = "";
        this.installController();
        try {
          if (params.mode === "detail") yield this.loadDetail(current);
          else if (params.mode === "episodes") yield this.loadEpisodes(current);
          else yield this.loadCatalog(current);
        } catch (error) {
          if (current !== requestId) return;
          this.appendContent(element2("div", "empty", showError(Lampa, error)));
        } finally {
          if (current === requestId) activityLoader(this, false);
        }
      });
      this.loadCatalog = (current) => __async(this, null, function* () {
        return atStage("\u041A\u0430\u0442\u0430\u043B\u043E\u0433 UAKino", () => __async(this, null, function* () {
          const body = yield getTransport().getText(catalogUrl(params));
          if (current !== requestId) return;
          const cards = parseCatalog(body);
          const list = element2("div", "uakino-catalog category-full");
          list.style.cssText = "display:flex;flex-wrap:wrap;align-items:flex-start;gap:16px;padding:16px;";
          const status = element2("div", "uakino-auth-status", authStatus(runtime));
          status.setAttribute("data-uakino-auth-status", "true");
          list.appendChild(status);
          cards.forEach((card) => {
            const node = createCard(
              Lampa,
              card,
              () => openDetail(Lampa, card),
              (focused) => {
                lastFocused = focused;
              }
            );
            list.appendChild(node);
            if (node && typeof node.addEventListener === "function") {
              node.addEventListener("hover:focus", () => {
                lastFocused = node;
                if (scroll && typeof scroll.update === "function") scroll.update(node);
              });
            }
          });
          const isSearch = Boolean(params.search || params.searchTwo);
          if (cards.length && !isSearch && Lampa.Activity && typeof Lampa.Activity.push === "function") {
            let opened = false;
            const next = actionButton("uakino-next-page", "\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0430 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0430", () => {
              if (opened) return;
              opened = true;
              openCatalogPage(Lampa, params, (Number(params.page) || 1) + 1);
            });
            next.setAttribute("data-uakino-next", String((Number(params.page) || 1) + 1));
            list.appendChild(next);
          }
          this.appendContent(list);
        }));
      });
      this.loadDetail = (current) => __async(this, null, function* () {
        const detail = yield atStage("\u0421\u0442\u043E\u0440\u0456\u043D\u043A\u0430 \u0442\u0430\u0439\u0442\u043B\u0443 (HTML)", () => __async(this, null, function* () {
          return parseDetail(yield getTransport().getText(params.url), params.url);
        }));
        if (current !== requestId) return;
        let sources = detail.sources;
        if (!sources.length && detail.playlistUrl) {
          const loaded = yield atStage("AJAX-\u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442 \u0441\u0435\u0440\u0456\u0439", () => loadSource(getTransport(), {
            id: "all-voices",
            title: "\u041E\u0437\u0432\u0443\u0447\u0435\u043D\u043D\u044F",
            resolverUrl: detail.playlistUrl,
            playlistUrl: detail.playlistUrl,
            playlistParams: detail.playlistParams
          }));
          sources = loaded.voices.map((group) => ({
            id: group.id,
            title: group.title,
            resolverUrl: group.episodes[0].resolverUrl,
            playlistUrl: detail.playlistUrl,
            playlistParams: detail.playlistParams
          }));
        }
        if (current !== requestId) return;
        const content = element2("div", "uakino-detail");
        content.appendChild(element2("h1", "uakino-detail__title", detail.card.title));
        if (detail.card.originalTitle) content.appendChild(element2("div", "uakino-detail__original", detail.card.originalTitle));
        if (detail.seasons && detail.seasons.length) {
          const seasonList = element2("div", "uakino-detail__seasons");
          detail.seasons.forEach((season) => {
            const seasonButton = actionButton("uakino-season-link", season.title, () => {
              if (season.active || season.url === detail.card.url) return;
              openDetail(Lampa, __spreadProps(__spreadValues({}, detail.card), { url: season.url, title: detail.card.title }));
            });
            seasonButton.setAttribute("data-season-number", String(season.number));
            if (season.active) seasonButton.classList.add("active");
            seasonList.appendChild(seasonButton);
          });
          content.appendChild(seasonList);
        }
        const voices = element2("div", "uakino-detail__voices");
        sources.forEach((source) => {
          voices.appendChild(actionButton("uakino-source", source.title, () => openEpisodes(Lampa, detail.card, source)));
        });
        content.appendChild(voices);
        this.appendContent(content);
        html.dataset.uakinoSources = JSON.stringify(sources);
      });
      this.loadEpisodes = (current) => __async(this, null, function* () {
        const source = params.source || {
          id: "uakino-source",
          title: "\u041E\u0437\u0432\u0443\u0447\u0435\u043D\u043D\u044F",
          resolverUrl: params.url
        };
        const loaded = yield atStage("\u0421\u043F\u0438\u0441\u043E\u043A \u0441\u0435\u0440\u0456\u0439 \u0442\u0430 \u043E\u0437\u0432\u0443\u0447\u0435\u043D\u043D\u044F", () => loadSource(getTransport(), source));
        if (current !== requestId) return;
        const content = element2("div", "uakino-episodes");
        content.appendChild(element2("h1", "uakino-episodes__title", params.title || params.card && params.card.title || source.title));
        content.appendChild(renderEpisodeGroups(loaded.voices, (item, group) => {
          this.playEpisode(loaded, group, item);
        }));
        this.appendContent(content);
      });
      this.playEpisode = (loaded, group, item) => __async(this, null, function* () {
        const playRequest = requestId;
        activityLoader(this, true);
        try {
          const isInline = loaded.inlineStream && loaded.voices[0] && loaded.voices[0].episodes[0].id === item.id;
          const stream = yield atStage("\u041F\u043B\u0435\u0454\u0440 / HLS \u0435\u043F\u0456\u0437\u043E\u0434\u0443", () => __async(this, null, function* () {
            return isInline ? loaded.inlineStream : resolveEpisode(getTransport(), item);
          }));
          if (playRequest !== requestId) return;
          const card = params.card || {};
          const first = playerItem(stream, item, card);
          const rest = group.episodes.filter((episode2) => episode2.id !== item.id).map((episode2) => lazyPlayerItem((next) => resolveEpisode(getTransport(), next), episode2, card));
          playResolved(Lampa, first, rest);
        } catch (error) {
          showError(Lampa, markStage(error, "\u041F\u043B\u0435\u0454\u0440 / HLS \u0435\u043F\u0456\u0437\u043E\u0434\u0443"));
        } finally {
          activityLoader(this, false);
        }
      });
      this.appendContent = (node) => {
        if (scroll) scroll.append(node);
        else html.appendChild(node);
      };
      this.installController = () => {
        if (controllerInstalled) return;
        if (!Lampa.Controller || typeof Lampa.Controller.add !== "function") return;
        const collection = scroll ? scroll.render() : html;
        Lampa.Controller.add("content", {
          link: this,
          toggle: () => {
            if (typeof Lampa.Controller.collectionSet === "function") Lampa.Controller.collectionSet(collection);
            if (typeof Lampa.Controller.collectionFocus === "function") {
              const first = html && html.querySelector ? html.querySelector(".uakino-catalog .selector") : null;
              Lampa.Controller.collectionFocus(lastFocused || first || false, collection);
            }
          },
          left: () => {
            if (typeof Navigator !== "undefined" && Navigator.canmove && Navigator.canmove("left")) Navigator.move("left");
            else if (typeof Lampa.Controller.toggle === "function") Lampa.Controller.toggle("menu");
          },
          right: () => {
            if (typeof Navigator !== "undefined" && Navigator.canmove && Navigator.canmove("right")) Navigator.move("right");
          },
          up: () => {
            if (typeof Navigator !== "undefined" && Navigator.canmove && Navigator.canmove("up")) Navigator.move("up");
            else if (typeof Lampa.Controller.toggle === "function") Lampa.Controller.toggle("head");
          },
          down: () => {
            if (typeof Navigator !== "undefined" && Navigator.canmove && Navigator.canmove("down")) Navigator.move("down");
          },
          back: () => {
            if (Lampa.Activity && typeof Lampa.Activity.backward === "function") Lampa.Activity.backward();
          }
        });
        controllerInstalled = true;
      };
      this.pause = () => {
      };
      this.stop = () => {
        requestId += 1;
      };
      this.destroy = () => {
        requestId += 1;
        if (scroll && typeof scroll.destroy === "function") scroll.destroy();
        else if (html && html.parentNode) html.parentNode.removeChild(html);
        scroll = null;
        html = null;
        controllerInstalled = false;
      };
    };
  }

  // src/auth/session.js
  var STORAGE_KEY = "uakino_session_v1";
  var GUEST = Object.freeze({ mode: "guest", authenticated: false });
  function safeDisplayName(value) {
    const name = String(value || "").trim().replace(/[\r\n]/g, " ");
    return name.slice(0, 80);
  }
  function read(storage) {
    if (!storage || typeof storage.getItem !== "function") return __spreadValues({}, GUEST);
    try {
      const parsed = JSON.parse(storage.getItem(STORAGE_KEY) || "null");
      if (!parsed || parsed.mode !== "authenticated" || parsed.authenticated !== true) return __spreadValues({}, GUEST);
      const state = { mode: "authenticated", authenticated: true };
      const displayName = safeDisplayName(parsed.displayName);
      if (displayName) state.displayName = displayName;
      return state;
    } catch (error) {
      return __spreadValues({}, GUEST);
    }
  }
  function createSessionStore(storage) {
    let state = read(storage);
    const persist = () => {
      if (!storage || typeof storage.setItem !== "function") return;
      storage.setItem(STORAGE_KEY, JSON.stringify(state));
    };
    return {
      get() {
        return __spreadValues({}, state);
      },
      markAuthenticated(metadata) {
        const source = metadata || {};
        state = { mode: "authenticated", authenticated: true };
        const displayName = safeDisplayName(source.displayName);
        if (displayName) state.displayName = displayName;
        persist();
        return __spreadValues({}, state);
      },
      markGuest() {
        state = __spreadValues({}, GUEST);
        persist();
        return __spreadValues({}, state);
      },
      clear() {
        state = __spreadValues({}, GUEST);
        if (storage && typeof storage.removeItem === "function") storage.removeItem(STORAGE_KEY);
        return __spreadValues({}, state);
      }
    };
  }

  // src/diagnostics/report.js
  var SENSITIVE_KEY = /cookie|password|token|authorization|secret|credential/i;
  var SENSITIVE_TEXT = /(cookie|password|token|authorization|secret)\s*[=:]\s*[^\s;,]+/gi;
  function redactUrl(value) {
    const raw = String(value || "");
    let parsed;
    try {
      parsed = new URL(raw);
    } catch (error) {
      return raw.replace(SENSITIVE_TEXT, "$1=[redacted]");
    }
    if (!parsed.search) return parsed.href;
    if (/\.m3u8$/i.test(parsed.pathname)) return parsed.origin + parsed.pathname + "?[redacted]";
    const keys = [];
    parsed.search.slice(1).split("&").forEach((part) => {
      const key = part.split("=")[0];
      if (key && keys.indexOf(key) < 0) keys.push(key);
    });
    return parsed.origin + parsed.pathname + "?" + keys.map((key) => encodeURIComponent(key) + "=[redacted]").join("&");
  }
  function sanitize(value, key) {
    if (SENSITIVE_KEY.test(String(key || ""))) return "[redacted]";
    if (typeof value === "string") {
      if (key && /url/i.test(String(key))) return redactUrl(value);
      return value.replace(SENSITIVE_TEXT, "$1=[redacted]");
    }
    if (Array.isArray(value)) return value.map((item) => sanitize(item));
    if (value && typeof value === "object") {
      const result = {};
      Object.keys(value).forEach((itemKey) => {
        result[itemKey] = sanitize(value[itemKey], itemKey);
      });
      return result;
    }
    return value;
  }
  function createReport(input) {
    const source = input || {};
    const errors = source.errors || (source.error ? [source.error] : []);
    return {
      version: 1,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      transport: source.transport || "unknown",
      runtime: sanitize(source.runtime || {}),
      checks: sanitize(source.checks || {}),
      errors: sanitize(errors)
    };
  }

  // src/diagnostics/probe.js
  var HOME_URL = "https://uakino.best/";
  var DEFAULT_DETAIL_URL = "https://uakino.best/cartoon/cartoonseries/13211-legenda-pro-voks-makna-1-sezon.html";
  function probeError(error) {
    if (error && error.code) return error;
    return new UakinoError(ERROR_CODES.NETWORK_BLOCKED, String(error && error.message || "Probe request failed"));
  }
  function runtimeFacts(runtime) {
    const source = runtime || {};
    const tizen = source.tizen || {};
    const application = tizen.application || {};
    const session = source.session || {};
    const result = {
      tizen: Boolean(source.tizen),
      messageport: Boolean(tizen.messageport),
      applicationLaunch: typeof application.launchAppControl === "function",
      avplay: Boolean(source.webapis && source.webapis.avplay),
      appId: source.appId || void 0,
      lampaVersion: source.lampa && source.lampa.version ? source.lampa.version : void 0,
      tizenVersion: tizen.version || tizen.platformVersion || void 0
    };
    if (session.mode === "guest" || session.mode === "authenticated") {
      result.session = {
        mode: session.mode,
        authenticated: session.authenticated === true
      };
    }
    return result;
  }
  function runCapabilityProbe(input) {
    return __async(this, null, function* () {
      const options = input || {};
      const transport = options.transport;
      const detailUrl = options.detailUrl || DEFAULT_DETAIL_URL;
      const extractPlayerUrl = options.extractPlayerUrl;
      const extractHlsUrl = options.extractHlsUrl;
      const checks = {};
      const errors = [];
      function check(name, url, action) {
        return __async(this, null, function* () {
          const startedAt = Date.now();
          try {
            const value = yield action();
            checks[name] = {
              ok: true,
              ms: Date.now() - startedAt,
              url
            };
            return value;
          } catch (error) {
            const typed = probeError(error);
            checks[name] = {
              ok: false,
              ms: Date.now() - startedAt,
              url,
              code: typed.code
            };
            errors.push(typed);
            return null;
          }
        });
      }
      const home = yield check("home", HOME_URL, () => transport.getText(HOME_URL));
      const detail = yield check("detail", detailUrl, () => transport.getText(detailUrl));
      let playerUrl = null;
      if (detail && typeof extractPlayerUrl === "function") {
        playerUrl = yield check("player_url", detailUrl, () => __async(null, null, function* () {
          const value = yield extractPlayerUrl(detail);
          if (!value) throw new UakinoError(ERROR_CODES.PARSE_CHANGED, "Player URL not found");
          return value;
        }));
      } else {
        checks.player_url = { ok: false, code: ERROR_CODES.PARSE_CHANGED, url: detailUrl };
      }
      const player = playerUrl ? yield check("player", playerUrl, () => transport.getText(playerUrl)) : null;
      let hlsUrl = null;
      if (player && typeof extractHlsUrl === "function") {
        hlsUrl = yield check("hls_url", playerUrl, () => __async(null, null, function* () {
          const value = yield extractHlsUrl(player, playerUrl);
          if (!value) throw new UakinoError(ERROR_CODES.STREAM_NOT_FOUND, "HLS URL not found");
          return value;
        }));
      } else {
        checks.hls_url = { ok: false, code: ERROR_CODES.STREAM_NOT_FOUND, url: playerUrl || detailUrl };
      }
      if (hlsUrl) yield check("hls", hlsUrl, () => transport.getText(hlsUrl));
      else checks.hls = { ok: false, code: ERROR_CODES.STREAM_NOT_FOUND, url: detailUrl };
      if (!home && !errors.length) errors.push(new UakinoError(ERROR_CODES.NETWORK_BLOCKED, "Home probe failed"));
      return createReport({
        transport: "direct",
        runtime: runtimeFacts(options.runtime),
        checks,
        errors
      });
    });
  }

  // src/plugin/start.js
  var SAMPLE_DETAIL_URL = "https://uakino.best/cartoon/cartoonseries/13211-legenda-pro-voks-makna-1-sezon.html";
  function storageFor(runtime) {
    try {
      if (runtime && runtime.localStorage) return runtime.localStorage;
      if (typeof localStorage !== "undefined") return localStorage;
    } catch (error) {
    }
    return null;
  }
  function currentAppId(runtime) {
    try {
      const application = runtime && runtime.tizen && runtime.tizen.application;
      const current = application && typeof application.getCurrentApplication === "function" ? application.getCurrentApplication() : null;
      return current && current.appInfo ? current.appInfo.id : void 0;
    } catch (error) {
      return void 0;
    }
  }
  function capabilityProbe(Lampa, runtime) {
    const transport = runtime.uakinoTransport || createLampaDirectTransport(Lampa);
    return runCapabilityProbe({
      transport,
      detailUrl: SAMPLE_DETAIL_URL,
      runtime: {
        tizen: runtime.tizen,
        webapis: runtime.webapis,
        appId: currentAppId(runtime),
        session: runtime.uakinoSession && runtime.uakinoSession.get ? runtime.uakinoSession.get() : void 0,
        lampa: Lampa
      },
      extractPlayerUrl(html) {
        return __async(this, null, function* () {
          const detail = parseDetail(html, SAMPLE_DETAIL_URL);
          if (detail.sources[0]) return detail.sources[0].resolverUrl;
          const loaded = yield loadSource(transport, {
            id: "all-voices",
            title: "\u041E\u0437\u0432\u0443\u0447\u0435\u043D\u043D\u044F",
            resolverUrl: detail.playlistUrl,
            playlistUrl: detail.playlistUrl,
            playlistParams: detail.playlistParams
          });
          return loaded.voices[0] && loaded.voices[0].episodes[0] ? loaded.voices[0].episodes[0].resolverUrl : "";
        });
      },
      extractHlsUrl(html, playerUrl) {
        return parseStream(html, playerUrl).url;
      }
    });
  }
  function registerMenuEntry(Lampa, runtime) {
    runtime = runtime || {};
    if (runtime.uakinoMenuReady) return;
    const open = () => {
      if (Lampa.Activity && typeof Lampa.Activity.push === "function") {
        Lampa.Activity.push({ component: "uakino", title: "UAKino", page: 1 });
      }
    };
    if (Lampa.Menu && typeof Lampa.Menu.addButton === "function") {
      const button = Lampa.Menu.addButton("", "UAKino", open);
      if (button && typeof button.addClass === "function") button.addClass("uakino-menu");
      else if (button && button.classList && typeof button.classList.add === "function") button.classList.add("uakino-menu");
      runtime.uakinoMenuReady = true;
      return;
    }
    if (typeof document === "undefined" || typeof document.querySelector !== "function") return;
    const menuDocument = document;
    const append = () => {
      const list = menuDocument.querySelector(".menu .menu__list");
      if (!list || typeof list.appendChild !== "function") return false;
      const existing = typeof list.querySelector === "function" ? list.querySelector("[data-uakino-menu]") : Array.from(list.children || []).find((item2) => item2.attributes && item2.attributes["data-uakino-menu"]);
      if (existing) return true;
      const item = menuDocument.createElement("li");
      item.className = "menu__item selector";
      item.setAttribute("data-uakino-menu", "true");
      const label = menuDocument.createElement("div");
      label.className = "menu__text";
      label.textContent = "UAKino";
      item.appendChild(label);
      item.addEventListener("hover:enter", open);
      item.addEventListener("click", open);
      list.appendChild(item);
      return true;
    };
    if (append()) {
      runtime.uakinoMenuReady = true;
      return;
    }
    if (typeof setTimeout === "function") {
      let attempts = 0;
      const retry = () => {
        if (append()) {
          runtime.uakinoMenuReady = true;
          return;
        }
        attempts += 1;
        if (attempts < 20) setTimeout(retry, 250);
      };
      setTimeout(retry, 0);
    }
  }
  function openFromContext(Lampa, movie) {
    Lampa.Activity.push({
      component: "uakino",
      page: 1,
      search: movie.title || movie.name || "",
      searchTwo: movie.original_title || movie.original_name || "",
      movie
    });
  }
  function decodeSearchQuery(value) {
    try {
      return decodeURIComponent(String(value || ""));
    } catch (error) {
      return String(value || "");
    }
  }
  function registerSearchSource(Lampa, runtime) {
    if (!Lampa.Search || typeof Lampa.Search.addSource !== "function" || runtime.uakinoSearchSourceReady) return;
    const source = {
      title: "UAKino",
      params: { lazy: true, align_left: true, card_view: 6 },
      search(payload, complete) {
        const query = decodeSearchQuery(payload && payload.query);
        const transport = runtime.uakinoTransport || createLampaDirectTransport(Lampa);
        transport.getText(catalogUrl({ search: query })).then((html) => {
          const results = parseCatalog(html).map(toLampaCard);
          complete([{ title: "UAKino", results }]);
        }).catch(() => {
          complete([]);
        });
      },
      onSelect(params, close) {
        if (typeof close === "function") close();
        if (params && params.element && params.element.url) openDetail(Lampa, params.element);
      }
    };
    try {
      Lampa.Search.addSource(source);
      runtime.uakinoSearchSourceReady = true;
    } catch (error) {
    }
  }
  function startPlugin(Lampa, runtime) {
    runtime = runtime || (typeof window !== "undefined" ? window : {});
    if (runtime.uakino_plugin_ready) return;
    runtime.uakino_plugin_ready = true;
    runtime.uakinoSession = runtime.uakinoSession || createSessionStore(storageFor(runtime));
    runtime.uakinoAuthSettings = runtime.uakinoAuthSettings || createAuthSettings(Lampa, runtime.uakinoSession);
    runtime.uakinoCapabilityProbe = runtime.uakinoCapabilityProbe || (() => capabilityProbe(Lampa, runtime));
    Lampa.Component.add("uakino", createUakinoComponent(Lampa, runtime.uakinoTransport, runtime));
    registerSearchSource(Lampa, runtime);
    Lampa.Lang.add({
      uakino_watch: {
        uk: "\u0414\u0438\u0432\u0438\u0442\u0438\u0441\u044F \u043D\u0430 UAKino",
        ua: "\u0414\u0438\u0432\u0438\u0442\u0438\u0441\u044F \u043D\u0430 UAKino",
        en: "Watch on UAKino"
      }
    });
    Lampa.Manifest.plugins = {
      type: "video",
      version: "0.1.1",
      name: "UAKino MX10 Fix",
      description: "\u041A\u0430\u0442\u0430\u043B\u043E\u0433 \u0456 direct-HLS \u0432\u0456\u0434\u0442\u0432\u043E\u0440\u0435\u043D\u043D\u044F UAKino",
      component: "uakino",
      onContextMenu() {
        return {
          name: "\u0414\u0438\u0432\u0438\u0442\u0438\u0441\u044F \u043D\u0430 UAKino",
          description: ""
        };
      },
      onContextLauch(movie) {
        openFromContext(Lampa, movie);
      }
    };
    registerMenuEntry(Lampa, runtime);
  }

  // src/index.js
  function boot() {
    if (window.Lampa) startPlugin(window.Lampa, window);
  }
  if (window.appready) {
    boot();
  } else if (window.Lampa && window.Lampa.Listener) {
    window.Lampa.Listener.follow("app", (event) => {
      if (event.type === "ready") boot();
    });
  } else {
    let bootOnLampaEvent = function() {
      document.removeEventListener("lampa", bootOnLampaEvent);
      boot();
    };
    document.addEventListener("lampa", bootOnLampaEvent);
  }
})();
//# sourceMappingURL=uakino.js.map
