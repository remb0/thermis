"""UI setup and options derived from the same validated settings catalogue."""

from __future__ import annotations

import voluptuous as vol
from homeassistant.config_entries import ConfigFlow, OptionsFlowWithReload
from homeassistant.core import callback
from homeassistant.helpers import selector

from .const import DOMAIN
from .core.fields import FIELDS
from .core.settings import InvalidSettings, defaults, validate


def schema(values: dict) -> vol.Schema:
    fields = {}
    for f in FIELDS:
        key = f["key"]
        kind = f["kind"]
        if kind == "zones":
            continue  # Zone entities are added through the structured panel editor.
        if kind == "entity":
            field = selector.EntitySelector(selector.EntitySelectorConfig(domain=f["domains"]))
        elif kind == "number":
            field = selector.NumberSelector(
                selector.NumberSelectorConfig(min=f["minimum"], max=f["maximum"], step="any", mode=selector.NumberSelectorMode.BOX)
            )
        elif kind == "select":
            field = selector.SelectSelector(selector.SelectSelectorConfig(options=f["options"]))
        elif kind == "boolean":
            field = selector.BooleanSelector()
        else:
            field = selector.TextSelector()
        marker = vol.Optional(key, description={"suggested_value": values.get(key, f["default"])})
        fields[marker] = field
    return vol.Schema(fields)


class Flow(ConfigFlow, domain=DOMAIN):  # type: ignore[call-arg]  # HA registers domains dynamically.
    VERSION = 1

    async def async_step_user(self, user_input=None):
        errors = {}
        if user_input is not None:
            try:
                settings = validate(user_input)
                settings["mode"] = "shadow"
            except InvalidSettings:
                errors["base"] = "invalid_settings"
            else:
                await self.async_set_unique_id(DOMAIN)
                self._abort_if_unique_id_configured()
                return self.async_create_entry(title=DOMAIN.upper(), data={}, options=settings)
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
                settings = validate(user_input, dict(self.config_entry.options))
            except InvalidSettings:
                errors["base"] = "invalid_settings"
            else:
                return self.async_create_entry(data=settings)
        return self.async_show_form(step_id="init", data_schema=schema(dict(self.config_entry.options)), errors=errors)
