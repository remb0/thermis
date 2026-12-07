"""Qualified observation sensors; no duplicate Energy consumption counters."""

from homeassistant.components.sensor import SensorEntity

from .entity import Entity


async def async_setup_entry(hass, entry, async_add_entities):
    c = entry.runtime_data
    async_add_entities(
        [
            Sensor(c, key, name, unit)
            for key, name, unit in [
                ("mode", "Mode", None),
                ("price", "Current price", "€/m³" if c.settings.get("gas_meter") is not None else "€/kWh"),
                ("amount_observed_today", "Observed consumption today", "m³" if "gas_meter" in c.settings else "kWh"),
                ("cost_observed_today", "Observed cost today", "EUR"),
            ]
        ]
    )


class Sensor(Entity, SensorEntity):
    def __init__(self, c, key, name, unit):
        super().__init__(c, key, name)
        self._attr_native_unit_of_measurement = unit

    @property
    def native_value(self):
        d = self.coordinator.data or {}
        return d.get(self.key) if self.key in ("mode", "price") else d.get("totals", {}).get(self.key)

    @property
    def extra_state_attributes(self):
        return {
            "coverage": "observed intervals only",
            "provenance": "measured delta / calculated cost",
            "energy_dashboard_duplicate": False,
        }
