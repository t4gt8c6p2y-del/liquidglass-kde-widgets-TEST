.pragma library

// Short clipboard keys <-> plasmoid config keys. Must match the keys written by
// GlassAppearancePage._serialize() (and the variants' serializeExtras).
const KEYS = {
    s: "styleMode",
    a: "appearance",
    cr: "cornerRadius",
    rn: "roundnessX10",
    ta: "tintAlphaPct",
    rt: "refractThickness",
    ri: "refractIORx100",
    rs: "refractScale",
    ca: "chromaStrengthPct",
    ss: "specStrengthPct",
    ba: "blurAlgorithm",
    br: "blurRadiusPx",
    rr: "realtimeRefraction",
    ob: "opaqueBackground",
    gf: "glyphFont",
    tt: "textTintPct",
    tc: "textColor",
    rc: "ringColor",
    se: "saverColorEnabled",
    sc: "saverColor"
}

// Written by the widget itself (see WidgetActions.qml), never copied as
// ordinary settings.
const GEOMETRY_KEYS = ["widgetGeometry", "widgetGeometryRequest"]

// Every real setting of a widget: all tabs, without the "<key>Default"
// companions that KConfigPropertyMap also lists.
function settingKeys(config) {
    const keys = config.keys()
    return keys.filter(k => GEOMETRY_KEYS.indexOf(k) < 0
        && !(k.endsWith("Default") && keys.indexOf(k.slice(0, -7)) >= 0))
}

// Returns the copied object, or null if the text isn't one.
function parse(text) {
    let o
    try { o = JSON.parse(text) } catch (e) { return null }
    if (!o || typeof o !== "object" || o.s === undefined) return null
    return o
}

// All settings, size and position only go to the same kind of widget.
function isSameWidget(o, pluginId) {
    return o.id === pluginId && !!o.cfg
}

function applyAll(config, values) {
    for (const k of settingKeys(config)) {
        if (values[k] !== undefined) config[k] = values[k]
    }
}

// "x,y,w,h" -> [x, y, w, h], or null.
function geometry(text) {
    if (!text) return null
    const g = String(text).split(",").map(Number)
    if (g.length !== 4 || !g.every(n => isFinite(n)) || g[2] <= 0 || g[3] <= 0) return null
    return g
}

// Applies only the style of a copied object (used between different widgets).
// Keys the widget doesn't have are skipped.
function applyStyle(config, o) {
    for (const k in KEYS) {
        if (o[k] === undefined) continue
        const name = KEYS[k]
        if (config[name] === undefined) continue
        config[name] = o[k]
    }
}
