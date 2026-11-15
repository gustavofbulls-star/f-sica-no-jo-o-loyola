// School mods: extra geometry/NPC tweaks injected into the prebuilt school bundle.
// __JLT (THREE classes from the bundle) is set by build-host.py right before the world builder.
window.__JL_MODS_LIST = window.__JL_MODS_LIST || [];
window.__JL_MODS = function (w, scene, quality) {
  var T = window.__JLT;
  for (var i = 0; i < window.__JL_MODS_LIST.length; i++) {
    try { window.__JL_MODS_LIST[i](w, scene, T, quality); }
    catch (e) { console.error("[mods]", e); }
  }
};
