from thermis_core.absence import Absence
from thermis_core.settings import defaults, overrides


def test_auto_vacation_is_off_by_default_and_unknown_does_not_count_as_empty():
    assert defaults()["vacation_when_away"] is False
    detector = Absence()
    assert not detector.update(100000, None, True)["active"]
    assert detector.update(200000, 0, False)["since"] is None


def test_full_day_with_zero_people_activates_and_return_clears_automatic_flag():
    detector = Absence()
    for now in range(100000, 186401, 60):
        result = detector.update(now, 0, True)
    assert result["active"]
    restored = Absence(detector.dump())
    assert restored.update(186500, 0, True)["active"]
    assert restored.update(186501, 1, True)["active"] is False


def test_an_unobserved_day_cannot_establish_absence_and_defaults_are_not_stored_as_overrides():
    detector = Absence()
    detector.update(100000, 0, True)
    assert not detector.update(186401, 0, True)["active"]
    settings = defaults()
    assert overrides(settings) == {}
    settings["vacation_when_away"] = True
    assert overrides(settings) == {"vacation_when_away": True}
