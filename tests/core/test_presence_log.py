from datetime import datetime
from zoneinfo import ZoneInfo

from thermis_core.decision_log import DecisionLog, safe_text
from thermis_core.presence import presence_report
from thermis_core.settings import defaults


def settings():
    return {**defaults(), "office_schedule_enabled": True}


def test_office_expectation_never_overrides_actual_person_or_claims_unknown_as_away():
    now = datetime(2026, 12, 8, 8, 0, tzinfo=ZoneInfo("Europe/Amsterdam"))
    home, _ = presence_report(now, settings(), "home", {}, {})
    assert home["person_home"] is True and home["occupied"] is True and home["office_expected_away"]
    unknown, _ = presence_report(now, settings(), "unavailable", {}, {})
    assert unknown["occupied"] is None and unknown["person_home"] is None
    away, _ = presence_report(now, settings(), "Kantoor", {}, {})
    assert away["person_home"] is False and away["occupied"] is False
    assert away["office_expected_return"].endswith("17:00:00+01:00")


def test_motion_can_show_occupancy_without_identifying_the_away_person():
    now = datetime(2026, 12, 8, 8, 0, tzinfo=ZoneInfo("Europe/Amsterdam"))
    at = now.timestamp()
    result, memory = presence_report(now, settings(), "not_home", {"binary_sensor.hall": {"state": "on", "changed": at - 60}}, {})
    assert result["person_home"] is False and result["occupied"] is True and result["basis"] == "motion_someone_home"
    off, _ = presence_report(now, settings(), "not_home", {"binary_sensor.hall": {"state": "off", "changed": at}}, {})
    assert not off["motion_recent"]
    expired, _ = presence_report(now, settings(), "not_home", {"binary_sensor.hall": {"state": "on", "changed": at - 10000}}, {})
    assert not expired["motion_recent"]
    assert memory["binary_sensor.hall"] == at - 60


def test_office_days_and_boundaries_use_local_time_in_winter_and_summer():
    tz = ZoneInfo("Europe/Amsterdam")
    for value, expected in (
        ("2026-12-08T07:29:00", False),
        ("2026-12-08T07:30:00", True),
        ("2026-12-08T17:00:00", False),
        ("2026-12-09T08:00:00", False),
        ("2026-07-09T08:00:00", True),
    ):
        row, _ = presence_report(datetime.fromisoformat(value).replace(tzinfo=tz), settings(), "home", {}, {})
        assert row["office_expected_away"] is expected


def test_decision_cadence_restores_and_formula_like_text_is_literal():
    log = DecisionLog()
    assert log.due("room", "same", 1000, 900) == "beslissing_gewijzigd"
    log.add({"record_id": "example"}, {"entry": "example", "tab": "Log"}, "room", "same", 1000)
    restored = DecisionLog(log.data)
    assert restored.due("room", "same", 1100, 900) is None
    assert restored.due("room", "same", 1901, 900) == "periodieke_meting"
    assert restored.due("room", "new", 1100, 900) == "beslissing_gewijzigd"
    assert safe_text("=IMPORTXML(secret)").startswith("'")


def test_approval_authority_is_not_automatic_authority():
    from thermis_core.decision_log import row_for

    zone = {"id": "example", "decision": {"actual": 20, "desired": 21, "reason": "comfort"}}
    now = datetime(2026, 12, 8, 8, 0, tzinfo=ZoneInfo("Europe/Amsterdam"))
    for control, armed, automatic in [("shadow", False, False), ("with_notifications", True, False), ("without_notifications", True, True)]:
        row = row_for("thermis", "example", {"control": control, "armed": armed}, zone, zone, {}, now, "example")
        assert row["automatisch_bevoegd"] is automatic
