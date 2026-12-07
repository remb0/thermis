import asyncio
import sys
import tempfile
from pathlib import Path
from types import MappingProxyType
from unittest.mock import AsyncMock, patch

from homeassistant.config_entries import ConfigEntries, ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry, device_registry, entity_registry, frame


async def check(domain):
    sys.path.insert(0, str(Path.cwd()))
    module = __import__("custom_components." + domain + ".coordinator", fromlist=["Coordinator"])
    settings_module = __import__("custom_components." + domain + ".core.settings", fromlist=["defaults"])
    flow_module = __import__("custom_components." + domain + ".config_flow", fromlist=["schema"])
    with tempfile.TemporaryDirectory() as folder:
        hass = HomeAssistant(folder)
        hass.config_entries = ConfigEntries(hass, {})
        await hass.config_entries.async_initialize()
        frame.async_setup(hass)
        device_registry.async_setup(hass)
        await area_registry.async_load(hass)
        await device_registry.async_load(hass)
        await entity_registry.async_load(hass)
        settings = settings_module.defaults()
        settings["zones"] = [
            {
                "id": "example",
                "name": "Example",
                "temperature": "sensor.example_temp",
                "humidity": "sensor.example_humidity",
                "actuator": "climate.example" if domain == "thermis" else "fan.example",
            }
        ]
        entry = ConfigEntry(
            domain=domain,
            version=1,
            minor_version=1,
            data={},
            options=settings,
            source="user",
            title=domain,
            unique_id=domain,
            discovery_keys=MappingProxyType({}),
            subentries_data=[],
        )
        hass.states.async_set("sensor.example_temp", "19", {"unit_of_measurement": "°C"})
        hass.states.async_set("sensor.example_humidity", "60", {"unit_of_measurement": "%"})
        hass.states.async_set("climate.example", "heat", {"temperature": 20, "min_temp": 7, "max_temp": 30})
        hass.states.async_set("fan.example", "on", {"percentage": 30})
        c = module.Coordinator(hass, entry)
        entry.runtime_data = c
        await c.restore()
        data = await c._async_update_data()
        assert data["mode"] == "shadow" and data["armed"] is False
        assert data["zones"][0]["temperature"] == 19
        assert flow_module.schema(settings)({"mode": "shadow"})["mode"] == "shadow"
        with patch("homeassistant.core.ServiceRegistry.async_call", new_callable=AsyncMock) as send:
            assert (await c.request("example", 20 if domain == "thermis" else 60, approved=True))["sent"] is False
            send.assert_not_awaited()
        await c.save()
        await hass.async_stop(force=True)
        print(domain, "Home Assistant 2026.12.0 coordinator, schema, persistence and shadow safety: PASS")


asyncio.run(asyncio.wait_for(check("thermis"), 30))
