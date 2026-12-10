/* זאגלעמביער צייטונג — אפליקציית התרגום (עברית / English / Polski) */
(() => {
  const app = document.getElementById('app');

  /* ---------- UI strings per language ---------- */
  const L10N = {
    he: {
      dir: 'rtl',
      subtitle: 'פרויקט תרגום העיתון · בנדין, פולין · 1929–1937',
      wipStamp: 'התרגום בעבודה',
      missingIssue: 'חסר בארכיון',
      wipText: (n, t) => `גיליונות נוספים מתפרסמים בהדרגה · עד כה ${n} מתוך ${t}`,
      lastUpdated: d => `עדכון אחרון: ${d}`,
      navIssues: 'גיליונות', navAbout: 'על הפרויקט',
      loading: 'טוען…', loadingIssue: 'טוען גיליון…',
      homeTitle: 'ארכיון מתורגם של ה„זאַגלעמביער צײַטונג"',
      homeIntro: 'עיתון יהודי בשפת יידיש שיצא לאור בעיר בנדין שבאזור זגלמביה, פולין, בשנים 1929–1937. כאן מתפרסמים תרגומים של כתבות מן העיתון, לצד קישור לצילום המקורי בארכיון הספרייה הלאומית.<br>התרגום מתבצע באמצעות AI וייתכנו טעויות',
      facts: (n, p) => `${n} גיליונות · ${p} עמודים · המקור: אוסף העיתונות, הספרייה הלאומית`,
      gapNote: 'פער בארכיון: יוני 1933 – דצמבר 1933 (אין גיליונות דיגיטליים)',
      months: ['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'],
      fmtDate: (d, m, y) => `${d} ב${m} ${y}`,
      inMonth: d => `${d} בחודש`,
      allIssues: 'כל הגיליונות', crumbSep: '←',
      issueNo: n => `מס׳ ${n}`, notProcessed: 'טרם עובד', translatedPct: p => `תורגם ${p}%`,
      issueTitle: (date, num) => `גיליון ${date}` + (num ? ` · מספר ${num}` : ''),
      origIssue: 'הגיליון המקורי בספרייה הלאומית ↗', fullPdf: 'PDF של הגיליון המלא ↗',
      pageWord: 'עמוד', pagePdf: 'PDF של העמוד ↗',
      origArticle: 'לכתבה המקורית בספרייה הלאומית ↗',
      untranslated: '(טרם תורגם)',
      noTextLang: 'תוכן זה טרם תורגם לשפה הנוכחית. בינתיים אפשר לעיין במקור.',
      issueNotWorked: 'גיליון זה טרם עובד. רשימת הכתבות והתרגומים יתווספו בהמשך — בינתיים אפשר לעיין במקור דרך הקישורים למעלה.',
      notFound: 'גיליון לא נמצא.', loadError: 'שגיאה בטעינה: ',
      statuses: { todo: 'טרם תורגם', draft: 'טיוטה', translated: 'תורגם', reviewed: 'נבדק' },
      transTypes: { full: 'תרגום מלא', summary: 'תקציר', partial: 'תרגום חלקי' },
      ocrOk: 'OCR תקין', ocrIssues: n => `OCR: ${n} שיבושים`, ocrUnreadable: 'OCR לא קריא',
      srcNote: { he: 'הטקסט במקורו בעברית', pl: 'הטקסט במקורו בפולנית' },
      scanAlt: 'צילום הכתבה המקורית',
      origYiddish: 'מקור ביידיש',
      shareItem: 'העתקת קישור לכתבה', linkCopied: 'הקישור הועתק ✓',
      editYi: 'עריכת טקסט ביידיש', editYiTitle: 'עריכת מקור היידיש',
      yiTitleLabel: 'כותרת ביידיש (כפי שנסרק)', yiTextLabel: 'טקסט ביידיש (כפי שנסרק)',
      currentTransLabel: 'התרגום הנוכחי', mSave: 'שמירה', mCancel: 'ביטול',
      mSaving: 'שומר…', mSaved: 'נשמר ✓ · ממתין לתרגום', mSaveErr: 'שגיאה',
      suggestSent: 'ההצעה נשלחה לבדיקה ✓',
      prevIssue: 'הקודם', nextIssue: 'הבא', issuePager: 'מעבר בין גיליונות',
      navSearch: 'חיפוש', searchPlaceholder: 'חיפוש בכל התרגומים…',
      toTop: 'חזרה לראש העמוד',
      yearsNav: 'ניווט לפי שנים', yearTranslated: n => `${n} מתורגמים`, yearTitle: (y, n) => `${y}: ${n} גיליונות מתורגמים`,
      navKeywords: 'מילות מפתח', keywordsTitle: 'מילות מפתח',
      keywordsIntro: 'מקומות, אישים ונושאים שחוזרים בעיתון. לחיצה על מילה פותחת חיפוש שלה בכל הכתבות המתורגמות; המספר הוא מספר הכתבות שבהן היא מופיעה.',
      navNames: 'אינדקס שמות', namesTitle: 'אינדקס שמות',
      namesIntro: 'שמות האנשים הנזכרים בכתבות המתורגמות, לפי שם משפחה. לחיצה על שם משפחה פותחת את השמות הפרטיים, ולחיצה על שם פותחת את רשימת הכתבות שבהן הוא נזכר. האינדקס גדל עם הוספת גיליונות; אותו שם עשוי להופיע בכמה איותים.',
      namesFilter: 'חיפוש לפי שם משפחה ושם פרטי…', namesNoGiven: '(ללא שם פרטי)',
      namesMentions: n => n === 1 ? 'כתבה אחת' : `${n} כתבות`, namesVariants: 'איותים נוספים:',
      namesNone: 'לא נמצאו שמות.', namesLoading: 'טוען את אינדקס השמות…', namesLoadingMore: 'עוד כמה שניות…', namesEmpty: 'אינדקס השמות עדיין לא נבנה.',
      namesSummary: (s, p) => `${s} שמות משפחה · ${p} שמות`,
      searchTitle: 'חיפוש', searchPrompt: 'הקלד/י מילה או שם כדי לחפש בכל הכתבות המתורגמות.',
      searchNoResults: 'לא נמצאו תוצאות עבור', searchResults: n => `${n} תוצאות`,
      searchIn: 'בגיליון', searchLoading: 'סורק את הארכיון…',
      aboutHtml: `<h1>על הפרויקט</h1>
        <p>ה„זאַגלעמביער צײַטונג" (עיתון זגלמביה) היה שבועון יהודי בשפת יידיש שיצא לאור בבנדין, פולין, בין השנים 1929–1937. הארכיון הדיגיטלי שלו — 439 גיליונות ו־3,426 עמודים — שמור באוסף העיתונות של הספרייה הלאומית.</p>
        <p>מטרת הפרויקט: להנגיש את תוכן העיתון למי שאינם קוראים יידיש, כתבה אחר כתבה, בעברית, באנגלית ובפולנית. לצד כל תרגום מופיע קישור לצילום הסרוק המקורי, כדי שאפשר יהיה תמיד לחזור למקור.</p>
        <p>התרגום נעשה באופן הדרגתי, וגיליונות חדשים עולים לאתר בהדרגה. בהדרגה נשפר גם את איכות ה־OCR.</p>
        <p>את הפרויקט עושה אילנה אורן תמיר, שאביה היה צאצא למשפחת גוטמן בבנדין. הפרויקט נולד בעקבות ביקור בבנדין וקבלת השראה מפרויקט ההנצחה של הקהילה היהודית בבנדין המרשים מאד של אדם שידלובסקי מ<a href="https://www.facebook.com/BedzinJerusalemOfZaglembie" target="_blank" rel="noopener">עמותת רות׳קה לסקר</a> (Fundacja Rutki Laskier).</p>
        <p>ליצירת קשר: <a href="mailto:ilanatamir@gmail.com">ilanatamir@gmail.com</a></p>`,
      footerProject: 'העיתון הוא חלק מהפרויקט <a href="%URL%">„זכרון הקהילה היהודית של זאגלמביה”</a>: רשימות, מסמכים וספרי יזכור מכל עיירות האזור.',
      footer: 'המקור הסרוק: <a href="https://www.nli.org.il/he/newspapers/zaglembiercajtung" target="_blank" rel="noopener">אוסף העיתונות, הספרייה הלאומית</a>'
    },
    en: {
      dir: 'ltr',
      subtitle: 'Newspaper translation project · Będzin, Poland · 1929–1937',
      wipStamp: 'Work in progress',
      missingIssue: 'Missing from the archive',
      wipText: (n, t) => `more issues are published gradually · ${n} of ${t} so far`,
      lastUpdated: d => `Last updated: ${d}`,
      navIssues: 'Issues', navAbout: 'About',
      loading: 'Loading…', loadingIssue: 'Loading issue…',
      homeTitle: 'A Translated Archive of the "Zaglembier Tsaytung"',
      homeIntro: 'A Jewish weekly in Yiddish published in Będzin, in the Zagłębie region of Poland, 1929–1937. This site publishes translations of its articles, each linked to the original scan in the National Library of Israel archive.<br>Translations are produced with AI and may contain errors',
      facts: (n, p) => `${n} issues · ${p} pages · Source: JPress, National Library of Israel`,
      gapNote: 'Archive gap: June–December 1933 (no digitized issues)',
      months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
      fmtDate: (d, m, y) => `${m} ${d}, ${y}`,
      inMonth: d => `${d}`,
      allIssues: 'All issues', crumbSep: '→',
      issueNo: n => `No. ${n}`, notProcessed: 'not processed', translatedPct: p => `${p}% translated`,
      issueTitle: (date, num) => `Issue of ${date}` + (num ? ` · No. ${num}` : ''),
      origIssue: 'Original issue at the National Library ↗', fullPdf: 'Full issue PDF ↗',
      pageWord: 'Page', pagePdf: 'Page PDF ↗',
      origArticle: 'Original article at the National Library ↗',
      untranslated: '(not yet translated)',
      noTextLang: 'This item has not been translated into the current language yet. You can view the original meanwhile.',
      issueNotWorked: 'This issue has not been processed yet. Article lists and translations will be added — meanwhile you can browse the original via the links above.',
      notFound: 'Issue not found.', loadError: 'Loading error: ',
      statuses: { todo: 'not translated', draft: 'draft', translated: 'translated', reviewed: 'reviewed' },
      transTypes: { full: 'full translation', summary: 'summary', partial: 'partial' },
      ocrOk: 'OCR clean', ocrIssues: n => `OCR: ${n} issues`, ocrUnreadable: 'OCR unreadable',
      srcNote: { he: 'Original text in Hebrew', pl: 'Original text in Polish' },
      scanAlt: 'Scan of the original article',
      origYiddish: 'Original (Yiddish)',
      shareItem: 'Copy link to item', linkCopied: 'Link copied ✓',
      editYi: 'Edit Yiddish text', editYiTitle: 'Edit the Yiddish source',
      yiTitleLabel: 'Yiddish title (as scanned)', yiTextLabel: 'Yiddish text (as scanned)',
      currentTransLabel: 'Current translation', mSave: 'Save', mCancel: 'Cancel',
      mSaving: 'Saving…', mSaved: 'Saved ✓ · awaiting translation', mSaveErr: 'Error',
      suggestSent: 'Suggestion submitted for review ✓',
      prevIssue: 'Previous', nextIssue: 'Next', issuePager: 'Issue navigation',
      navSearch: 'Search', searchPlaceholder: 'Search all translations…',
      toTop: 'Back to top',
      yearsNav: 'Jump to a year', yearTranslated: n => `${n} translated`, yearTitle: (y, n) => `${y}: ${n} translated issues`,
      navKeywords: 'Keywords', keywordsTitle: 'Keywords',
      keywordsIntro: 'Places, people and topics that recur in the paper. Click a word to search for it in all the translated articles; the number is how many articles it appears in.',
      navNames: 'Name index', namesTitle: 'Index of names',
      namesIntro: 'The people named in the translated articles, by surname. Click a surname to see the given names, and a name to see the articles that mention it. The index grows as issues are added; the same name may appear in several spellings.',
      namesFilter: 'Search by surname and given name…', namesNoGiven: '(no given name)',
      namesMentions: n => n === 1 ? '1 article' : `${n} articles`, namesVariants: 'Other spellings:',
      namesNone: 'No names found.', namesLoading: 'Loading the name index…', namesLoadingMore: 'Just a few more seconds…', namesEmpty: 'The name index has not been built yet.',
      namesSummary: (s, p) => `${s} surnames · ${p} names`,
      searchTitle: 'Search', searchPrompt: 'Type a word or name to search all translated articles.',
      searchNoResults: 'No results for', searchResults: n => `${n} results`,
      searchIn: 'in the issue of', searchLoading: 'Scanning the archive…',
      aboutHtml: `<h1>About the project</h1>
        <p>The "Zaglembier Tsaytung" (Zagłębie Newspaper) was a Jewish weekly in Yiddish published in Będzin, Poland, from 1929 to 1937. Its digital archive — 439 issues, 3,426 pages — is held in the National Library of Israel's press collection.</p>
        <p>The project's goal: to make the newspaper accessible to readers of Hebrew, English and Polish, article by article. Each translation links to the original scan, so the source is always one click away.</p>
        <p>The translation is being done gradually, and new issues are added to the site gradually. Over time we will also gradually improve the quality of the OCR.</p>
        <p>The project is the work of Ilana Oren Tamir, whose father was a descendant of the Gutman family of Będzin. It grew out of a visit to Będzin and was inspired by the very impressive project commemorating Będzin's Jewish community, led by Adam Szydłowski of the <a href="https://www.facebook.com/BedzinJerusalemOfZaglembie" target="_blank" rel="noopener">Rutka Laskier Foundation</a> (Fundacja Rutki Laskier).</p>
        <p>Contact: <a href="mailto:ilanatamir@gmail.com">ilanatamir@gmail.com</a></p>`,
      footerProject: 'The newspaper is part of <a href="%URL%">“Memory of the Jewish Community of Zagłębie”</a>: lists, documents and yizkor books from all the towns of the region.',
      footer: 'Original scans: <a href="https://www.nli.org.il/he/newspapers/zaglembiercajtung" target="_blank" rel="noopener">JPress, National Library of Israel</a>'
    },
    pl: {
      dir: 'ltr',
      subtitle: 'Projekt tłumaczenia gazety · Będzin, Polska · 1929–1937',
      wipStamp: 'Praca w toku',
      missingIssue: 'Brak w archiwum',
      wipText: (n, t) => `kolejne numery publikujemy stopniowo · dotąd ${n} z ${t}`,
      lastUpdated: d => `Ostatnia aktualizacja: ${d}`,
      navIssues: 'Numery', navAbout: 'O projekcie',
      loading: 'Ładowanie…', loadingIssue: 'Ładowanie numeru…',
      homeTitle: 'Przetłumaczone archiwum „Zaglembier Cajtung"',
      homeIntro: 'Żydowski tygodnik w języku jidysz, wydawany w Będzinie w Zagłębiu Dąbrowskim w latach 1929–1937. Publikujemy tu tłumaczenia artykułów gazety wraz z odnośnikami do oryginalnych skanów w archiwum Biblioteki Narodowej Izraela.<br>Tłumaczenia są wykonywane przy użyciu AI i mogą zawierać błędy',
      facts: (n, p) => `${n} numerów · ${p} stron · Źródło: JPress, Biblioteka Narodowa Izraela`,
      gapNote: 'Luka w archiwum: czerwiec–grudzień 1933 (brak zdigitalizowanych numerów)',
      months: ['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'],
      fmtDate: (d, m, y) => `${d} ${m} ${y}`,
      inMonth: d => `${d}`,
      allIssues: 'Wszystkie numery', crumbSep: '→',
      issueNo: n => `nr ${n}`, notProcessed: 'nieopracowany', translatedPct: p => `przetłumaczono ${p}%`,
      issueTitle: (date, num) => `Numer z ${date}` + (num ? ` · nr ${num}` : ''),
      origIssue: 'Oryginalny numer w Bibliotece Narodowej ↗', fullPdf: 'PDF całego numeru ↗',
      pageWord: 'Strona', pagePdf: 'PDF strony ↗',
      origArticle: 'Oryginalny artykuł w Bibliotece Narodowej ↗',
      untranslated: '(jeszcze nie przetłumaczono)',
      noTextLang: 'Ten materiał nie został jeszcze przetłumaczony na wybrany język. Tymczasem można obejrzeć oryginał.',
      issueNotWorked: 'Ten numer nie został jeszcze opracowany. Spis artykułów i tłumaczenia zostaną dodane — tymczasem można przeglądać oryginał przez powyższe odnośniki.',
      notFound: 'Nie znaleziono numeru.', loadError: 'Błąd ładowania: ',
      statuses: { todo: 'nieprzetłumaczone', draft: 'szkic', translated: 'przetłumaczone', reviewed: 'zweryfikowane' },
      transTypes: { full: 'pełne tłumaczenie', summary: 'streszczenie', partial: 'tłumaczenie częściowe' },
      ocrOk: 'OCR czysty', ocrIssues: n => `OCR: ${n} usterek`, ocrUnreadable: 'OCR nieczytelny',
      srcNote: { he: 'Tekst oryginalnie po hebrajsku', pl: 'Tekst oryginalnie po polsku' },
      scanAlt: 'Skan oryginalnego artykułu',
      origYiddish: 'Oryginał (jidysz)',
      shareItem: 'Kopiuj link', linkCopied: 'Skopiowano ✓',
      editYi: 'Edytuj tekst jidysz', editYiTitle: 'Edytuj źródło jidysz',
      yiTitleLabel: 'Tytuł w jidysz (ze skanu)', yiTextLabel: 'Tekst w jidysz (ze skanu)',
      currentTransLabel: 'Aktualne tłumaczenie', mSave: 'Zapisz', mCancel: 'Anuluj',
      mSaving: 'Zapisywanie…', mSaved: 'Zapisano ✓', mSaveErr: 'Błąd',
      suggestSent: 'Propozycja wysłana do weryfikacji ✓',
      prevIssue: 'Poprzedni', nextIssue: 'Następny', issuePager: 'Nawigacja między numerami',
      navSearch: 'Szukaj', searchPlaceholder: 'Przeszukaj wszystkie tłumaczenia…',
      toTop: 'Do góry strony',
      yearsNav: 'Przejdź do roku', yearTranslated: n => `${n} przetłum.`, yearTitle: (y, n) => `${y}: przetłumaczone numery — ${n}`,
      navKeywords: 'Słowa kluczowe', keywordsTitle: 'Słowa kluczowe',
      keywordsIntro: 'Miejsca, postaci i tematy powracające w gazecie. Kliknij słowo, aby wyszukać je we wszystkich przetłumaczonych artykułach; liczba oznacza, w ilu artykułach występuje.',
      navNames: 'Indeks nazwisk', namesTitle: 'Indeks nazwisk',
      namesIntro: 'Osoby wymienione w przetłumaczonych artykułach, według nazwisk. Kliknij nazwisko, aby zobaczyć imiona, a imię — aby zobaczyć artykuły, w których występuje. Indeks rośnie wraz z dodawaniem numerów; to samo nazwisko może występować w kilku pisowniach.',
      namesFilter: 'Szukaj według nazwiska i imienia…', namesNoGiven: '(bez imienia)',
      namesMentions: n => n === 1 ? '1 artykuł' : `${n} art.`, namesVariants: 'Inne pisownie:',
      namesNone: 'Nie znaleziono nazwisk.', namesLoading: 'Wczytywanie indeksu nazwisk…', namesLoadingMore: 'Jeszcze kilka sekund…', namesEmpty: 'Indeks nazwisk nie został jeszcze utworzony.',
      namesSummary: (s, p) => `${s} nazwisk · ${p} osób`,
      searchTitle: 'Szukaj', searchPrompt: 'Wpisz słowo lub nazwisko, aby przeszukać wszystkie przetłumaczone artykuły.',
      searchNoResults: 'Brak wyników dla', searchResults: n => `${n} wyników`,
      searchIn: 'w numerze z', searchLoading: 'Przeszukiwanie archiwum…',
      aboutHtml: `<h1>O projekcie</h1>
        <p>„Zaglembier Cajtung" (Gazeta Zagłębiowska) był żydowskim tygodnikiem w języku jidysz, wydawanym w Będzinie w latach 1929–1937. Jego cyfrowe archiwum — 439 numerów, 3426 stron — znajduje się w kolekcji prasy Biblioteki Narodowej Izraela.</p>
        <p>Cel projektu: udostępnić treść gazety czytelnikom hebrajskiego, angielskiego i polskiego, artykuł po artykule. Każde tłumaczenie zawiera odnośnik do oryginalnego skanu.</p>
        <p>Tłumaczenie powstaje stopniowo, a nowe numery są stopniowo dodawane do serwisu. Stopniowo będziemy też poprawiać jakość OCR.</p>
        <p>Projekt prowadzi Ilana Oren Tamir, której ojciec był potomkiem rodziny Gutmanów z Będzina. Pomysł narodził się po wizycie w Będzinie, z inspiracji bardzo imponującym projektem upamiętniania będzińskiej społeczności żydowskiej, prowadzonym przez Adama Szydłowskiego z <a href="https://www.facebook.com/BedzinJerusalemOfZaglembie" target="_blank" rel="noopener">Fundacji Rutki Laskier</a>.</p>
        <p>Kontakt: <a href="mailto:ilanatamir@gmail.com">ilanatamir@gmail.com</a></p>`,
      footerProject: 'Gazeta jest częścią projektu <a href="%URL%">„Pamięć społeczności żydowskiej Zagłębia”</a>: wykazy, dokumenty i księgi pamięci ze wszystkich miast regionu.',
      footer: 'Oryginalne skany: <a href="https://www.nli.org.il/he/newspapers/zaglembiercajtung" target="_blank" rel="noopener">JPress, Biblioteka Narodowa Izraela</a>'
    }
  };

  const LANG_FIELD = { he: 'He', en: 'En', pl: 'Pl' };
  const LANGS = ['he', 'en', 'pl'];

  let lang = localStorage.getItem('zc_lang') || 'he';
  if (!L10N[lang]) lang = 'he';

  let DB = null;
  const contentCache = {};
  let currentIssueDate = null;   // set while viewing an issue, for per-item URL sync
  let lastShownIssue = null;     // last issue rendered — a different one opens at the top

  // in-page Yiddish editing (a popup to propose corrections while reading).
  // shown only on localhost; saves go to the local editing-console server on 8756.
  const IS_LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  // editing aids (OCR counters, "reviewed" marks, the Yiddish edit button) are shown only
  // when working locally; the public site hides them (see html:not(.is-local) in style.css)
  document.documentElement.classList.toggle('is-local', IS_LOCAL);
  const SAVE_API = 'http://localhost:8756/api/save';
  // volunteer mode (?suggest=1): the popup SUBMITS A SUGGESTION instead of writing
  // the official content — it lands in data/contributions/pending for review.
  const SUGGEST_MODE = new URLSearchParams(location.search).has('suggest');
  const SUGGEST_API = 'http://localhost:8756/api/suggest';

  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // editorial insertions — anything in [square brackets] ([?], [—], reconstructed
  // words, topic tags) — are rendered in a distinct sans font so the reader can
  // tell an editor's note apart from the translated original text.
  const annotate = s => esc(s).replace(/\[[^\]\n]*\]/g, m => `<span class="ed-note">${m}</span>`);
  const T = () => L10N[lang];

  const articleUrl = (oid, sectionId) => `https://www.nli.org.il/he/newspapers/?a=d&d=${oid}.${sectionId}`;
  const pagePdfUrl = (oid, pageNum) => `https://www.nli.org.il/he/newspapers/?a=is&oid=${oid}.1.${pageNum}&type=staticpdf`;

  const fmtDate = d => {
    const [y, m, day] = d.split('-');
    return T().fmtDate(+day, T().months[+m - 1], y);
  };

  function itemField(it, base) {
    return it[base + LANG_FIELD[lang]] ?? null;
  }

  /* ---------- chrome (header/footer/lang switch) ---------- */
  // heights of the sticky bars, published as CSS variables (used for offsets and scroll margins)
  const stickyObs = typeof ResizeObserver === 'function' ? new ResizeObserver(es => {
    for (const e of es) document.documentElement.style.setProperty(e.target.dataset.hVar, Math.ceil(e.target.getBoundingClientRect().height) + 'px');
  }) : null;
  function stickyWatch(el, cssVar) {
    if (!el) return;
    el.dataset.hVar = cssVar;
    document.documentElement.style.setProperty(cssVar, Math.ceil(el.getBoundingClientRect().height) + 'px');
    if (stickyObs) stickyObs.observe(el);
  }
  stickyWatch(document.getElementById('nav-bar'), '--nav-h');
  (function () {
    const btn = document.getElementById('to-top');
    if (!btn) return;
    let tick = false;
    const upd = () => { tick = false; btn.hidden = window.scrollY < 700; };
    window.addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: window.scrollY > innerHeight * 4 ? 'auto' : 'smooth' }));
  })();

  // ---------- the Zagłębie project's header (mirrors SITE / TOWNS / REGION in zaglebie-records nav.js; keep in step) ----------
  const ZG = {
    url: 'https://zaglebie-records.pages.dev/',
    he: { site: 'זכרון הקהילה היהודית של זאגלמביה, פולין', home: 'כל זאגלמביה', about: 'אודות', paper: 'זאגלעמביער צייטונג' },
    en: { site: 'Memory of the Jewish Community of Zagłębie, Poland', home: 'All of Zagłębie', about: 'About', paper: 'Zaglembier Tsaytung' },
    pl: { site: 'Pamięć społeczności żydowskiej Zagłębia, Polska', home: 'Całe Zagłębie', about: 'O projekcie', paper: 'Zaglembier Cajtung' },
    towns: [
      { id: 'sosnowiec', he: 'סוסנוביץ', en: 'Sosnowiec', pl: 'Sosnowiec' },
      { id: 'bedzin', he: 'בנדין', en: 'Będzin', pl: 'Będzin' },
      { id: 'zawiercie', he: 'זאווירצ׳ה', en: 'Zawiercie', pl: 'Zawiercie' },
      { id: 'slawkow', he: 'סלבקוב', en: 'Sławków', pl: 'Sławków' },
    ],
  };
  const zgUrl = path => ZG.url + path + (lang === 'en' ? '' : '?lang=' + lang);
  function applyZagHeader() {
    const z = ZG[lang] || ZG.en;
    const brand = document.getElementById('zg-brand');
    if (brand) { brand.href = zgUrl(''); brand.textContent = z.site; }
    const tabs = document.getElementById('zg-sections-in');
    if (tabs) {
      document.getElementById('zg-sections').setAttribute('aria-label', z.site);
      // the paper is a region-wide collection, so "All of Zagłębie" is the current tab (as on the Zagłębie site)
      tabs.innerHTML = `<a class="up" href="${zgUrl('')}" aria-current="page">${esc(z.home)}</a>` +
        ZG.towns.map(t => `<a class="town" href="${zgUrl(t.id + '/')}">${esc(t[lang] || t.en)}</a>`).join('') +
        `<a class="about-tab" href="${zgUrl('about/')}">${esc(z.about)}</a>`;
    }
    setCrumbs();
  }
  // breadcrumbs: All of Zagłębie › Zaglembier Tsaytung › (the view: an issue, search, names…)
  let crumbLeaf = '';
  function setCrumbs(leaf) {
    if (leaf !== undefined) crumbLeaf = leaf;
    const el = document.getElementById('zg-crumbs');
    if (!el) return;
    const z = ZG[lang] || ZG.en;
    el.innerHTML = `<div class="zg-crumbs-in"><a href="${zgUrl('')}">${esc(z.home)}</a><span>›</span>` +
      (crumbLeaf ? `<a href="#/${lang}/">${esc(z.paper)}</a><span>›</span><span>${esc(crumbLeaf)}</span>` : `<span>${esc(z.paper)}</span>`) + '</div>';
  }

  function applyChrome() {
    document.documentElement.lang = lang;
    document.documentElement.dir = T().dir;
    document.getElementById('brand-sub').textContent = T().subtitle;
    const setNav = (id, txt, href) => {
      const e = document.getElementById(id);
      if (!e) return;
      e.textContent = txt;
      e.setAttribute('href', href);
    };
    setNav('nav-issues', T().navIssues, `#/${lang}/`);
    setNav('nav-about', T().navAbout, `#/${lang}/about`);
    setNav('nav-search', T().navSearch, `#/${lang}/search`);
    setNav('nav-names', T().navNames, `#/${lang}/names`);
    setNav('nav-keywords', T().navKeywords, `#/${lang}/keywords`);
    const brand = document.querySelector('a.brand');
    if (brand) brand.setAttribute('href', `#/${lang}/`);
    document.getElementById('site-footer-text').innerHTML = T().footer;
    // the wider project this paper belongs to (Zagłębie site: ?lang=he|pl, no parameter for English)
    const projUrl = 'https://zaglebie-records.pages.dev/' + (lang === 'en' ? '' : '?lang=' + lang);
    applyZagHeader();
    const fp = document.getElementById('site-footer-project');
    if (fp) fp.innerHTML = T().footerProject.replace('%URL%', projUrl);
    const top = document.getElementById('to-top');
    if (top) { top.title = T().toTop; top.setAttribute('aria-label', T().toTop); }
    document.querySelectorAll('.zg-langs button').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    applyEdition();
  }

  // "work in progress" line under the nameplate: how many issues are up so far + last update
  function applyEdition() {
    const stamp = document.getElementById('ed-stamp');
    if (!stamp) return;
    stamp.textContent = T().wipStamp;
    if (!DB) { loadDB().then(applyEdition).catch(() => {}); return; }
    const np = DB.newspaper || {};
    const n = np.issuesWithContent ?? DB.issues.filter(it => it.hasContent).length;
    document.getElementById('ed-text').textContent = T().wipText(n, np.issueCount);
    const upd = document.getElementById('ed-updated');
    if (np.lastUpdated) {
      upd.textContent = T().lastUpdated(fmtDate(np.lastUpdated));
      upd.setAttribute('datetime', np.lastUpdated);
    } else upd.textContent = '';
  }

  // the part of the current route after the language segment (e.g. "issue/1930-11-07/2.27")
  function restOfRoute() {
    const parts = (location.hash || '').replace(/^#\/?/, '').split('/');
    if (parts.length && LANGS.includes(parts[0])) parts.shift();
    return parts.filter(Boolean).join('/');
  }

  window.__zcSetLang = l => {
    if (!L10N[l]) return;
    lang = l;
    localStorage.setItem('zc_lang', l);
    applyChrome();
    const rest = restOfRoute();
    const newHash = '#/' + l + (rest ? '/' + rest : '/');
    if (location.hash !== newHash) location.hash = newHash;   // fires hashchange → route()
    else route();
  };

  /* ---------- data ---------- */
  async function loadDB() {
    if (DB) return DB;
    const r = await fetch('data/issues.json', {cache: 'no-cache'});
    DB = await r.json();
    return DB;
  }

  async function loadContent(date) {
    if (date in contentCache) return contentCache[date];
    try {
      const r = await fetch(`data/content/${date}.json`, {cache: 'no-cache'});
      contentCache[date] = r.ok ? await r.json() : null;
    } catch { contentCache[date] = null; }
    return contentCache[date];
  }

  // the search reads compact text files built by tools/build-site.js — one per language and year, rows of
  // [date, id, page, title, text] — instead of every full issue file of the archive at once (too much for a phone)
  const searchCache = {};
  function loadSearchYear(year) {
    const k = lang + '-' + year;
    if (!(k in searchCache))
      searchCache[k] = fetch(`data/search/${k}.json`, {cache: 'no-cache'}).then(r => r.ok ? r.json() : []).catch(() => []);
    return searchCache[k];
  }

  /* ---------- views ---------- */
  function homeView() {
    currentIssueDate = null;
    const np = DB.newspaper;
    const byYear = {};
    DB.issues.forEach(it => {
      if (it.skipped) return;                 // דלג על שבועות-דילוג (אין גיליון בפועל)
      const y = it.date.split('-')[0];
      (byYear[y] ??= []).push(it);
    });
    let html = `
      <div class="intro">
        <h1>${T().homeTitle}</h1>
        <p>${T().homeIntro}</p>
        <p class="facts">${T().facts(np.issueCount, np.pageCount)}</p>
        <p class="facts gap-note">${T().gapNote}</p>
      </div>`;
    // quick navigation by year, with the number of translated issues in each
    const years = Object.keys(byYear).sort();
    html += `<nav class="years-nav" aria-label="${esc(T().yearsNav)}">${years.map(y => {
      const n = byYear[y].filter(it => it.hasContent && !it.missing && (it.translationPct ?? 0) > 0).length;
      return `<a href="#/${lang}/" data-year="${y}" title="${esc(T().yearTitle(y, n))}"><span class="yn-year">${y}</span><span class="yn-count">${esc(T().yearTranslated(n))}</span></a>`;
    }).join('')}</nav>`;
    for (const y of years) {
      html += `<section class="year-block" data-year="${y}"><h2 class="year-head">${y}</h2><ul class="issue-list">`;
      for (const it of byYear[y]) {
        const has = it.hasContent;
        const pct = has ? (it.translationPct ?? 0) : 0;
        const barCls = !has ? 'none' : pct >= 100 ? 'full' : pct > 0 ? 'part' : 'none';
        // an issue missing from the library's archive: no gauge, just a label
        const pctText = it.missing ? T().missingIssue : has ? `${pct}%` : T().notProcessed;
        const title = it.missing ? T().missingIssue : has ? T().translatedPct(pct) : T().notProcessed;
        html += `<li class="issue-row${it.missing ? ' pending missing' : has ? '' : ' pending'}">
          <a href="#/${lang}/issue/${it.date}">
            <span class="ir-num">${T().issueNo(it.num)}</span>
            <span class="ir-date">${fmtDate(it.date)}</span>
            <span class="ir-prog" title="${esc(title)}">
              <span class="ir-bar"><span class="ir-fill ${barCls}" style="inline-size:${pct}%"></span></span>
              <span class="ir-pct">${esc(pctText)}</span>
            </span>
          </a>
        </li>`;
      }
      html += '</ul></section>';
    }
    app.innerHTML = html;
    const yn = app.querySelector('.years-nav');
    stickyWatch(yn, '--tools-h');
    yn.addEventListener('click', ev => {
      const a = ev.target.closest('a[data-year]');
      if (!a) return;
      ev.preventDefault();
      const sec = app.querySelector(`.year-block[data-year="${a.dataset.year}"]`);
      if (sec) sec.scrollIntoView({ behavior: Math.abs(sec.getBoundingClientRect().top) > innerHeight * 3 ? 'auto' : 'smooth', block: 'start' });
    });
  }

  function ocrChip(it) {
    if (it.ocrUnreadable) return `<span class="ocr-chip bad">${T().ocrUnreadable}</span>`;
    if (typeof it.ocrIssues !== 'number') return '';
    if (it.ocrIssues === 0) return `<span class="ocr-chip ok">${T().ocrOk}</span>`;
    const cls = it.ocrIssues <= 3 ? 'warn' : 'bad';
    return `<span class="ocr-chip ${cls}">${T().ocrIssues(it.ocrIssues)}</span>`;
  }

  function itemCard(it, oid, date) {
    const title = itemField(it, 'title');
    const text = itemField(it, 'text');
    const titleHtml = title
      ? `<span class="title-he">${annotate(title)}</span>`
      : `<span class="title-he untranslated">${T().untranslated}</span>`;
    const isDone = it.status === 'translated' || it.status === 'reviewed';
    const tt = it.translationType;
    const badge = (isDone && (tt === 'summary' || tt === 'partial'))
      ? `<span class="badge ${tt}" title="${esc(T().statuses[it.status] || '')}">${(T().transTypes && T().transTypes[tt]) || esc(tt)}</span>`
      : `<span class="badge ${esc(it.status)}">${T().statuses[it.status] || esc(it.status)}</span>`;
    const srcNote = (it.sourceLang && it.sourceLang !== 'yi' && T().srcNote[it.sourceLang])
      ? `<span class="src-chip">${T().srcNote[it.sourceLang]}</span>` : '';
    // the translator's working note (it.translationNote: where the text sits on the page,
    // doubtful readings…) stays in the data but is not displayed
    const inner = text
      ? `<div class="text-he">${annotate(text)}</div>`
      : `<p class="no-text">${T().noTextLang}</p>`;
    const yiTitle = it.titleYi, yiText = it.textYi;
    const origYi = (yiTitle || yiText)
      ? `<details class="orig-yi">
          <summary>${T().origYiddish}</summary>
          <div class="yi-body">${yiTitle ? `<div class="yi-title">${esc(yiTitle)}</div>` : ''}${yiText ? `<div class="yi-text">${esc(yiText)}</div>` : ''}</div>
        </details>`
      : '';
    return `<details class="item type-${esc(it.type)}" id="item-${esc(it.id)}" data-item-id="${esc(it.id)}">
      <summary><span class="item-top">${titleHtml}<span class="chips">${srcNote}${ocrChip(it)}${badge}</span></span></summary>
      <div class="item-body">
        ${inner}
        ${origYi}
        ${it.image ? `<img class="scan" src="${esc(it.image)}" alt="${T().scanAlt}">` : ''}
        <div class="item-links">
          <a class="item-share" href="#/${lang}/issue/${date}/${esc(it.id)}">🔗 ${T().shareItem}</a>
          <a href="${articleUrl(oid, it.id)}" target="_blank" rel="noopener">${T().origArticle}</a>
          ${IS_LOCAL ? `<button type="button" class="item-edit-yi" data-id="${esc(it.id)}">✎ ${T().editYi}</button>` : ''}
          <time class="item-date" datetime="${esc(date)}">${fmtDate(date)}</time>
        </div>
      </div>
    </details>`;
  }

  // floating prev/next buttons to move between issues in chronological order
  function issuePager(date) {
    const list = DB.issues.filter(it => !it.skipped);
    const i = list.findIndex(it => it.date === date);
    if (i < 0) return '';
    const rtl = T().dir === 'rtl';
    const btn = (it, cls, label, arrow) => it
      ? `<a class="ip-btn ${cls}" href="#/${lang}/issue/${it.date}" title="${esc(fmtDate(it.date))}">
          <span class="ip-arrow" aria-hidden="true">${arrow}</span>
          <span class="ip-text"><span class="ip-lab">${label}</span><span class="ip-num">${T().issueNo(it.num)}</span></span>
        </a>`
      : `<span class="ip-btn ${cls} ip-off" aria-hidden="true"></span>`;
    return `<nav class="issue-pager" aria-label="${esc(T().issuePager)}">
      ${btn(list[i - 1], 'ip-prev', T().prevIssue, rtl ? '→' : '←')}
      ${btn(list[i + 1], 'ip-next', T().nextIssue, rtl ? '←' : '→')}
    </nav>`;
  }

  async function issueView(date, itemId) {
    currentIssueDate = null;
    const meta = DB.issues.find(it => it.date === date);
    if (!meta) { app.innerHTML = `<p>${T().notFound}</p>`; return; }
    currentIssueDate = date;
    app.innerHTML = `<p class="loading">${T().loadingIssue}</p>`;
    const content = await loadContent(date);

    const head = `
      <div class="crumbs"><a href="#/${lang}/">${T().allIssues}</a> ${T().crumbSep} ${fmtDate(date)}</div>
      <div class="issue-head">
        <h1>${T().issueTitle(fmtDate(date), meta.num || content?.issueNumber)}</h1>
        <div class="links">
          <a href="${meta.nliUrl}" target="_blank" rel="noopener">${T().origIssue}</a>
          <a href="${meta.pdfUrl}" target="_blank" rel="noopener">${T().fullPdf}</a>
        </div>
      </div>`;
    const pager = issuePager(date);

    if (!content) {
      app.innerHTML = head + `<div class="notice">${T().issueNotWorked}</div>` + pager;
      if (date !== lastShownIssue) window.scrollTo(0, 0);
      lastShownIssue = date;
      return;
    }

    const byPage = {};
    content.items.forEach(it => (byPage[it.page] ??= []).push(it));
    // the issue-level summary (content.notes) stays in the data but is not displayed
    let body = '';
    for (const pg of Object.keys(byPage).sort((a, b) => a - b)) {
      body += `<section class="page-group">
        <h2><span>${T().pageWord} ${pg}</span>
        <span class="page-links"><a href="${pagePdfUrl(content.oid, pg)}" target="_blank" rel="noopener">${T().pagePdf}</a></span></h2>`;
      for (const it of byPage[pg]) body += itemCard(it, content.oid, date);
      body += '</section>';
    }
    app.innerHTML = head + body + pager;

    if (!itemId && date !== lastShownIssue) window.scrollTo(0, 0);
    lastShownIssue = date;

    // deep link to a specific item: open it and scroll it into view
    if (itemId) {
      const el = app.querySelector('[data-item-id="' + itemId + '"]');
      if (el) {
        el.open = true;
        requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
      }
    }
  }

  /* ---------- index of names: surname → given names → articles ---------- */
  let namesDB = null;
  async function loadNames() {
    if (namesDB) return namesDB;
    const r = await fetch('data/names.json', {cache: 'no-cache'});
    namesDB = r.ok ? await r.json() : { surnames: [] };
    return namesDB;
  }
  const foldLat = s => (s || '').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  // Hebrew-letter names are also compared by consonant skeleton, so that a Yiddish spelling finds the
  // Hebrew one and vice versa (גוטמאן = גוטמן, ברוקנער = ברוקנר): final letters → regular, no א/ע inside a word, ו/י runs → one
  const HE_FINALS = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
  const foldHe = s => (s || '').replace(/[\u0591-\u05C7]/g, '').replace(/\u05F2/g, 'יי').replace(/\u05F0/g, 'וו').replace(/\u05F1/g, 'וי')
    .replace(/[ךםןףץ]/g, c => HE_FINALS[c]).replace(/(?<=[\u05D0-\u05EA])[אע]/g, '').replace(/ו+/g, 'ו').replace(/י+/g, 'י');

  // name search works word by word, in any order ("Salomon Gutman" = "Gutman Salomon"), and lets close spellings
  // meet: every word becomes a sound key — 'l:' + Latin (sz=sh=s, cz=c, w=v, j=y=i, double letters single:
  // Guttmann = Gutman) or 'h:' + Hebrew consonants (ת=ט, ק=כ) — and keys a letter or two apart still match
  const LAT_SOUNDS = { sh: 's', ch: 'h', sz: 's', cz: 'c', rz: 'z', kh: 'h', ph: 'f', tz: 'c', ts: 'c', ck: 'k', x: 'ks', q: 'k', w: 'v', y: 'i', j: 'i' };
  const phonLat = s => foldLat(s).replace(/[^a-z]/g, '').replace(/tsch/g, 'c').replace(/szcz/g, 'sc').replace(/sch/g, 's')
    .replace(/[sc]h|sz|cz|rz|kh|ph|tz|ts|ck|x|q|w|y|j/g, m => LAT_SOUNDS[m]).replace(/(.)\1+/g, '$1');
  const wordKey = w => /[א-ת]/.test(w)
    ? 'h:' + foldHe(w).replace(/[^א-ת]/g, '').replace(/ת/g, 'ט').replace(/ק/g, 'כ')
    : 'l:' + phonLat(w);
  const nameKeys = s => (s || '').split(/[\s\-–־()\/,.;:"'״׳’]+/).filter(Boolean).map(wordKey).filter(k => k.length > 2);
  // given names spelled quite differently that are the same name (Polish / Yiddish / Hebrew forms)
  const NAME_GROUPS = [
    'Salomon Solomon Szlama Szlame Szlojme Szlomo Szloma Shlomo Schlomo Zalman Zalmen שלמה שלומה סלומון זלמן',
    'Abraham Abram Awram Avraham Abrum Abrom אברהם אברם אברום',
    'Icchak Icek Iciek Icze Iczek Izaak Isaak Isaac Yitzhak Itzhak Itshe Itshke יצחק איצק איציק איצה איטשע איטשקע',
    'Mosze Moszek Mosiek Mojzesz Moses Moshe Mojsze משה מושה מוישע מוישה',
    'Jakub Jakob Jakow Jankiel Jankel Jacob Yaakov Jaakow יעקב יענקל יאנקל',
    'Józef Josef Joseph Josek Josel Yosef יוסף יוסל',
    'Dawid David Dovid דוד',
    'Chaim Haim Hyman חיים',
    'Lejb Leib Lejbus Leibusz Lejbusz Leon Arie Arje Aryeh לייב ליב לייבוש אריה',
    'Herszel Hersz Hirsz Hirsch Hirszel Herschel Hersch Cwi Zwi Tzvi Zvi צבי הירש הירשל הערשל הערש',
    'Menachem Mendel Mendl מנחם מנדל',
    'Izrael Israel Srul Srol Yisrael ישראל סרול',
    'Sara Sura Sure Sarah שרה סורה',
    'Rywka Ryfka Rivka Rebeka Rebecca Rifka רבקה ריבקה',
    'Chana Hana Hanna Hannah Chane חנה',
    'Ruchla Rachel Rochla Rachela Ruchel Rochel רחל רוחלה',
    'Estera Ester Esther אסתר',
    'Naftali Naftula Naftule נפתלי',
    'Szmul Samuel Szmuel Shmuel Schmuel שמואל שמול',
    'Wolf Welwel Wulf Zew Zeew Zeev Volf זאב וולף וועלוול',
    'Benjamin Beniamin Binyamin Binem Bunem בנימין בונם',
    'Eliasz Elias Eliyahu Elijahu Elja Eliahu אליהו אליה',
    'Pinkus Pinchas Pinkas Pinches פנחס פינקוס',
    'Majer Meir Mayer Meyer Mejer מאיר מייער',
    'Aron Aaron Aharon אהרן אהרון',
    'Berek Ber Baer Dov Dow בער דב בערק',
    'Mordka Mordechaj Mordechai Mordche Motel Motek Mordko מרדכי מאטל מוטל',
    'Gerszon Gershon Gerson Gierszon גרשון',
    'Nuchim Nachum Nochem Nuchem נחום',
    'Szymon Simon Shimon שמעון',
    'Zelig Selig Zelik Zelek זליג זעליג',
    'Henoch Hanoch Chanoch Henech חנוך העניך',
    'Golda Gołda Golde גולדה',
    'Miriam Mirla Mirel Mirjam מרים מירל',
    'Fajwel Fajwisz Feivel Szraga פייוול שרגא',
    'Natan Nusen Nuta Nathan נתן נוטע',
    'Jehuda Juda Judka Yehuda Idel Judel יהודה אידל יודל',
    'Efraim Ephraim Froim אפרים פרוים',
  ].map(g => g.split(' '));
  const NAME_GROUP = new Map();
  NAME_GROUPS.forEach((g, gi) => g.forEach(w => { const k = wordKey(w); if (!NAME_GROUP.has(k)) NAME_GROUP.set(k, gi); }));
  function lev(a, b, max) {              // edit distance, given up as soon as it must exceed max
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let low = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (cur[j] < low) low = cur[j];
      }
      if (low > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  // how well one search word fits one name word: 3 the same (or the same name), 2 its start, 1 a close spelling
  function wordScore(q, k, minPrefix) {
    if (q[0] !== k[0]) return 0;                          // Latin is compared with Latin, Hebrew with Hebrew
    if (q === k) return 3;
    const g = NAME_GROUP.get(q);
    if (g !== undefined && g === NAME_GROUP.get(k)) return 3;
    const a = q.slice(2), b = k.slice(2);
    if (a.length >= minPrefix && b.startsWith(a)) return 2;
    const n = Math.min(a.length, b.length), t = n <= 3 ? 0 : n <= 7 ? 1 : 2;
    return t && Math.abs(a.length - b.length) <= t && lev(a, b, t) <= t ? 1 : 0;
  }
  const bestScore = (q, keys, minPrefix) => keys.reduce((m, k) => Math.max(m, wordScore(q, k, minPrefix)), 0);

  async function namesView(q) {
    currentIssueDate = null;
    app.innerHTML = `<h1>${T().namesTitle}</h1><div class="loading-box"><span class="spinner" aria-hidden="true"></span><p class="loading">${T().namesLoading}</p><p class="loading loading-more" hidden>${T().namesLoadingMore}</p></div>`;
    // the index file is large: if it is still on its way after a few seconds, say that it is nearly there
    const moreTimer = setTimeout(() => { const m = app.querySelector('.loading-more'); if (m) m.hidden = false; }, 3500);
    const db = await loadNames();
    clearTimeout(moreTimer);
    if (!db.surnames.length) { app.innerHTML = `<h1>${T().namesTitle}</h1><p class="search-hint">${T().namesEmpty}</p>`; return; }
    const he = lang === 'he';
    // primary script follows the interface language: Hebrew letters in Hebrew, Latin otherwise
    const prim = e => (he ? e.he || e.lat : e.lat || e.he) || '';
    const alt = e => (he ? (e.he ? e.lat : '') : (e.lat ? e.he : '')) || '';
    const coll = new Intl.Collator(he ? 'he' : lang === 'pl' ? 'pl' : 'en');
    // section letter: first letter of the name; outside the Polish interface Ł/Ś/Ż… fold into L/S/Z
    const letterOf = p => {
      let c = (p.match(/[\p{L}]/u) || ['#'])[0];
      if (/[\u05D0-\u05EA]/.test(c)) return c;
      c = c.toLocaleUpperCase(lang);
      return lang === 'pl' ? c : c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace('Ł', 'L');
    };
    const list = db.surnames.map((e, i) => { const p = prim(e); return { e, i, p, L: letterOf(p) }; })
      .sort((a, b) => coll.compare(a.L, b.L) || coll.compare(a.p, b.p));
    const nPeople = db.surnames.reduce((n, e) => n + e.people.length, 0);
    const letters = [];
    // search keys are folded once here, not on every keystroke
    list.forEach((x, k) => {
      if (letters[letters.length - 1] !== x.L) letters.push(x.L);
      x.k = k;
      x.hay = foldLat([x.e.he, x.e.lat, ...(x.e.vars || [])].join(' '));
      x.hayHe = /[א-ת]/.test(x.hay) ? foldHe(x.hay) : '';
      x.surK = nameKeys([x.e.he, x.e.lat, ...(x.e.vars || [])].join(' '));
      x.perK = x.e.people.map(p => nameKeys((p.he || '') + ' ' + (p.lat || '')));
    });
    const rowHtml = x => {
      const e = x.e, n = new Set(e.people.flatMap(p => p.refs.map(r => r[0] + '|' + r[1]))).size;
      return `<details class="nm-sur" data-i="${x.i}">
        <summary><span class="nm-name">${esc(x.p)}</span>${alt(e) ? ` <span class="nm-alt" dir="auto">${esc(alt(e))}</span>` : ''}<span class="nm-count">${n}</span></summary>
        <div class="nm-body"></div></details>`;
    };
    app.innerHTML = `<h1>${T().namesTitle}</h1>
      <p class="names-intro">${T().namesIntro}</p>
      <p class="names-summary">${T().namesSummary(db.surnames.length, nPeople)}</p>
      <div class="names-tools">
        <div class="search-box"><input id="names-q" type="search" value="${esc(q)}" placeholder="${esc(T().namesFilter)}" autocomplete="off"></div>
        <nav class="names-letters">${letters.map(L => `<a href="#nm-${esc(L)}" data-letter="${esc(L)}">${esc(L)}</a>`).join('')}</nav>
      </div>
      <p class="search-hint names-none" hidden>${T().namesNone}</p>
      <div class="names-index"></div>`;

    const root = app.querySelector('.names-index');
    // the index runs to thousands of surnames, too many to put on a phone's page at once: every letter gets an
    // empty section of about the right height, and its rows are built only when the section nears the screen
    let io = null;
    function renderIndex(entries) {
      if (io) io.disconnect();
      const groups = new Map();
      for (const x of entries) { if (!groups.has(x.L)) groups.set(x.L, []); groups.get(x.L).push(x); }
      let h = '';
      groups.forEach((xs, L) => {
        h += `<section class="names-letter" data-letter="${esc(L)}"><h2 class="names-letter-head" id="nm-${esc(L)}">${esc(L)}</h2><div class="nm-list" style="min-height:calc(${xs.length} * 2.35rem)"></div></section>`;
      });
      root.innerHTML = h;
      io = 'IntersectionObserver' in window
        ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) fillSection(en.target); }), { rootMargin: '1500px 0px' })
        : null;
      root.querySelectorAll('.names-letter').forEach(sec => {
        sec._rows = groups.get(sec.dataset.letter);
        if (io) io.observe(sec); else fillSection(sec);
      });
    }
    function fillSection(sec) {
      if (!sec || !sec._rows) return;
      const box = sec.querySelector('.nm-list');
      box.innerHTML = sec._rows.map(rowHtml).join('');
      box.style.minHeight = '';
      sec._rows = null;
      if (io) io.unobserve(sec);
    }
    const personLabel = p => (he ? p.he || p.lat : p.lat || p.he) || T().namesNoGiven;
    const personAlt = p => (he ? (p.he ? p.lat : '') : (p.lat ? p.he : '')) || '';
    function fillSurname(d) {
      const e = db.surnames[+d.dataset.i], box = d.querySelector('.nm-body');
      if (box.dataset.done) return; box.dataset.done = '1';
      let h = e.vars && e.vars.length ? `<p class="nm-vars">${T().namesVariants} <span dir="auto">${e.vars.map(esc).join(' · ')}</span></p>` : '';
      e.people.forEach((p, pi) => {
        const notes = he && p.notes ? ` <span class="nm-note">${esc(p.notes.join('; '))}</span>` : '';
        h += `<details class="nm-per" data-p="${pi}"${e.people.length === 1 ? ' open' : ''}>
          <summary><span class="nm-name">${esc(personLabel(p))}${p.q ? ' <span class="ed-note">[?]</span>' : ''}</span>${personAlt(p) ? ` <span class="nm-alt" dir="auto">${esc(personAlt(p))}</span>` : ''}${notes}<span class="nm-count">${T().namesMentions(p.refs.length)}</span></summary>
          <ul class="nm-refs"></ul></details>`;
      });
      box.innerHTML = h;
      box.querySelectorAll('.nm-per[open]').forEach(fillPerson);
    }
    async function fillPerson(d) {
      const ul = d.querySelector('.nm-refs');
      if (ul.dataset.done) return; ul.dataset.done = '1';
      const e = db.surnames[+d.closest('.nm-sur').dataset.i], p = e.people[+d.dataset.p];
      ul.innerHTML = p.refs.map(([date, id]) =>
        `<li><a href="#/${lang}/issue/${date}/${esc(id)}" data-date="${date}" data-id="${esc(id)}"><span class="nm-date">${fmtDate(date)}</span><span class="nm-title"></span></a></li>`).join('');
      // article titles come from the issue files, fetched only when a name is opened
      for (const a of ul.querySelectorAll('a')) {
        const content = await loadContent(a.dataset.date);
        const it = content && content.items.find(x => String(x.id) === a.dataset.id);
        if (!it) continue;
        const title = itemField(it, 'title') || T().untranslated;
        a.querySelector('.nm-title').textContent = ` · ${T().pageWord} ${it.page} · ${title}`;
      }
    }
    root.addEventListener('toggle', ev => {
      const d = ev.target;
      if (!d.open) return;
      if (d.classList.contains('nm-sur')) fillSurname(d);
      else if (d.classList.contains('nm-per')) fillPerson(d);
    }, true);

    stickyWatch(app.querySelector('.names-tools'), '--tools-h');
    // the letter bar scrolls inside the page; a plain "#nm-x" link would change the hash and be taken for a route
    app.querySelector('.names-letters').addEventListener('click', ev => {
      const a = ev.target.closest('a[data-letter]');
      if (!a) return;
      ev.preventDefault();
      const sec = [...root.querySelectorAll('.names-letter')].find(x => x.dataset.letter === a.dataset.letter);
      fillSection(sec);
      // a short hop glides; a long one jumps (the list is tens of screens long)
      if (sec) sec.scrollIntoView({ behavior: Math.abs(sec.getBoundingClientRect().top) > innerHeight * 3 ? 'auto' : 'smooth', block: 'start' });
    });

    const input = document.getElementById('names-q'), none = app.querySelector('.names-none');
    // one search word: surnames containing it, then surnames spelled close to it.
    // two words or more: one of them is the surname (in any position), the others the given name \u2014 so
    // "Salomon Gutman", "Gutman Salomon", "Szlama Guttmann" and "\u05E9. \u05D2\u05D5\u05D8\u05DE\u05DF" all find Salomon Gutman; surnames
    // that fit but have no such given name follow after the full matches
    function searchNames(raw) {
      const needle = foldLat(raw), needleHe = /[\u05D0-\u05EA]/.test(needle) ? foldHe(needle) : '';
      const toks = raw.split(/[\s,;]+/).map(nameKeys).flat();
      const contains = x => x.hay.includes(needle) || (needleHe && x.hayHe.includes(needleHe));
      const scored = [];
      for (const x of list) {
        if (contains(x)) { scored.push({ x, lvl: toks.length > 1 ? 2 : 3, s: 9, per: [] }); continue; }
        let best = null;
        toks.forEach((t, si) => {
          const s = bestScore(t, x.surK, 3);
          if (!s || (toks.length === 1 && t.length < 6)) return;   // a short single word: no guessing
          const rest = toks.filter((_, j) => j !== si);
          const per = rest.length ? x.perK.map((ks, pi) => rest.every(r => bestScore(r, ks, 1)) ? pi : -1).filter(pi => pi >= 0) : [];
          const lvl = per.length ? 3 : rest.length && rest.every(r => bestScore(r, x.surK, 3)) ? 2 : 1;
          if (!best || lvl > best.lvl || (lvl === best.lvl && s > best.s)) best = { x, lvl, s, per };
        });
        if (best) scored.push(best);
      }
      return scored.sort((a, b) => b.lvl - a.lvl || b.s - a.s || a.x.k - b.x.k);
    }
    function applyFilter() {
      const raw = input.value.trim(), needle = foldLat(raw);
      const found = needle ? searchNames(raw) : null;
      const hits = found ? found.map(f => f.x) : list;
      renderIndex(hits);
      none.hidden = hits.length > 0;
      app.querySelector('.names-letters').hidden = !!needle;
      if (!found) return;
      // a single match opens by itself; so do the first few surnames whose given name was found too
      const open = hits.length === 1 ? found : found.filter(f => f.per.length && f.s >= 2).slice(0, 3);
      for (const f of open) {
        const d = root.querySelector(`.nm-sur[data-i="${f.x.i}"]`) || (() => {
          fillSection([...root.querySelectorAll('.names-letter')].find(s => s.dataset.letter === f.x.L));
          return root.querySelector(`.nm-sur[data-i="${f.x.i}"]`);
        })();
        if (!d) continue;
        fillSurname(d);
        // the people the search found move to the head of the surname's list, opened
        const body = d.querySelector('.nm-body'), after = body.querySelector('.nm-vars');
        f.per.slice().reverse().forEach(pi => {
          const pd = body.querySelector(`.nm-per[data-p="${pi}"]`);
          if (!pd) return;
          body.insertBefore(pd, after ? after.nextSibling : body.firstChild);
          pd.open = true;
        });
        d.open = true;
      }
    }
    input.addEventListener('input', () => {
      // rebuilding the list waits for a short pause in typing (a phone keyboard fires fast)
      clearTimeout(input._filterTimer);
      input._filterTimer = setTimeout(afterInput, 150);
    });
    function afterInput() {
      if (!document.body.contains(input)) return;
      applyFilter();
      const tools = app.querySelector('.names-tools');
      if (tools.getBoundingClientRect().top <= (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 0) + 1)
        root.scrollIntoView({ block: 'start' });   // the toolbar is stuck: show the matches from their start
      // the address follows the filter once typing pauses (not on every keystroke)
      clearTimeout(input._urlTimer);
      input._urlTimer = setTimeout(() => { if (document.body.contains(input)) saveNamesState(); }, 900);
    }
    // the history entry keeps the filter, the surnames / people opened and the scroll position, so that
    // "back" from an article returns to the same list with the same names open
    // (the rows above are built lazily and change height, so the clicked surname's place on the screen is kept
    // too, and the page is lined up by it rather than by the raw scroll offset)
    function saveNamesState(anchor) {
      const v = input.value.trim();
      const open = [...root.querySelectorAll('.nm-sur[open]')].map(d => ({
        i: +d.dataset.i, p: [...d.querySelectorAll('.nm-per[open]')].map(x => +x.dataset.p) }));
      const a = anchor ? { i: +anchor.dataset.i, top: anchor.getBoundingClientRect().top } : null;
      history.replaceState({ names: { q: v, open, y: scrollY, a } }, '', `#/${lang}/names` + (v ? '/' + encodeURIComponent(v) : ''));
    }
    root.addEventListener('click', ev => {
      const link = ev.target.closest('.nm-refs a');
      if (!link) return;
      clearTimeout(input._urlTimer);
      saveNamesState(link.closest('.nm-sur'));   // runs before the link changes the hash, so it lands on the entry "back" returns to
    }, true);
    if (q) applyFilter(); else renderIndex(list);
    const st = history.state && history.state.names;
    if (st && st.q === q.trim()) {
      for (const o of st.open || []) {
        const x = list.find(x => x.i === o.i);
        if (!x) continue;
        let d = root.querySelector(`.nm-sur[data-i="${o.i}"]`);
        if (!d) { fillSection([...root.querySelectorAll('.names-letter')].find(s => s.dataset.letter === x.L)); d = root.querySelector(`.nm-sur[data-i="${o.i}"]`); }
        if (!d) continue;
        fillSurname(d);
        for (const pi of o.p || []) { const pd = d.querySelector(`.nm-per[data-p="${pi}"]`); if (pd) pd.open = true; }
        d.open = true;
      }
      // every section above the clicked surname is built first, so the page doesn't shift once it is lined up
      const anchorSec = st.a && root.querySelector(`.nm-sur[data-i="${st.a.i}"]`)?.closest('.names-letter');
      if (anchorSec) for (const s of root.querySelectorAll('.names-letter')) { if (s === anchorSec) break; fillSection(s); }
      const place = () => {
        const d = st.a && root.querySelector(`.nm-sur[data-i="${st.a.i}"]`);
        if (d) window.scrollBy(0, d.getBoundingClientRect().top - st.a.top);
        else window.scrollTo(0, st.y || 0);
      };
      requestAnimationFrame(place);
      setTimeout(place, 400);   // once the sections that came into view have been built
    }
  }

  function aboutView() {
    currentIssueDate = null;
    app.innerHTML = `<div class="about">${T().aboutHtml}</div>`;
  }

  // the search ignores case, and lets ' ׳ ’, " ״ “ ”, and space / hyphen / maqaf stand for one another
  // (צ'לאדז' = צ׳לאדז׳, ארץ-ישראל = ארץ ישראל). tools/build-site.js counts the keyword index with the same pattern
  const SEARCH_VARIANTS = { "'": "['׳’]", '׳': "['׳’]", '’': "['׳’]", '"': '["״“”„]', '״': '["״“”„]', ' ': '[\\s\\-־–]', '-': '[\\s\\-־–]', '־': '[\\s\\-־–]' };
  // in a Hebrew word of 3+ letters an extra ו / י may sit between any two letters, so defective spelling finds
  // plene spelling (קולנטאי → קולונטאי, הכח → הכוח)
  const HEB_LETTER = /[א-ת]/;
  const termPattern = t => {
    const cs = [...t], loose = cs.filter(c => HEB_LETTER.test(c)).length >= 3;
    return cs.map((c, i) => (loose && i && HEB_LETTER.test(c) && HEB_LETTER.test(cs[i - 1]) ? '[וי]{0,2}' : '') +
      (SEARCH_VARIANTS[c] || c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('');
  };
  const searchPattern = q => new RegExp(termPattern(q), 'iu');
  // several words = all of them must appear in the article, in any order and at any distance;
  // a query wrapped in straight or curly quotes ("ארץ ישראל") is searched as one exact phrase
  function searchTerms(q) {
    const ph = q.match(/^["“„](.+)["”]$/);
    if (ph) return [searchPattern(ph[1].trim())];
    const words = q.split(/\s+/).filter(w => [...w].length >= 2);
    return (words.length ? words : [q]).map(searchPattern);
  }

  // the snippet shows the first hit of each word (windows that overlap are joined) with every word marked
  function highlight(text, res) {
    const ell = String.fromCharCode(8230);
    const wins = [];
    for (const r of res) { const m = r.exec(text); if (m) wins.push([Math.max(0, m.index - 60), Math.min(text.length, m.index + m[0].length + 90)]); }
    if (!wins.length) return esc(text.slice(0, 160)) + (text.length > 160 ? ell : '');
    wins.sort((a, b) => a[0] - b[0]);
    const merged = [wins[0]];
    for (const w of wins.slice(1)) { const last = merged[merged.length - 1]; if (w[0] <= last[1]) last[1] = Math.max(last[1], w[1]); else merged.push(w); }
    const all = new RegExp(res.map(r => '(?:' + r.source + ')').join('|'), 'giu');
    const mark = s => { let out = '', at = 0; for (const m of s.matchAll(all)) { if (!m[0]) continue; out += esc(s.slice(at, m.index)) + '<mark>' + esc(m[0]) + '</mark>'; at = m.index + m[0].length; } return out + esc(s.slice(at)); };
    return merged.map(([a, b], k) => (a > 0 || k ? ell : '') + mark(text.slice(a, b))).join(' ') + (merged[merged.length - 1][1] < text.length ? ell : '');
  }

  /* ---------- keyword index: every word is a link to the search ---------- */
  async function keywordsView() {
    currentIssueDate = null;
    const r = await fetch(`data/keywords-${lang}.json`, {cache: 'no-cache'}).catch(() => null);
    const groups = r && r.ok ? await r.json() : [];
    app.innerHTML = `<h1>${T().keywordsTitle}</h1><p class="names-intro">${T().keywordsIntro}</p>` +
      groups.map(([title, words]) => `<h2 class="kw-head">${esc(title)}</h2><p class="kw-list">${words.map(([label, q, n]) =>
        `<a href="#/${lang}/search/${encodeURIComponent(q || label)}">${esc(label)}<span class="kw-n">${n}</span></a>`).join('')}</p>`).join('');
  }

  async function searchView(q) {
    currentIssueDate = null;
    const box = `<div class="search-box"><input id="q" type="search" value="${esc(q)}" placeholder="${esc(T().searchPlaceholder)}" autocomplete="off"></div>`;
    app.innerHTML = `<h1>${T().searchTitle}</h1>${box}<p class="loading">${T().searchLoading}</p>`;
    wireSearchInput();
    if (!q || q.trim().length < 2) {
      app.querySelector('.loading').outerHTML = `<p class="search-hint">${T().searchPrompt}</p>`;
      return;
    }
    const query = q.trim(), res = searchTerms(query);
    const token = ++searchToken;
    // the years are read in order and their hits shown as soon as each year is in; the loading line stays until the last
    const loading = app.querySelector('.loading');
    loading.insertAdjacentHTML('beforebegin', `<p class="search-count" hidden></p><div class="search-hits"></div>`);
    const count = app.querySelector('.search-count'), list = app.querySelector('.search-hits');
    const years = [...new Set(DB.issues.filter(it => it.hasContent).map(it => it.date.slice(0, 4)))];
    const pending = years.map(loadSearchYear);   // all requested up front; the browser fetches a few at a time
    let n = 0;
    for (const p of pending) {
      const rows = await p;
      if (token !== searchToken) return;           // a newer search has replaced this one
      let html = '';
      for (const [date, id, page, title, text] of rows) {
        const full = title + '\n' + text;
        if (!res.every(r => r.test(full))) continue;
        n++;
        html += `<a class="search-hit" href="#/${lang}/issue/${date}/${esc(id)}">
          <div class="sh-title">${esc(title || T().untranslated)}</div>
          <div class="sh-meta">${T().searchIn} ${fmtDate(date)} · ${T().pageWord} ${page}</div>
          <div class="sh-snippet">${highlight(text || title, res)}</div></a>`;
      }
      if (html) {
        list.insertAdjacentHTML('beforeend', html);
        count.textContent = T().searchResults(n);
        count.hidden = false;
      }
    }
    if (n) loading.remove();
    else loading.outerHTML = `<p class="search-hint">${T().searchNoResults} "${esc(query)}".</p>`;
  }
  let searchToken = 0;

  function wireSearchInput() {
    const inp = document.getElementById('q');
    if (!inp) return;
    inp.focus();
    const v = inp.value; inp.setSelectionRange(v.length, v.length);
    let tmr;
    inp.addEventListener('input', () => {
      clearTimeout(tmr);
      tmr = setTimeout(() => {
        const val = inp.value.trim();
        location.hash = val ? `#/${lang}/search/` + encodeURIComponent(val) : `#/${lang}/search`;
      }, 300);
    });
  }

  // Google Analytics reads only the page's path and drops everything after "#", where all of this site's views
  // live — so each view is reported as a page_view of its own, with the "#/…" part turned into a path
  function trackView() {
    if (typeof window.gtag !== 'function') return;   // not loaded when working on the site locally
    const path = location.pathname + (location.hash || '#/').replace(/^#\/?/, '');
    window.gtag('event', 'page_view', { page_location: location.origin + path, page_path: path, page_title: document.title });
  }

  async function route() {
    await loadDB();
    let parts = (location.hash || '#/').replace(/^#\/?/, '').split('/');

    // optional leading language segment (#/en/…). Adopt it; otherwise normalise
    // the address bar to the current language so every view has a per-language URL.
    let urlLang = null;
    if (parts.length && LANGS.includes(parts[0])) urlLang = parts.shift();
    if (urlLang && urlLang !== lang) {
      lang = urlLang;
      localStorage.setItem('zc_lang', lang);
      applyChrome();
    }
    if (!urlLang) {
      const rest = parts.filter(Boolean).join('/');
      history.replaceState(null, '', '#/' + lang + (rest ? '/' + rest : '/'));
    }
    trackView();

    const section = parts[0] || '';
    // leaving the issue view forgets it, so that entering an issue (even the same one again) always opens at the top
    if (section !== 'issue') lastShownIssue = null;
    setCrumbs(section === 'issue' && parts[1] ? T().issueTitle(fmtDate(parts[1])) :
      ({ search: T().navSearch, keywords: T().navKeywords, names: T().navNames, about: T().navAbout })[section] || '');
    if (section === 'issue' && parts[1]) return issueView(parts[1], parts[2] || null);
    if (section === 'search') return searchView(parts[1] ? decodeURIComponent(parts.slice(1).join('/')) : '');
    if (section === 'keywords') return keywordsView();
    if (section === 'names') return namesView(parts[1] ? decodeURIComponent(parts.slice(1).join('/')) : '');
    if (section === 'about') return aboutView();
    return homeView();
  }

  // keep the address bar in sync with the currently-open item, so every item has
  // its own shareable URL (toggle doesn't bubble → listen in the capture phase)
  app.addEventListener('toggle', e => {
    const d = e.target;
    if (!d || d.nodeName !== 'DETAILS' || !d.classList.contains('item') || !currentIssueDate) return;
    const base = `#/${lang}/issue/${currentIssueDate}`;
    const url = `${base}/${d.dataset.itemId}`;
    if (d.open) history.replaceState(null, '', url);
    else if (location.hash === url) history.replaceState(null, '', base);
  }, true);

  // opening / closing an item: the headline (and its marks) glide from their place in the
  // list to the centred article heading and grow — or back — instead of jumping (FLIP:
  // measure before the toggle, measure after it, then play the difference back to zero)
  const reduceMotion = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: true };
  app.addEventListener('click', e => {
    const sum = e.target.closest && e.target.closest('details.item > summary');
    if (!sum || reduceMotion.matches || !sum.animate) return;
    const det = sum.parentElement;
    const first = [...sum.querySelectorAll('.title-he, .chips')].map(el => ({
      el, r: el.getBoundingClientRect(), fs: parseFloat(getComputedStyle(el).fontSize)
    }));
    requestAnimationFrame(() => {      // by now the details element has toggled and laid out
      first.forEach(({ el, r, fs }) => {
        const n = el.getBoundingClientRect();
        if (!n.width || !r.width) return;
        const scale = el.classList.contains('title-he') ? fs / parseFloat(getComputedStyle(el).fontSize) : 1;
        const rtl = getComputedStyle(el).direction === 'rtl';
        const dx = rtl ? r.right - n.right : r.left - n.left;   // keep the start corner of the line
        el.style.transformOrigin = rtl ? 'top right' : 'top left';
        el.animate([{ transform: `translate(${dx}px, ${r.top - n.top}px) scale(${scale})` }, { transform: 'none' }],
          { duration: 420, easing: 'cubic-bezier(.4,0,.2,1)' });
      });
      const body = det.open && det.querySelector(':scope > .item-body');
      if (body) body.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' });
    });
  });

  /* ---------- in-page Yiddish editing popup ---------- */
  let yiModal = null;
  function ensureYiModal() {
    if (yiModal) return yiModal;
    const back = document.createElement('div');
    back.className = 'yi-modal-back';
    back.hidden = true;
    back.innerHTML =
      `<div class="yi-modal" role="dialog" aria-modal="true">
        <div class="yi-modal-head">
          <strong class="ym-title"></strong>
          <a class="ym-scan" target="_blank" rel="noopener"></a>
          <button type="button" class="ym-close" aria-label="close">✕</button>
        </div>
        <div class="yi-modal-body">
          <section class="ym-edit">
            <label class="ym-lab ym-lab-title"></label>
            <textarea class="ym-yi-title" dir="rtl" lang="yi"></textarea>
            <label class="ym-lab ym-lab-text"></label>
            <textarea class="ym-yi-text" dir="rtl" lang="yi"></textarea>
          </section>
          <section class="ym-ref">
            <div class="ym-ref-lab"></div>
            <div class="ym-ref-title"></div>
            <div class="ym-ref-text"></div>
          </section>
        </div>
        <div class="yi-modal-foot">
          <span class="ym-msg"></span>
          <button type="button" class="ym-cancel"></button>
          <button type="button" class="ym-save"></button>
        </div>
      </div>`;
    document.body.appendChild(back);
    back.addEventListener('click', e => { if (e.target === back) closeYiModal(); });
    back.querySelector('.ym-close').onclick = closeYiModal;
    back.querySelector('.ym-cancel').onclick = closeYiModal;
    document.addEventListener('keydown', e => { if (!back.hidden && e.key === 'Escape') closeYiModal(); });
    yiModal = back;
    return back;
  }
  function closeYiModal() { if (yiModal) { yiModal.hidden = true; document.body.style.overflow = ''; } }

  function openYiModal(it, date) {
    const m = ensureYiModal();
    m.querySelector('.ym-title').textContent = T().editYiTitle;
    m.querySelector('.ym-lab-title').textContent = T().yiTitleLabel;
    m.querySelector('.ym-lab-text').textContent = T().yiTextLabel;
    m.querySelector('.ym-ref-lab').textContent = T().currentTransLabel;
    m.querySelector('.ym-cancel').textContent = T().mCancel;
    const saveBtn = m.querySelector('.ym-save');
    saveBtn.textContent = T().mSave;
    const scan = m.querySelector('.ym-scan');
    const oid = (contentCache[date] && contentCache[date].oid) || '';
    scan.href = articleUrl(oid, it.id);
    scan.textContent = T().origArticle;
    // corrected Yiddish if it exists, otherwise the raw OCR straight from the scan
    const yt = m.querySelector('.ym-yi-title'); yt.value = it.titleYi || it.titleYiOcr || '';
    const yx = m.querySelector('.ym-yi-text'); yx.value = it.textYi || it.textYiOcr || '';
    // reference: the current language's translation (read-only)
    const refTitle = m.querySelector('.ym-ref-title');
    const refText = m.querySelector('.ym-ref-text');
    refTitle.textContent = itemField(it, 'title') || T().untranslated;
    refText.textContent = itemField(it, 'text') || '';
    const rtl = T().dir === 'rtl';
    refTitle.dir = refText.dir = rtl ? 'rtl' : 'ltr';
    refTitle.style.fontFamily = refText.style.fontFamily = rtl ? 'var(--font-he)' : 'var(--font-latin)';
    const msg = m.querySelector('.ym-msg'); msg.textContent = ''; msg.className = 'ym-msg';
    saveBtn.onclick = async () => {
      msg.textContent = T().mSaving; msg.className = 'ym-msg';
      try {
        const r = await fetch(SUGGEST_MODE ? SUGGEST_API : SAVE_API, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ date, id: it.id, titleYi: yt.value, textYi: yx.value })
        });
        const j = await r.json();
        if (j.ok) {
          if (SUGGEST_MODE) {
            // a suggestion is pending review — the official content is untouched
            msg.textContent = T().suggestSent; msg.className = 'ym-msg ok';
            setTimeout(closeYiModal, 1300);
          } else {
            it.titleYi = yt.value; it.textYi = yx.value;
            if ((yt.value + yx.value).trim()) it.needsRetranslate = true;
            msg.textContent = T().mSaved; msg.className = 'ym-msg ok';
            setTimeout(closeYiModal, 900);
          }
        } else { msg.textContent = T().mSaveErr + ': ' + (j.error || '?'); msg.className = 'ym-msg err'; }
      } catch (e) { msg.textContent = T().mSaveErr + ': ' + e.message; msg.className = 'ym-msg err'; }
    };
    m.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => yt.focus(), 50);
  }

  // item actions: copy-link, and open the Yiddish-edit popup
  app.addEventListener('click', e => {
    const share = e.target.closest && e.target.closest('.item-share');
    if (share) {
      e.preventDefault();
      const hash = share.getAttribute('href');
      if (location.hash !== hash) history.replaceState(null, '', hash);
      // in the published site, copy the item's share page (s/<lang>/<date>/<id>.html, built by tools/build-site.js):
      // it carries the item's title in og tags for link previews (WhatsApp etc. ignore the #) and forwards to the item
      const m = hash.match(/^#\/(\w+)\/issue\/([\d-]+)\/([\w.-]+)$/);
      const dir = location.origin + location.pathname.replace(/[^/]*$/, '');
      const url = (m && !IS_LOCAL) ? `${dir}s/${m[1]}/${m[2]}/${m[3]}.html`
                                   : location.origin + location.pathname + location.search + hash;
      if (!share.dataset.orig) share.dataset.orig = share.textContent;
      const restore = () => { share.textContent = share.dataset.orig; };
      const flash = () => { share.textContent = T().linkCopied; setTimeout(restore, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(flash, flash);
      else flash();
      return;
    }
    const edit = e.target.closest && e.target.closest('.item-edit-yi');
    if (edit) {
      e.preventDefault();
      const d = currentIssueDate;
      const content = d && contentCache[d];
      const it = content && content.items.find(x => String(x.id) === String(edit.dataset.id));
      if (it) openYiModal(it, d);
      return;
    }
  });

  window.addEventListener('hashchange', route);
  applyChrome();
  route().catch(e => { app.innerHTML = `<p>${T().loadError}${esc(e.message)}</p>`; });
})();
