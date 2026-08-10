"""Catálogo unificado: FredOrange (1994-2018) + starbucks-mugs.com (Been There 2018-2026)."""
import csv, json, re, unicodedata, collections
import geonamescache

SP = "/tmp/claude-0/-home-user-Starmugs-map/813e3aa7-3848-562d-b522-93f7a0194048/scratchpad"
OUT = "/home/user/Starmugs-map/src/data"

COLLECTIONS = {
    "94 CITY MUG Collector Seris":         ("collector",       "Collector Series",   16, "1994-2002"),
    "94 Collectors Series City Mini Mugs": ("collector-mini",  "Collector Mini",      3, "1994-2002"),
    "97 States of Bean Mugs":              ("states-bean",     "States of Bean",     16, "1997"),
    "99 Series City Mugs":                 ("99-city",         "Serie 99",           16, "1999"),
    "99 Series State Mugs":                ("99-city",         "Serie 99",           16, "1999"),
    "02 Skyline Series City Mugs":         ("skyline",         "Skyline",            16, "2002-2004"),
    "02 Skyline Series City Mini Mugs":    ("skyline-mini",    "Skyline Mini",        3, "2002-2004"),
    "02 Skyline Series City Giant Mugs":   ("skyline-giant",   "Skyline Giant",      20, "2002-2004"),
    "03 Series City Scenes":               ("city-scenes",     "City Scenes",        16, "2003-2006"),
    "03 Series City Scenes Mini":          ("city-scenes-mini","City Scenes Mini",    3, "2003-2006"),
    "06 Architecture Series":              ("architecture",    "Architecture",       16, "2006-2008"),
    "06 Architecture Series Mini":         ("architecture-mini","Architecture Mini",  3, "2006-2008"),
    "07 Series City Parks":                ("city-parks",      "City Parks",         16, "2007"),
    "08 Icon Edition":                     ("icon",            "Icon",               16, "2008-2013"),
    "08 Icon Edition Mini":                ("icon-mini",       "Icon Mini",           3, "2008-2013"),
    "13 You Are Here Series":              ("yah",             "You Are Here",       14, "2013-2018"),
    "13 YAH Series Mini":                  ("yah-mini",        "You Are Here Mini",   3, "2013-2018"),
    "14 YAH ornaments":                    ("yah-ornament",    "YAH Ornament",        2, "2014-2018"),
    "Relief Series":                       ("relief",          "Relief",             16, "2010-2026"),
    "Japan Country Series":                ("japan-country",   "Japan Country",      12, "regional"),
}
BT = ("been-there", "Been There", 14, "2018-2026")
BT_ORN = ("been-there-ornament", "Been There Ornament", 2, "2018-2026")

COLLECTION_META = {}
for cid, name, oz, era in list(COLLECTIONS.values()) + [BT, BT_ORN]:
    COLLECTION_META[cid] = {"id": cid, "name": name, "oz": oz, "era": era}

CONTINENT_ES = {"NA": "América del Norte", "SA": "América del Sur", "EU": "Europa",
                "AS": "Asia", "AF": "África", "OC": "Oceanía"}

COUNTRY_FIX = {
    "USA": "US", "United States": "US", "United Kingdom": "GB", "England": "GB",
    "Scotland": "GB", "Wales": "GB", "Great Britain": "GB", "South Korea": "KR",
    "Korea": "KR", "Russia": "RU", "Czech Republic": "CZ", "Vietnam": "VN",
    "Taiwan": "TW", "Hong Kong": "HK", "Macau": "MO", "Macao": "MO", "UAE": "AE",
    "United Arab Emirates": "AE", "Netherlands": "NL", "Turkey": "TR",
    "Brasil": "BR", "Brazil": "BR", "Mexico": "MX", "Peru": "PE", "Panama": "PA",
    "Puerto Rico": "PR", "Curacao": "CW", "Aruba": "AW", "Bahamas": "BS",
    "Trinidad & Tobago": "TT", "Turks & Caicos Islands": "TC",
    "Cayman Islands": "KY", "Dominican Republic": "DO", "Costa Rica": "CR",
    "El Salvador": "SV", "Saudi Arabia": "SA", "South Africa": "ZA",
    "New Zealand": "NZ", "Bolivia": "BO", "Various": None,
}

US_STATES = {
    "Alabama": (32.8, -86.8), "Alaska": (64.0, -152.0), "Arizona": (34.3, -111.7),
    "Arkansas": (34.9, -92.4), "California": (37.2, -119.5), "Colorado": (39.0, -105.5),
    "Connecticut": (41.6, -72.7), "Delaware": (39.0, -75.5), "Florida": (28.6, -82.4),
    "Georgia": (32.6, -83.4), "Hawaii": (20.3, -156.4), "Idaho": (44.4, -114.6),
    "Illinois": (40.0, -89.2), "Indiana": (39.9, -86.3), "Iowa": (42.1, -93.5),
    "Kansas": (38.5, -98.4), "Kentucky": (37.5, -85.3), "Louisiana": (31.1, -92.0),
    "Maine": (45.4, -69.2), "Maryland": (39.0, -76.8), "Massachusetts": (42.3, -71.8),
    "Michigan": (44.3, -85.4), "Minnesota": (46.3, -94.3), "Mississippi": (32.7, -89.7),
    "Missouri": (38.4, -92.5), "Montana": (47.0, -109.6), "Nebraska": (41.5, -99.8),
    "Nevada": (39.3, -116.6), "New Hampshire": (43.7, -71.6), "New Jersey": (40.2, -74.7),
    "New Mexico": (34.4, -106.1), "New York": (43.0, -75.5), "North Carolina": (35.5, -79.4),
    "North Dakota": (47.4, -100.5), "Ohio": (40.3, -82.8), "Oklahoma": (35.6, -97.5),
    "Oregon": (43.9, -120.6), "Pennsylvania": (40.9, -77.8), "Rhode Island": (41.7, -71.6),
    "South Carolina": (33.9, -80.9), "South Dakota": (44.4, -100.2),
    "Tennessee": (35.8, -86.4), "Texas": (31.5, -99.3), "Utah": (39.3, -111.7),
    "Vermont": (44.1, -72.7), "Virginia": (37.5, -78.9), "Washington": (47.4, -120.5),
    "West Virginia": (38.6, -80.6), "Wisconsin": (44.6, -89.7), "Wyoming": (43.0, -107.6),
    "District of Columbia": (38.9, -77.0),
}

# Casos que la base de ciudades no resuelve bien
OVERRIDES = {
    "Illionis": ("Illinois", "US"), "Ohiio": ("Ohio", "US"), "Fukaoka": ("Fukuoka", "JP"),
    "Punta Del Este": ("Punta del Este", "UY"), "Sarawak": ("Kuching", "MY"),
    "Sabah": ("Kota Kinabalu", "MY"), "Johor": ("Johor Bahru", "MY"),
    "Perlis": ("Kangar", "MY"), "Kedah": ("Alor Setar", "MY"), "Pahang": ("Kuantan", "MY"),
    "Boracay": ("Malay", "PH"), "Pike Place": ("Seattle", "US"),
    "Tottori-Ken": ("Tottori", "JP"), "Atlantic Canada": ("Halifax", "CA"),
    "San Miguel": ("San Miguel de Allende", "MX"),
    "Antigua Guatemala": ("Antigua Guatemala", "GT"),
    "Santiago de los Caballeros": ("Santiago de los Caballeros", "DO"),
    "Luang Prabang": ("Luang Prabang", "LA"),
    "Hokkaido": ("Sapporo", "JP"), "Japan Winter": ("Japan", "JP"),
    "Japan Spring Edition": ("Japan", "JP"), "Japan Summer": ("Japan", "JP"),
    "Japan Autumn": ("Japan", "JP"), "Japan 2": ("Japan", "JP"),
    "Louisiana": ("Louisiana", "US"),
}
SHIPS = ("of the Seas", "Norwegian", "Allure", "Icon of", "Star Of", "Cruise")
# Lugares de ficción (Disney / Star Wars): no van al mapa
FICTION = {"Wakanda", "Arendelle", "Coruscant", "Jakku", "Ahch-To", "Tatooine",
           "Hoth", "Endor", "Naboo", "Dagobah", "Batuu", "Mustafar", "Bespin",
           "Kashyyyk", "Alderaan", "Crait", "Scarif", "Kamino", "Geonosis"}

gc = geonamescache.GeonamesCache()
CITIES, COUNTRIES = gc.get_cities(), gc.get_countries()

def norm(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9 ]", " ", s.lower())).strip()

CITY_INDEX = collections.defaultdict(list)
for c in CITIES.values():
    entry = (c["population"], c["latitude"], c["longitude"], c["countrycode"])
    CITY_INDEX[norm(c["name"])].append(entry)
    for alt in (c.get("alternatenames") or []):
        if alt:
            CITY_INDEX[norm(alt)].append(entry)

COUNTRY_BY_NAME = {norm(i["name"]): cc for cc, i in COUNTRIES.items()}
for k, v in COUNTRY_FIX.items():
    if v:
        COUNTRY_BY_NAME[norm(k)] = v

COUNTRY_CENTER = {}
for c in CITIES.values():
    cc = c["countrycode"]
    if cc not in COUNTRY_CENTER or c["population"] > COUNTRY_CENTER[cc][2]:
        COUNTRY_CENTER[cc] = (c["latitude"], c["longitude"], c["population"])

def cc_of(name):
    n = name.strip()
    if n in COUNTRY_FIX:
        return COUNTRY_FIX[n]
    return COUNTRY_BY_NAME.get(norm(n))

locations, pieces = {}, []
unresolved = collections.Counter()

CITY_POINTS = [(c["latitude"], c["longitude"], c["countrycode"]) for c in CITIES.values()]

def nearest_cc(lat, lng):
    """País más cercano a unas coordenadas (para universidades, regiones, etc.)."""
    best, bd = None, 1e18
    for clat, clng, ccc in CITY_POINTS:
        d = (clat - lat) ** 2 + (clng - lng) ** 2
        if d < bd:
            bd, best = d, ccc
    return best

def add_location(raw_name, cc, hint_ll=None):
    """Registra (o reutiliza) una ubicación y devuelve su clave."""
    name = raw_name.strip()
    if name in OVERRIDES:
        name, cc = OVERRIDES[name][0], OVERRIDES[name][1] or cc
    kind, lat, lng = "city", None, None

    # 1) estado de EE. UU.
    if name in US_STATES and cc in (None, "US"):
        kind, cc, (lat, lng) = "state", "US", US_STATES[name]
    # 2) país
    elif cc_of(name) and (cc is None or cc_of(name) == cc):
        cc = cc_of(name)
        kind = "country"
        if cc in COUNTRY_CENTER:
            lat, lng, _ = COUNTRY_CENTER[cc]
    # 3) ciudad
    if lat is None:
        cands = [x for x in CITY_INDEX.get(norm(name), []) if cc is None or x[3] == cc]
        if not cands:
            cands = CITY_INDEX.get(norm(name), [])
        if cands:
            best = max(cands, key=lambda x: x[0])
            lat, lng, cc = best[1], best[2], cc or best[3]
    # 4) coordenadas del scrape (universidades, parques, regiones)
    if lat is None and hint_ll:
        lat, lng = hint_ll[0], hint_ll[1]
        kind = "spot"
    if lat is None and cc in COUNTRY_CENTER:
        lat, lng, _ = COUNTRY_CENTER[cc]
        kind = "country" if kind == "city" else kind
    if lat is None:
        unresolved[raw_name] += 1
        return None
    # 5) si aún no sabemos el país, deducirlo de las coordenadas
    if cc is None:
        cc = nearest_cc(lat, lng)
    if cc is None:
        unresolved[raw_name] += 1
        return None

    key = f"{cc}:{norm(name)}"
    if key not in locations:
        locations[key] = {
            "k": key, "n": name, "cc": cc,
            "co": COUNTRIES.get(cc, {}).get("name", cc),
            "ct": CONTINENT_ES.get(COUNTRIES.get(cc, {}).get("continentcode", ""), "Otros"),
            "lat": round(lat, 4), "lng": round(lng, 4), "kind": kind,
        }
    return key

# ── FredOrange ───────────────────────────────────────────────────────
for r in csv.DictReader(open(f"{SP}/fredmug/FredorangeMug.csv", encoding="utf-8")):
    meta = COLLECTIONS.get(r["Edition"])
    if not meta:
        continue
    city, country = r["City"].strip(), r["Country"].strip()
    if not city or not country:
        continue
    if city == "Various":
        city = country  # taza de país (ej. "South Africa - Bushveld Fauna")
    cc = cc_of(country)
    if not cc:
        unresolved[country] += 1
        continue
    k = add_location(city, cc)
    if k:
        pieces.append({"c": meta[0], "l": k, "n": r["Name"].strip()})

# ── Been There ───────────────────────────────────────────────────────
bt = json.load(open(f"{SP}/sbmugs/data/final_data.json"))
skipped = collections.Counter()
for raw, v in bt.items():
    title = v.get("title") or ""
    if any(s in raw for s in SHIPS):
        skipped["cruceros"] += 1
        continue  # cruceros: no son un lugar del mapa
    if raw in FICTION:
        skipped["ficción"] += 1
        continue
    cid = BT[0]
    if "Ornament" in title:
        cid = BT_ORN[0]
    base = re.sub(r"\s+\d+$", "", raw).strip()          # "Alabama 2" -> "Alabama"
    base = re.sub(r"\\u00a0", " ", base).strip()
    k = add_location(base, None, v.get("latlong"))
    if k:
        pieces.append({"c": cid, "l": k, "n": raw})

# ── Been There Ornaments (2 oz) ──────────────────────────────────────
# El scrape de Been There no incluye la categoría de ornaments. Documentado:
# el lanzamiento 2018 cubrió los 50 estados de EE. UU., 10 ciudades de EE. UU.,
# Canadá (país), 4 ciudades canadienses y Pike Place. Solo cargamos los que
# están nombrados en la fuente; los 14 restantes quedan pendientes.
for state in US_STATES:
    if state == "District of Columbia":
        continue
    k = add_location(state, "US")
    if k:
        pieces.append({"c": BT_ORN[0], "l": k, "n": f"{state} Ornament"})
for extra, cc in [("Canada", "CA"), ("Pike Place", "US")]:
    k = add_location(extra, cc)
    if k:
        pieces.append({"c": BT_ORN[0], "l": k, "n": f"{extra} Ornament"})

# ── Salida ───────────────────────────────────────────────────────────
by_col = collections.Counter(p["c"] for p in pieces)
print(f"piezas: {len(pieces)} | ubicaciones: {len(locations)}")
print(f"sin resolver: {sum(unresolved.values())} -> {list(unresolved)[:15]}")
print()
for cid, meta in COLLECTION_META.items():
    if by_col[cid]:
        print(f"  {by_col[cid]:5d}  {meta['name']} ({meta['oz']} oz, {meta['era']})")

kinds = collections.Counter(l["kind"] for l in locations.values())
conts = collections.Counter(l["ct"] for l in locations.values())
print("\ntipos de ubicación:", dict(kinds))
print("continentes:", dict(conts))

json.dump({"collections": COLLECTION_META,
           "locations": list(locations.values()),
           "pieces": pieces},
          open(f"{SP}/catalog_full.json", "w"), ensure_ascii=False)
print("\n-> catalog_full.json")
