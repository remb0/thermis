import importlib.util
import sys
from pathlib import Path

core = Path(__file__).parents[1] / "custom_components/thermis/core"
spec = importlib.util.spec_from_file_location("thermis_core", core / "__init__.py", submodule_search_locations=[str(core)])
module = importlib.util.module_from_spec(spec)
sys.modules["thermis_core"] = module
spec.loader.exec_module(module)
