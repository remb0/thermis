"""UI setup and options derived from the same validated settings catalogue."""

from __future__ import annotations

from homeassistant.config_entries import ConfigFlow, OptionsFlowWithReload
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import selector
from homeassistant.util import dt as dt_util

from .compat import vol
from .const import DOMAIN
from .core.fields import FIELDS
from .core.settings import InvalidSettings, defaults, overrides, validate
from .dates import normalize_dates


def schema(values: dict) -> vol.Schema:
    fields = {}
    for f in FIELDS:
        key = f["key"]
        kind = f["kind"]
        if kind in ("zones", "airco_units", "zone_choices"):
            continue  # Zone entities are added through the structured panel editor.
        if kind == "sheet_entry":
            field = selector.ConfigEntrySelector(selector.ConfigEntrySelectorConfig(integration="google_sheets"))
        elif kind == "entities":
            field = selector.EntitySelector(selector.EntitySelectorConfig(domain=f["domains"], multiple=True))
        elif kind == "integration":
            field = selector.ConfigEntrySelector(selector.ConfigEntrySelectorConfig(integration=f["integration"]))
        elif kind == "entity":
            field = selector.EntitySelector(selector.EntitySelectorConfig(domain=f["domains"]))
        elif kind == "number":
            field = selector.NumberSelector(
                selector.NumberSelectorConfig(min=f["minimum"], max=f["maximum"], step="any", mode=selector.NumberSelectorMode.BOX)
            )
        elif kind in ("select", "weekdays", "choices"):
            field = selector.SelectSelector(selector.SelectSelectorConfig(options=f["options"], multiple=kind in ("weekdays", "choices")))
        elif kind == "boolean":
            field = selector.BooleanSelector()
        elif kind == "datetime":
            field = selector.TextSelector(selector.TextSelectorConfig(type=selector.TextSelectorType.DATETIME_LOCAL))
        elif kind == "time":
            field = selector.TimeSelector()
        else:
            field = selector.TextSelector()
        suggested = values.get(key, f["default"])
        if kind == "datetime" and suggested:
            suggested = dt_util.as_local(dt_util.parse_datetime(suggested)).strftime("%Y-%m-%dT%H:%M")
        marker = vol.Optional(key, description={"suggested_value": suggested})
        fields[marker] = field
    return vol.Schema(fields)


class Flow(ConfigFlow, domain=DOMAIN):  # type: ignore[call-arg]  # HA registers domains dynamically.
    VERSION = 1

    async def async_step_user(self, user_input=None):
        errors = {}
        if user_input is not None:
            try:
                settings = validate(normalize_dates(user_input))
                settings["mode"] = "shadow"
            except (InvalidSettings, HomeAssistantError):
                errors["base"] = "invalid_settings"
            else:
                await self.async_set_unique_id(DOMAIN)
                self._abort_if_unique_id_configured()
                return self.async_create_entry(title=DOMAIN.upper(), data={}, options=overrides(settings))
        return self.async_show_form(step_id="user", data_schema=schema(defaults()), errors=errors)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return Options()


class Options(OptionsFlowWithReload):
    async def async_step_init(self, user_input=None):
        errors = {}
        if user_input is not None:
            try:
                settings = validate(normalize_dates(user_input), dict(self.config_entry.options))
            except (InvalidSettings, HomeAssistantError):
                errors["base"] = "invalid_settings"
            else:
                return self.async_create_entry(data=overrides(settings))
        return self.async_show_form(step_id="init", data_schema=schema(dict(self.config_entry.options)), errors=errors)
