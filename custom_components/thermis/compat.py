"""Native schema library on current HA; compatibility with supported older HA."""

try:
    import probatio as vol
except ImportError:
    import voluptuous as vol  # noqa: F401 - intentional compatibility re-export

__all__ = ["vol"]
