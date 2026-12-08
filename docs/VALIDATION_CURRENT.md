# Validatie — 8 december 2026

De volledige pytest-suite, Ruff, mypy en de HA 2026.12/Python 3.14 smokecontrole slagen. De fixturetests gebruiken HA 2026.2.3/Python 3.13 voor compatibiliteit. Frontend TypeScript, ESLint, Vitest en productiebuild slagen. Zes browsercombinaties per paneel (desktop/tablet/mobiel × licht/donker) controleren navigatie, instellingen en overflow; THERMIS controleert ook de eigen Airco-API en het ontbreken van een directe apparaatopdracht bij een tijdelijk plan. Screenshots bevatten uitsluitend fictieve gegevens.

Gerichte regressies bewaken de scheiding van automatische en voorstelbevoegdheid, bron-/meetcontinuïteit van voorspellingen, zone-/verdiepinguitsluiting en behoud van diagnose, gedeelde ventilatievraag, onderscheid tussen meldingsacties en onduidelijke stuuracties, en blijvende herstartveiligheid. THERMIS test daarnaast eigen aircobevoegdheid, expiratie na configuratie, heat/cool-interlock, dry zonder temperatuurcommando, werkelijke doelentiteit, Wh/kWh, tellerreset en aflevering naar een aparte aircotab terwijl het thermostaatlog uitstaat.

Deze tests bewijzen geen optimale fysieke regeling, werkelijk ontvangen telefoonmelding of causaal gemeten energiebesparing. Live installatie en de eerste Google Sheets-regels worden afzonderlijk gecontroleerd. De openstaande praktijk- en opruimpunten staan in [OPEN_POINTS](OPEN_POINTS.md).
