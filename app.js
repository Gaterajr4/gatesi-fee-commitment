/* Gatesi Excellence Academy — Fee Payment Commitment
   Static, no backend. Pupil details arrive only via URL parameters; nothing personal is stored in this code. */
(function () {
  "use strict";

  var SCHOOL = {
    name: "Gatesi Excellence Academy",
    address: "Gako, Masaka, Kicukiro, Kigali, Rwanda · P.O. Box 5536 Kigali",
    phones: "+250 788 759 414 / +250 796 596 158",
    email: "gatesiexcellenceacademy@gmail.com",
    wa: "250788759414"
  };
  var DEFAULT_TERM = "Term 1, 2026–2027";
  var TZ = "Africa/Kigali";
  var LOGO_SRC = "assets/logo.png";

  var T = {
    en: {
      schoolLevel: "Nursery & Primary School",
      docTitle: "Fee Payment Commitment Letter",
      docSubtitle: "Academic Year 2026–2027 · Official Parent Commitment",
      pupilSummary: "Pupil Details",
      pupilName: "Pupil Full Name",
      className: "Class / Year",
      term: "Term",
      balance: "Outstanding Balance",
      whoPays: "Who is promising to pay?",
      whoPaysHint: "Tick the person or people who promise to pay. You can tick more than one.",
      father: "Father", mother: "Mother",
      otherPerson: "Another person promising to pay",
      promisesToPay: "Promises to pay",
      fatherName: "Father's Full Name", fatherPhone: "Father's Phone Number",
      motherName: "Mother's Full Name", motherPhone: "Mother's Phone Number",
      otherName: "Full Name", relationship: "Relationship to pupil (e.g. Guardian, Uncle, Aunt, Sponsor)",
      relationPh: "e.g. Guardian, Uncle, Aunt, Sponsor",
      parentsAndPayers: "Parents & Who Promises to Pay",
      sigLabel: "Signature of the person(s) promising to pay",
      legacyParent: "Parent on record", useAsFather: "Use as Father", useAsMother: "Use as Mother",
      parentDetails: "Parent / Guardian Details",
      parentName: "Parent / Guardian Full Name",
      parentPhone: "Phone Number",
      paymentCommitment: "Payment Commitment",
      deadline: "Payment Deadline",
      plus7: "+7 days", plus14: "+14 days", endOfMonth: "End of Month",
      method: "Payment Method",
      momo: "MTN Mobile Money", bank: "Bank Transfer", cash: "Cash at School",
      note: "Note / Payment Plan (optional)",
      notePh: "e.g. I will pay in two installments",
      parentSignature: "Parent / Guardian Signature",
      typeInstead: "Type signature instead", drawInstead: "Draw signature instead",
      clear: "Clear", signHere: "Sign here with your finger", typeNamePh: "Type your full name",
      signGenerate: "Confirm & Sign",
      agree: "We/I, {parent}, commit to pay the outstanding balance of {amount} for {pupil} on or before {date}.",
      theParent: "[Parent name]", thePupil: "the pupil", theAmount: "[amount]", theDate: "[deadline date]",
      errPupil: "Please enter the pupil's full name.",
      errBalance: "Please enter the outstanding balance.",
      errTick: "Please tick at least one person who promises to pay (Father, Mother or Another person).",
      errFatherName: "Please enter the father's full name.",
      errFatherPhone: "Please enter the father's phone number.",
      errMotherName: "Please enter the mother's full name.",
      errMotherPhone: "Please enter the mother's phone number.",
      errOtherName: "Please enter the full name of the other person promising to pay.",
      errRelation: "Please enter the other person's relationship to the pupil.",
      errOtherPhone: "Please enter the phone number of the other person promising to pay.",
      errParent: "Please enter the parent/guardian full name.",
      errPhone: "Please enter a valid phone number.",
      errDeadline: "Please choose the payment deadline.",
      errDeadlinePast: "The payment deadline cannot be in the past.",
      errMethod: "Please choose a payment method.",
      errAgree: "Please tick the commitment statement.",
      errSig: "Please sign (draw or type your signature).",
      receiptTitle: "Signed Fee Payment Commitment Receipt",
      stampSigned: "SIGNED",
      reference: "Reference", signedAt: "Signed on",
      paymentMethod: "Payment Method", noteLabel: "Note / Payment Plan",
      receiptFoot: "This commitment was signed electronically by the person(s) promising to pay named above.",
      downloadReceipt: "Download Receipt Image (PNG)",
      sendWhatsApp: "Send Back on WhatsApp",
      printReceipt: "Print / Save as PDF",
      attachHint: "Tip: after downloading the receipt image, you can also attach it to your WhatsApp message to the school.",
      editAgain: "Edit and sign again",
      signedBanner: "Commitment signed successfully",
      downloaded: "Receipt image downloaded",
      schoolAdmin: "School Admin",
      adminTitle: "School Admin — Parent Link Builder",
      adminSub: "Create a personalized signing link for a parent and send it on WhatsApp.",
      fatherNameOpt: "Father's Name (optional)",
      motherNameOpt: "Mother's Name (optional)",
      parentNameOpt: "Parent Name (optional)",
      defaultLang: "Default Language of the Link",
      schoolWa: "School WhatsApp Number for Replies",
      msgLang: "WhatsApp Message Language",
      bilingual: "Bilingual (Kinyarwanda + English)",
      generateLink: "Generate Parent Link",
      generatedLink: "Personalized Parent Signing Link",
      copyLink: "Copy Link", copyMsg: "Copy WhatsApp Message", openWa: "Open in WhatsApp",
      preview: "Preview Parent Form",
      waMessage: "Ready-to-Send WhatsApp Message",
      recentLinks: "Recent Links Created", clearAll: "Clear all",
      recentHint: "Saved only in this browser on this device.",
      noRecent: "No links created yet.",
      copy: "Copy", del: "Delete", copied: "Copied!",
      backToParent: "← Back to Parent Form",
      errWa: "Please enter a valid WhatsApp number (digits only, with country code)."
    },
    rw: {
      schoolLevel: "Ishuri ry'Incuke n'Ibanze",
      docTitle: "Ibaruwa y'Ubwiyemeze bwo Kwishyura Amafaranga y'Ishuri",
      docSubtitle: "Umwaka w'Amashuri 2026–2027 · Ubwiyemeze bw'Umubyeyi",
      pupilSummary: "Amakuru y'Umwana",
      pupilName: "Amazina y'Umwana",
      className: "Ishuri / Umwaka",
      term: "Igihembwe",
      balance: "Umwenda usigaye",
      whoPays: "Ni nde wiyemeje kwishyura?",
      whoPaysHint: "Shyiraho akamenyetso ku muntu cyangwa abantu biyemeje kwishyura. Ushobora gushyiraho akamenyetso ku barenze umwe.",
      father: "Umubyeyi w'umugabo (Papa)", mother: "Umubyeyi w'umugore (Mama)",
      otherPerson: "Undi muntu wiyemeje kwishyura",
      promisesToPay: "Yiyemeje kwishyura",
      fatherName: "Amazina y'Umubyeyi w'umugabo (Papa)", fatherPhone: "Telefoni ya Papa",
      motherName: "Amazina y'Umubyeyi w'umugore (Mama)", motherPhone: "Telefoni ya Mama",
      otherName: "Amazina yose", relationship: "Isano afitanye n'umwana (urugero: umurera, sewabo, masenge, umufasha)",
      relationPh: "Urugero: umurera, sewabo, masenge, umufasha",
      parentsAndPayers: "Ababyeyi n'Uwiyemeje Kwishyura",
      sigLabel: "Umukono w'uwiyemeje / w'abiyemeje kwishyura",
      legacyParent: "Umubyeyi wanditse ku ishuri", useAsFather: "Koresha nka Papa", useAsMother: "Koresha nka Mama",
      parentDetails: "Amakuru y'Umubyeyi / Umurera",
      parentName: "Amazina y'Umubyeyi / Umurera",
      parentPhone: "Numero ya Telefoni",
      paymentCommitment: "Ubwiyemeze bwo Kwishyura",
      deadline: "Itariki ntarengwa yo kwishyura",
      plus7: "Nyuma y'iminsi 7", plus14: "Nyuma y'iminsi 14", endOfMonth: "Ku mpera z'ukwezi",
      method: "Uburyo bwo Kwishyura",
      momo: "MTN Mobile Money", bank: "Kohereza kuri Banki", cash: "Amafaranga mu ntoki ku Ishuri",
      note: "Icyitonderwa / Gahunda yo kwishyura (si ngombwa)",
      notePh: "Urugero: Nzishyura mu byiciro bibiri",
      parentSignature: "Umukono w'Umubyeyi",
      typeInstead: "Andika umukono aho kuwushyira", drawInstead: "Shyira umukono aho kuwandika",
      clear: "Siba", signHere: "Shyira umukono hano ukoresheje urutoki", typeNamePh: "Andika amazina yawe yose",
      signGenerate: "Emeza kandi usinye",
      agree: "Twe/Jyewe, {parent}, twiyemeje kwishyura umwenda usigaye wa {amount} w'umwana {pupil} bitarenze itariki ya {date}.",
      theParent: "[Amazina y'umubyeyi]", thePupil: "umwana", theAmount: "[amafaranga]", theDate: "[itariki ntarengwa]",
      errPupil: "Andika amazina yose y'umwana.",
      errBalance: "Andika umwenda usigaye.",
      errTick: "Shyiraho akamenyetso nibura ku muntu umwe wiyemeje kwishyura (Papa, Mama cyangwa undi muntu).",
      errFatherName: "Andika amazina yose ya Papa.",
      errFatherPhone: "Andika numero ya telefoni ya Papa.",
      errMotherName: "Andika amazina yose ya Mama.",
      errMotherPhone: "Andika numero ya telefoni ya Mama.",
      errOtherName: "Andika amazina yose y'undi muntu wiyemeje kwishyura.",
      errRelation: "Andika isano uwo muntu afitanye n'umwana.",
      errOtherPhone: "Andika numero ya telefoni y'undi muntu wiyemeje kwishyura.",
      errParent: "Andika amazina yose y'umubyeyi/umurera.",
      errPhone: "Andika numero ya telefoni yemewe.",
      errDeadline: "Hitamo itariki ntarengwa yo kwishyura.",
      errDeadlinePast: "Itariki ntarengwa ntishobora kuba iyarangiye.",
      errMethod: "Hitamo uburyo bwo kwishyura.",
      errAgree: "Emeza interuro y'ubwiyemeze uyishyiraho akamenyetso.",
      errSig: "Shyira umukono (cyangwa uwandike).",
      receiptTitle: "Inyemezabwishyu y'Ubwiyemeze bwo Kwishyura Yasinywe",
      stampSigned: "BYASHYIZWEHO UMUKONO",
      reference: "Nimero y'Icyemezo", signedAt: "Byashyizweho umukono",
      paymentMethod: "Uburyo bwo Kwishyura", noteLabel: "Icyitonderwa / Gahunda yo kwishyura",
      receiptFoot: "Ubu bwiyemeze bwashyizweho umukono mu buryo bw'ikoranabuhanga n'uwiyemeje / abiyemeje kwishyura bavuzwe haruguru.",
      downloadReceipt: "Kuramo Ifoto y'Inyemezabwishyu (PNG)",
      sendWhatsApp: "Ohereza kuri WhatsApp",
      printReceipt: "Sohora / Bika nka PDF",
      attachHint: "Inama: nyuma yo gukuramo ifoto y'inyemezabwishyu, ushobora no kuyomeka ku butumwa bwa WhatsApp wohereza ku ishuri.",
      editAgain: "Hindura hanyuma wongere usinye",
      signedBanner: "Ubwiyemeze bwashyizweho umukono neza",
      downloaded: "Ifoto y'inyemezabwishyu yakuweho",
      schoolAdmin: "Ubuyobozi bw'Ishuri",
      adminTitle: "Ubuyobozi bw'Ishuri — Gukora Ihuza ry'Umubyeyi",
      adminSub: "Kora ihuza ryihariye ry'umubyeyi maze uryoherereze kuri WhatsApp.",
      fatherNameOpt: "Amazina ya Papa (si ngombwa)",
      motherNameOpt: "Amazina ya Mama (si ngombwa)",
      parentNameOpt: "Amazina y'Umubyeyi (si ngombwa)",
      defaultLang: "Ururimi rw'Ihuza",
      schoolWa: "Numero ya WhatsApp y'Ishuri yo Gusubiza",
      msgLang: "Ururimi rw'Ubutumwa bwa WhatsApp",
      bilingual: "Indimi zombi (Ikinyarwanda + English)",
      generateLink: "Kora Ihuza ry'Umubyeyi",
      generatedLink: "Ihuza Ryihariye ryo Gushyiraho Umukono",
      copyLink: "Koporora Ihuza", copyMsg: "Koporora Ubutumwa bwa WhatsApp", openWa: "Fungura kuri WhatsApp",
      preview: "Reba Ifishi y'Umubyeyi",
      waMessage: "Ubutumwa bwa WhatsApp Bwiteguye Koherezwa",
      recentLinks: "Amahuza Aherutse Gukorwa", clearAll: "Siba byose",
      recentHint: "Bibikwa gusa muri iyi mushakisha kuri iki gikoresho.",
      noRecent: "Nta mahuza arakorwa.",
      copy: "Koporora", del: "Siba", copied: "Byakoporowe!",
      backToParent: "← Subira ku Ifishi y'Umubyeyi",
      errWa: "Andika numero ya WhatsApp yemewe (imibare gusa, hamwe na kode y'igihugu)."
    }
  };

  var MONTHS = {
    en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    rw: ["Mutarama","Gashyantare","Werurwe","Mata","Gicurasi","Kamena","Nyakanga","Kanama","Nzeri","Ukwakira","Ugushyingo","Ukuboza"]
  };

  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(location.search);
  var lang = "en";
  var isAdmin = params.get("admin") === "1";
  var schoolWa = digits(params.get("wa")) || SCHOOL.wa;
  if (schoolWa.length < 9) schoolWa = SCHOOL.wa;

  var state = { pupil: "", cls: "", balance: null, term: DEFAULT_TERM, editable: false };
  var legacyParent = null;
  function showLegacyHint() {
    var box = $("legacyHint");
    if (!legacyParent) { if (box) box.remove(); return; }
    if (!box) {
      box = document.createElement("p"); box.id = "legacyHint"; box.className = "legacy-hint";
      $("payersCard").querySelector(".hint-top").insertAdjacentElement("afterend", box);
    }
    box.textContent = "";
    var span = document.createElement("span");
    span.textContent = t("legacyParent") + ": " + legacyParent.name + (legacyParent.phone ? " · " + legacyParent.phone : "") + " ";
    box.appendChild(span);
    [["father", t("useAsFather")], ["mother", t("useAsMother")]].forEach(function (pair) {
      var b = document.createElement("button"); b.type = "button"; b.className = "chip chip-small"; b.textContent = pair[1];
      b.addEventListener("click", function () {
        var n = pair[0] === "father" ? "inFather" : "inMother", ph = pair[0] === "father" ? "inFatherPhone" : "inMotherPhone";
        $(n).value = legacyParent.name; if (legacyParent.phone && !$(ph).value) $(ph).value = legacyParent.phone;
        $(pair[0] === "father" ? "tickFather" : "tickMother").checked = true;
        syncPayers(); updateAgree();
      });
      box.appendChild(b);
    });
  }
  var signed = null; // last signed record
  var logoImg = new Image(); logoImg.src = LOGO_SRC;

  function digits(s) { return String(s || "").replace(/\D+/g, ""); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function t(key, l) { l = l || lang; return (T[l] && T[l][key]) || T.en[key] || key; }

  /* ---------- dates (Kigali) ---------- */
  function kigaliParts(d) {
    d = d || new Date();
    var f = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Nairobi", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false });
    var o = {};
    f.formatToParts(d).forEach(function (p) { o[p.type] = p.value; });
    if (o.hour === "24") o.hour = "00";
    return o;
  }
  function todayISO() { var p = kigaliParts(); return p.year + "-" + p.month + "-" + p.day; }
  function addDaysISO(iso, n) {
    var a = iso.split("-").map(Number);
    var d = new Date(Date.UTC(a[0], a[1] - 1, a[2] + n));
    return d.toISOString().slice(0, 10);
  }
  function endOfMonthISO(iso) {
    var a = iso.split("-").map(Number);
    var d = new Date(Date.UTC(a[0], a[1], 0));
    return d.toISOString().slice(0, 10);
  }
  function fmtDate(iso, l) {
    if (!iso) return "";
    var a = iso.split("-").map(Number);
    l = l || lang;
    return a[2] + " " + MONTHS[l][a[1] - 1] + " " + a[0];
  }
  function parseAmount(s) {
    var v = String(s || "").replace(/[^\d]/g, "");
    if (!v) return null;
    var n = parseInt(v, 10);
    return isNaN(n) ? null : n;
  }
  function fmtAmount(n) {
    if (n == null || isNaN(n)) return "—";
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " RWF";
  }
  function methodLabel(v, l) { return t(v === "momo" ? "momo" : v === "bank" ? "bank" : "cash", l); }

  /* ---------- language ---------- */
  function applyLangMarks() {
    document.querySelectorAll(".payer-fields .field > span").forEach(function (sp) {
      var inp = sp.parentElement.querySelector("input"); if (!inp) return;
      var card = sp.closest(".payer");
      var req = card.classList.contains("ticked") && card.getAttribute("data-payer") !== "other";
      var star = sp.parentElement.querySelector(".req-star");
      if (req && !star) { star = document.createElement("em"); star.className = "req-star"; star.textContent = " *"; sp.insertAdjacentElement("afterend", star); }
      if (!req && star) star.remove();
    });
  }
  function applyLang() {
    document.documentElement.lang = lang === "rw" ? "rw" : "en";
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    document.querySelectorAll(".lang-switch button").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-lang") === lang); });
    $("btnSigMode").textContent = sigMode === "draw" ? t("typeInstead") : t("drawInstead");
    document.title = SCHOOL.name + " — " + t("docTitle");
    var al = $("adminLink");
    al.href = "?admin=1&lang=" + lang;
    updateAgree();
    showLegacyHint();
    applyLangMarks();
    if (signed) renderReceipt();
    if (isAdmin) renderRecent();
  }
  function setLang(l, push) {
    lang = l === "rw" ? "rw" : "en";
    try { localStorage.setItem("gea_fc_lang", lang); } catch (e) {}
    if (push) {
      var u = new URL(location.href); u.searchParams.set("lang", lang);
      history.replaceState(null, "", u.toString());
    }
    applyLang();
  }

  /* ---------- parent view: init from URL ---------- */
  function initParent() {
    var p = (params.get("pupil") || "").trim();
    var c = (params.get("class") || "").trim();
    var b = parseAmount(params.get("balance"));
    state.term = (params.get("term") || "").trim() || DEFAULT_TERM;
    state.pupil = p; state.cls = c; state.balance = b;
    state.editable = !(p && b != null);
    if (state.editable) {
      $("summaryView").classList.add("hidden");
      $("summaryEdit").classList.remove("hidden");
      $("inPupil").value = p; $("inBalance").value = b != null ? fmtAmount(b).replace(" RWF", "") : "";
      $("inTerm").value = state.term;
      var sel = $("inClass");
      if (c) {
        var found = Array.prototype.some.call(sel.options, function (o) { return o.value === c; });
        if (!found) { var o = document.createElement("option"); o.value = c; o.textContent = c; sel.appendChild(o); }
        sel.value = c;
      }
    } else {
      $("sumPupil").textContent = p;
      $("sumClass").textContent = c || "—";
      $("sumTerm").textContent = state.term;
      $("sumBalance").textContent = fmtAmount(b);
    }
    var qf = (params.get("father") || "").trim(), qm = (params.get("mother") || "").trim();
    var qfp = (params.get("fatherPhone") || "").trim(), qmp = (params.get("motherPhone") || "").trim();
    var qp = (params.get("parent") || "").trim(), qph = (params.get("phone") || "").trim();
    legacyParent = null;
    if (qf) $("inFather").value = qf;
    if (qm) $("inMother").value = qm;
    if (qfp) $("inFatherPhone").value = qfp;
    if (qmp) $("inMotherPhone").value = qmp;
    // Backwards compatibility with older links (?parent=...&phone=...)
    if (qp && !qf && !qm) {
      legacyParent = { name: qp, phone: qph };
      showLegacyHint();
    } else if (qph) {
      if (qf && !qm && !qfp) $("inFatherPhone").value = qph;
      else if (qm && !qf && !qmp) $("inMotherPhone").value = qph;
    }
    var today = todayISO();
    $("inDeadline").min = today;
    ["inPupil", "inBalance", "inTerm", "inClass"].forEach(function (id) { $(id).addEventListener("input", updateAgree); });
    $("inDeadline").addEventListener("input", updateAgree);
    initPayers();
  }

  function currentDetails() {
    if (state.editable) {
      return {
        pupil: $("inPupil").value.trim(),
        cls: $("inClass").value,
        balance: parseAmount($("inBalance").value),
        term: $("inTerm").value.trim() || DEFAULT_TERM
      };
    }
    return { pupil: state.pupil, cls: state.cls, balance: state.balance, term: state.term };
  }

  /* ---------- payer ticks ---------- */
  var PAYERS = [
    { key: "father", tick: "tickFather", name: "inFather", phone: "inFatherPhone" },
    { key: "mother", tick: "tickMother", name: "inMother", phone: "inMotherPhone" },
    { key: "other", tick: "tickOther", name: "inOther", phone: "inOtherPhone", relation: "inRelation" }
  ];
  function syncPayers() {
    PAYERS.forEach(function (p) {
      var card = document.querySelector('.payer[data-payer="' + p.key + '"]');
      card.classList.toggle("ticked", $(p.tick).checked);
    });
  }
  function readPayers() {
    var o = {};
    PAYERS.forEach(function (p) {
      o[p.key] = { ticked: $(p.tick).checked, name: $(p.name).value.trim(), phone: $(p.phone).value.trim() };
      if (p.relation) o[p.key].relation = $(p.relation).value.trim();
    });
    return o;
  }
  function payerRole(key, l, relation) {
    if (key === "father") return t("father", l);
    if (key === "mother") return t("mother", l);
    return t("otherPerson", l) + (relation ? " (" + relation + ")" : "");
  }
  function tickedList(payers) {
    return ["father", "mother", "other"].filter(function (k) { return payers[k] && payers[k].ticked; });
  }
  // Names of the ticked people, for the commitment statement
  function promiserNames(payers, l) {
    var parts = tickedList(payers).map(function (k) {
      var p = payers[k];
      var role = k === "other" ? (p.relation || t("otherPerson", l)) : (k === "father" ? (l === "rw" ? "Papa" : "Father") : (l === "rw" ? "Mama" : "Mother"));
      return p.name ? p.name + " (" + role + ")" : "";
    }).filter(Boolean);
    if (!parts.length && legacyParent) return legacyParent.name;
    if (!parts.length) return "";
    if (parts.length === 1) return parts[0];
    return parts.slice(0, -1).join(", ") + (l === "rw" ? " na " : " and ") + parts[parts.length - 1];
  }
  function initPayers() {
    PAYERS.forEach(function (p) {
      $(p.tick).addEventListener("change", function () {
        var k = p.key;
        if ($(p.tick).checked && legacyParent && (k === "father" || k === "mother")) {
          var other = k === "father" ? "mother" : "father";
          var otherTicked = $(other === "father" ? "tickFather" : "tickMother").checked;
          var placed = $("inFather").value.trim() === legacyParent.name || $("inMother").value.trim() === legacyParent.name;
          if (!$(p.name).value.trim() && !placed && !otherTicked) {
            $(p.name).value = legacyParent.name;
            if (legacyParent.phone && !$(p.phone).value.trim()) $(p.phone).value = legacyParent.phone;
          }
        }
        syncPayers(); applyLangMarks(); updateAgree();
      });
      $(p.name).addEventListener("input", updateAgree);
      if (p.relation) $(p.relation).addEventListener("input", updateAgree);
    });
    syncPayers();
  }

  function updateAgree() {
    var d = currentDetails();
    var dl = $("inDeadline").value;
    var parent = promiserNames(readPayers(), lang);
    var s = t("agree")
      .replace("{parent}", parent || t("theParent"))
      .replace("{pupil}", d.pupil || t("thePupil"))
      .replace("{amount}", d.balance != null ? fmtAmount(d.balance) : t("theAmount"))
      .replace("{date}", dl ? fmtDate(dl) : t("theDate"));
    $("agreeText").textContent = s;
    return s;
  }

  /* ---------- deadline chips ---------- */
  document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var today = todayISO();
      var v = chip.getAttribute("data-days");
      $("inDeadline").value = v === "eom" ? endOfMonthISO(today) : addDaysISO(today, parseInt(v, 10));
      document.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      updateAgree();
    });
  });
  $("inDeadline").addEventListener("change", function () {
    document.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
  });
  $("inBalance").addEventListener("blur", function () {
    var n = parseAmount(this.value); if (n != null) this.value = fmtAmount(n).replace(" RWF", "");
  });

  /* ---------- signature pad ---------- */
  var sigMode = "draw";
  var canvas = $("sigCanvas"), ctx = canvas.getContext("2d");
  var hasInk = false, drawing = false, last = null;

  function setupCanvas(keep) {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    var dpr = Math.max(window.devicePixelRatio || 1, 1);
    var prev = null;
    if (keep && hasInk) { prev = document.createElement("canvas"); prev.width = canvas.width; prev.height = canvas.height; prev.getContext("2d").drawImage(canvas, 0, 0); }
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#0b1f4d";
    if (prev) ctx.drawImage(prev, 0, 0, prev.width, prev.height, 0, 0, rect.width, rect.height);
  }
  function pos(e) { var r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function start(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    drawing = true; last = pos(e);
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    // dot for a tap
    ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(last.x + 0.1, last.y + 0.1); ctx.stroke();
    markInk();
  }
  function move(e) {
    if (!drawing) return;
    e.preventDefault();
    var p = pos(e);
    var mid = { x: (last.x + p.x) / 2, y: (last.y + p.y) / 2 };
    ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.quadraticCurveTo(last.x, last.y, mid.x, mid.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    last = p;
  }
  function end(e) { if (drawing) { drawing = false; } }
  function markInk() { hasInk = true; $("sigPlaceholder").style.display = "none"; $("sigDrawWrap").classList.remove("invalid"); }
  if (window.PointerEvent) {
    canvas.addEventListener("pointerdown", start);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
    canvas.addEventListener("pointerleave", end);
  } else {
    // fallback for very old browsers
    var toP = function (te) { var tt = te.touches[0] || te.changedTouches[0]; return { clientX: tt.clientX, clientY: tt.clientY, pointerType: "touch", preventDefault: function () { te.preventDefault(); } }; };
    canvas.addEventListener("touchstart", function (e) { start(toP(e)); }, { passive: false });
    canvas.addEventListener("touchmove", function (e) { move(toP(e)); }, { passive: false });
    canvas.addEventListener("touchend", end);
    canvas.addEventListener("mousedown", start); canvas.addEventListener("mousemove", move); canvas.addEventListener("mouseup", end);
  }
  // extra guard against scrolling while signing on mobile browsers
  ["touchstart", "touchmove"].forEach(function (n) { canvas.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false }); });

  function clearSig() {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.restore();
    hasInk = false; $("sigPlaceholder").style.display = "";
    $("sigTyped").value = "";
  }
  $("btnClearSig").addEventListener("click", clearSig);
  $("btnSigMode").addEventListener("click", function () {
    sigMode = sigMode === "draw" ? "type" : "draw";
    $("sigDrawWrap").classList.toggle("hidden", sigMode !== "draw");
    $("sigTypeWrap").classList.toggle("hidden", sigMode !== "type");
    $("btnSigMode").textContent = sigMode === "draw" ? t("typeInstead") : t("drawInstead");
    if (sigMode === "draw") setupCanvas(true);
  });
  window.addEventListener("resize", function () { if (sigMode === "draw") setupCanvas(true); });

  // Returns a trimmed PNG data URL of the signature (transparent background)
  function signatureDataURL() {
    var src;
    if (sigMode === "type") {
      var name = $("sigTyped").value.trim();
      if (!name) return null;
      var c = document.createElement("canvas"); c.width = 900; c.height = 260;
      var g = c.getContext("2d");
      g.fillStyle = "#0b1f4d"; g.textAlign = "center"; g.textBaseline = "middle";
      var size = 120; g.font = "700 " + size + "px 'Dancing Script', cursive";
      while (g.measureText(name).width > 840 && size > 40) { size -= 6; g.font = "700 " + size + "px 'Dancing Script', cursive"; }
      g.fillText(name, 450, 135);
      src = c;
    } else {
      if (!hasInk) return null;
      src = canvas;
    }
    return trimCanvas(src);
  }
  function trimCanvas(src) {
    var w = src.width, h = src.height;
    var data;
    try { data = src.getContext("2d").getImageData(0, 0, w, h).data; } catch (e) { return src.toDataURL("image/png"); }
    var minX = w, minY = h, maxX = -1, maxY = -1;
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 10) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
    }
    if (maxX < 0) return null;
    var pad = 8;
    minX = Math.max(0, minX - pad); minY = Math.max(0, minY - pad); maxX = Math.min(w - 1, maxX + pad); maxY = Math.min(h - 1, maxY + pad);
    var out = document.createElement("canvas");
    out.width = maxX - minX + 1; out.height = maxY - minY + 1;
    out.getContext("2d").drawImage(src, minX, minY, out.width, out.height, 0, 0, out.width, out.height);
    return out.toDataURL("image/png");
  }

  /* ---------- submit ---------- */
  function showErrors(box, list) {
    if (!list.length) { box.classList.add("hidden"); box.innerHTML = ""; return; }
    box.innerHTML = "<ul>" + list.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>";
    box.classList.remove("hidden");
  }
  function makeRef() {
    var p = kigaliParts();
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", s = "";
    var arr = new Uint32Array(4);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(arr); else for (var i = 0; i < 4; i++) arr[i] = Math.floor(Math.random() * 1e9);
    for (var j = 0; j < 4; j++) s += chars[arr[j] % chars.length];
    return "GEA-FC-" + p.year + p.month + p.day + "-" + s;
  }
  function stampNow() {
    var p = kigaliParts();
    return { iso: p.year + "-" + p.month + "-" + p.day, time: p.hour + ":" + p.minute, date: p.day + "/" + p.month + "/" + p.year };
  }

  $("commitForm").addEventListener("submit", function (e) {
    e.preventDefault();
    document.querySelectorAll(".invalid").forEach(function (el) { el.classList.remove("invalid"); });
    var d = currentDetails();
    var payers = readPayers();
    var dl = $("inDeadline").value;
    var mEl = document.querySelector('input[name="method"]:checked');
    var errs = [];
    if (!d.pupil) { errs.push(t("errPupil")); if (state.editable) $("inPupil").classList.add("invalid"); }
    if (d.balance == null) { errs.push(t("errBalance")); if (state.editable) $("inBalance").classList.add("invalid"); }
    var ticked = tickedList(payers);
    if (!ticked.length) {
      errs.push(t("errTick"));
      document.querySelectorAll(".payer").forEach(function (c) { c.classList.add("invalid"); });
    }
    function need(key, id, val, errKey, isPhone) {
      var bad = isPhone ? digits(val).length < 9 : val.length < 2;
      if (bad) { errs.push(t(errKey)); $(id).classList.add("invalid"); }
    }
    if (payers.father.ticked) { need("father", "inFather", payers.father.name, "errFatherName"); need("father", "inFatherPhone", payers.father.phone, "errFatherPhone", true); }
    if (payers.mother.ticked) { need("mother", "inMother", payers.mother.name, "errMotherName"); need("mother", "inMotherPhone", payers.mother.phone, "errMotherPhone", true); }
    if (payers.other.ticked) {
      need("other", "inOther", payers.other.name, "errOtherName");
      need("other", "inRelation", payers.other.relation, "errRelation");
      need("other", "inOtherPhone", payers.other.phone, "errOtherPhone", true);
    }
    if (!dl) { errs.push(t("errDeadline")); $("inDeadline").classList.add("invalid"); }
    else if (dl < todayISO()) { errs.push(t("errDeadlinePast")); $("inDeadline").classList.add("invalid"); }
    if (!mEl) { errs.push(t("errMethod")); }
    if (!$("inAgree").checked) { errs.push(t("errAgree")); $("inAgree").closest(".check-row").classList.add("invalid"); }
    var sig = signatureDataURL();
    if (!sig) { errs.push(t("errSig")); (sigMode === "draw" ? $("sigDrawWrap") : $("sigTypeWrap")).classList.add("invalid"); }
    showErrors($("formErrors"), errs);
    if (errs.length) { $("formErrors").scrollIntoView({ behavior: "smooth", block: "center" }); return; }

    var st = stampNow();
    signed = {
      pupil: d.pupil, cls: d.cls, balance: d.balance, term: d.term,
      payers: payers, parent: promiserNames(payers, lang), deadline: dl, method: mEl.value,
      note: $("inNote").value.trim(), sig: sig, sigMode: sigMode,
      ref: makeRef(), stamp: st, lang: lang,
    };
    renderReceipt();
    $("commitForm").classList.add("hidden");
    $("receiptSection").classList.remove("hidden");
    $("receiptActions").classList.remove("hidden");
    $("signedBanner").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function receiptRows(r, l) {
    var rows = [
      [t("pupilName", l), r.pupil],
      [t("className", l), r.cls || "—"],
      [t("term", l), r.term],
      [t("balance", l), fmtAmount(r.balance), "amt"],
      [t("deadline", l), fmtDate(r.deadline, l)],
      [t("paymentMethod", l), methodLabel(r.method, l)]
    ];
    if (r.note) rows.push([t("noteLabel", l), r.note]);
    return rows;
  }

  function statementFor(r, l) {
    return t("agree", l)
      .replace("{parent}", promiserNames(r.payers, l) || "—")
      .replace("{pupil}", r.pupil)
      .replace("{amount}", fmtAmount(r.balance))
      .replace("{date}", fmtDate(r.deadline, l));
  }
  function signerNames(r) {
    return tickedList(r.payers).map(function (k) { return r.payers[k].name; }).filter(Boolean).join(" & ");
  }
  // Rows for the Parents & Payers block: father and mother always, other only if ticked or filled
  function payerLines(r, l) {
    var out = [];
    ["father", "mother", "other"].forEach(function (k) {
      var p = r.payers[k];
      if (k === "other" && !p.ticked && !p.name) return;
      out.push({ key: k, ticked: p.ticked, role: payerRole(k, l, k === "other" ? p.relation : ""), name: p.name, phone: p.phone });
    });
    return out;
  }
  function renderReceipt() {
    var r = signed; if (!r) return;
    $("receiptGrid").innerHTML = receiptRows(r, lang).map(function (row) {
      return "<div><dt>" + esc(row[0]) + "</dt><dd" + (row[2] ? ' class="' + row[2] + '"' : "") + ">" + esc(row[1]) + "</dd></div>";
    }).join("");
    $("receiptPayers").innerHTML = "<h4>" + esc(t("parentsAndPayers")) + "</h4>" + payerLines(r, lang).map(function (p) {
      var detail = [p.name || "—", p.phone].filter(Boolean).join(" · ");
      return '<div class="rp-row' + (p.ticked ? " ticked" : "") + '"><span class="rp-box">' + (p.ticked ? "✓" : "") + '</span><span><span class="rp-role" data-promised="' + esc(t("promisesToPay")) + '">' + esc(p.role) + '</span><span class="rp-detail">' + esc(detail) + "</span></span></div>";
    }).join("");
    $("receiptStatement").textContent = "✓ " + statementFor(r, lang);
    $("receiptSigImg").src = r.sig;
    $("receiptSigName").textContent = signerNames(r);
    $("receiptRef").textContent = r.ref;
    $("receiptTime").textContent = r.stamp.date + " " + r.stamp.time + " (EAT)";
    $("btnWhatsApp").href = parentWaLink(r);
  }

  function waPayerLines(r, L) {
    var out = [];
    payerLines(r, L).forEach(function (p) {
      var label;
      if (p.key === "father") label = L === "rw" ? "Papa" : "Father";
      else if (p.key === "mother") label = L === "rw" ? "Mama" : "Mother";
      else label = (L === "rw" ? "Undi muntu" : "Other") + (r.payers.other.relation ? " (" + r.payers.other.relation + ")" : "");
      var mark = p.ticked ? "☑" : "☐";
      var suffix = p.ticked ? (L === "rw" ? " — yiyemeje kwishyura" : " — promised to pay") : "";
      out.push(mark + " " + label + ": " + (p.name || "—") + (p.phone ? " (" + p.phone + ")" : "") + suffix);
    });
    return out;
  }

  function parentWaLink(r) {
    var L = r.lang;
    var lines;
    if (L === "rw") {
      lines = [
        "Muraho Gatesi Excellence Academy,",
        "",
        "Nashyizeho umukono ku ibaruwa y'ubwiyemeze bwo kwishyura amafaranga y'ishuri:",
        "• " + t("pupilName", "rw") + ": " + r.pupil,
        "• " + t("className", "rw") + ": " + (r.cls || "—"),
        "• " + t("balance", "rw") + ": " + fmtAmount(r.balance),
        "• " + t("deadline", "rw") + ": " + fmtDate(r.deadline, "rw"),
        "• " + t("paymentMethod", "rw") + ": " + methodLabel(r.method, "rw"),
        "• Ababyeyi n'uwiyemeje kwishyura:"
      ].concat(waPayerLines(r, "rw").map(function (x) { return "   " + x; })).concat([
        "• " + t("reference", "rw") + ": " + r.ref,
        "",
        "Nshobora kohereza n'ifoto y'inyemezabwishyu nakuweho."
      ]);
    } else {
      lines = [
        "Hello Gatesi Excellence Academy,",
        "",
        "I have signed the fee payment commitment:",
        "• Pupil: " + r.pupil,
        "• Class: " + (r.cls || "—"),
        "• Outstanding balance: " + fmtAmount(r.balance),
        "• Payment deadline: " + fmtDate(r.deadline, "en"),
        "• Payment method: " + methodLabel(r.method, "en"),
        "• Parents & who promised to pay:"
      ].concat(waPayerLines(r, "en").map(function (x) { return "   " + x; })).concat([
        "• Reference: " + r.ref,
        "",
        "I can also attach the downloaded receipt image."
      ]);
    }
    return "https://wa.me/" + schoolWa + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  $("btnEdit").addEventListener("click", function () {
    $("commitForm").classList.remove("hidden");
    $("receiptSection").classList.add("hidden");
    $("receiptActions").classList.add("hidden");
    $("signedBanner").classList.add("hidden");
    if (sigMode === "draw") setupCanvas(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  $("btnPrint").addEventListener("click", function () { window.print(); });

  /* ---------- receipt PNG ---------- */
  function loadImg(src) {
    return new Promise(function (res) {
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = function () { res(null); };
      im.src = src;
    });
  }
  function wrapText(g, text, maxW) {
    var words = String(text).split(/\s+/), lines = [], cur = "";
    words.forEach(function (w) {
      var test = cur ? cur + " " + w : w;
      if (g.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function fitFont(g, text, maxW, weight, size, min) {
    do { g.font = weight + " " + size + "px Inter, Arial, sans-serif"; if (g.measureText(text).width <= maxW) break; size -= 1; } while (size > min);
    return size;
  }
  function roundRect(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }

  async function buildReceiptPNG(r) {
    try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
    var L = r.lang;
    var logo = logoImg.complete && logoImg.naturalWidth ? logoImg : await loadImg(LOGO_SRC);
    var sig = await loadImg(r.sig);
    var W = 1240, M = 70;
    var c = document.createElement("canvas");
    var g = c.getContext("2d");
    var F = "Inter, Arial, sans-serif";
    var rows = receiptRows(r, L);

    // measure
    var rowH = [];
    g.font = "600 30px " + F;
    rows.forEach(function (row) { rowH.push(Math.max(1, wrapText(g, row[1], W - 2 * M - 470).length) * 40 + 34); });
    g.font = "500 30px " + F;
    var stLines = wrapText(g, statementFor(r, L), W - 2 * M - 70);
    var pLines = payerLines(r, L);
    var pRowH = [];
    pLines.forEach(function (p) {
      g.font = "700 29px " + F;
      var roleLines = wrapText(g, p.role, W - 2 * M - 90).length;
      g.font = "500 28px " + F;
      var detLines = wrapText(g, [p.name || "—", p.phone].filter(Boolean).join("  ·  "), W - 2 * M - 90).length;
      pRowH.push(roleLines * 38 + detLines * 36 + 26);
    });
    var payersH = 58 + pRowH.reduce(function (a, b) { return a + b; }, 0);
    var H = 330 + 90 + rowH.reduce(function (a, b) { return a + b; }, 0) + 36 + payersH + 36 + stLines.length * 42 + 50 + 300 + 110;
    c.width = W; c.height = H;
    g = c.getContext("2d");
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, H);
    // outer border
    g.strokeStyle = "#0f2a5c"; g.lineWidth = 6; g.strokeRect(22, 22, W - 44, H - 44);
    g.strokeStyle = "#f28c1e"; g.lineWidth = 2; g.strokeRect(36, 36, W - 72, H - 72);

    // header
    var y = 70;
    if (logo) g.drawImage(logo, M, y, 170, 170);
    var hx = logo ? M + 200 : M;
    g.fillStyle = "#0f2a5c"; g.font = "800 48px " + F; g.textBaseline = "alphabetic";
    g.fillText("GATESI EXCELLENCE ACADEMY", hx, y + 60);
    g.fillStyle = "#f28c1e"; g.font = "600 28px " + F;
    g.fillText(t("schoolLevel", L), hx, y + 100);
    g.fillStyle = "#555f70";
    var avail = W - M - 20 - hx;
    fitFont(g, SCHOOL.address, avail, "400", 23, 14);
    g.fillText(SCHOOL.address, hx, y + 134);
    fitFont(g, "Tel/WhatsApp: " + SCHOOL.phones, avail, "400", 23, 14);
    g.fillText("Tel/WhatsApp: " + SCHOOL.phones, hx, y + 162);
    fitFont(g, SCHOOL.email, avail, "400", 23, 14);
    g.fillText(SCHOOL.email, hx, y + 190);
    y = 282;
    g.fillStyle = "#f28c1e"; g.fillRect(M, y, W - 2 * M, 6);
    y += 62;
    g.fillStyle = "#0f2a5c"; g.textAlign = "center";
    fitFont(g, t("receiptTitle", L).toUpperCase(), W - 2 * M - 20, "700", 38, 20);
    g.fillText(t("receiptTitle", L).toUpperCase(), W / 2, y);
    g.textAlign = "left";
    y += 40;

    // table
    var tx = M, tw = W - 2 * M, lx = tx + 440;
    var tableTop = y;
    rows.forEach(function (row, i) {
      var h = rowH[i];
      g.fillStyle = i % 2 ? "#fbfcfe" : "#f4f7fc"; g.fillRect(tx, y, lx - tx, h);
      g.fillStyle = "#ffffff"; g.fillRect(lx, y, tw - (lx - tx), h);
      g.fillStyle = "#5b6577"; g.font = "600 27px " + F;
      g.fillText(row[0], tx + 20, y + h / 2 + 10);
      g.fillStyle = row[2] === "amt" ? "#d9750c" : "#1d2433";
      g.font = (row[2] === "amt" ? "800 36px " : "600 30px ") + F;
      var lines = wrapText(g, row[1], tw - (lx - tx) - 30);
      var ly = y + h / 2 + 10 - (lines.length - 1) * 20;
      lines.forEach(function (ln, k) { g.fillText(ln, lx + 20, ly + k * 40); });
      g.strokeStyle = "#e3e7ef"; g.lineWidth = 2;
      g.beginPath(); g.moveTo(tx, y + h); g.lineTo(tx + tw, y + h); g.stroke();
      y += h;
    });
    g.strokeStyle = "#c9d1e0"; g.lineWidth = 2; g.strokeRect(tx, tableTop, tw, y - tableTop);
    y += 36;

    // parents & payer ticks
    var pTop = y;
    g.fillStyle = "#eef3fc"; g.fillRect(tx, y, tw, 58);
    g.fillStyle = "#0f2a5c"; g.font = "700 27px " + F;
    g.fillText(t("parentsAndPayers", L).toUpperCase(), tx + 20, y + 38);
    y += 58;
    pLines.forEach(function (p, i) {
      var h = pRowH[i];
      if (p.ticked) { g.fillStyle = "#f3fbf6"; g.fillRect(tx, y, tw, h); }
      // checkbox
      var bs = 36, bx = tx + 22, by = y + 18;
      g.lineWidth = 3;
      if (p.ticked) { g.fillStyle = "#1fa855"; roundRect(g, bx, by, bs, bs, 7); g.fill(); }
      g.strokeStyle = p.ticked ? "#1fa855" : "#8b96a8"; roundRect(g, bx, by, bs, bs, 7); g.stroke();
      if (p.ticked) {
        g.strokeStyle = "#ffffff"; g.lineWidth = 5; g.lineCap = "round"; g.lineJoin = "round";
        g.beginPath(); g.moveTo(bx + 9, by + 19); g.lineTo(bx + 16, by + 26); g.lineTo(bx + 28, by + 11); g.stroke();
      }
      var px = tx + 80, yy = y + 44;
      g.fillStyle = p.ticked ? "#1d2433" : "#5b6577"; g.font = "700 29px " + F;
      var roleLines = wrapText(g, p.role, tw - 100);
      roleLines.forEach(function (ln) { g.fillText(ln, px, yy); yy += 38; });
      if (p.ticked) {
        var lastW = g.measureText(roleLines[roleLines.length - 1]).width;
        var badge = t("promisesToPay", L);
        g.font = "600 22px " + F;
        var bw = g.measureText(badge).width + 24;
        var lastBase = yy - 38;
        if (px + lastW + 16 + bw < tx + tw - 16) {
          g.fillStyle = "#dff3e6"; roundRect(g, px + lastW + 16, lastBase - 25, bw, 34, 17); g.fill();
          g.fillStyle = "#146c36"; g.fillText(badge, px + lastW + 28, lastBase);
        }
      }
      yy += 2;
      g.fillStyle = p.ticked ? "#1d2433" : "#7a8496"; g.font = "500 28px " + F;
      wrapText(g, [p.name || "—", p.phone].filter(Boolean).join("  ·  "), tw - 100).forEach(function (ln) { g.fillText(ln, px, yy); yy += 36; });
      y += h;
      g.strokeStyle = "#e3e7ef"; g.lineWidth = 2; g.beginPath(); g.moveTo(tx, y); g.lineTo(tx + tw, y); g.stroke();
    });
    g.strokeStyle = "#c9d1e0"; g.lineWidth = 2; g.strokeRect(tx, pTop, tw, y - pTop);
    y += 36;

    // statement
    var sh = stLines.length * 42 + 36;
    g.fillStyle = "#fff6ea"; roundRect(g, tx, y, tw, sh, 10); g.fill();
    g.fillStyle = "#f28c1e"; g.fillRect(tx, y, 8, sh);
    g.fillStyle = "#1d2433"; g.font = "500 30px " + F;
    stLines.forEach(function (ln, k) { g.fillText(ln, tx + 32, y + 46 + k * 42); });
    y += sh + 50;

    // signature + meta
    var col2 = W / 2 + 60;
    g.fillStyle = "#5b6577"; g.font = "600 24px " + F;
    fitFont(g, t("sigLabel", L).toUpperCase(), col2 - tx - 30, "600", 24, 14);
    g.fillText(t("sigLabel", L).toUpperCase(), tx, y + 20);
    if (sig) {
      var maxW = col2 - tx - 40, maxH = 170;
      var s = Math.min(maxW / sig.naturalWidth, maxH / sig.naturalHeight, 1.5);
      var dw = sig.naturalWidth * s, dh = sig.naturalHeight * s;
      g.drawImage(sig, tx, y + 35 + (maxH - dh) / 2, dw, dh);
    }
    g.strokeStyle = "#333"; g.lineWidth = 2; g.beginPath(); g.moveTo(tx, y + 222); g.lineTo(tx + 420, y + 222); g.stroke();
    var sn = signerNames(r);
    fitFont(g, sn, 420, "600", 28, 16);
    g.fillText(sn, tx, y + 256);

    g.fillStyle = "#5b6577"; g.font = "600 24px " + F;
    g.fillText(t("reference", L).toUpperCase(), col2, y + 20);
    g.fillStyle = "#0f2a5c"; g.font = "700 32px " + F; g.fillText(r.ref, col2, y + 60);
    g.fillStyle = "#5b6577"; g.font = "600 24px " + F;
    g.fillText(t("signedAt", L).toUpperCase(), col2, y + 120);
    g.fillStyle = "#1d2433"; g.font = "600 30px " + F; g.fillText(r.stamp.date + " " + r.stamp.time + " (EAT)", col2, y + 160);

    // stamp
    g.save();
    g.translate(col2 + 250, y + 235); g.rotate(-0.12);
    var stTxt = t("stampSigned", L);
    g.font = "800 30px " + F;
    var sw = Math.max(200, g.measureText(stTxt).width + 50);
    g.strokeStyle = "#1fa855"; g.lineWidth = 5; roundRect(g, -sw / 2, -34, sw, 68, 10); g.stroke();
    g.fillStyle = "#1fa855"; g.textAlign = "center"; g.fillText(stTxt, 0, 11); g.textAlign = "left";
    g.restore();

    y += 300;
    g.strokeStyle = "#e3e7ef"; g.setLineDash([8, 8]); g.beginPath(); g.moveTo(M, y); g.lineTo(W - M, y); g.stroke(); g.setLineDash([]);
    g.fillStyle = "#667085"; g.textAlign = "center";
    fitFont(g, t("receiptFoot", L), W - 2 * M - 40, "400", 24, 14);
    g.fillText(t("receiptFoot", L), W / 2, y + 46);
    g.font = "400 24px " + F;
    g.fillText(SCHOOL.name + " · " + SCHOOL.email, W / 2, y + 80);
    g.textAlign = "left";
    return c;
  }

  function fileSlug(s) { return String(s || "pupil").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "pupil"; }

  $("btnDownload").addEventListener("click", async function () {
    if (!signed) return;
    var btn = this; btn.disabled = true;
    try {
      var c = await buildReceiptPNG(signed);
      var fname = "GEA-Fee-Commitment-" + fileSlug(signed.pupil) + "-" + signed.ref + ".png";
      var blob = await new Promise(function (res) { c.toBlob(res, "image/png"); });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = fname;
      document.body.appendChild(a); a.click(); a.remove();
      // iOS / in-app browsers that ignore download: open image in new tab so it can be saved
      var ua = navigator.userAgent || "";
      if (/iPhone|iPad|iPod/i.test(ua) || (/Android/i.test(ua) && /FBAN|FBAV|Instagram/i.test(ua))) {
        window.open(url, "_blank");
      }
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
      toast(t("downloaded"));
    } finally { btn.disabled = false; }
  });

  var toastTimer;
  function toast(msg) {
    var el = $("toast"); el.textContent = msg; el.classList.remove("hidden");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.add("hidden"); }, 2200);
  }

  /* ---------- admin ---------- */
  var RECENT_KEY = "gea_fc_recent_links";
  function baseURL() { return location.origin + location.pathname; }

  function greetNames(d) {
    return [d.father, d.mother].filter(Boolean).join(" / ");
  }
  function adminMessage(d, link, mode) {
    var rw = [
      "Muraho" + (greetNames(d) ? " " + greetNames(d) : "") + ",",
      "",
      "Tubandikiye tubasaba kwemeza no gushyiraho umukono ku ibaruwa y'ubwiyemeze bwo kwishyura amafaranga y'ishuri ya " + d.pupil + (d.cls ? " (" + d.cls + ")" : "") + ".",
      "Umwenda usigaye: " + fmtAmount(d.balance) + " — " + d.term + ".",
      "",
      "Mwasabwa gukanda kuri iri huza, mukuzuza ifishi, mugahitamo itariki ntarengwa yo kwishyura, hanyuma mugashyiraho umukono:",
      link,
      "",
      "Nyuma yo gusinya, mwadukuramo ifoto y'inyemezabwishyu mukatwoherereza hano kuri WhatsApp.",
      "",
      "Murakoze,",
      "Gatesi Excellence Academy"
    ].join("\n");
    var en = [
      "Hello" + (greetNames(d) ? " " + greetNames(d) : "") + ",",
      "",
      "We kindly ask you to confirm and sign the fee payment commitment letter for " + d.pupil + (d.cls ? " (" + d.cls + ")" : "") + ".",
      "Outstanding balance: " + fmtAmount(d.balance) + " — " + d.term + ".",
      "",
      "Please open this link, fill in the form, choose your payment deadline and sign:",
      link,
      "",
      "After signing, you can download the receipt image and send it back to us here on WhatsApp.",
      "",
      "Thank you,",
      "Gatesi Excellence Academy"
    ].join("\n");
    if (mode === "rw") return rw;
    if (mode === "en") return en;
    return rw + "\n\n————————————\n\n" + en;
  }

  function buildLink(d) {
    var q = new URLSearchParams();
    q.set("pupil", d.pupil);
    if (d.cls) q.set("class", d.cls);
    q.set("balance", String(d.balance));
    if (d.father) q.set("father", d.father);
    if (d.mother) q.set("mother", d.mother);
    if (d.term && d.term !== DEFAULT_TERM) q.set("term", d.term);
    q.set("lang", d.lang);
    if (d.wa && d.wa !== SCHOOL.wa) q.set("wa", d.wa);
    return baseURL() + "?" + q.toString();
  }

  function getRecent() { try { return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); } catch (e) { return []; } }
  function setRecent(a) { try { localStorage.setItem(RECENT_KEY, JSON.stringify(a.slice(0, 50))); } catch (e) {} }

  function renderRecent() {
    var list = getRecent();
    var ul = $("recentList");
    if (!list.length) { ul.innerHTML = '<li class="muted">' + esc(t("noRecent")) + "</li>"; return; }
    ul.innerHTML = list.map(function (it, i) {
      return '<li><div class="r-info"><strong>' + esc(it.pupil) + '</strong><span>' + esc(it.cls || "") + " · " + esc(fmtAmount(it.balance)) + " · " + esc(it.created) + '</span></div>' +
        '<div class="r-btns"><button type="button" class="btn btn-small btn-outline" data-copy="' + i + '">' + esc(t("copy")) + '</button>' +
        '<button type="button" class="btn btn-small btn-outline" data-del="' + i + '">' + esc(t("del")) + "</button></div></li>";
    }).join("");
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (e2) {}
      ta.remove(); return ok;
    }
  }

  function initAdmin() {
    $("adminForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var d = {
        pupil: $("adPupil").value.trim(),
        cls: $("adClass").value,
        balance: parseAmount($("adBalance").value),
        father: $("adFather").value.trim(),
        mother: $("adMother").value.trim(),
        term: $("adTerm").value.trim() || DEFAULT_TERM,
        lang: $("adLang").value,
        wa: digits($("adWa").value) || SCHOOL.wa
      };
      var errs = [];
      if (!d.pupil) errs.push(t("errPupil"));
      if (d.balance == null) errs.push(t("errBalance"));
      if (d.wa.length < 9) errs.push(t("errWa"));
      showErrors($("adminErrors"), errs);
      if (errs.length) return;
      var link = buildLink(d);
      var msg = adminMessage(d, link, $("adMsgLang").value);
      $("outLink").value = link;
      $("outMsg").value = msg;
      $("btnPreview").href = link;
      $("btnOpenWa").href = "https://wa.me/?text=" + encodeURIComponent(msg);
      $("adminResult").classList.remove("hidden");
      $("copyStatus").textContent = "";
      var list = getRecent().filter(function (it) { return it.link !== link; });
      var p = kigaliParts();
      list.unshift({ pupil: d.pupil, cls: d.cls, balance: d.balance, link: link, msg: msg, created: p.day + "/" + p.month + "/" + p.year + " " + p.hour + ":" + p.minute });
      setRecent(list); renderRecent();
      $("adminResult").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("adBalance").addEventListener("blur", function () { var n = parseAmount(this.value); if (n != null) this.value = fmtAmount(n).replace(" RWF", ""); });
    $("adMsgLang").addEventListener("change", function () {
      // regenerate message in the new language if a link exists
      if (!$("adminResult").classList.contains("hidden")) $("adminForm").requestSubmit();
    });
    $("btnCopyLink").addEventListener("click", async function () { if (await copyText($("outLink").value)) { $("copyStatus").textContent = t("copied"); toast(t("copied")); } });
    $("btnCopyMsg").addEventListener("click", async function () { if (await copyText($("outMsg").value)) { $("copyStatus").textContent = t("copied"); toast(t("copied")); } });
    $("recentList").addEventListener("click", async function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var list = getRecent();
      if (b.hasAttribute("data-copy")) { if (await copyText(list[+b.getAttribute("data-copy")].link)) toast(t("copied")); }
      if (b.hasAttribute("data-del")) { list.splice(+b.getAttribute("data-del"), 1); setRecent(list); renderRecent(); }
    });
    $("btnClearRecent").addEventListener("click", function () { setRecent([]); renderRecent(); });
    renderRecent();
  }

  /* ---------- boot ---------- */
  var urlLang = (params.get("lang") || "").toLowerCase();
  if (urlLang === "rw" || urlLang === "kin" || urlLang === "rw-rw") lang = "rw";
  else if (urlLang === "en") lang = "en";
  else { try { var saved = localStorage.getItem("gea_fc_lang"); if (saved === "rw" && isAdmin) lang = "rw"; } catch (e) {} }

  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
  });

  if (isAdmin) {
    $("adminView").classList.remove("hidden");
    $("parentView").classList.add("hidden");
    initAdmin();
  } else {
    initParent();
  }
  applyLang();
  if (!isAdmin) { setupCanvas(false); window.addEventListener("load", function () { setupCanvas(true); }); }

  // expose for testing
  window.__geaFC = { buildReceiptPNG: buildReceiptPNG, getSigned: function () { return signed; } };
})();
