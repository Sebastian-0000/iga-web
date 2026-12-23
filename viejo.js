/* Va aparte y en JavaScript antiguo: si el sistema es muy viejo, iga.js ni siquiera se entiende y la pantalla quedaría en blanco. */
if (typeof encender === "undefined" || typeof WebAssembly === "undefined") {
  document.body.innerHTML = "<div style='padding:64px 24px;font:17px/1.5 -apple-system,sans-serif;color:#eee;background:#0f0f14;min-height:100%'><b>Tu iPhone necesita una versión más nueva de iOS</b><br><br>IGA funciona con iOS 16.4 o más reciente. Se actualiza en Configuración ▸ General ▸ Actualización de software.</div>";
}
