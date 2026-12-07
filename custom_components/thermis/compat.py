"""Native schema library on current HA; compatibility with supported older HA."""

try:
    import probatio as vol
except ImportError:
    pass

__all__ = ["vol"]
