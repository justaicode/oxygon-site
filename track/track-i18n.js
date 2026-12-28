// Live tracking page language: English or Greek (r452). A saved choice from the EN/ΕΛ switch wins; otherwise the
// browser's first language. The app mints one link (oxygon.app/track/#token) for every follower, so the page itself
// picks the language. T("English text", ...args) returns the Greek when the page is Greek, with {0}, {1} filled in.
(function () {
  "use strict";
  const KEY = "oxygon.lang";
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (_) {}
  const first = ((navigator.languages && navigator.languages[0]) || navigator.language || "").toLowerCase();
  const LANG = saved === "el" || saved === "en" ? saved : (first.slice(0, 2) === "el" ? "el" : "en");

  const EL = {
    // Page
    "Live Telemetry · Oxygon": "Ζωντανή παρακολούθηση · Oxygon",
    "Follow along live — position, pace, heart rate and conditions, in real time.":
      "Ακολούθησε ζωντανά: θέση, ρυθμός, παλμοί και συνθήκες, την ώρα που συμβαίνουν.",
    "Finding the activity…": "Ψάχνουμε τη δραστηριότητα…",
    "Race not found": "Ο αγώνας δεν βρέθηκε",
    "This tracking link is invalid, private, or the activity has ended and sharing was turned off.":
      "Ο σύνδεσμος δεν ισχύει, είναι ιδιωτικός, ή η δραστηριότητα τελείωσε και η κοινοποίηση σταμάτησε.",
    "No race selected": "Λείπει ο σύνδεσμος του αγώνα",
    "Open the tracking link you were given — it should end with ?id=…":
      "Άνοιξε ολόκληρο τον σύνδεσμο παρακολούθησης που σου έστειλαν.",
    "Can’t reach the activity": "Η δραστηριότητα δεν φορτώνει",
    "Check your connection and refresh. ": "Έλεγξε τη σύνδεσή σου και ανανέωσε τη σελίδα. ",
    "Live Telemetry": "Ζωντανή παρακολούθηση",
    "· Live Telemetry": "· Ζωντανή παρακολούθηση", "live": "ζωντανά",
    "Theme": "Θέμα", "Language": "Γλώσσα",
    "Follow system": "Όπως η συσκευή", "Auto": "Αυτόματο", "Light": "Φωτεινό", "Dark": "Σκούρο",
    "Elapsed": "Χρόνος", "Finish time": "Τελικός χρόνος",
    "of": "από",
    "Energy burned": "Ενέργεια που κάηκε",
    "carbs 0 g": "υδατάνθρακες 0 g", "fat 0 g": "λίπος 0 g", "carbs": "υδατάνθρακες", "fat {0} g": "λίπος {0} g",
    "Location": "Θέση", "Expand": "Μεγέθυνση", "Expand the map": "Μεγέθυνση χάρτη",
    "Activity chart": "Γράφημα", "press & hold to inspect": "κράτα για λεπτομέρειες",
    "Race map": "Χάρτης αγώνα", "Close": "Κλείσιμο", "Close the map": "Κλείσιμο χάρτη",
    // Footer: "Powered by Oxygon · Live <kind> tracking"
    "Powered by": "Με το", "· Live": "· Ζωντανή παρακολούθηση", "tracking": "",
    "activity": "δραστηριότητας", "race": "αγώνα", "workout": "προπόνησης",
    "Owner": "Κάτοχος", "Live": "Ζωντανά", "Simulation": "Προσομοίωση",
    // Header and status
    "Race": "Αγώνας", "Workout": "Προπόνηση", "{0} · Live tracking": "{0} · Ζωντανή παρακολούθηση",
    "Start {0}": "Εκκίνηση {0}", "target {0}": "στόχος {0}",
    "Paused": "Σε παύση", "Finished": "Τερμάτισε", "Not started": "Δεν ξεκίνησε",
    "Race complete": "Ο αγώνας τελείωσε", "Workout complete": "Η προπόνηση τελείωσε",
    "Waiting for the start": "Περιμένουμε την εκκίνηση",
    "Signal paused · last update {0} ago": "Χωρίς σήμα · τελευταία ενημέρωση πριν από {0}",
    "Live · updated just now": "Ζωντανά · μόλις ενημερώθηκε",
    "Live · updated {0}s ago": "Ζωντανά · ενημερώθηκε πριν από {0} δευτ.",
    "Runner's phone battery": "Μπαταρία κινητού του αθλητή",
    "Athlete's Watch battery": "Μπαταρία ρολογιού του αθλητή",
    // An Apple Watch's own link
    "Run": "Τρέξιμο", "Treadmill": "Διάδρομος", "Ride": "Ποδήλατο", "Indoor ride": "Στατικό ποδήλατο",
    "Strength": "Ενδυνάμωση", "Yoga": "Γιόγκα", "Sauna": "Σάουνα", "Next activity": "Επόμενη δραστηριότητα",
    // Chart
    "HR": "Παλμοί", "Temp": "Θερμ.", "Humidity": "Υγρασία", "Glucose": "Γλυκόζη",
    "No forecast fetched for this event": "Δεν υπάρχει πρόγνωση καιρού για αυτή τη διοργάνωση",
    "No glucose source connected": "Δεν έχει συνδεθεί πηγή γλυκόζης",
    "No heart-rate data": "Δεν υπάρχουν δεδομένα παλμών",
    "Warm-up": "Προθέρμανση", "Cool-down": "Αποθεραπεία",
    // Checkpoints
    "Map": "Χάρτης", "Open next checkpoint": "Επόμενο σημείο ελέγχου",
    "Open next checkpoint in Maps": "Άνοιγμα του επόμενου σημείου ελέγχου στους χάρτες",
    // Energy
    "Counts up once the activity starts.": "Αρχίζει να μετρά μόλις ξεκινήσει η δραστηριότητα.",
    "No body weight on file — every figure here scales with it.":
      "Δεν υπάρχει σωματικό βάρος· όλες οι τιμές εδώ εξαρτώνται από αυτό.",
    "took in {0} g": "πήρε {0} g", "fuelled to plan": "τροφοδοσία κατά το πλάνο",
    "Split estimated — no threshold test on file.": "Εκτίμηση κατανομής· δεν υπάρχει τεστ κατωφλίου.",
    // Cards and tiles
    "Last km": "Τελευταίο km", "Pace": "Ρυθμός", "Target pace": "Ρυθμός στόχου", "Total": "Σύνολο",
    "Projected finish": "Εκτιμώμενος τερματισμός", "Target finish": "Τερματισμός στόχου", "{0} to go": "απομένουν {0}",
    "Checkpoints": "Σημεία ελέγχου", "next in {0} km": "επόμενο σε {0} km", "next at {0} km": "επόμενο στα {0} km",
    "all cleared": "πέρασαν όλα",
    "holding": "σταθερή", "creeping": "ανεβαίνει", "fading": "κουράζεται",
    "waiting for start": "αναμονή εκκίνησης", "no strap": "χωρίς ζώνη", "needs distance": "θέλει απόσταση",
    "needs heart rate": "θέλει παλμούς", "not connected": "χωρίς σύνδεση", "no forecast": "χωρίς πρόγνωση",
    "Avg heart rate": "Μέσοι παλμοί", "Avg glucose": "Μέση γλυκόζη", "Avg conditions": "Μέσες συνθήκες",
    "Not recorded": "Χωρίς δεδομένα", "Waiting": "Αναμονή", "Too short": "Πολύ σύντομο", "Too steep": "Πολύ απότομο",
    "Heart rate now": "Παλμοί τώρα", "Glucose now": "Γλυκόζη τώρα", "max {0}": "μέγ. {0}",
    "HR trend {0} bpm/h": "Τάση παλμών {0} bpm/h", "{0} bpm over {1} reps": "{0} bpm σε {1} επαναλήψεις",
    "Measurement": "Μέτρηση",
    // Tile titles, menu groups and short titles from the shared catalogue (ActivityMetricGroups)
    "Speed": "Ταχύτητα", "Average pace": "Μέσος ρυθμός", "Avg pace": "Μέσος ρυθμός",
    "Grade-adjusted pace": "Ρυθμός με βάση την κλίση", "GAP": "GAP",
    "Average speed": "Μέση ταχύτητα", "Avg speed": "Μέση ταχύτητα",
    "Grade-adjusted speed": "Ταχύτητα με βάση την κλίση", "GA speed": "Ταχ. κλίσης",
    "Lap pace": "Ρυθμός γύρου", "Lap speed": "Ταχύτητα γύρου",
    "Distance": "Απόσταση", "Remaining": "Απομένουν", "Lap distance": "Απόσταση γύρου",
    "Power": "Ισχύς", "Average power": "Μέση ισχύς", "Avg power": "Μέση ισχύς", "Lap power": "Ισχύς γύρου",
    "Normalized power": "Κανονικοποιημένη ισχύς", "NP": "NP",
    "Heart rate": "Παλμοί", "Heart rate zone": "Ζώνη παλμών", "HR zone": "Ζώνη παλμών",
    "% of maximum heart rate": "% των μέγιστων παλμών", "% max HR": "% μέγ. παλμών",
    "Average heart rate": "Μέσοι παλμοί", "Avg HR": "Μέσοι παλμοί",
    "Maximum heart rate": "Μέγιστοι παλμοί", "Max HR": "Μέγ. παλμοί",
    "Cardiac drift": "Καρδιακή απόκλιση", "Drift": "Απόκλιση",
    "Climb": "Ανάβαση", "Ascent": "Ανάβαση", "Incline": "Κλίση", "Descent": "Κατάβαση",
    "Glucose trend": "Τάση γλυκόζης", "Average glucose": "Μέση γλυκόζη",
    "Minimum glucose": "Ελάχιστη γλυκόζη", "Min glucose": "Ελάχ. γλυκόζη",
    "Maximum glucose": "Μέγιστη γλυκόζη", "Max glucose": "Μέγ. γλυκόζη",
    "Energy": "Ενέργεια", "Energy rate": "Κατανάλωση ανά ώρα", "Average energy rate": "Μέση κατανάλωση ανά ώρα",
    "Avg energy rate": "Μέση κατανάλωση/ώρα", "Calories": "Θερμίδες",
    "Cadence": "Συχνότητα", "Average cadence": "Μέση συχνότητα", "Avg cadence": "Μέση συχνότητα",
    "Lap cadence": "Συχνότητα γύρου", "Stride length": "Μήκος διασκελισμού",
    "Conditions": "Συνθήκες", "Temperature": "Θερμοκρασία",
    "Average temperature": "Μέση θερμοκρασία", "Avg temp": "Μέση θερμ.",
    "Minimum temperature": "Ελάχιστη θερμοκρασία", "Min temp": "Ελάχ. θερμ.",
    "Maximum temperature": "Μέγιστη θερμοκρασία", "Max temp": "Μέγ. θερμ.",
    "Average humidity": "Μέση υγρασία", "Avg humidity": "Μέση υγρασία",
    "Efficiency": "Απόδοση", "M/BEAT": "M/ΠΑΛΜΟ",
  };

  function T(text, ...args) {
    const s = LANG === "el" && Object.prototype.hasOwnProperty.call(EL, text) ? EL[text] : text;
    return s.replace(/\{(\d)\}/g, (_, i) => args[i]);
  }
  // Drift detail lines from the shared engine carry numbers: "HR trend +4 bpm/h", "+6 bpm over 5 reps".
  function TX(text) {
    if (LANG !== "el" || !text) return text;
    let m = /^HR trend (\S+) bpm\/h$/.exec(text);
    if (m) return T("HR trend {0} bpm/h", m[1]);
    m = /^(\S+) bpm over (\d+) reps$/.exec(text);
    if (m) return T("{0} bpm over {1} reps", m[1], m[2]);
    return T(text);
  }

  // The markup above this script: text nodes and the title / aria-label attributes.
  function translateStatic(root) {
    if (LANG !== "el") return;
    document.documentElement.lang = "el";
    document.title = T(document.title);
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = T(meta.content);
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      const t = n.nodeValue.trim();
      if (t && Object.prototype.hasOwnProperty.call(EL, t)) n.nodeValue = n.nodeValue.replace(t, EL[t]);
    }
    root.querySelectorAll("[title],[aria-label]").forEach(el => {
      for (const a of ["title", "aria-label"]) if (el.hasAttribute(a)) el.setAttribute(a, T(el.getAttribute(a)));
    });
  }

  // EN / ΕΛ switch, the same segmented control as the theme switch beside it.
  function wireSwitch() {
    const box = document.getElementById("lang");
    if (!box) return;
    box.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.l === LANG));
    box.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b || b.dataset.l === LANG) return;
      try { localStorage.setItem(KEY, b.dataset.l); } catch (_) {}
      location.reload();
    });
  }

  window.TRACK_LANG = LANG;
  window.T = T;
  window.TX = TX;
  translateStatic(document.body);
  wireSwitch();
})();
