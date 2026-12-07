"""Self-contained Lit panel and dashboard card; patterned after ZEPHYR (MIT)."""

from pathlib import Path

from homeassistant.core import HomeAssistant

from .const import DOMAIN, VERSION


async def register_panel(hass: HomeAssistant, entry_id: str) -> None:
    if "frontend" not in hass.config.components or hass.http is None:
        return
    from homeassistant.components import panel_custom
    from homeassistant.components.frontend import add_extra_js_url
    from homeassistant.components.http import StaticPathConfig

    data = hass.data.setdefault(DOMAIN + "_panel", {"static": False, "entries": set(), "registered": False})
    if not data["static"]:
        await hass.http.async_register_static_paths(
            [StaticPathConfig("/" + DOMAIN + "_static", str(Path(__file__).parent / "frontend"), cache_headers=False)]
        )
        add_extra_js_url(hass, f"/{DOMAIN}_static/{DOMAIN}-panel.js?v={VERSION}")
        data["static"] = True
    if not data["registered"]:
        await panel_custom.async_register_panel(
            hass,
            frontend_url_path=DOMAIN,
            webcomponent_name=DOMAIN + "-panel",
            sidebar_title=DOMAIN.upper(),
            sidebar_icon="mdi:fire" if DOMAIN == "thermis" else "mdi:fan",
            module_url=f"/{DOMAIN}_static/{DOMAIN}-panel.js?v={VERSION}",
            require_admin=False,
            config={"version": VERSION},
        )
        data["registered"] = True
    data["entries"].add(entry_id)


def remove_panel(hass: HomeAssistant, entry_id: str) -> None:
    data = hass.data.get(DOMAIN + "_panel")
    if data:
        data["entries"].discard(entry_id)
        if not data["entries"] and data["registered"]:
            from homeassistant.components.frontend import async_remove_panel

            async_remove_panel(hass, DOMAIN, warn_if_unknown=False)
            data["registered"] = False
