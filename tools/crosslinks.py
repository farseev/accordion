#!/usr/bin/env python3
"""Cross-links between the Journal, the shop, the Score Library and the videos (standard library only).

  python3 tools/crosslinks.py        rewrite the <!--xl:NAME--> ... <!--/xl--> blocks in the English pages
  python3 tools/crosslinks.py --check   rewrite, then fail if an article has no entry of its own or nothing links to it
  python3 tools/i18n.py build        then carry them into every language

One place decides what links to what:
  ART     article -> three articles to read next, accordions to look at, scores to play, a video
  SCORE   the scores used as examples: id in scores-data.js -> title, composer, grade
  pages   the learning blocks on the shop, library, home, trio, lessons, about and journal pages
An article that is not listed in ART gets the DEFAULT links of its category, so a new article is linked
as soon as this script runs. Link text that is a work title, a composer or a model name is not translated;
article titles are the articles' own <h1>, which the translation memory already holds.
Shop links use  shop-….html?m=<model id>  or ?tier=…  ;  library links use  library.html?s=<ids>,
?q=, ?genre=, ?grade=2,3, ?bass=, ?ensemble=
"""
import glob, html, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda f: open(os.path.join(ROOT, f), encoding="utf-8").read()
def wr(f, s): open(os.path.join(ROOT, f), "w", encoding="utf-8").write(s)
esc = lambda s: html.escape(s, quote=True)
PAGES = {"index", "about", "trio", "shop-piano", "shop-button", "lessons", "library", "blog", "404", "thank-you"}

# ------------------------------------------------------------------ scores used as examples
SCORE = {
 2: ("Romance", "F. Anzelis"), 7: ("Falling Leaves, waltz-musette", "Evgeny Arkhipov"), 27: ("Little Waltz (duet)", "R. Bazilin"),
 26: ("Waltz", "R. Bazilin"), 59: ("Prelude and Fugue in A minor", "Dieterich Buxtehude"),
 60: ("Prelude and Fugue in F-sharp minor", "Dieterich Buxtehude"), 62: ("Prelude, Fugue and Chaconne in C", "Dieterich Buxtehude"),
 74: ("Andante cantabile", "Pyotr Tchaikovsky"), 75: ("Waltz of the Flowers", "Pyotr Tchaikovsky"), 86: ("Waltz-Impromptu", "Viktor Chernikov"),
 89: ("Nocturne", "Viktor Chernikov"), 95: ("Clusters of Lilac", "Vasily Chetvertkov"), 96: ("Swallows", "Vasily Chetvertkov"),
 99: ("Romanian Spring Round Dance", "Grigoraș Dinicu"), 102: ("Mini Waltz", "Evgeny Derbenko"), 104: ("Tango Putana", "Evgeny Derbenko"),
 122: ("When the Saints Go Marching In", "arr. Evgeny Derbenko"), 161: ("Swedish Folk Song (duet)", "V. Dulev"),
 174: ("Prelude and Fugue in A minor", "Fischer"), 179: ("Chorale in B minor", "César Franck"),
 194: ("Retro Tango", "Anatoly Gaidenko"), 198: ("Tango pour Claude", "Richard Galliano"), 199: ("Waltz Margo", "Richard Galliano"),
 200: ("Little Musette", "Richard Galliano"), 206: ("Kamarinskaya", "Mikhail Glinka"), 225: ("Dixie Improvisation (duet)", "T. Hejda"),
 227: ("Clarinet Polka (duet)", "L. Holm"), 259: ("Concert Rondo", "Leonid Kalesov"), 280: ("La Cucaracha (duet)", "L. Karrigan"),
 310: ("Koretka, waltz-musette", "L. Korhi"), 319: ("Sonata No. 4", "Anatoly Kusyakov"), 327: ("On the Hills of Manchuria", "arr. Vladimir Kuznetsov"),
 343: ("The Incomparable Ragtime", "Scott Joplin"), 349: ("Toccata in Rumba Style", "J. Lihochev"), 351: ("Radetzky March", "Johann Strauss"),
 352: ("Serenade", "Franz Schubert"), 353: ("Karelian-Finnish Polka", "Friedrich Lips"),
 380: ("Variations on Ah! vous dirai-je, maman", "W. A. Mozart"), 383: ("Sonatina in C major", "W. A. Mozart"),
 386: ("Csárdás (duet)", "Vittorio Monti"), 399: ("Improvisation on Dunayevsky's Captain", "Na Yun Kin"),
 449: ("Argentine Tango (duet)", "Yuri Peshkov"), 458: ("Fracanapa", "Astor Piazzolla"), 461: ("Che Tango Che", "Astor Piazzolla"),
 462: ("Decarísimo", "Astor Piazzolla"), 464: ("Adiós Nonino", "Astor Piazzolla"), 465: ("Adiós Nonino (duet)", "Astor Piazzolla"),
 472: ("Escualo", "Astor Piazzolla"), 473: ("Fueye", "Astor Piazzolla"), 481: ("ContraBACHeando", "Astor Piazzolla"),
 484: ("Libertango (duet)", "Astor Piazzolla"), 513: ("Nocturne", "Sergei Rachmaninoff"), 531: ("La Cumparsita (duet)", "G. Matos Rodríguez"),
 541: ("Czech Polka (duet)", "D. Samoilov"), 563: ("Concert Étude No. 1 in C major", "Georgy Shenderyov"),
 564: ("Concert Étude No. 2 in E-flat minor", "Georgy Shenderyov"), 566: ("Concert Étude No. 4 in F-sharp major", "Georgy Shenderyov"),
 567: ("Concert Étude No. 5 in A-flat major", "Georgy Shenderyov"), 575: ("Improvisation on Mack the Knife", "Grigory Shendrev"),
 592: ("Anna Polka", "Johann Strauss"), 598: ("The Little Bee", "François Schubert"), 599: ("Seven Fugues for Bayan, No. 1", "K. Shutenko"),
 606: ("Sonata in E major, Andante", "Domenico Scarlatti"), 608: ("Sonata in D minor", "Domenico Scarlatti"),
 630: ("Valse Musette", "M. Tabandis"), 654: ("Three Russian Folk Songs", "Alexander Timoshenko"),
 664: ("The Journey of the Little Grey Goat (duet)", "suite"), 681: ("Winter", "Antonio Vivaldi"),
 690: ("Let's Swing", "Viktor Vlasov"), 723: ("Sonata No. 3, first movement", "Vladislav Zolotaryov"),
 729: ("The Old Parisian Clown", "J. Zubatov"), 736: ("Bulgarian Notebook", "Vladimir Zubitsky"),
}
MORE = {
 "tango": ("library.html?genre=tango", "All tango scores"), "piazzolla": ("library.html?q=piazzolla", "All Piazzolla scores"),
 "waltz": ("library.html?genre=waltz", "All waltzes"), "easy": ("library.html?grade=2,3", "All beginner scores"),
 "classical": ("library.html?genre=classical", "All classical scores"), "folk": ("library.html?genre=folk", "All folk scores"),
 "all": ("library.html", "Browse all scores"),
}
WATCH = {
 "trio": ("trio.html", "images/trio-1.jpg", "Trio de Tango performance"),
 "guennadi": ("https://youtu.be/EqVyKO0anns", "images/p-guennadi.jpg", "Double bass ensemble playing Gershwin arranged by Guennadi Mouzyka"),
 "aleks": ("https://youtu.be/y4LPobhQvwE", "images/hero-lessons.jpg", "Aleks Farseev performing at Crossing Borders, Esplanade"),
}
TITLE = {"exploring": "exploring-accordion-lessons-and-buying-options-in-singapore", "violins": "discovering-the-wrold-of-violins",
 "bass": "accordion-bass-system-stradella-explained", "mistakes": "accordion-buying-mistakes", "care": "accordion-care-humidity-singapore",
 "facts": "accordion-facts-history", "kids": "accordion-for-kids-when-to-start", "classical": "accordion-in-classical-music",
 "norteno": "accordion-in-norteno-music", "balkan": "accordion-in-slovenian-and-balkan-music", "registers": "accordion-registers-explained",
 "grades": "accordion-repertoire-by-grade", "size": "accordion-size-and-weight-guide", "tuning": "accordion-tuning-musette-dry-swing",
 "bandoneon": "bandoneon-vs-accordion-in-tango", "bc": "button-accordion-notes-c-system-b-system", "gardel": "carlos-gardel-tango-cancion",
 "cello": "cello-vs-double-bass", "fifths": "circle-of-fifths-explained", "concertina": "concertina-vs-accordion",
 "counterpoint": "counterpoint-for-beginners", "demian": "cyrill-demian-who-invented-the-accordion", "diatonic": "diatonic-vs-chromatic-accordion",
 "bows": "double-bass-bow-french-vs-german", "dbcare": "double-bass-care-humidity-singapore", "dbfacts": "double-bass-facts-history",
 "jazzbass": "double-bass-in-jazz-vs-orchestra", "dynamics": "dynamics-and-articulation-explained", "ear": "ear-training-how-to-start",
 "easy": "easy-accordion-songs-for-beginners", "famous": "famous-accordion-players", "free": "free-accordion-sheet-music",
 "frompiano": "from-piano-to-accordion", "harmony": "harmony-voice-leading-basics", "history": "history-of-tango-buenos-aires",
 "hohner": "hohner-accordions-explained", "chords": "how-chords-are-built-triads-and-sevenths", "dbwork": "how-does-a-double-bass-work",
 "work": "how-does-an-accordion-work", "cost": "how-much-does-an-accordion-cost", "dbchoose": "how-to-choose-a-double-bass",
 "choose": "how-to-choose-an-accordion", "listen": "how-to-listen-to-tango", "first": "how-to-play-accordion-first-lesson",
 "dbfirst": "how-to-play-double-bass-first-lesson", "read": "how-to-read-sheet-music-from-scratch",
 "improv": "improvisation-basics-for-classical-players", "similar": "instruments-similar-to-the-accordion", "intervals": "intervals-explained",
 "adult": "learning-accordion-as-an-adult", "libertango": "libertango-explained", "scales": "major-and-minor-scales-explained",
 "modes": "modes-explained-dorian-to-locrian", "form": "musical-form-explained-binary-rondo-sonata",
 "ornaments": "ornaments-explained-trills-mordents-grace-notes", "pianobutton": "piano-accordion-vs-button-accordion",
 "quintet": "piazzolla-quintet-instrumentation", "rhythm": "rhythm-and-subdivision-explained", "roland": "roland-v-accordion-fr1x-fr4x-fr8x",
 "outside": "tango-outside-argentina", "tangorhythm": "tango-rhythm-explained-marcato-syncopa", "tempo": "tempo-markings-and-rubato",
 "time": "time-signatures-explained", "transpose": "transposition-explained", "temperament": "tuning-systems-and-temperament-explained",
 "bayan": "what-is-a-bayan", "cadence": "what-is-a-cadence", "key": "what-is-a-key-signature", "nuevo": "what-is-nuevo-tango",
 "piazzolla": "who-was-astor-piazzolla"}

# article: (read next, accordions, scores, "all …" link, video)
ART = {
 # tango
 "libertango": ("piazzolla nuevo tangorhythm", "as-34-72-3b btn-kr-52-60-white", [484, 464, 472], "piazzolla", "trio"),
 "piazzolla": ("libertango nuevo quintet", "as-37-80-3a btn-kr-75-96-white", [464, 484, 458], "piazzolla", "trio"),
 "nuevo": ("piazzolla quintet listen", "as-37-80-3a btn-kr-76-96-red", [462, 461, 458], "piazzolla", "trio"),
 "quintet": ("piazzolla jazzbass bandoneon", "as-37-80-3a btn-kr-75-96-white", [472, 464, 481], "piazzolla", "trio"),
 "tangorhythm": ("listen rhythm libertango", "as-34-72-3b btn-62-60-red", [531, 484, 449], "tango", "trio"),
 "listen": ("history tangorhythm gardel", "as-34-72-3b btn-kr-52-60-red", [531, 464, 449], "tango", "trio"),
 "history": ("gardel listen outside", "as-34-72-3b btn-kr-52-60-red", [531, 449, 194], "tango", "trio"),
 "gardel": ("history listen piazzolla", "as-34-72-3b btn-kr-71-80-2-white", [531, 194, 449], "tango", "trio"),
 "outside": ("history piazzolla famous", "as-34-72-3b btn-kr-76-96-red", [198, 194, 104], "tango", "trio"),
 "bandoneon": ("concertina piazzolla similar", "as-34-72-3b btn-62-60-red", [473, 464, 484], "piazzolla", "trio"),
 # accordion
 "bass": ("fifths chords work", "as-34-72-3b hohner-bravo-41-120", [122, 592, 102], "all", "aleks"),
 "care": ("tuning mistakes dbcare", "cooperfisa-armoniosa-96 as-37-80-3a", [], "all", ""),
 "facts": ("demian work concertina", "as-30-60-2a btn-48-60-blue", [592, 353, 199], "all", "aleks"),
 "classical": ("bayan counterpoint famous", "hohner-bravo-41-120 btn-kr-75-96-white", [723, 608, 681], "classical", "aleks"),
 "norteno": ("diatonic hohner famous", "btn-62-60-red btn-48-60-blue", [280, 227], "folk", ""),
 "balkan": ("time modes famous", "btn-kr-52-60-red as-34-72-3b", [736, 99], "folk", ""),
 "registers": ("tuning work bass", "as-37-80-3a btn-kr-71-96-3-black", [630, 310, 86], "waltz", "aleks"),
 "grades": ("easy read classical", "as-30-60-2a hohner-bravo-34-80", [96, 102, 383], "all", ""),
 "tuning": ("registers temperament care", "as-34-60-3a cooperfisa-armoniosa-96", [630, 7, 200], "waltz", "aleks"),
 "bc": ("pianobutton bayan diatonic", "btn-62-60-blue btn-kr-52-60-white", [102, 563, 566], "all", "aleks"),
 "concertina": ("bandoneon similar demian", "btn-48-60-blue as-26-60-2a", [464, 473], "tango", ""),
 "demian": ("facts work concertina", "as-26-60-2a btn-48-60-blue", [351, 592], "all", ""),
 "diatonic": ("bc norteno pianobutton", "btn-62-60-blue btn-48-60-blue", [227, 541], "folk", ""),
 "easy": ("first read grades", "as-26-60-2a as-30-60-2a", [96, 102, 122], "easy", ""),
 "famous": ("classical facts balkan", "hohner-bravo-41-120 cooperfisa-italia-3", [199, 353, 464], "all", "aleks"),
 "free": ("easy read grades", "as-30-60-2a btn-62-60-blue", [96, 352, 75], "all", ""),
 "frompiano": ("pianobutton bass first", "as-30-60-2a as-34-60-2a", [102, 352, 383], "easy", ""),
 "work": ("registers bass care", "as-34-60-3a btn-62-60-red", [630, 102, 122], "all", "aleks"),
 "first": ("easy bass adult", "as-26-60-2a as-30-60-2a", [96, 95, 27], "easy", ""),
 "similar": ("concertina bandoneon bayan", "as-26-60-2a btn-48-60-blue", [473, 654], "all", "aleks"),
 "adult": ("frompiano first choose", "as-30-60-2a as-34-60-2a", [102, 122, 352], "easy", ""),
 "pianobutton": ("bc frompiano size", "as-37-80-3a btn-kr-71-80-2-black", [102, 327, 563], "all", "aleks"),
 "bayan": ("bc classical bass", "btn-kr-75-96-white btn-kr-76-96-red", [723, 206, 319], "classical", "aleks"),
 # buying
 "mistakes": ("choose cost size", "as-30-60-2a btn-62-60-blue", [], "", ""),
 "kids": ("size first easy", "as-26-48-60-2b hohner-bravo-26", [27, 664, 729], "easy", ""),
 "size": ("choose kids bass", "as-26-48-60-2b as-37-80-3a", [], "", ""),
 "exploring": ("choose cost adult", "as-30-60-2a btn-62-60-blue", [96, 102, 122], "easy", ""),
 "hohner": ("cost choose roland", "hohner-bravo-34-72 hohner-nova-iii-96", [], "", ""),
 "cost": ("mistakes choose hohner", "as-26-60-2a as-37-80-3a", [], "", ""),
 "choose": ("size mistakes pianobutton", "as-30-60-2a as-34-72-3b", [96, 102, 383], "all", ""),
 "roland": ("choose cost registers", "as-30-60-2a as-37-80-3a", [], "", ""),
 "violins": ("cello dbchoose dbfacts", "", [], "", "guennadi"),
 "dbchoose": ("dbwork cello dbcare", "", [], "", "guennadi"),
 # double bass
 "cello": ("dbwork dbchoose violins", "", [], "", "guennadi"),
 "bows": ("dbfirst dbwork jazzbass", "", [], "", "guennadi"),
 "dbcare": ("dbwork dbchoose care", "", [], "", "guennadi"),
 "dbfacts": ("dbwork cello jazzbass", "", [], "", "guennadi"),
 "jazzbass": ("bows quintet improv", "", [481, 690], "tango", "guennadi"),
 "dbwork": ("bows dbfirst dbcare", "", [], "", "guennadi"),
 "dbfirst": ("dbwork dbchoose bows", "", [], "", "guennadi"),
 # theory
 "fifths": ("key transpose bass", "as-34-72-3b hohner-bravo-41-120", [563, 566, 567], "all", ""),
 "counterpoint": ("harmony form classical", "", [599, 174, 59], "classical", ""),
 "dynamics": ("registers ornaments tempo", "", [89, 598, 2], "all", ""),
 "ear": ("intervals chords scales", "", [122, 352, 327], "easy", ""),
 "harmony": ("chords cadence counterpoint", "", [179, 62, 74], "classical", ""),
 "chords": ("intervals bass harmony", "as-34-60-2a as-34-72-3b", [122, 102, 26], "easy", ""),
 "read": ("time key easy", "", [96, 95, 27], "easy", ""),
 "improv": ("modes chords rhythm", "", [575, 399, 225], "all", ""),
 "intervals": ("ear chords scales", "", [352, 102, 122], "easy", ""),
 "scales": ("key modes fifths", "", [383, 174, 608], "classical", ""),
 "modes": ("scales improv balkan", "", [161, 654, 99], "folk", ""),
 "form": ("counterpoint cadence dynamics", "", [383, 259, 380], "classical", ""),
 "ornaments": ("dynamics tempo classical", "", [608, 606, 380], "classical", ""),
 "rhythm": ("time tangorhythm tempo", "", [343, 690, 349], "all", ""),
 "tempo": ("dynamics rhythm listen", "", [386, 513, 199], "all", ""),
 "time": ("rhythm balkan tempo", "", [102, 351, 592], "waltz", ""),
 "transpose": ("key fifths bc", "btn-62-60-blue btn-kr-52-60-white", [122, 563, 567], "all", ""),
 "temperament": ("tuning intervals work", "", [630, 59, 60], "classical", ""),
 "cadence": ("harmony chords form", "", [26, 383, 62], "classical", ""),
 "key": ("fifths scales read", "", [563, 564, 566], "all", ""),
}
DEFAULT = {
 "tango": ("listen history piazzolla", "as-34-72-3b btn-kr-52-60-red", [531, 484, 464], "tango", "trio"),
 "accordion": ("choose bass grades", "as-30-60-2a btn-62-60-blue", [96, 102, 122], "all", "aleks"),
 "buying": ("choose size cost", "as-30-60-2a btn-62-60-blue", [], "", ""),
 "bass": ("dbwork dbchoose bows", "", [], "", "guennadi"),
 "theory": ("read rhythm chords", "", [96, 102, 383], "all", ""),
}
CATNAME = {"tango": "Tango & Piazzolla", "accordion": "Accordion", "bass": "Double bass", "theory": "Music theory", "buying": "Buying guides"}

# ------------------------------------------------------------------ data from the site itself
def h1_of(slug):
    m = re.search(r"<h1[^>]*>(.*?)</h1>", rd(slug + ".html"), re.S)
    return re.sub(r"\s+", " ", m.group(1)).strip()

def categories():
    out = {}
    for tag in re.findall(r'<a class="post"[^>]*>', rd("blog.html")):
        out[re.search(r'href="([^"]+)\.html"', tag).group(1)] = re.search(r'data-cat="([^"]+)"', tag).group(1)
    return out

def models():
    out = {}
    for m in re.finditer(r'\{ id:"([^"]+)"(.*?)\n    origin:', rd("script.js"), re.S):
        g = lambda k: (re.search(r'\b%s:"([^"]*)"' % k, m.group(2)) or [None, ""])[1]
        out[m.group(1)] = dict(name=g("brand") + " " + g("name"), img=g("img"), page="shop-button.html" if g("kind") == "button" else "shop-piano.html")
    return out

def grades():
    d = json.loads(re.search(r"window\.ACCSG_DATA=(\{.*\});?\s*$", rd("scores-data.js"), re.S).group(1))
    return {s["id"]: s for s in d["scores"]}

CAT, MODEL, LIB, H1 = {}, {}, {}, {}

def full(k): return TITLE.get(k, k)
def art_link(k, cls=""):
    s = full(k)
    if s not in H1: H1[s] = h1_of(s)
    return '<a%s data-a="%s" href="%s.html">%s</a>' % (' class="%s"' % cls if cls else "", s, s, H1[s])
def readlist(keys): return '<ul class="readlist">' + "".join("<li>%s</li>" % art_link(k) for k in keys.split()) + "</ul>"
def grade_text(g): return "Grade " + g if g.isdigit() else g
def score_li(i):
    t, by = SCORE[i]; s = LIB[i]
    if not s["available"]: sys.exit("score %d has no file" % i)
    return ('<li><a translate="no" href="library.html?s=%d"><strong>%s</strong><em>%s</em></a><span class="g">%s</span></li>'
            % (i, esc(t), esc(by), grade_text(s["grade"])))
def model_a(i):
    m = MODEL[i]
    return ('<a class="xlacc" translate="no" href="%s?m=%s"><img src="images/products/thumb/%s" alt="" width="96" height="67" loading="lazy"><strong>%s</strong></a>'
            % (m["page"], i, m["img"], esc(m["name"])))
def watch_a(k):
    href, img, txt = WATCH[k]
    ext = ' target="_blank" rel="noopener"' if href.startswith("http") else ""
    return '<a class="xlvid" href="%s"%s><span class="xlthumb"><img src="%s" alt="" loading="lazy"><i>&#9654;</i></span><span>%s</span></a>' % (href, ext, img, txt)
def more(href, txt): return '<p class="xlmore"><a href="%s">%s</a></p>' % (href, txt)

def article_block(slug):
    key = next((k for k, v in TITLE.items() if v == slug), None)
    rel, shop, scores, m, vid = ART.get(key) or DEFAULT[CAT.get(slug, "accordion")]
    cols = []
    if scores or m:
        cols.append('<div class="xlcol"><h3>In the Score Library</h3>'
                    + ('<ul class="xlscores">' + "".join(score_li(i) for i in scores) + "</ul>" if scores else "")
                    + (more(*MORE[m]) if m else "") + "</div>")
    if shop:
        ids = shop.split()
        pages = sorted({MODEL[i]["page"] for i in ids}, reverse=True)
        cols.append('<div class="xlcol"><h3>In the shop</h3>' + "".join(model_a(i) for i in ids)
                    + "".join(more(p, "Piano accordions" if "piano" in p else "Button accordions") for p in pages) + "</div>")
    if vid: cols.append('<div class="xlcol"><h3>Watch and listen</h3>' + watch_a(vid) + "</div>")
    if CAT.get(slug) == "theory" and not shop:
        cols.append('<div class="xlcol"><h3>In the shop</h3>' + more("shop-piano.html", "Piano accordions") + more("shop-button.html", "Button accordions") + "</div>")
    x = '<!--xl:article--><div class="xl"><p class="eyebrow">Hear it, play it, see it</p><div class="xlgrid n%d">%s</div></div><!--/xl-->' % (len(cols), "".join(cols)) if cols else "<!--xl:article--><!--/xl-->"
    cards = "".join('<a class="relcard" href="%s.html"><span class="eyebrow" data-t="cat.%s">%s</span><strong>%s</strong></a>'
                    % (full(k), CAT[full(k)], esc(CATNAME[CAT[full(k)]]).replace("&amp;", "&"), re.search(r">(.*)</a>", art_link(k)).group(1)) for k in rel.split())
    return x + '<div class="rel"><p class="eyebrow" data-t="art.keep">Keep reading</p><div class="relgrid">' + cards + "</div></div>"

# ------------------------------------------------------------------ page blocks
def ask(cards):
    return '<div class="asks">' + "".join('<a class="ask" href="%s.html"><h3>%s</h3><p>%s</p></a>' % (full(k), q, a) for k, q, a in cards) + "</div>"
Q = {
 "pb": ("pianobutton", "Piano keys or buttons?", "Piano keys feel familiar. Buttons fit more notes under one hand."),
 "bc": ("bc", "B or C system?", "The same notes, mirrored. We teach B system."),
 "size": ("size", "What size fits?", "Go by the body, not the age. The top of the keyboard should sit below your chin."),
 "reeds": ("registers", "Two reeds or three?", "Each extra reed rank adds tone colours, and some weight."),
 "bass": ("bass", "How many bass buttons?", "48 to 72 covers most folk, pop and early exam pieces."),
 "cost": ("cost", "What should it cost?", "Most of the price difference is in the reeds and the assembly."),
 "bad": ("mistakes", "What goes wrong?", "Seven mistakes we see buyers make, and how to avoid them."),
}
def path(keys):
    return ('<div class="learnpath"><p class="eyebrow">Learn before you choose</p><h2>Six questions that pick the accordion for you.</h2>'
            + ask([Q[k] for k in keys.split()]) + "</div>")
def level(tier, h, p, links):
    return ('<section class="level" data-level="%s"><div class="levelhead"><div><h2>%s</h2><p>%s</p></div>%s</div><div class="shopgrid"></div></section>'
            % (tier, h, p, readlist(links)))
def shop_piano():
    return ('<div class="shoplevels" data-kind="piano">'
      + level("student", "First instruments", "For children from about seven and for adults starting out. Two reed ranks keep the weight down, and 48 to 60 basses cover the early grades.", "kids adult first")
      + level("intermediate", "When you want more colours", "A third reed rank gives you more registers to choose from, and 60 to 80 basses reach more keys.", "registers tuning fifths")
      + level("advanced", "For exams and the stage", "37 to 41 keys, seven registers and 80 to 120 basses: room for the upper grades and the classical repertoire.", "grades classical hohner")
      + level("orchestra", "For playing in an ensemble", "Treble side only, in soprano, alto, tenor or bass, so each player covers one voice of the score.", "work read")
      + "</div>")
def shop_button():
    return ('<div class="shoplevels" data-kind="button">'
      + level("student", "First button accordions", "Both play the same notes, but the rows are mirrored, so fingering learned on one does not carry over to the other. We teach B system. If you already play C system, stay with it.", "bc pianobutton first")
      + level("intermediate", "More registers, more reach", "Register switches change the tone colour, and a bigger left hand opens up more keys.", "registers bass tuning")
      + level("advanced", "For serious repertoire", "Five rows, 71 to 76 treble buttons and 96 basses give the range that larger pieces need.", "bayan classical hohner")
      + level("italian", "Why Italian is our top class", "Italian makers set the standard for build quality, and Cooperfisa is the one we recommend for a long-term instrument. It needs more care in Singapore's humidity: keep it in a dry box, or on a shelf with silica gel.", "care cost tuning")
      + "</div>")
def group(h, keys, extra=""): return "<div><h3>%s</h3>%s%s</div>" % (h, readlist(keys), extra)
def reading(kind):
    b = kind == "button"
    return ('<div class="reading"><p class="eyebrow">The reading list</p><h2>Know the instrument before and after you buy it.</h2><div class="readgrid">'
      + group("Choosing", "choose size cost mistakes exploring " + ("bc pianobutton" if b else "kids hohner pianobutton"))
      + group("Understanding the instrument", "work registers bass tuning " + ("bayan diatonic" if b else "facts"))
      + group("After you buy", "care first adult " + ("frompiano" if not b else "read"))
      + group("Music to play on it", "easy grades free famous", more("library.html", "Open the library"))
      + "</div></div>")
def library():
    def g(h, keys, href): return '<details class="story" open><summary>%s</summary>%s%s</details>' % (h, readlist(keys), more(href, "Show these scores"))
    return ('<section class="sec tight stories"><div class="wrap"><p class="eyebrow">Read while you play</p><h2>The stories behind the scores.</h2><div class="storygrid">'
      + g("Tango &amp; Piazzolla", "piazzolla libertango nuevo quintet tangorhythm bandoneon history listen", "library.html?genre=tango")
      + g("Classical and concert", "classical bayan counterpoint form ornaments", "library.html?genre=classical")
      + g("Folk, waltz and dance", "tuning balkan time famous", "library.html?genre=waltz,folk,polka,dance")
      + g("Starting out", "easy grades first read improv bass", "library.html?grade=2,3")
      + "</div></div></section>")
def home_paths():
    def c(h, keys, href, t): return '<div class="card"><h3>%s</h3>%s<a class="btn" href="%s">%s</a></div>' % (h, readlist(keys), href, t)
    return ('<section class="sec portal"><div class="wrap"><p class="eyebrow">Learn with us</p><h2>Where would you like to start?</h2><div class="grid g3" style="margin-top:34px">'
      + c("I want to learn to play", "adult kids first read easy", "lessons.html", "See lessons")
      + c("I want to choose an accordion", "choose size pianobutton bc cost", "shop-piano.html", "See instruments")
      + c("I want to understand the music", "listen piazzolla classical famous dbwork", "blog.html", "All articles")
      + "</div></div></section>")
def next_(keys, label="Read next"): return '<div class="readnext"><p class="eyebrow">%s</p>%s</div>' % (label, readlist(keys))
def play(ids, m): return '<div class="readnext"><p class="eyebrow">Play it yourself</p><ul class="xlscores">%s</ul>%s</div>' % ("".join(score_li(i) for i in ids), more(*MORE[m]))
def trio_block(): return '<div class="wrap readpair">' + next_("piazzolla libertango nuevo gardel history listen", "Read about this music") + play([464, 484, 531, 449], "tango") + "</div>"
def practice():
    return ('<div class="practice"><p class="eyebrow">Put it into practice</p><a class="btn" href="library.html">Open the library</a><a class="btn" href="shop-piano.html">Piano accordions</a>'
            '<a class="btn" href="shop-button.html">Button accordions</a><a class="btn" href="lessons.html">Lessons</a></div>')

BLOCKS = {
 "shop-piano.html": {"path": lambda: path("pb size reeds bass cost bad"), "levels": shop_piano, "reading": lambda: reading("piano")},
 "shop-button.html": {"path": lambda: path("pb bc size reeds bass cost"), "levels": shop_button, "reading": lambda: reading("button")},
 "library.html": {"stories": library},
 "index.html": {"v-hero": lambda: next_("history nuevo listen"), "v-trio": lambda: next_("piazzolla libertango quintet"), "v-guennadi": lambda: next_("dbwork jazzbass dbfacts"),
                "v-aleks": lambda: next_("bayan tuning famous"), "v-rotary": lambda: next_("tangorhythm outside bandoneon"), "paths": home_paths},
 "trio.html": {"music": trio_block, "v-rotary": lambda: next_("tangorhythm outside bandoneon")},
 "lessons.html": {"l-acc": lambda: next_("first adult kids"), "l-bass": lambda: next_("dbfirst dbchoose bows"), "l-piano": lambda: next_("read ear frompiano"),
                  "l-chamber": lambda: next_("rhythm counterpoint quintet"), "l-dance": lambda: next_("tangorhythm listen tempo"), "v-rotary": lambda: next_("tangorhythm outside bandoneon")},
 "about.html": {"a-aleks": lambda: next_("bayan classical famous"), "a-guennadi": lambda: next_("dbwork jazzbass dbfacts")},
 "blog.html": {"practice": practice},
}

def main():
    global CAT, MODEL, LIB
    CAT, MODEL, LIB = categories(), models(), grades()
    for k, v in TITLE.items():
        if v not in CAT: sys.exit("unknown article %s" % v)
    n = 0
    for f in sorted(glob.glob(os.path.join(ROOT, "*.html"))):
        page = os.path.basename(f); slug = page[:-5]; s = o = rd(page)
        if 'http-equiv="refresh"' in s: continue
        if page == "blog.html":
            s = re.sub(r'(data-t="blog\.all">All</span> )\d+', lambda m: m.group(1) + str(len(CAT)), s, count=1)
        if page in BLOCKS:
            for name, fn in BLOCKS[page].items():
                pat = re.compile(r"<!--xl:%s-->.*?<!--/xl-->" % re.escape(name), re.S)
                if len(pat.findall(s)) != 1: sys.exit("%s: marker xl:%s missing or repeated" % (page, name))
                s = pat.sub(lambda m: "<!--xl:%s-->%s<!--/xl-->" % (name, fn()), s)
        elif slug not in PAGES:
            s, c = re.subn(r'(?:<!--xl:article-->.*?<!--/xl-->)?<div class="rel">.*?</div></div>', lambda m: article_block(slug), s, count=1, flags=re.S)
            if c != 1: sys.exit("%s: no related-articles block" % page)
        if s != o: wr(page, s); n += 1
    print("crosslinks: %d pages updated, %d articles" % (n, len(CAT)))
    if "--check" in sys.argv: check()

def check():
    """Every article needs its own TITLE + ART entry, and a link from at least one page other than the journal index."""
    mapped = {v for k, v in TITLE.items() if k in ART}
    linked = {}
    for f in glob.glob(os.path.join(ROOT, "*.html")):
        page = os.path.basename(f)
        if page == "blog.html": continue
        for s in set(re.findall(r'data-a="([^"]+)"|class="relcard" href="([^"]+)\.html"', rd(page))):
            linked.setdefault(s[0] or s[1], set()).add(page)
    bad = ["%s: no entry in TITLE and ART, so it has only the default links" % s for s in sorted(CAT) if s not in mapped]
    bad += ["%s: no other page links to it" % s for s in sorted(CAT) if not linked.get(s, set()) - {s + ".html"}]
    print("\n".join(bad) if bad else "crosslinks check: every article has its own links, and is linked to")
    if bad: sys.exit(1)

if __name__ == "__main__":
    main()
