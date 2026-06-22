(() => {
  const SCRIPT_VERSION = "2026-06-22.03";
  const LOADED_VERSION_KEY = "__chatgptPdfExportLoadedVersion";
  const MESSAGE_TYPE = "CHATGPT_PDF_EXPORT";
  const ALLOWED_HOSTS = new Set(["chatgpt.com", "chat.openai.com"]);
  const BUTTON_ATTR = "data-chatgpt-pdf-button";
  const BUTTON_VERSION_ATTR = "data-chatgpt-pdf-script-version";
  const BUTTON_WRAP_ATTR = "data-chatgpt-pdf-button-wrap";
  const EXPORTING_ATTR = "data-chatgpt-pdf-exporting";
  const EXPORT_ROOT_ID = "chatgpt-pdf-export-root";
  const STYLE_ID = "chatgpt-pdf-export-style";
  const BUTTON_WRAP_CLASS = "chatgpt-pdf-save-button-wrap";
  const BUTTON_CLASS = "chatgpt-pdf-save-button";
  const ANCHORED_CLASS = "chatgpt-pdf-save-button--anchored";
  const FALLBACK_CLASS = "chatgpt-pdf-save-button--fallback";
  const PREVIEW_ONLY_STORAGE_KEY = "previewOnly";
  const DEFAULT_PREVIEW_ONLY = false;
  const TRACKING_PARAM_NAMES = new Set([
    "__hsfp",
    "__hssc",
    "__hstc",
    "_branch_match_id",
    "_branch_referrer",
    "_bta_c",
    "_bta_tid",
    "_fbc",
    "_fbp",
    "_ga",
    "_gac",
    "_gac_ua",
    "_gcl_au",
    "_gl",
    "_hsenc",
    "_hsmi",
    "_kx",
    "_openstat",
    "_sm_au_",
    "_uetsid",
    "_uetvid",
    "access_token",
    "adid",
    "ad_id",
    "adgroupid",
    "affiliate",
    "affiliate_id",
    "affid",
    "amp",
    "amp_gsa",
    "amp_js_v",
    "ascsubtag",
    "asp.net_sessionid",
    "aspsessionid",
    "at_campaign",
    "at_medium",
    "at_source",
    "auth_token",
    "campaign",
    "campaign_id",
    "campaignid",
    "cfid",
    "cftoken",
    "ck_subscriber_id",
    "click_id",
    "clickid",
    "clid",
    "cmpid",
    "creative",
    "creativeasin",
    "csrf",
    "csrf_token",
    "dclid",
    "dicbo",
    "dm_i",
    "ef_id",
    "ei",
    "elqaid",
    "elqat",
    "elqcampaignid",
    "elqtrack",
    "elqtrackid",
    "epik",
    "fb_action_ids",
    "fb_action_types",
    "fb_source",
    "fbclid",
    "feature",
    "ga_campaign",
    "ga_content",
    "ga_medium",
    "ga_source",
    "ga_term",
    "gbraid",
    "gclid",
    "gclsrc",
    "guce_referrer",
    "guce_referrer_sig",
    "hsa_acc",
    "hsa_ad",
    "hsa_cam",
    "hsa_grp",
    "hsa_kw",
    "hsa_mt",
    "hsa_net",
    "hsa_src",
    "hsa_tgt",
    "hsa_ver",
    "hsctatracking",
    "hubspotutk",
    "id_token",
    "ig_rid",
    "igsh",
    "igshid",
    "irclickid",
    "itm_campaign",
    "itm_content",
    "itm_medium",
    "itm_source",
    "itm_term",
    "jsessionid",
    "li_fat_id",
    "lipi",
    "mc_cid",
    "mc_eid",
    "mkt_tok",
    "mkt_unsubscribe",
    "mktcid",
    "mktoid",
    "msclkid",
    "ncid",
    "oly_anon_id",
    "oly_enc_id",
    "original_referer",
    "otc",
    "pardot_id",
    "pd_rd_i",
    "pd_rd_r",
    "pd_rd_w",
    "pd_rd_wg",
    "pf_rd_i",
    "pf_rd_m",
    "pf_rd_p",
    "pf_rd_r",
    "pf_rd_s",
    "pf_rd_t",
    "phpsessid",
    "pk_campaign",
    "pk_content",
    "pk_keyword",
    "pk_kwd",
    "pk_medium",
    "pk_source",
    "ref",
    "ref_",
    "ref_src",
    "referrer",
    "refresh_token",
    "s_cid",
    "sc_campaign",
    "sc_channel",
    "sc_content",
    "sc_country",
    "sc_geo",
    "sc_medium",
    "sc_outcome",
    "sc_publisher",
    "sc_src",
    "scid",
    "session",
    "session_id",
    "sessionid",
    "sfmc_activityid",
    "sfmc_id",
    "sfmc_journey_id",
    "sfmc_sub",
    "sfmc_subscriberid",
    "share",
    "shared",
    "si",
    "sid",
    "soc_src",
    "soc_trk",
    "source",
    "sourceid",
    "spm",
    "sr_share",
    "srsltid",
    "ssid",
    "token",
    "trk",
    "trackingid",
    "ttclid",
    "twclid",
    "usg",
    "utm",
    "ved",
    "vero_conv",
    "vero_id",
    "wbraid",
    "wt.mc_id",
    "wt.tsrc",
    "yclid",
    "zanpid"
  ]);
  // Signed URL/OAuth параметры шире tracking-списка: в PDF нельзя уносить временные ключи доступа.
  const SENSITIVE_URL_PARAM_NAMES = new Set([
    "accesskey",
    "access_key",
    "api_key",
    "apikey",
    "authorization",
    "bearer",
    "client_secret",
    "code",
    "credential",
    "e",
    "exp",
    "expiration",
    "expire",
    "expires",
    "expires_at",
    "expires_in",
    "expiry",
    "jwt",
    "key",
    "oauth_token",
    "oauth_verifier",
    "policy",
    "rscc",
    "rscd",
    "rsce",
    "rscl",
    "rsct",
    "se",
    "session_key",
    "session_token",
    "si",
    "sig",
    "signature",
    "sip",
    "signed",
    "skoid",
    "sks",
    "skt",
    "ske",
    "sktid",
    "skv",
    "sp",
    "spr",
    "sr",
    "srt",
    "ss",
    "st",
    "state",
    "sv",
    "x-amz-algorithm",
    "x-amz-credential",
    "x-amz-date",
    "x-amz-expires",
    "x-amz-security-token",
    "x-amz-signature",
    "x-amz-signedheaders",
    "x-goog-algorithm",
    "x-goog-credential",
    "x-goog-date",
    "x-goog-expires",
    "x-goog-signature",
    "x-goog-signedheaders"
  ]);
  const TRACKING_PARAM_PREFIXES = [
    "__hs",
    "_ga_",
    "_gac_",
    "_gl_",
    "_hs",
    "_ke",
    "_openstat",
    "_sm_",
    "elq",
    "fb_",
    "ga_",
    "hsa_",
    "hs_",
    "ig_",
    "itm_",
    "mc_",
    "mkt_",
    "mtm_",
    "oly_",
    "pk_",
    "piwik_",
    "sc_",
    "sfmc_",
    "utm_",
    "vero_",
    "wt."
  ];
  const SENSITIVE_URL_PARAM_PREFIXES = [
    "x-amz-",
    "x-goog-",
    "x-ms-"
  ];
  const TRACKING_PARAM_PATTERNS = [
    /(^|[_.-])(campaign|campaignid|campaign_id|adgroup|adgroupid|ad_id|adid|creative|placement|promo|affiliate|affiliate_id|affid)([_.-]|$)/,
    /(^|[_.-])(clickid|click_id|fbclid|gclid|gbraid|wbraid|yclid|msclkid|dclid|ttclid|twclid|irclickid|srsltid)([_.-]|$)/,
    /(^|[_.-])(session|sess|sid|ssid|token|auth|csrf|xsrf|nonce)([_.-]|$)/,
    /(^|[_.-])(referrer|referer|ref_src|sourceid|spm|openstat)([_.-]|$)/
  ];
  const SENSITIVE_URL_PARAM_PATTERNS = [
    /(^|[_.-])(credential|secret|signature|signed|token|bearer|jwt|oauth|sas)([_.-]|$)/,
    /(^|[_.-])(expires?|expiry|policy)([_.-]|$)/
  ];
  const MAX_AUTO_SCROLL_PASSES = 5000;
  const MIN_AUTO_SCROLL_PASSES = 180;
  const RESET_DELAY_MS = 2400;
  const ERROR_RESET_DELAY_MS = 5200;

  if (!ALLOWED_HOSTS.has(location.hostname)) {
    return;
  }

  if (window[LOADED_VERSION_KEY] === SCRIPT_VERSION) {
    return;
  }

  window[LOADED_VERSION_KEY] = SCRIPT_VERSION;
  window.__chatgptPdfExportLoaded = true;

  let exportInProgress = false;
  let ensureButtonTimer = 0;
  let resetStateTimer = 0;
  let lastLocationHref = location.href;

  injectStyles();
  ensureButton();
  observePage();
  monitorSpaNavigation();

  function observePage() {
    const observer = new MutationObserver(scheduleEnsureButton);
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  function monitorSpaNavigation() {
    window.setInterval(() => {
      if (location.href !== lastLocationHref) {
        lastLocationHref = location.href;
        closeExportPreview();
      }

      ensureButton();
    }, 1500);
  }

  function scheduleEnsureButton() {
    if (ensureButtonTimer) {
      return;
    }

    ensureButtonTimer = window.setTimeout(() => {
      ensureButtonTimer = 0;
      ensureButton();
    }, 120);
  }

  function ensureButton() {
    if (!document.body) {
      return;
    }

    injectStyles();

    const buttonWrap = getOrCreateButtonWrap();
    const shareControl = findShareControl();

    if (shareControl) {
      if (buttonWrap.parentElement !== document.body) {
        document.body.appendChild(buttonWrap);
      }

      positionButtonNearControl(buttonWrap, shareControl);
      buttonWrap.classList.add(ANCHORED_CLASS);
      buttonWrap.classList.remove(FALLBACK_CLASS);
      return;
    }

    if (buttonWrap.parentElement !== document.body) {
      document.body.appendChild(buttonWrap);
    }

    buttonWrap.style.removeProperty("top");
    buttonWrap.style.removeProperty("left");
    buttonWrap.classList.remove(ANCHORED_CLASS);
    buttonWrap.classList.add(FALLBACK_CLASS);
  }

  function positionButtonNearControl(buttonWrap, control) {
    const controlRect = control.getBoundingClientRect();
    const wrapRect = buttonWrap.getBoundingClientRect();
    const gap = 8;
    const margin = 8;
    const width = wrapRect.width || 126;
    const height = wrapRect.height || 32;
    const rightSideLeft = controlRect.right + gap;
    const leftSideLeft = controlRect.left - width - gap;
    const left = rightSideLeft + width + margin <= window.innerWidth
      ? rightSideLeft
      : Math.max(margin, leftSideLeft);
    const top = Math.min(
      Math.max(margin, controlRect.top + (controlRect.height - height) / 2),
      Math.max(margin, window.innerHeight - height - margin)
    );

    buttonWrap.style.setProperty("left", `${Math.round(left)}px`);
    buttonWrap.style.setProperty("top", `${Math.round(top)}px`);
  }

  function getOrCreateButtonWrap() {
    const existing = document.querySelector(`[${BUTTON_WRAP_ATTR}="true"]`);
    if (existing) {
      const button = getOrCreateButton();
      if (button.parentElement !== existing) {
        existing.appendChild(button);
      }

      return existing;
    }

    const wrap = document.createElement("span");
    wrap.className = BUTTON_WRAP_CLASS;
    wrap.setAttribute(BUTTON_WRAP_ATTR, "true");
    wrap.appendChild(getOrCreateButton());
    return wrap;
  }

  function getOrCreateButton() {
    const existing = document.querySelector(`[${BUTTON_ATTR}="true"]`);
    if (existing) {
      if (existing.getAttribute(BUTTON_VERSION_ATTR) === SCRIPT_VERSION) {
        return existing;
      }

      const replacement = existing.cloneNode(true);
      existing.replaceWith(replacement);
      bindButton(replacement);
      return replacement;
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = BUTTON_CLASS;
    bindButton(button);
    return button;
  }

  function bindButton(button) {
    button.setAttribute(BUTTON_ATTR, "true");
    button.setAttribute(BUTTON_VERSION_ATTR, SCRIPT_VERSION);
    button.addEventListener("click", handleExportClick);
    applyButtonState(button, "idle");
  }

  function findShareControl() {
    const selectors = [
      'button[data-testid="share-chat-button"]',
      'button[aria-label*="Share" i]',
      'a[aria-label*="Share" i]',
      '[role="button"][aria-label*="Share" i]',
      'button[aria-label*="Поделиться" i]',
      'a[aria-label*="Поделиться" i]',
      '[role="button"][aria-label*="Поделиться" i]'
    ];

    for (const selector of selectors) {
      const control = document.querySelector(selector);
      if (isUsableControl(control)) {
        return control;
      }
    }

    const controls = document.querySelectorAll('button, a, [role="button"]');
    for (const control of controls) {
      if (!isUsableControl(control)) {
        continue;
      }

      const label = getControlLabel(control);
      if (/\bshare\b/i.test(label) || /поделиться/i.test(label)) {
        return control;
      }
    }

    return null;
  }

  function findToolbarFallback() {
    const selectors = [
      "header nav",
      "header",
      '[data-testid="conversation-header"]'
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element && element instanceof HTMLElement) {
        return element;
      }
    }

    return document.body;
  }

  function isUsableControl(control) {
    if (!(control instanceof HTMLElement)) {
      return false;
    }

    if (control.getAttribute(BUTTON_ATTR) === "true" || control.closest(`[${BUTTON_ATTR}="true"]`)) {
      return false;
    }

    const rect = control.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function getControlLabel(control) {
    return normalizeText(
      [
        control.getAttribute("aria-label"),
        control.getAttribute("title"),
        control.textContent
      ].filter(Boolean).join(" ")
    );
  }

  async function handleExportClick(event) {
    // Экспорт читает разговор и запускает сохранение, поэтому стартуем только от реального действия пользователя.
    if (!event.isTrusted) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    if (exportInProgress) {
      return;
    }

    exportInProgress = true;
    window.clearTimeout(resetStateTimer);

    let scrollSnapshot = null;
    let keepPreviewOpen = false;

    try {
      cleanupExportRoot();
      setButtonState("preparing");

      const previewOnly = await getPreviewOnlySetting();
      const scroller = findConversationScroller();
      scrollSnapshot = captureScroll(scroller);
      const messages = await collectMessagesWithAutoScroll(scroller);

      if (!messages.length) {
        throw new Error("Не удалось найти сообщения текущего чата.");
      }

      const exportedAt = new Date();
      const title = getConversationTitle(messages);
      const filename = buildFilename(title, exportedAt);
      const exportRoot = buildExportRoot({
        title,
        url: location.href,
        exportedAt,
        messages
      });

      document.body.appendChild(exportRoot);
      document.documentElement.setAttribute(EXPORTING_ATTR, "true");
      document.body.setAttribute(EXPORTING_ATTR, "true");

      if (previewOnly) {
        addPreviewControls(exportRoot, scrollSnapshot);
      }

      await waitForImages(exportRoot);
      await nextFrame();

      if (previewOnly) {
        keepPreviewOpen = true;
        setButtonState("preview", "Preview ready");
        return;
      }

      setButtonState("saving");

      const response = await sendExportMessage(filename);
      if (!response || !response.ok) {
        throw new Error((response && response.error) || "Chrome не смог сохранить PDF.");
      }

      setButtonState("done");
      scheduleStateReset(RESET_DELAY_MS);
    } catch (error) {
      console.error("[chatgpt-pdf] export failed", error);
      setButtonState("error", getErrorMessage(error));
      scheduleStateReset(ERROR_RESET_DELAY_MS);
    } finally {
      if (!keepPreviewOpen) {
        cleanupExportRoot();
        document.documentElement.removeAttribute(EXPORTING_ATTR);
        document.body.removeAttribute(EXPORTING_ATTR);
      }

      if (scrollSnapshot && !keepPreviewOpen) {
        restoreScroll(scrollSnapshot);
      }

      exportInProgress = false;
    }
  }

  async function collectMessagesWithAutoScroll(scroller) {
    const messagesByKey = new Map();
    let seenOrder = 0;
    const collect = () => {
      for (const message of collectMessagesFromDom(scroller)) {
        const existing = messagesByKey.get(message.key);

        if (!existing) {
          message.seenOrder = seenOrder;
          seenOrder += 1;
          messagesByKey.set(message.key, message);
          continue;
        }

        if (isBetterMessageSnapshot(message, existing)) {
          message.seenOrder = existing.seenOrder;
          mergeMessageOrder(message, existing);
          messagesByKey.set(message.key, message);
          continue;
        }

        mergeMessageOrder(existing, message);
      }
    };

    await scrollToConversationStart(scroller);
    collect();

    let reachedBottom = false;
    let stableBottomPasses = 0;
    let lastScrollHeight = getScrollHeight(scroller);
    let lastScrollTop = getScrollTop(scroller);
    let lastMessageCount = messagesByKey.size;

    for (let pass = 0; pass < getAutoScrollPassLimit(scroller); pass += 1) {
      const clientHeight = Math.max(getClientHeight(scroller), 600);
      const maxTop = Math.max(0, getScrollHeight(scroller) - clientHeight);
      const currentTop = getScrollTop(scroller);
      const step = getAutoScrollStep(scroller);
      const nextTop = Math.min(maxTop, currentTop + step);

      if (nextTop <= currentTop + 2) {
        setScrollTop(scroller, maxTop);
      } else {
        setScrollTop(scroller, nextTop);
      }

      await sleep(220);
      collect();

      const scrollTop = getScrollTop(scroller);
      const currentHeight = getScrollHeight(scroller);
      const currentMessageCount = messagesByKey.size;
      const nearBottom = scrollTop + getClientHeight(scroller) >= currentHeight - 4;
      const stableHeight = currentHeight === lastScrollHeight;
      const stableMessages = currentMessageCount === lastMessageCount;
      const moved = scrollTop > lastScrollTop + 2;

      if (nearBottom && stableHeight && stableMessages) {
        stableBottomPasses += 1;
      } else {
        stableBottomPasses = 0;
      }

      lastScrollHeight = currentHeight;
      lastScrollTop = scrollTop;
      lastMessageCount = currentMessageCount;

      if (nearBottom && stableBottomPasses >= 4) {
        reachedBottom = true;
        break;
      }

      if (!nearBottom && !moved && stableHeight && stableMessages) {
        setScrollTop(scroller, currentHeight);
      }
    }

    if (!reachedBottom) {
      const nearBottom = getScrollTop(scroller) + getClientHeight(scroller) >= getScrollHeight(scroller) - 4;
      if (nearBottom) {
        await sleep(500);
        collect();
        reachedBottom = getScrollTop(scroller) + getClientHeight(scroller) >= getScrollHeight(scroller) - 4;
      }
    }

    if (!reachedBottom) {
      throw new Error("Не удалось доскроллить чат до конца. PDF не сохранён, чтобы не получить обрезанный экспорт.");
    }

    collect();
    return Array.from(messagesByKey.values())
      .sort(compareMessageExportOrder)
      .map(({ key, role, text, content }) => ({ key, role, text, content }));
  }

  function getAutoScrollStep(scroller) {
    return Math.max(420, Math.floor(Math.max(getClientHeight(scroller), 600) * 0.7));
  }

  function getAutoScrollPassLimit(scroller) {
    const estimatedPasses = Math.ceil(Math.max(getScrollHeight(scroller), getClientHeight(scroller)) / getAutoScrollStep(scroller)) + 120;
    return Math.min(MAX_AUTO_SCROLL_PASSES, Math.max(MIN_AUTO_SCROLL_PASSES, estimatedPasses));
  }

  async function scrollToConversationStart(scroller) {
    let previousHeight = -1;
    let stableTopPasses = 0;

    for (let attempt = 0; attempt < 60; attempt += 1) {
      setScrollTop(scroller, 0);
      await sleep(350);

      const top = getScrollTop(scroller);
      const height = getScrollHeight(scroller);

      if (top <= 2 && height === previousHeight) {
        stableTopPasses += 1;
      } else {
        stableTopPasses = 0;
      }

      if (stableTopPasses >= 3) {
        break;
      }

      previousHeight = height;
    }
  }

  function collectMessagesFromDom(scroller) {
    const messages = [];
    const roots = findMessageRoots();

    for (const [index, root] of roots.entries()) {
      try {
        const message = extractMessage(root, index, scroller);
        if (message) {
          messages.push(message);
        }
      } catch (error) {
        console.warn("[chatgpt-pdf] skipped message during export", error);
      }
    }

    return messages;
  }

  function findMessageRoots() {
    const candidates = document.querySelectorAll(
      'article[data-testid^="conversation-turn-"], [data-testid^="conversation-turn-"], [data-message-author-role]'
    );
    const roots = [];
    const seen = new Set();

    for (const candidate of candidates) {
      if (!(candidate instanceof HTMLElement)) {
        continue;
      }

      if (candidate.closest(`#${EXPORT_ROOT_ID}`) || candidate.closest(`[${BUTTON_ATTR}="true"]`)) {
        continue;
      }

      const messageNodes = getMessageNodesFromCandidate(candidate);
      if (messageNodes.length) {
        for (const messageNode of messageNodes) {
          addMessageRoot(roots, seen, messageNode);
        }

        continue;
      }

      addMessageRoot(roots, seen, candidate);
    }

    return roots.sort(compareDomOrder);
  }

  function getMessageNodesFromCandidate(candidate) {
    const nodes = candidate.matches("[data-message-author-role]")
      ? [candidate]
      : Array.from(candidate.querySelectorAll("[data-message-author-role]"));

    return nodes
      .filter((node) => node instanceof HTMLElement)
      .filter((node) => !node.parentElement?.closest("[data-message-author-role]"));
  }

  function addMessageRoot(roots, seen, root) {
    if (!(root instanceof HTMLElement) || seen.has(root)) {
      return;
    }

    if (!isRenderable(root)) {
      return;
    }

    seen.add(root);
    roots.push(root);
  }

  function extractMessage(root, index, scroller) {
    const roleNode = root.matches("[data-message-author-role]")
      ? root
      : root.querySelector("[data-message-author-role]");
    const role = normalizeRole(roleNode ? roleNode.getAttribute("data-message-author-role") : inferRole(index));
    const source = roleNode || root;
    const clone = source.cloneNode(true);
    const visualDescriptors = markCloneVisualNodesForPrint(source, clone);

    cleanupMessageClone(clone);
    applyVisualDescriptorsForPrint(clone, visualDescriptors);

    const text = normalizeText(clone.textContent || "");
    const imageSources = Array.from(clone.querySelectorAll("img"))
      .map((image) => image.currentSrc || image.src)
      .filter(Boolean);
    const turnIndex = getConversationTurnIndex(root);
    const scrollPosition = getMessageScrollPosition(root, scroller);

    if (!text && !imageSources.length) {
      return null;
    }

    return {
      key: getMessageKey(root, role, text, imageSources, scrollPosition, index),
      turnIndex,
      scrollPosition,
      domIndex: index,
      seenOrder: index,
      score: getMessageCompletenessScore(clone, text, imageSources),
      role,
      text,
      content: clone
    };
  }

  function cleanupMessageClone(clone) {
    normalizeImageGenerationBlocks(clone);

    removeAll(clone, [
      "script",
      "style",
      "template",
      "input",
      "textarea",
      "select",
      "form",
      "nav",
      '[data-testid="image-gen-overlay-actions"]',
      '[data-testid="image-gen-overlay-left-actions"]',
      '[data-testid="image-gen-overlay-right-actions"]',
      '[role="toolbar"]',
      '[data-testid*="copy" i]',
      '[data-testid*="feedback" i]',
      '[data-testid*="composer" i]',
      '[aria-label*="Copy" i]',
      '[aria-label*="Edit" i]',
      '[aria-label*="Read aloud" i]',
      '[aria-label*="Like" i]',
      '[aria-label*="Dislike" i]',
      '[aria-label*="Скопировать" i]',
      '[aria-label*="Редактировать" i]'
    ]);

    cleanupInteractiveControls(clone);

    clone.querySelectorAll("[style]").forEach((element) => element.removeAttribute("style"));
    clone.querySelectorAll("[contenteditable]").forEach((element) => element.removeAttribute("contenteditable"));

    getElementsForSelector(clone, "a[href]").forEach((link) => {
      try {
        normalizeLinkForPrint(link);
      } catch (error) {
        console.warn("[chatgpt-pdf] skipped link normalization", error);
      }
    });

    clone.querySelectorAll("img").forEach((image) => {
      try {
        const src = image.currentSrc || image.src || image.getAttribute("src");
        if (src) {
          image.src = src;
        }

        image.loading = "eager";
        image.decoding = "sync";
        image.removeAttribute("srcset");
        image.removeAttribute("sizes");
      } catch (error) {
        console.warn("[chatgpt-pdf] skipped image normalization", error);
      }
    });

    sanitizeExportCloneAttributes(clone);
    stripNonExportClasses(clone);
  }

  function sanitizeExportCloneAttributes(root) {
    // Клон нельзя считать "просто DOM": атрибуты со страницы могут выполнять код или раскрывать URL при preview/print.
    getRootAndDescendants(root).forEach((element) => {
      if (!(element instanceof Element)) {
        return;
      }

      Array.from(element.attributes).forEach((attribute) => {
        const name = attribute.name.toLowerCase();
        if (name.startsWith("on") || name === "srcdoc") {
          element.removeAttribute(attribute.name);
        }
      });

      if (isTag(element, "a")) {
        ["ping", "target", "download", "referrerpolicy"].forEach((attribute) => element.removeAttribute(attribute));

        const href = element.getAttribute("href");
        if (href && !cleanPrintableUrl(href)) {
          element.removeAttribute("href");
        }
      }
    });
  }

  function stripNonExportClasses(root) {
    [root, ...root.querySelectorAll("[class]")].forEach((element) => {
      const keep = Array.from(element.classList).filter((className) => className.startsWith("chatgpt-pdf-"));

      if (keep.length) {
        element.setAttribute("class", keep.join(" "));
        return;
      }

      element.removeAttribute("class");
    });
  }

  function normalizeImageGenerationBlocks(root) {
    removeAll(root, [
      '[data-testid="image-gen-overlay-actions"]',
      '[data-testid="image-gen-overlay-left-actions"]',
      '[data-testid="image-gen-overlay-right-actions"]'
    ]);

    root.querySelectorAll('[class*="group/imagegen-image"], [data-testid*="image-gen" i], [id^="image-"]').forEach((element) => {
      if (!(element instanceof HTMLElement)) {
        return;
      }

      element.classList.add("chatgpt-pdf-imagegen");
    });

    root.querySelectorAll('button, [role="button"]').forEach((control) => {
      if (!(control instanceof HTMLElement) || !isImageGenerationControl(control)) {
        return;
      }

      markImageGenerationThumbnailAncestors(control);
      makePrintableImageGenerationControl(control);
    });

    dedupeDecorativeGeneratedImages(root);
  }

  function isImageGenerationControl(control) {
    return Boolean(
      control.closest('[class*="group/imagegen-image"], [id^="image-"], [data-testid*="image-gen" i]') ||
      control.querySelector('[class*="group/imagegen-image"], [id^="image-"], [data-testid*="image-gen" i], img[src*="/backend-api/estuary/content"]')
    );
  }

  function makePrintableImageGenerationControl(control) {
    if (isTag(control, "a") && control.hasAttribute("href")) {
      control.removeAttribute("role");
      control.removeAttribute("tabindex");
      control.classList.add("chatgpt-pdf-imagegen-control");
      if (isImageGenerationThumbnailControl(control)) {
        control.classList.add("chatgpt-pdf-imagegen-thumb-control");
      }
      return;
    }

    const printable = document.createElement("div");
    printable.className = "chatgpt-pdf-imagegen-control";
    if (isImageGenerationThumbnailControl(control)) {
      printable.classList.add("chatgpt-pdf-imagegen-thumb-control");
    }

    const controlIndex = control.getAttribute("data-chatgpt-pdf-control-index");
    if (controlIndex) {
      printable.setAttribute("data-chatgpt-pdf-control-index", controlIndex);
    }

    while (control.firstChild) {
      printable.appendChild(control.firstChild);
    }

    control.replaceWith(printable);
  }

  function markImageGenerationThumbnailAncestors(control) {
    const thumbnailContainer = control.closest('[class*="scrollbar"], [class*="max-h-0"], [class*="overflow-y-auto"], [class*="overflow-y-scroll"]');
    if (thumbnailContainer instanceof HTMLElement) {
      thumbnailContainer.classList.add("chatgpt-pdf-imagegen-thumbnails");
    }

    const column = control.closest('[class*="flex-col"]');
    if (column instanceof HTMLElement && thumbnailContainer?.contains(column)) {
      column.classList.add("chatgpt-pdf-imagegen-thumbnail-list");
    }
  }

  function isImageGenerationThumbnailControl(control) {
    const className = String(control.className || "");
    return (
      /\bw-14\b/.test(className) ||
      Boolean(control.closest('[class*="scrollbar"], [class*="max-h-0"], [class*="overflow-y-auto"], [class*="overflow-y-scroll"]'))
    );
  }

  function dedupeDecorativeGeneratedImages(root) {
    const seenByContainer = new WeakMap();

    root.querySelectorAll(".chatgpt-pdf-imagegen").forEach((container) => {
      const seen = new Set();
      seenByContainer.set(container, seen);

      container.querySelectorAll("img[src]").forEach((image) => {
        const src = image.currentSrc || image.src || image.getAttribute("src") || "";
        if (!src) {
          return;
        }

        if (seen.has(src)) {
          image.remove();
          return;
        }

        seen.add(src);
      });
    });
  }

  function markCloneVisualNodesForPrint(source, clone) {
    const descriptors = {
      media: [],
      controls: []
    };

    const sourceMedia = Array.from(source.querySelectorAll("img, video, canvas, svg"));
    const cloneMedia = Array.from(clone.querySelectorAll("img, video, canvas, svg"));

    sourceMedia.forEach((element, index) => {
      const cloneElement = cloneMedia[index];
      if (!(cloneElement instanceof Element)) {
        return;
      }

      cloneElement.setAttribute("data-chatgpt-pdf-media-index", String(index));
      descriptors.media[index] = describeVisualElement(element);
    });

    const sourceControls = Array.from(source.querySelectorAll('button, [role="button"], a[href]'));
    const cloneControls = Array.from(clone.querySelectorAll('button, [role="button"], a[href]'));

    sourceControls.forEach((element, index) => {
      const cloneElement = cloneControls[index];
      if (!(cloneElement instanceof Element)) {
        return;
      }

      cloneElement.setAttribute("data-chatgpt-pdf-control-index", String(index));
      descriptors.controls[index] = describeVisualElement(element);
    });

    return descriptors;
  }

  function describeVisualElement(element) {
    const rect = element.getBoundingClientRect();
    const descriptor = {
      width: rect.width > 0 ? Math.round(rect.width) : 0,
      height: rect.height > 0 ? Math.round(rect.height) : 0
    };

    if (isTag(element, "img")) {
      descriptor.src = element.currentSrc || element.src || element.getAttribute("src") || "";
    }

    if (isTag(element, "video")) {
      descriptor.src = element.currentSrc || element.src || element.getAttribute("src") || "";
      descriptor.poster = element.poster || element.getAttribute("poster") || "";
    }

    if (isTag(element, "canvas")) {
      try {
        descriptor.dataUrl = element.toDataURL("image/png");
      } catch {
        descriptor.dataUrl = "";
      }
    }

    return descriptor;
  }

  function cleanupInteractiveControls(root) {
    root.querySelectorAll('button, [role="button"]').forEach((control) => {
      if (!(control instanceof HTMLElement)) {
        return;
      }

      if (!shouldPreserveInteractiveControl(control)) {
        control.remove();
        return;
      }

      makePrintableAttachmentControl(control);
    });
  }

  function shouldPreserveInteractiveControl(control) {
    const label = getInteractiveControlLabel(control);

    if (isServiceControlLabel(label)) {
      return false;
    }

    if (control.querySelector("img, video, canvas")) {
      return true;
    }

    if (looksLikeAttachmentText(label)) {
      return true;
    }

    const hasOnlyIcon = !label && control.querySelector("svg") && !control.querySelector("img, video, canvas");
    return !hasOnlyIcon && label.length >= 3;
  }

  function makePrintableAttachmentControl(control) {
    if (isTag(control, "a") && control.hasAttribute("href")) {
      if (isCitationLikeLink(control)) {
        control.removeAttribute("role");
        control.removeAttribute("tabindex");
        return;
      }

      control.classList.add("chatgpt-pdf-attachment");
      control.removeAttribute("role");
      control.removeAttribute("tabindex");
      return;
    }

    const attachment = document.createElement("div");
    attachment.className = "chatgpt-pdf-attachment";

    const controlIndex = control.getAttribute("data-chatgpt-pdf-control-index");
    if (controlIndex) {
      attachment.setAttribute("data-chatgpt-pdf-control-index", controlIndex);
    }

    while (control.firstChild) {
      attachment.appendChild(control.firstChild);
    }

    control.replaceWith(attachment);
  }

  function getInteractiveControlLabel(control) {
    return normalizeText(
      [
        control.getAttribute("aria-label"),
        control.getAttribute("title"),
        control.textContent
      ].filter(Boolean).join(" ")
    );
  }

  function isServiceControlLabel(label) {
    return /^(copy|copy code|copy link|edit|share|read aloud|like|dislike|good response|bad response|regenerate|retry|stop|download|open|open link|more|more actions|new chat|с копировать|скопировать|скопировать ссылку|редактировать|поделиться|читать вслух|нравится|не нравится|повторить|остановить|скачать|открыть|открыть ссылку|ещё)$/i.test(label);
  }

  function looksLikeAttachmentText(label) {
    return /\.(pdf|docx?|xlsx?|pptx?|txt|csv|json|xml|zip|rar|7z|png|jpe?g|webp|gif|svg|mp3|mp4|mov|webm)\b/i.test(label);
  }

  function applyVisualDescriptorsForPrint(root, descriptors) {
    root.querySelectorAll("[data-chatgpt-pdf-media-index]").forEach((element) => {
      const index = Number(element.getAttribute("data-chatgpt-pdf-media-index"));
      const descriptor = descriptors.media[index];
      element.removeAttribute("data-chatgpt-pdf-media-index");

      if (!descriptor) {
        return;
      }

      const printableElement = normalizeMediaElementForPrint(element, descriptor);
      applyOriginalSize(printableElement, descriptor);
    });

    root.querySelectorAll(".chatgpt-pdf-attachment[data-chatgpt-pdf-control-index], .chatgpt-pdf-imagegen-control[data-chatgpt-pdf-control-index]").forEach((element) => {
      const index = Number(element.getAttribute("data-chatgpt-pdf-control-index"));
      const descriptor = descriptors.controls[index];
      element.removeAttribute("data-chatgpt-pdf-control-index");

      if (descriptor) {
        applyOriginalSize(element, descriptor);
      }
    });
  }

  function normalizeMediaElementForPrint(element, descriptor) {
    if (isTag(element, "img")) {
      if (descriptor.src) {
        element.src = descriptor.src;
      }

      element.loading = "eager";
      element.decoding = "sync";
      element.removeAttribute("srcset");
      element.removeAttribute("sizes");
      return element;
    }

    if (isTag(element, "canvas") && descriptor.dataUrl) {
      const image = document.createElement("img");
      image.src = descriptor.dataUrl;
      image.alt = element.getAttribute("aria-label") || "";
      element.replaceWith(image);
      return image;
    }

    if (isTag(element, "video") && descriptor.poster) {
      const image = document.createElement("img");
      image.src = descriptor.poster;
      image.alt = element.getAttribute("aria-label") || "";
      element.replaceWith(image);
      return image;
    }

    return element;
  }

  function isTag(element, tagName) {
    return element && element.tagName && element.tagName.toLowerCase() === tagName;
  }

  function applyOriginalSize(element, descriptor) {
    if (!element || !element.style) {
      return;
    }

    if (descriptor.width > 0) {
      element.style.setProperty("width", `${descriptor.width}px`, "important");
      element.style.setProperty("max-width", "100%", "important");
    }

    if (descriptor.height > 0) {
      element.style.setProperty("height", `${descriptor.height}px`, "important");
      element.style.setProperty("max-height", "none", "important");
    }

    element.style.setProperty("object-fit", "contain", "important");
  }

  function normalizeLinkForPrint(link) {
    const rawHref = link.getAttribute("href");
    if (!rawHref) {
      return;
    }

    const cleanHref = cleanPrintableUrl(rawHref);
    if (!cleanHref) {
      link.removeAttribute("href");
      return;
    }

    link.setAttribute("href", cleanHref);

    if (link.classList.contains("chatgpt-pdf-attachment") || isAttachmentLikeLink(link)) {
      link.classList.add("chatgpt-pdf-attachment");
      return;
    }

    if (linkAlreadyShowsUrl(link, cleanHref)) {
      link.textContent = cleanHref;
      return;
    }

    const metadata = getPrintableLinkMetadata(link, cleanHref);
    if (shouldPrintLinkAsReference(link, metadata)) {
      insertLinkReferenceAfterParagraph(link, metadata);
    }
  }

  function getPrintableLinkMetadata(link, cleanHref) {
    const visibleText = normalizeText(link.textContent || "");
    const title = pickBestLinkTitle([
      ...collectTitleCandidatesFromLink(link),
      ...collectTitleCandidatesFromPage(cleanHref)
    ], cleanHref) || deriveLinkTitleFromUrl(cleanHref, visibleText);

    return {
      cleanHref,
      title: title || getUrlHostname(cleanHref)
    };
  }

  function shouldPrintLinkAsReference(link, metadata) {
    if (!metadata.cleanHref || linkAlreadyShowsUrl(link, metadata.cleanHref)) {
      return false;
    }

    return true;
  }

  function insertLinkReferenceAfterParagraph(link, metadata) {
    const anchorBlock = getReferenceAnchorBlock(link);
    const host = anchorBlock.parentElement || link.parentElement;
    if (!host) {
      return;
    }

    const alreadyInserted = Array.from(host.querySelectorAll(".chatgpt-pdf-link-reference"))
      .some((reference) => reference.dataset.url === metadata.cleanHref);

    if (alreadyInserted) {
      return;
    }

    const reference = createLinkReferenceElement(metadata);

    let insertionPoint = anchorBlock;
    while (insertionPoint.nextElementSibling?.classList.contains("chatgpt-pdf-link-reference")) {
      insertionPoint = insertionPoint.nextElementSibling;
    }

    insertionPoint.insertAdjacentElement("afterend", reference);
  }

  function createLinkReferenceElement(metadata) {
    const reference = document.createElement("p");
    reference.className = "chatgpt-pdf-link-reference";
    reference.dataset.url = metadata.cleanHref;

    const title = document.createElement("span");
    title.className = "chatgpt-pdf-link-reference-title";
    title.textContent = metadata.title || getUrlHostname(metadata.cleanHref);

    const url = document.createElement("span");
    url.className = "chatgpt-pdf-link-reference-url";
    url.textContent = metadata.cleanHref;

    reference.append(title, document.createTextNode(" "), url);
    return reference;
  }

  function getReferenceAnchorBlock(link) {
    const textBlock = link.closest("p, li, blockquote");
    if (textBlock) {
      return textBlock;
    }

    const linkCluster = getReferenceLinkCluster(link);
    const previousTextBlock = findPreviousReferenceTextBlock(linkCluster || link);
    return previousTextBlock || linkCluster || link;
  }

  function getReferenceLinkCluster(link) {
    let current = link.parentElement;

    for (let depth = 0; current && depth < 4; depth += 1) {
      if (isReferenceLinkCluster(current)) {
        return current;
      }

      current = current.parentElement;
    }

    return null;
  }

  function isReferenceLinkCluster(element) {
    const text = normalizeText(element.textContent || "");
    if (!text || text.length > 180) {
      return false;
    }

    const links = element.querySelectorAll("a[href]");
    if (!links.length || links.length > 12) {
      return false;
    }

    const textBlocks = element.querySelectorAll("p, li, blockquote, pre, table, h1, h2, h3, h4");
    return textBlocks.length === 0;
  }

  function findPreviousReferenceTextBlock(start) {
    let current = start;

    for (let depth = 0; current && depth < 6; depth += 1) {
      const previous = findPreviousElementWithText(current);
      const block = previous ? findLastReferenceTextBlock(previous) : null;
      if (block) {
        return block;
      }

      current = current.parentElement;
    }

    return null;
  }

  function findPreviousElementWithText(element) {
    let previous = element.previousElementSibling;
    while (previous) {
      if (normalizeText(previous.textContent || "")) {
        return previous;
      }

      previous = previous.previousElementSibling;
    }

    return null;
  }

  function findLastReferenceTextBlock(element) {
    if (element.matches("p, li, blockquote")) {
      return element;
    }

    const blocks = Array.from(element.querySelectorAll("p, li, blockquote"))
      .filter((block) => normalizeText(block.textContent || ""));
    return blocks.at(-1) || null;
  }

  function collectTitleCandidatesFromLink(link) {
    const candidates = [];
    const attributes = [
      "aria-label",
      "title",
      "data-title",
      "data-tooltip",
      "data-preview-title",
      "data-content",
      "data-label"
    ];

    for (const attribute of attributes) {
      candidates.push(link.getAttribute(attribute));
    }

    candidates.push(...collectTitleLikeAttributeValues(link));

    for (const attribute of ["aria-labelledby", "aria-describedby"]) {
      for (const id of String(link.getAttribute(attribute) || "").split(/\s+/)) {
        if (id) {
          candidates.push(document.getElementById(id)?.textContent);
        }
      }
    }

    link.querySelectorAll("img[alt], svg[aria-label]").forEach((element) => {
      candidates.push(element.getAttribute("alt") || element.getAttribute("aria-label"));
    });

    candidates.push(link.textContent);
    return candidates;
  }

  function collectTitleCandidatesFromPage(cleanHref) {
    const candidates = [];
    const anchors = Array.from(document.querySelectorAll("a[href]"))
      .filter((anchor) => cleanPrintableUrl(anchor.getAttribute("href")) === cleanHref)
      .slice(0, 20);

    for (const anchor of anchors) {
      candidates.push(...collectTitleCandidatesFromLink(anchor));

      for (const element of getNearbyLinkPreviewElements(anchor)) {
        candidates.push(...collectTitleCandidatesFromElement(element));
      }
    }

    return candidates;
  }

  function getNearbyLinkPreviewElements(anchor) {
    const elements = [];
    const previewSelectors = [
      '[role="tooltip"]',
      '[role="dialog"]',
      '[data-radix-popper-content-wrapper]',
      '[data-testid*="preview" i]',
      '[data-testid*="popover" i]',
      '[class*="preview" i]',
      '[class*="popover" i]'
    ];

    for (const selector of previewSelectors) {
      const element = anchor.closest(selector);
      if (element) {
        elements.push(element);
      }
    }

    let parent = anchor.parentElement;
    for (let depth = 0; parent && depth < 4; depth += 1) {
      elements.push(parent);
      parent = parent.parentElement;
    }

    for (const selector of previewSelectors) {
      document.querySelectorAll(selector).forEach((element) => {
        const text = normalizeText(element.textContent || "");
        if (text && text.length <= 260 && isRenderable(element)) {
          elements.push(element);
        }
      });
    }

    return Array.from(new Set(elements));
  }

  function collectTitleCandidatesFromElement(element) {
    const candidates = [];
    const headingSelectors = 'h1, h2, h3, [role="heading"], [data-testid*="title" i], [class*="title" i]';

    element.querySelectorAll(headingSelectors).forEach((candidate) => {
      candidates.push(candidate.textContent);
    });

    candidates.push(...collectTitleLikeAttributeValues(element));
    candidates.push(element.getAttribute("aria-label"));
    candidates.push(element.getAttribute("title"));

    if (looksLikeLinkPreviewElement(element)) {
      candidates.push(...collectElementTextChunkCandidates(element));
      candidates.push(element.textContent);
    }

    return candidates;
  }

  function collectElementTextChunkCandidates(element) {
    const chunks = [];

    element.querySelectorAll("h1, h2, h3, p, div, span").forEach((candidate) => {
      const text = normalizeText(candidate.textContent || "");
      if (text && text.length <= 160) {
        chunks.push(text);
      }
    });

    return chunks;
  }

  function looksLikeLinkPreviewElement(element) {
    const marker = normalizeText(
      [
        element.getAttribute("role"),
        element.getAttribute("data-testid"),
        element.className
      ].filter(Boolean).join(" ")
    );

    return /\b(tooltip|dialog|preview|popover|popper|card)\b/i.test(marker);
  }

  function collectTitleLikeAttributeValues(element) {
    if (!element || !element.attributes) {
      return [];
    }

    return Array.from(element.attributes)
      .filter((attribute) => /(title|label|name|preview|source)/i.test(attribute.name))
      .map((attribute) => attribute.value);
  }

  function pickBestLinkTitle(candidates, cleanHref) {
    let best = "";
    let bestScore = -1;

    for (const candidate of candidates) {
      const title = normalizeLinkTitleCandidate(candidate, cleanHref);
      if (!title) {
        continue;
      }

      const score = scoreLinkTitleCandidate(title, cleanHref);
      if (score > bestScore) {
        best = title;
        bestScore = score;
      }
    }

    return best;
  }

  function deriveLinkTitleFromUrl(cleanHref, visibleText) {
    let url;

    try {
      url = new URL(cleanHref);
    } catch {
      return "";
    }

    const segment = safeDecodeURIComponent(url.pathname.split("/").filter(Boolean).at(-1) || "")
      .replace(/\.[a-z0-9]{2,6}$/i, "")
      .replace(/^\d{5,}[-_]/, "")
      .replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!segment || segment.length < 8 || /^\d+$/.test(segment)) {
      return "";
    }

    const pageTitle = titleCaseUrlSegment(segment);
    const sourceTitle = getPrintableSourceTitle(visibleText, cleanHref);
    return sourceTitle ? `${pageTitle} | ${sourceTitle}` : pageTitle;
  }

  function titleCaseUrlSegment(value) {
    const smallWords = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "into", "of", "on", "or", "the", "to", "with", "your"]);
    const words = value.split(/\s+/);

    return words.map((word, index) => {
      const normalized = normalizeKnownTitleWord(word);
      const lower = normalized.toLowerCase();

      if (index > 0 && index < words.length - 1 && smallWords.has(lower)) {
        return lower;
      }

      return normalized.charAt(0).toUpperCase() + normalized.slice(1);
    }).join(" ");
  }

  function normalizeKnownTitleWord(word) {
    return String(word || "")
      .replace(/^chatgpt$/i, "ChatGPT")
      .replace(/^openai$/i, "OpenAI")
      .replace(/^api$/i, "API")
      .replace(/^pdf$/i, "PDF");
  }

  function safeDecodeURIComponent(value) {
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }

  function getPrintableSourceTitle(visibleText, cleanHref) {
    const text = normalizeLinkTitleCandidate(visibleText, cleanHref);
    if (text && !looksLikeGenericLinkTitle(text)) {
      return text;
    }

    return getUrlHostname(cleanHref);
  }

  function normalizeLinkTitleCandidate(value, cleanHref) {
    const title = normalizeText(value || "")
      .replace(/\s*[\u2022·]\s*/g, " ")
      .trim();

    if (!title || title.length < 6 || title.length > 180) {
      return "";
    }

    if (/(\.\.\.|\u2026)/.test(title) && title.length > 80) {
      return "";
    }

    const comparableTitle = normalizeComparableUrlText(title);
    const comparableUrl = normalizeComparableUrlText(cleanHref);
    if (comparableTitle === comparableUrl || /https?:\/\//i.test(title) || /^www\./i.test(title)) {
      return "";
    }

    if (looksLikeGenericLinkTitle(title)) {
      return "";
    }

    return title;
  }

  function looksLikeGenericLinkTitle(title) {
    return /^(open|open link|source|sources|reference|learn more|read more|link|copy link)$/i.test(normalizeText(title || ""));
  }

  function scoreLinkTitleCandidate(title, cleanHref) {
    let score = Math.min(title.length, 120);
    const hostname = getUrlHostname(cleanHref).replace(/^www\./i, "");

    if (title.includes("|") || title.includes(" - ") || title.includes(":")) {
      score += 30;
    }

    if (hostname && title.toLowerCase().includes(hostname.toLowerCase())) {
      score += 10;
    }

    if (title.length < 18) {
      score -= 20;
    }

    return score;
  }

  function getUrlHostname(value) {
    try {
      return new URL(value).hostname.replace(/^www\./i, "");
    } catch {
      return "";
    }
  }

  function isAttachmentLikeLink(link) {
    if (isCitationLikeLink(link)) {
      return false;
    }

    if (link.hasAttribute("download")) {
      return true;
    }

    const label = normalizeText(
      [
        link.getAttribute("aria-label"),
        link.getAttribute("title"),
        link.getAttribute("data-testid"),
        link.className,
        link.textContent
      ].filter(Boolean).join(" ")
    );

    const normalized = label.toLowerCase();
    if (link.querySelector("img, video, canvas")) {
      return looksLikeAttachmentText(normalized);
    }

    return (
      /(attachment|attached|upload|uploaded|document|вложени|прикрепл|файл|документ)/i.test(normalized) ||
      /(^|[\s_-])file($|[\s_-])/i.test(normalized)
    );
  }

  function isCitationLikeLink(link) {
    const marker = normalizeText(
      [
        link.getAttribute("data-testid"),
        link.getAttribute("aria-label"),
        link.getAttribute("alt"),
        link.className,
        link.closest("[data-testid]")?.getAttribute("data-testid")
      ].filter(Boolean).join(" ")
    );

    return /\b(webpage-citation-pill|citation|source|reference|proof|cite)\b/i.test(marker);
  }

  function cleanPrintableUrl(rawHref) {
    let url;

    try {
      url = new URL(rawHref, location.href);
    } catch {
      // Оставляем служебные ссылки без печатной расшифровки: для них нет надежного полного URL.
      return "";
    }

    url = unwrapRedirectUrl(url);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return "";
    }

    url.username = "";
    url.password = "";
    url.pathname = url.pathname.replace(/;jsessionid=[^/?#;]*/gi, "");

    stripNoiseUrlParams(url);
    cleanNoiseUrlHash(url);

    return url.href;
  }

  function unwrapRedirectUrl(initialUrl) {
    let url = initialUrl;

    for (let depth = 0; depth < 4; depth += 1) {
      const next = getRedirectTargetUrl(url);
      if (!next || next.href === url.href) {
        break;
      }

      url = next;
    }

    return url;
  }

  function getRedirectTargetUrl(url) {
    const redirectParams = [
      "url",
      "u",
      "q",
      "target",
      "to",
      "href",
      "dest",
      "destination",
      "redirect",
      "redirect_url",
      "redirect_uri",
      "redirecturl",
      "rurl",
      "ru",
      "link",
      "l",
      "out",
      "out_url",
      "external_url",
      "adurl",
      "clickurl",
      "click_url"
    ];

    for (const key of redirectParams) {
      const value = url.searchParams.get(key);
      const target = parseRedirectTargetUrl(value);
      if (target) {
        return target;
      }
    }

    return null;
  }

  function parseRedirectTargetUrl(value) {
    const text = String(value || "").trim();
    if (!text) {
      return null;
    }

    const variants = [text];
    let decoded = text;
    for (let index = 0; index < 2; index += 1) {
      try {
        decoded = decodeURIComponent(decoded);
      } catch {
        break;
      }

      if (decoded && !variants.includes(decoded)) {
        variants.push(decoded);
      }
    }

    for (const variant of variants) {
      if (!/^https?:\/\//i.test(variant) && !/^\/\//.test(variant)) {
        continue;
      }

      try {
        const target = new URL(variant, location.origin);
        if (target.protocol === "http:" || target.protocol === "https:") {
          return target;
        }
      } catch {
        // Keep trying other decoded variants.
      }
    }

    return null;
  }

  function stripNoiseUrlParams(url) {
    for (const key of Array.from(url.searchParams.keys())) {
      if (isNoiseUrlParam(key, url)) {
        url.searchParams.delete(key);
      }
    }
  }

  function cleanNoiseUrlHash(url) {
    const rawHash = url.hash ? url.hash.slice(1) : "";
    if (!rawHash) {
      return;
    }

    const queryIndex = rawHash.indexOf("?");
    if (queryIndex >= 0) {
      const hashPath = rawHash.slice(0, queryIndex);
      const hashQuery = rawHash.slice(queryIndex + 1);
      const cleanHashQuery = cleanUrlParamString(hashQuery, url);
      if (cleanHashQuery === null) {
        return;
      }

      url.hash = cleanHashQuery ? `#${hashPath}?${cleanHashQuery}` : `#${hashPath}`;
      return;
    }

    if (!rawHash.includes("=")) {
      if (isNoiseUrlParam(rawHash, url)) {
        url.hash = "";
      }

      return;
    }

    if (/^[!/]/.test(rawHash)) {
      return;
    }

    const cleanHash = cleanUrlParamString(rawHash, url);
    if (cleanHash === null) {
      return;
    }

    url.hash = cleanHash ? `#${cleanHash}` : "";
  }

  function cleanUrlParamString(value, url) {
    const params = new URLSearchParams(value);
    let removed = false;

    for (const key of Array.from(params.keys())) {
      if (isNoiseUrlParam(key, url)) {
        params.delete(key);
        removed = true;
      }
    }

    if (!removed) {
      return null;
    }

    return params.toString();
  }

  function isNoiseUrlParam(key, url) {
    const normalized = String(key || "").toLowerCase();
    if (!normalized) {
      return false;
    }

    return (
      TRACKING_PARAM_NAMES.has(normalized) ||
      SENSITIVE_URL_PARAM_NAMES.has(normalized) ||
      isDomainSpecificNoiseUrlParam(normalized, url) ||
      TRACKING_PARAM_PREFIXES.some((prefix) => normalized.startsWith(prefix)) ||
      SENSITIVE_URL_PARAM_PREFIXES.some((prefix) => normalized.startsWith(prefix)) ||
      TRACKING_PARAM_PATTERNS.some((pattern) => pattern.test(normalized)) ||
      SENSITIVE_URL_PARAM_PATTERNS.some((pattern) => pattern.test(normalized))
    );
  }

  function isDomainSpecificNoiseUrlParam(normalized, url) {
    const hostname = url && url.hostname ? url.hostname.replace(/^www\./i, "").toLowerCase() : "";
    if (!hostname) {
      return false;
    }

    if (/(^|\.)amazon\./.test(hostname)) {
      return (
        normalized === "tag" ||
        normalized === "linkcode" ||
        normalized === "camp" ||
        normalized === "ascsubtag" ||
        normalized.startsWith("pd_rd_") ||
        normalized.startsWith("pf_rd_")
      );
    }

    if (/(^|\.)youtube\.com$/.test(hostname) || hostname === "youtu.be") {
      return (
        normalized === "si" ||
        normalized === "feature" ||
        normalized === "pp" ||
        normalized === "embeds_referring_euri" ||
        normalized === "embeds_referring_origin"
      );
    }

    if (/(^|\.)linkedin\.com$/.test(hostname)) {
      return (
        normalized === "trk" ||
        normalized === "trackingid" ||
        normalized === "lipi" ||
        normalized === "original_referer" ||
        normalized === "midtoken" ||
        normalized === "midsig"
      );
    }

    if (/(^|\.)market\.yandex\./.test(hostname)) {
      return (
        normalized === "cpa" ||
        normalized === "cpc" ||
        normalized === "do-waremd5" ||
        normalized === "showuid" ||
        normalized === "show-uid" ||
        normalized === "sponsored" ||
        normalized === "promo-code" ||
        normalized === "shop-promo-id" ||
        normalized === "business-reviews" ||
        normalized === "sku-offers-first"
      );
    }

    return false;
  }

  function linkAlreadyShowsUrl(link, cleanHref) {
    const visibleText = normalizeText(link.textContent || "");
    if (!visibleText) {
      return false;
    }

    if (!/^https?:\/\//i.test(visibleText) && !/^www\./i.test(visibleText)) {
      return false;
    }

    const compactText = normalizeComparableUrlText(visibleText);
    const compactUrl = normalizeComparableUrlText(cleanHref);

    return compactText === compactUrl || compactText.includes(compactUrl);
  }

  function normalizeComparableUrlText(value) {
    return String(value || "")
      .trim()
      .replace(/[).,\]}]+$/g, "")
      .replace(/^https?:\/\//i, "")
      .replace(/^www\./i, "")
      .replace(/\/$/g, "")
      .toLowerCase();
  }

  function removeAll(root, selectors) {
    for (const selector of selectors) {
      root.querySelectorAll(selector).forEach((element) => element.remove());
      if (root.matches && root.matches(selector)) {
        root.remove();
      }
    }
  }

  function getElementsForSelector(root, selector) {
    const elements = Array.from(root.querySelectorAll(selector));
    if (root.matches && root.matches(selector)) {
      elements.unshift(root);
    }

    return elements;
  }

  function getRootAndDescendants(root) {
    return [root, ...root.querySelectorAll("*")];
  }

  function cleanPrintableSourceUrl(rawUrl) {
    let url;

    try {
      url = new URL(rawUrl);
    } catch {
      return "";
    }

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return "";
    }

    // Source нужен для ориентира, но query/hash часто несут токены и приватное состояние страницы.
    url.username = "";
    url.password = "";
    url.search = "";
    url.hash = "";
    return `${url.origin}${url.pathname}`;
  }

  function buildExportRoot({ title, url, exportedAt, messages }) {
    const root = document.createElement("section");
    root.id = EXPORT_ROOT_ID;
    root.setAttribute("aria-label", "ChatGPT PDF export");

    const header = document.createElement("header");
    header.className = "chatgpt-pdf-export-header";

    const heading = document.createElement("h1");
    heading.textContent = title;
    header.appendChild(heading);

    const meta = document.createElement("div");
    meta.className = "chatgpt-pdf-export-meta";

    const sourceUrl = cleanPrintableSourceUrl(url);
    if (sourceUrl) {
      const source = document.createElement("div");
      const sourceLabel = document.createElement("strong");
      sourceLabel.textContent = "Source: ";
      const sourceLink = document.createElement("a");
      sourceLink.href = sourceUrl;
      sourceLink.textContent = sourceUrl;
      source.append(sourceLabel, sourceLink);
      meta.appendChild(source);
    }

    const exported = document.createElement("div");
    const exportedLabel = document.createElement("strong");
    exportedLabel.textContent = "Exported: ";
    exported.append(exportedLabel, formatDateForHeader(exportedAt));

    meta.appendChild(exported);
    header.appendChild(meta);
    root.appendChild(header);

    const list = document.createElement("div");
    list.className = "chatgpt-pdf-messages";

    for (const message of messages) {
      const article = document.createElement("article");
      article.className = `chatgpt-pdf-message chatgpt-pdf-message--${message.role}`;

      const content = document.createElement("div");
      content.className = "chatgpt-pdf-message-content";
      content.appendChild(message.content);

      article.appendChild(content);
      list.appendChild(article);
    }

    root.appendChild(list);
    return root;
  }

  function addPreviewControls(root, scrollSnapshot) {
    const controls = document.createElement("div");
    controls.className = "chatgpt-pdf-preview-controls";

    const label = document.createElement("span");
    const messageCount = root.querySelectorAll(".chatgpt-pdf-message").length;
    label.textContent = `Preview only. ${messageCount} messages collected. PDF not saved.`;

    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Back to Chat";
    close.addEventListener("click", () => {
      closeExportPreview(scrollSnapshot);
    });

    controls.append(label, close);
    root.prepend(controls);
  }

  function closeExportPreview(scrollSnapshot) {
    cleanupExportRoot();
    document.documentElement.removeAttribute(EXPORTING_ATTR);
    document.body.removeAttribute(EXPORTING_ATTR);

    if (scrollSnapshot) {
      restoreScroll(scrollSnapshot);
    }

    setButtonState("idle");
  }

  function findConversationScroller() {
    const elements = [
      document.scrollingElement,
      document.documentElement,
      document.body,
      ...document.querySelectorAll('main, [role="main"], [data-radix-scroll-area-viewport], [class*="overflow-y-auto"], [class*="overflow-y-scroll"], [class*="overflow-auto"], [class*="overflow-scroll"]')
    ].filter((element, index, list) => element && list.indexOf(element) === index);

    const scrollable = elements
      .filter((element) => element instanceof Element)
      .map((element) => ({
        element,
        score: getScrollerCandidateScore(element)
      }))
      .filter((candidate) => candidate.score > 0)
      .sort((a, b) => b.score - a.score);

    return scrollable[0]?.element || document.scrollingElement || document.documentElement;
  }

  function getScrollerCandidateScore(element) {
    const scrollableDistance = getScrollHeight(element) - getClientHeight(element);
    if (scrollableDistance <= 80) {
      return 0;
    }

    const messageCount = element.querySelectorAll?.("[data-message-author-role]").length || 0;
    const isDocumentScroller = element === document.scrollingElement || element === document.documentElement || element === document.body;
    if (!messageCount && !isDocumentScroller) {
      return 0;
    }

    const canScroll = canScrollElement(element);
    if (!canScroll) {
      return 0;
    }

    let score = Math.min(scrollableDistance, 100000);
    score += Math.min(messageCount, 200) * 1000;

    if (!isDocumentScroller && messageCount > 0) {
      score += 250000;
    }

    if (element.matches?.('[data-radix-scroll-area-viewport], [class*="overflow-y-auto"], [class*="overflow-y-scroll"], [class*="overflow-auto"], [class*="overflow-scroll"]')) {
      score += 50000;
    }

    return score;
  }

  function canScrollElement(element) {
    const initialTop = getScrollTop(element);
    const maxTop = Math.max(0, getScrollHeight(element) - getClientHeight(element));
    const targetTop = initialTop < maxTop - 2
      ? Math.min(initialTop + 8, maxTop)
      : Math.max(initialTop - 8, 0);

    if (Math.abs(targetTop - initialTop) <= 1) {
      return maxTop > 0;
    }

    setScrollTop(element, targetTop);
    const moved = Math.abs(getScrollTop(element) - initialTop) > 1;
    setScrollTop(element, initialTop);
    return moved;
  }

  function captureScroll(scroller) {
    return {
      scroller,
      top: getScrollTop(scroller),
      left: scroller.scrollLeft || 0
    };
  }

  function restoreScroll(snapshot) {
    if (!snapshot || !snapshot.scroller) {
      return;
    }

    snapshot.scroller.scrollTop = snapshot.top;
    snapshot.scroller.scrollLeft = snapshot.left;
  }

  function getScrollTop(scroller) {
    return scroller ? scroller.scrollTop || 0 : 0;
  }

  function setScrollTop(scroller, top) {
    if (scroller) {
      scroller.scrollTop = top;
    }
  }

  function getScrollHeight(scroller) {
    return scroller ? scroller.scrollHeight || 0 : 0;
  }

  function getClientHeight(scroller) {
    return scroller ? scroller.clientHeight || window.innerHeight || 0 : window.innerHeight || 0;
  }

  function getConversationTitle(messages) {
    const firstUserMessage = messages.find((message) => message.role === "user");
    const candidates = [
      cleanDocumentTitle(document.title),
      ...Array.from(document.querySelectorAll("main h1, header h1")).map((element) => normalizeText(element.textContent || "")),
      firstUserMessage ? firstUserMessage.text : ""
    ];

    for (const candidate of candidates) {
      const normalized = normalizeTitle(candidate);
      if (normalized && !/^chatgpt$/i.test(normalized)) {
        return truncateText(normalized, 90);
      }
    }

    return "conversation";
  }

  function cleanDocumentTitle(title) {
    return normalizeText(title)
      .replace(/\s*[|-]\s*ChatGPT\s*$/i, "")
      .replace(/^\s*ChatGPT\s*[|-]\s*/i, "");
  }

  function buildFilename(title, date) {
    const safeTitle = sanitizeFilenamePart(title) || "conversation";
    return `chatgpt-${safeTitle}-${formatDateForFilename(date)}.pdf`;
  }

  function sanitizeFilenamePart(value) {
    return normalizeTitle(value)
      .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^\.+/, "")
      .replace(/\.+$/, "")
      .replace(/^-+|-+$/g, "")
      .slice(0, 90);
  }

  function formatDateForFilename(date) {
    const pad = (value) => String(value).padStart(2, "0");
    return [
      date.getFullYear(),
      pad(date.getMonth() + 1),
      pad(date.getDate())
    ].join("-") + `-${pad(date.getHours())}${pad(date.getMinutes())}`;
  }

  function formatDateForHeader(date) {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(date);
  }

  function normalizeRole(role) {
    const normalized = String(role || "").toLowerCase();
    if (normalized.includes("user")) {
      return "user";
    }

    if (normalized.includes("assistant")) {
      return "assistant";
    }

    if (normalized.includes("tool")) {
      return "tool";
    }

    if (normalized.includes("system")) {
      return "system";
    }

    return "assistant";
  }

  function inferRole(index) {
    return index % 2 === 0 ? "user" : "assistant";
  }

  function isBetterMessageSnapshot(candidate, existing) {
    return candidate.score > existing.score;
  }

  function mergeMessageOrder(target, source) {
    target.turnIndex = pickKnownNumber(target.turnIndex, source.turnIndex);
    target.scrollPosition = pickOrderPosition(target.scrollPosition, source.scrollPosition);
    target.domIndex = pickOrderPosition(target.domIndex, source.domIndex);
  }

  function getMessageCompletenessScore(content, text, imageSources) {
    const mediaCount = content.querySelectorAll("img, video, canvas, svg").length;
    const attachmentCount = content.querySelectorAll(".chatgpt-pdf-attachment").length;
    return text.length + imageSources.length * 1000 + mediaCount * 500 + attachmentCount * 500;
  }

  function compareMessageExportOrder(a, b) {
    const turnOrder = compareBothKnownNumbers(a.turnIndex, b.turnIndex);
    if (turnOrder !== 0) {
      return turnOrder;
    }

    const scrollOrder = compareKnownNumbers(a.scrollPosition, b.scrollPosition);
    if (scrollOrder !== 0) {
      return scrollOrder;
    }

    return a.seenOrder - b.seenOrder;
  }

  function compareBothKnownNumbers(a, b) {
    if (!Number.isFinite(a) || !Number.isFinite(b) || Math.abs(a - b) <= 0.001) {
      return 0;
    }

    return a - b;
  }

  function compareKnownNumbers(a, b) {
    const aKnown = Number.isFinite(a);
    const bKnown = Number.isFinite(b);

    if (aKnown && bKnown && Math.abs(a - b) > 0.001) {
      return a - b;
    }

    if (aKnown && !bKnown) {
      return -1;
    }

    if (!aKnown && bKnown) {
      return 1;
    }

    return 0;
  }

  function pickOrderPosition(a, b) {
    const aKnown = Number.isFinite(a);
    const bKnown = Number.isFinite(b);

    if (aKnown && bKnown) {
      return Math.min(a, b);
    }

    if (aKnown) {
      return a;
    }

    return bKnown ? b : Number.NaN;
  }

  function pickKnownNumber(a, b) {
    return Number.isFinite(a) ? a : b;
  }

  function getConversationTurnIndex(root) {
    const turnId = getConversationTurnId(root);
    if (!turnId) {
      return Number.NaN;
    }

    const match = /conversation-turn-(\d+)/i.exec(turnId);
    return match ? Number(match[1]) : Number.NaN;
  }

  function getConversationTurnId(root) {
    const candidates = [
      root.getAttribute("data-testid"),
      root.closest('[data-testid^="conversation-turn-"]')?.getAttribute("data-testid"),
      root.querySelector('[data-testid^="conversation-turn-"]')?.getAttribute("data-testid")
    ];

    return candidates.find((value) => /^conversation-turn-\d+$/i.test(value || "")) || "";
  }

  function getMessageScrollPosition(root, scroller) {
    const rect = root.getBoundingClientRect();
    if (!Number.isFinite(rect.top)) {
      return Number.NaN;
    }

    if (!scroller || scroller === document.scrollingElement || scroller === document.documentElement || scroller === document.body) {
      return getScrollTop(scroller) + rect.top;
    }

    const scrollerRect = scroller.getBoundingClientRect();
    return getScrollTop(scroller) + rect.top - scrollerRect.top;
  }

  function getMessageKey(root, role, text, imageSources, scrollPosition, domIndex) {
    const messageId =
      root.getAttribute("data-message-id") ||
      root.querySelector("[data-message-id]")?.getAttribute("data-message-id");
    const stableId = messageId || getConversationTurnId(root);

    if (stableId) {
      return `id:${stableId}`;
    }

    const positionKey = Number.isFinite(scrollPosition)
      ? Math.round(scrollPosition / 10) * 10
      : `dom-${domIndex}`;

    return `content:${role}:${positionKey}:${hashString(`${text}|${imageSources.join("|")}`)}`;
  }

  function hashString(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }

    return (hash >>> 0).toString(36);
  }

  function compareDomOrder(a, b) {
    if (a === b) {
      return 0;
    }

    return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  }

  function isRenderable(element) {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function normalizeTitle(value) {
    return normalizeText(value).replace(/\s+/g, " ").trim();
  }

  function normalizeText(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function truncateText(value, maxLength) {
    if (value.length <= maxLength) {
      return value;
    }

    return `${value.slice(0, maxLength - 1).trim()}…`;
  }

  function cleanupExportRoot() {
    document.getElementById(EXPORT_ROOT_ID)?.remove();
  }

  function setButtonState(state, detail) {
    const button = document.querySelector(`[${BUTTON_ATTR}="true"]`);
    if (!button) {
      return;
    }

    applyButtonState(button, state, detail);
  }

  function applyButtonState(button, state, detail) {
    const labels = {
      idle: "Save as PDF",
      preparing: "Preparing...",
      saving: "Saving...",
      preview: "Preview ready",
      done: "Saved",
      error: "PDF error"
    };

    button.dataset.state = state;
    button.disabled = state === "preparing" || state === "saving";
    button.textContent = labels[state] || labels.idle;
    button.title = detail || "Save current ChatGPT conversation as PDF";
  }

  function scheduleStateReset(delay) {
    window.clearTimeout(resetStateTimer);
    resetStateTimer = window.setTimeout(() => {
      if (!exportInProgress) {
        setButtonState("idle");
      }
    }, delay);
  }

  function getPreviewOnlySetting() {
    return new Promise((resolve) => {
      if (typeof chrome === "undefined" || !chrome.storage || !chrome.storage.local) {
        resolve(DEFAULT_PREVIEW_ONLY);
        return;
      }

      chrome.storage.local.get({ [PREVIEW_ONLY_STORAGE_KEY]: DEFAULT_PREVIEW_ONLY }, (items) => {
        const error = chrome.runtime.lastError;
        if (error) {
          console.warn("[chatgpt-pdf] cannot read preview setting", error);
          resolve(DEFAULT_PREVIEW_ONLY);
          return;
        }

        resolve(Boolean(items[PREVIEW_ONLY_STORAGE_KEY]));
      });
    });
  }

  function sendExportMessage(filename) {
    return new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({ type: MESSAGE_TYPE, filename }, (response) => {
        const error = chrome.runtime.lastError;
        if (error) {
          reject(new Error(error.message));
          return;
        }

        resolve(response);
      });
    });
  }

  function waitForImages(root) {
    const images = Array.from(root.querySelectorAll("img")).filter((image) => image.src && !image.complete);
    if (!images.length) {
      return Promise.resolve();
    }

    return Promise.race([
      Promise.all(images.map((image) => new Promise((resolve) => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      }))),
      sleep(3000)
    ]);
  }

  function nextFrame() {
    return new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    });
  }

  function sleep(ms) {
    return new Promise((resolve) => {
      window.setTimeout(resolve, ms);
    });
  }

  function getErrorMessage(error) {
    if (error && typeof error.message === "string" && error.message.trim()) {
      return error.message;
    }

    return "Неизвестная ошибка экспорта.";
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .${BUTTON_CLASS} {
        position: relative;
        z-index: 2147483646;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        min-height: 32px;
        max-width: 180px;
        margin: 0;
        padding: 0 12px;
        border: 1px solid rgba(13, 13, 13, 0.18);
        border-radius: 8px;
        background: #ffffff;
        color: #202123;
        font: inherit;
        font-size: 14px;
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        pointer-events: auto;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
      }

      .${BUTTON_WRAP_CLASS} {
        position: relative;
        z-index: 2147483646;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        width: max-content;
        max-width: max-content;
        min-width: max-content;
        margin-inline-start: 8px;
        cursor: pointer;
        pointer-events: auto;
        isolation: isolate;
        vertical-align: middle;
      }

      .${BUTTON_WRAP_CLASS} * {
        pointer-events: auto;
      }

      .${ANCHORED_CLASS} {
        position: fixed;
        margin-inline-start: 0;
        z-index: 2147483646;
      }

      .${BUTTON_CLASS}:hover {
        background: #f7f7f8;
      }

      .${BUTTON_CLASS}:disabled {
        cursor: progress;
        opacity: 0.78;
      }

      .${BUTTON_CLASS}[data-state="done"],
      .${BUTTON_CLASS}[data-state="preview"] {
        border-color: #157347;
        color: #0f5132;
      }

      .${BUTTON_CLASS}[data-state="error"] {
        border-color: #b42318;
        color: #b42318;
      }

      .${FALLBACK_CLASS} {
        position: fixed;
        top: 12px;
        right: 12px;
        margin-inline-start: 0;
        z-index: 2147483646;
      }

      #${EXPORT_ROOT_ID} {
        display: none;
      }

      html[${EXPORTING_ATTR}="true"],
      body[${EXPORTING_ATTR}="true"] {
        background: #ffffff !important;
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;
        overflow: visible !important;
      }

      body[${EXPORTING_ATTR}="true"] > :not(#${EXPORT_ROOT_ID}) {
        display: none !important;
      }

      body[${EXPORTING_ATTR}="true"] #${EXPORT_ROOT_ID} {
        display: block !important;
      }

      #${EXPORT_ROOT_ID},
      #${EXPORT_ROOT_ID} * {
        box-sizing: border-box;
        color-scheme: light;
      }

      #${EXPORT_ROOT_ID} {
        width: 100%;
        min-height: 0;
        padding: 0;
        position: static !important;
        overflow: visible !important;
        background: #ffffff;
        color: #111827;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 14px;
        line-height: 1.55;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-preview-controls {
        position: sticky;
        top: 0;
        z-index: 10;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin: 0 0 16px;
        padding: 10px 12px;
        border: 1px solid #d9dde3;
        border-radius: 8px;
        background: #ffffff;
        color: #374151;
        font-size: 13px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-preview-controls button {
        flex: 0 0 auto;
        padding: 7px 10px;
        border: 1px solid #9ca3af;
        border-radius: 6px;
        background: #ffffff;
        color: #111827;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-export-header {
        margin-bottom: 20px;
        padding-bottom: 14px;
        border-bottom: 1px solid #d9dde3;
      }

      #${EXPORT_ROOT_ID} h1 {
        margin: 0 0 10px;
        color: #111827;
        font-size: 24px;
        font-weight: 700;
        line-height: 1.2;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-export-meta {
        display: grid;
        gap: 4px;
        color: #4b5563;
        font-size: 12px;
      }

      #${EXPORT_ROOT_ID} a {
        color: #0645ad !important;
        text-decoration: underline;
        overflow-wrap: anywhere;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-messages {
        display: block;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message {
        display: block;
        margin: 0 0 18px;
        border: 0;
        border-radius: 0;
        padding: 0;
        background: #ffffff !important;
        box-shadow: none !important;
        break-inside: auto;
        page-break-inside: auto;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message:last-child {
        margin-bottom: 0;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message--user {
        background: #ffffff !important;
        text-align: right;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message--user .chatgpt-pdf-message-content {
        display: inline-block;
        width: auto;
        max-width: min(82%, 720px);
        padding: 6px 9px;
        border: 1px solid #c9d1d9 !important;
        border-radius: 16px;
        background: transparent !important;
        box-shadow: none !important;
        text-align: left;
        vertical-align: top;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content,
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content * {
        max-width: 100%;
        color: #111827 !important;
        opacity: 1 !important;
        filter: none !important;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content *:not(pre):not(code):not(table):not(th):not(td):not(blockquote) {
        background: transparent !important;
        border-color: transparent !important;
        box-shadow: none !important;
        outline: 0 !important;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content a {
        color: #0645ad !important;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content a {
        font-weight: 500;
        text-decoration: underline;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-link-reference {
        margin: 6px 0 12px !important;
        padding: 0;
        color: #111827 !important;
        font-size: 12.5px;
        line-height: 1.4;
        text-align: left;
        break-inside: avoid;
        page-break-inside: avoid;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-link-reference-title {
        display: block;
        color: #111827 !important;
        font-weight: 650;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-link-reference-url {
        display: block;
        margin-top: 2px;
        color: #0645ad !important;
        font-weight: 500;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-attachment {
        display: inline-flex;
        align-items: center;
        justify-content: flex-start;
        gap: 8px;
        max-width: 100%;
        padding: 0;
        border: 0 !important;
        border-radius: 0;
        background: transparent !important;
        color: #111827 !important;
        text-align: left;
        text-decoration: none;
        vertical-align: top;
        overflow: hidden;
        overflow-wrap: anywhere;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-attachment * {
        min-width: 0;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-imagegen,
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-imagegen-control {
        display: inline-block;
        max-width: 100%;
        padding: 0;
        border: 0 !important;
        background: transparent !important;
        box-shadow: none !important;
        overflow: visible !important;
        vertical-align: top;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-imagegen-control {
        margin: 0 8px 8px 0;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-imagegen-thumbnails {
        display: block !important;
        max-height: none !important;
        overflow: visible !important;
        padding: 0 !important;
        margin: 8px 0 0 !important;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-imagegen-thumbnail-list {
        display: flex !important;
        flex-direction: column !important;
        flex-wrap: nowrap !important;
        gap: 8px !important;
        max-height: none !important;
        overflow: visible !important;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-imagegen-thumb-control {
        width: 56px !important;
        height: auto !important;
        max-width: 56px !important;
        margin: 0 !important;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-imagegen *,
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-imagegen-control * {
        position: static !important;
        inset: auto !important;
        transform: none !important;
        filter: none !important;
        opacity: 1 !important;
        overflow: visible !important;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-imagegen img,
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-imagegen-control img {
        display: block;
        width: 100% !important;
        height: auto !important;
        border-radius: 8px;
        object-fit: cover;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content .chatgpt-pdf-imagegen-thumb-control img {
        width: 56px !important;
        height: 56px !important;
        aspect-ratio: 1 / 1;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content [data-testid="image-gen-overlay-actions"],
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content [data-testid="image-gen-overlay-left-actions"],
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content [data-testid="image-gen-overlay-right-actions"] {
        display: none !important;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content > *:first-child {
        margin-top: 0 !important;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content > *:last-child {
        margin-bottom: 0 !important;
      }

      #${EXPORT_ROOT_ID} p,
      #${EXPORT_ROOT_ID} h1,
      #${EXPORT_ROOT_ID} h2,
      #${EXPORT_ROOT_ID} h3,
      #${EXPORT_ROOT_ID} h4,
      #${EXPORT_ROOT_ID} ul,
      #${EXPORT_ROOT_ID} ol,
      #${EXPORT_ROOT_ID} pre,
      #${EXPORT_ROOT_ID} table,
      #${EXPORT_ROOT_ID} blockquote {
        margin-top: 0;
        margin-bottom: 0.85em;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content h1,
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content h2,
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content h3,
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content h4 {
        color: #111827 !important;
        font-weight: 700 !important;
        line-height: 1.25;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content h1 {
        font-size: 1.45em;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content h2 {
        font-size: 1.3em;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content h3 {
        font-size: 1.15em;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content strong,
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content b {
        font-weight: 700 !important;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content em,
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content i,
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content cite {
        font-style: italic !important;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content s,
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content del {
        text-decoration: line-through !important;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content u,
      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content ins {
        text-decoration: underline !important;
      }

      #${EXPORT_ROOT_ID} ul,
      #${EXPORT_ROOT_ID} ol {
        padding-left: 1.4em;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content ul {
        list-style: disc outside;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content ol {
        list-style: decimal outside;
      }

      #${EXPORT_ROOT_ID} .chatgpt-pdf-message-content li {
        margin: 0.18em 0;
      }

      #${EXPORT_ROOT_ID} pre {
        overflow: visible !important;
        padding: 10px 12px;
        border: 1px solid #d0d7de;
        border-radius: 6px;
        background: #f6f8fa !important;
        white-space: pre-wrap !important;
        overflow-wrap: anywhere;
        page-break-inside: auto;
      }

      #${EXPORT_ROOT_ID} code {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace !important;
        font-size: 0.92em !important;
      }

      #${EXPORT_ROOT_ID} :not(pre) > code {
        padding: 0.12em 0.28em;
        border-radius: 4px;
        background: #f1f3f5 !important;
      }

      #${EXPORT_ROOT_ID} pre code {
        display: block;
        padding: 0 !important;
        border: 0 !important;
        background: transparent !important;
        font-size: inherit !important;
        line-height: inherit;
        white-space: inherit !important;
      }

      #${EXPORT_ROOT_ID} table {
        display: table;
        width: 100%;
        border-collapse: collapse;
        font-size: 13px;
        page-break-inside: auto;
      }

      #${EXPORT_ROOT_ID} th,
      #${EXPORT_ROOT_ID} td {
        padding: 7px 8px;
        border: 1px solid #d0d7de !important;
        vertical-align: top;
        overflow-wrap: anywhere;
      }

      #${EXPORT_ROOT_ID} th {
        background: #f6f8fa !important;
        font-weight: 700;
      }

      #${EXPORT_ROOT_ID} blockquote {
        padding-left: 12px;
        border-left: 3px solid #c9d1d9;
        color: #374151 !important;
      }

      #${EXPORT_ROOT_ID} img,
      #${EXPORT_ROOT_ID} video,
      #${EXPORT_ROOT_ID} canvas,
      #${EXPORT_ROOT_ID} svg {
        max-width: 100% !important;
        height: auto !important;
      }

      @page {
        size: A4;
        margin: 14mm;
      }

      @media print {
        html,
        body {
          background: #ffffff !important;
        }

        body[${EXPORTING_ATTR}="true"] #${EXPORT_ROOT_ID} {
          padding: 0 !important;
        }

        #${EXPORT_ROOT_ID} .chatgpt-pdf-preview-controls {
          display: none !important;
        }
      }
    `;

    (document.head || document.documentElement).appendChild(style);
  }
})();
