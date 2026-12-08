> Historisch document. Voor de huidige werking en beperkingen: [CURRENT_STATUS](CURRENT_STATUS.md) en [openstaande punten](OPEN_POINTS.md).

# Ontwikkelopdracht: THERMIS & AERIS – Home Assistant HACS-integraties

## 1. Opdracht

Treed op als senior Home Assistant-ontwikkelaar, Python-ontwikkelaar, frontendontwikkelaar, UX-designer en softwarearchitect.

Ontwikkel twee complete, zelfstandige, openbare Home Assistant-integraties, geïnspireerd op de architectuur, functionaliteiten, vormgeving en gebruikerservaring van ZEPHYR:

https://github.com/cardinal808/ZEPHYR/tree/main

Maak hiervoor twee openbare GitHub-repositories onder mijn GitHub-account:

- https://github.com/remb0/thermis
- https://github.com/remb0/aeris

Gebruik mijn GitHub- en Home Assistant MCP-verbindingen. Gebruik waar nodig de lokale ontwikkelomgeving, terminal en browser.

Het ontwikkelplan is reeds goedgekeurd. Voer de opdracht daadwerkelijk gefaseerd uit. Stop niet na het maken van een plan, een prototype of een repositorystructuur.

## 2. Verplichte broncodeanalyse

Voer vóór implementatie een volledige analyse uit van ZEPHYR:

- Repositorystructuur.
- Python-backend.
- Lit, TypeScript en Vite-frontend.
- Dashboard, navigatie, kleuren, typografie en componenten.
- Grafieken, tijdlijnen en interactieve elementen.
- Config Flow en Options Flow.
- Instellingen en helpteksten.
- WebSocket API.
- Voorspellingsmodellen.
- Graaddagen.
- Besparingsberekeningen.
- Historische statistieken.
- Shadow Mode.
- Diagnose en logging.
- Vertalingen.
- GitHub Actions.
- HACS-installatie en releases.
- Teststructuur.

Hergebruik geschikte onderdelen daadwerkelijk waar dit technisch verstandig is. ZEPHYR gebruikt de MIT-licentie. Behoud alle vereiste copyright- en licentievermeldingen.

Analyseer vervolgens via mijn Home Assistant MCP alle bestaande functionaliteiten van:

- Gas & Verwarming.
- Thermostaatregeling.
- Ventilatieaansturing.
- Douchedetectie.
- Alle bijbehorende dashboards.
- Automatiseringen.
- Scripts.
- Helpers.
- Templates.
- Sensoren.
- Statistieken.
- Historische gegevens.
- Google Sheets-export.
- Aanwezigheidsdetectie.
- Agenda-integratie.
- ESPHome-apparaten.

Maak een inventarisatie en migratiematrix waarin iedere bestaande functionaliteit wordt gekoppeld aan de nieuwe integraties.

Onderzoek afhankelijkheden en conflicten. Er mag geen bestaande functionaliteit verloren gaan.

## 3. THERMIS – Intelligent Heating Management

Ontwikkel een complete slimme verwarmings- en gasmanagementintegratie.

### Dashboard

Maak een eigen Home Assistant-zijbalkpanel met vijf tabbladen:

1. Plan
2. Thermostaat
3. Besparing
4. Instellingen
5. Diagnose

Gebruik ZEPHYR als visuele en technische basis.

Gebruik warme oranje accenten, Inter en Space Grotesk, lichte en donkere thema's, responsive weergave en interactieve grafieken.

### Plan

Toon:

- Actuele binnen- en buitentemperaturen.
- Temperatuur per ruimte.
- Gewenste temperatuur.
- Luchtvochtigheid.
- Warmtevraag.
- CV-status.
- Gasverbruik.
- Actuele gasprijs.
- Actuele kosten.
- Verwachte kosten.
- Verwachte opwarmtijd.
- Verwachte afkoeling.
- Weersvoorspelling.
- Aanwezigheid en verwachte aanwezigheid.
- Geplande verwarmingsacties.
- Reden van iedere beslissing.

Maak voorspellende grafieken voor 24, 48 en 72 uur, voor zover brongegevens beschikbaar zijn.

Combineer historische metingen en toekomstige voorspellingen. Maak het verschil visueel duidelijk.

Markeer in grafieken:

- Doucheperiodes.
- Warmwaterverbruik.
- Verwarmingsperiodes.
- Aanwezigheid en afwezigheid.
- Comfortperiodes.
- Nachtverlaging.
- Handmatige wijzigingen.
- Geplande acties.
- Werkelijke acties.

### Thermostaat

Ondersteun generieke Home Assistant climate-entiteiten, waaronder Nest.

Implementeer:

- Thermostaatbediening.
- Multizoneverwarming.
- Radiatorthermostaten.
- Elektrische verwarming.
- Optionele aircoverwarming.
- Comforttemperatuur.
- Nachttemperatuur.
- Afwezigheidstemperatuur.
- Vakantietemperatuur.
- Weekprogramma.
- Afwijkende weekendprogramma's.
- Nederlandse werkdagkalender.
- Vakantiemodus met begin- en einddatum.
- Afwezigheidsmodus.
- Geplande thuiskomst.
- Handmatige override met instelbare duur.
- Openraamdetectie.
- Zomerstand.
- Vorstbescherming.
- Aanwezigheidsdetectie.
- Agenda-ondersteuning.
- Zelflerende opwarmtijd.
- Zelflerende afkoeling.
- Voorspellend verwarmen.
- Voorspellend stoppen.
- Weersafhankelijke regeling.
- Invloed van wind en zon.
- Minimale schakeltijden.
- Instelbare temperatuurgrenzen.
- Interactieve verwarmingsvoorstellen via Home Assistant-notificaties.

Ondersteun de volgende bedrijfsmodi:

- Monitoring.
- Shadow Mode / simulatie.
- Advies met handmatige goedkeuring.
- Automatische aansturing.
- Handmatige pauze.

Shadow Mode is standaard en mag nooit fysieke opdrachten versturen.

### Gasprijzen en kosten

Ik gebruik Zonneplan met een dynamisch energiecontract.

Ondersteun:

- Zonneplan-gasprijzen.
- Andere leveranciers via Home Assistant-entiteiten.
- Vaste, variabele en dynamische tarieven.
- Handmatig ingestelde prijzen.
- Historische tarieven.
- Toekomstige tarieven indien beschikbaar.
- Energiebelasting.
- Btw.
- Leveranciersopslag.
- Vaste kosten.
- Tarieven die reeds inclusief belastingen zijn.

Voorkom dubbele belastingen en dubbeltellingen.

Bereken:

- Kosten per uur, dag, week, maand en jaar.
- Verwachte gaskosten.
- Kosten per verwarmingsperiode.
- Geschatte kosten per douche.
- Kosten per graaddag.
- Budgetten.
- Jaarprognoses.
- Besparingen.

Houd rekening met de werkelijke geldigheidsperiode van een gastarief. Verzin geen prijsvoordeel door verwarming binnen een dag te verschuiven wanneer het gastarief de gehele dag gelijk blijft.

### Graaddagen en zelflerend woningmodel

Analyseer en hergebruik waar geschikt het graaddagenmodel van ZEPHYR.

Implementeer:

- Normale graaddagen.
- Gewogen graaddagen.
- Instelbare basistemperatuur.
- Thermische traagheid.
- Historische reconstructie.
- Gasverbruik per graaddag.
- Regressieanalyse.
- Uitschieterdetectie.
- Instelbare leerperiode.
- Minimale hoeveelheid meetgegevens.
- Warmwaterbasisverbruik.
- Warmteverliesmodel.
- Opwarm- en afkoelsnelheid.
- Voorspellingskwaliteit.
- Betrouwbaarheidsintervallen.
- Vergelijking tussen winters.
- Jaarverbruikprognose.

Maak een onderscheid tussen gemeten, berekende en voorspelde waarden.

### Douche en warmwater

Combineer waar beschikbaar:

- CV-warmwatertemperatuur.
- Gasmeter.
- Watermeter.
- Badkamertemperatuur.
- Badkamervochtigheid.
- Vochtigheidstrend.
- Aanwezigheid.
- Bestaande douchedetectie.
- Douchegegevens vanuit AERIS.

Toon:

- Douchehistorie.
- Doucheduur.
- Geschat gasverbruik per douche.
- Geschatte kosten per douche.
- Warmwaterverbruik.
- Verwarmingsverbruik.
- Overig en onbekend gasverbruik.

Voorkom dubbeltellingen. Geef duidelijk aan wanneer een verbruiksverdeling slechts een schatting is.

### Besparing

Maak uitgebreide besparingsanalyses:

- Werkelijk versus verwacht gasverbruik.
- Referentieverbruik.
- Weersgecorrigeerd verbruik.
- Besparing in euro's en m³.
- Kosten per graaddag.
- Vergelijking met eerdere perioden.
- Vergelijking van regelstrategieën.
- Historische simulatie en backtesting.
- Gasverwarming versus elektrische verwarming of airco.
- CV-efficiëntie op basis van beschikbare sensoren.
- Analyse van aanvoer- en retourtemperatuur.
- Signalering van afwijkend verbruik.

Maak geen onbewezen besparingsclaims. Toon de gebruikte referentiemethode en onzekerheid.

## 4. AERIS – Intelligent Ventilation Management

Ontwikkel een complete slimme ventilatie-integratie.

### Dashboard

Maak een eigen Home Assistant-zijbalkpanel met vijf tabbladen:

1. Plan
2. Ventilatie
3. Besparing
4. Instellingen
5. Diagnose

Gebruik dezelfde ontwerpstructuur als ZEPHYR en THERMIS, maar met blauwe accenten.

### Plan

Toon:

- Actuele ventilatiestand.
- Gewenste ventilatiestand.
- Ventilatiebehoefte.
- Temperatuur per ruimte.
- Relatieve luchtvochtigheid.
- Absolute luchtvochtigheid.
- Dauwpunt.
- CO₂.
- VOC.
- Aanwezigheid.
- Doucheactiviteit.
- Actueel vermogen.
- Energieverbruik.
- Kosten.
- Geplande acties.
- Reden van iedere beslissing.

Maak historische en voorspellende grafieken met doucheperiodes, vochtigheidstrends, ventilatiestanden, energieverbruik en luchtkwaliteit.

### Ventilatieregeling

Ondersteun generieke Home Assistant fan-, select-, number- en geschikte andere entiteiten.

Implementeer:

- Ventilatiestanden.
- Procentuele ventilatieaansturing.
- Basisventilatie.
- Automatische ventilatie.
- Handmatige bediening.
- Tijdelijke boost.
- Douchedetectie.
- Dynamische douchenaloop.
- Minimale en maximale boostduur.
- Vochtigheidstrends.
- Absolute luchtvochtigheid.
- Vergelijking tussen binnen- en buitenlucht.
- CO₂-regeling.
- VOC-regeling.
- Kookdetectie.
- Aanwezigheidsafhankelijke ventilatie.
- Multizoneanalyse.
- Nachtmodus.
- Vakantiemodus.
- Afwezigheidsmodus.
- Zomernachtventilatie.
- Winteroptimalisatie.
- Condensatierisico.
- Schimmelpreventie.
- Warmteterugwinning indien beschikbaar.
- Hysterese.
- Minimale schakeltijden.
- Zelflerende ventilatie- en droogtijden.
- Onderhoudssignalering.
- Afwijkend stroomverbruik detecteren.
- Veilige terugval bij sensorstoringen.

Ondersteun dezelfde bedrijfsmodi als THERMIS.

Gezonde luchtkwaliteit heeft altijd voorrang boven energiebesparing. Schakel noodzakelijke basisventilatie niet uit om energie te besparen.

### Dynamische douchenaloop

Vervang uiteindelijk de vaste nalooptijd door een zelflerende regeling.

Combineer:

- Relatieve vochtigheid.
- Absolute vochtigheid.
- Vochtigheidsstijging per minuut.
- Vochtigheidsdaling.
- Badkamertemperatuur.
- Vochtigheid in andere ruimtes.
- Buitentemperatuur.
- Buitenvochtigheid.
- Warmwatertemperatuur.
- Aanwezigheid.
- Doucheactiviteit.

Maak alle relevante drempels, tijden en voorwaarden instelbaar.

Leer hoe snel de badkamer droogt per ventilatiestand.

### Besparing

Bereken:

- Elektriciteitsverbruik per ventilatiestand.
- Elektriciteitskosten.
- Geschatte ventilatiewarmteverliezen.
- Geschatte warmtebesparing.
- Geschatte gasbesparing.
- Invloed van warmteterugwinning.
- Referentieverbruik.
- Werkelijke versus gesimuleerde regeling.
- Ventilatie-efficiëntie.
- Luchtkwaliteit versus energieverbruik.

Gebruik beschikbare elektriciteitsprijzen, bijvoorbeeld Zonneplan of ZEPHYR.

## 5. Instellingen en gebruikerservaring

Dit is een essentiële eis voor beide integraties.

Alle relevante gebruikers- en regelparameters moeten via de gebruikersinterface configureerbaar zijn, zonder YAML te hoeven aanpassen.

Maak:

- Config Flow.
- Options Flow.
- Uitgebreid instellingenpaneel.
- Installatiewizard.
- Automatische entiteitsdetectie.
- Entiteitsselectie.
- Apparaatselectie.
- Ruimteselectie.
- Meerdere zones.
- Basisinstellingen.
- Geavanceerde instellingen.
- Zoekfunctie binnen instellingen.
- Validatie van invoer.
- Configuratie-import en -export.
- Configuratieversies en migraties.
- Herstellen van standaardwaarden.
- Optionele integraties.
- Conditioneel zichtbare instellingen.

Plaats bij iedere relevante instelling een klikbaar informatie-icoon (i).

De helptekst moet uitleggen:

- Wat de instelling doet.
- Waarom deze bestaat.
- Welke waarde wordt aanbevolen.
- Welke waarden mogelijk zijn.
- Welke eenheid wordt gebruikt.
- Wat het effect is op comfort.
- Wat het effect is op energie en kosten.
- Wat eventuele risico's zijn.
- Welke sensoren of functies vereist zijn.

Maak alle helpteksten beschikbaar in Nederlands en Engels.

Geen hardcoded persoonlijke entiteiten, woninggegevens of gebruikersspecifieke parameters in de publieke broncode.

Veiligheidsgrenzen mogen niet onbeperkt uitgeschakeld kunnen worden.

## 6. Diagnose

Maak een uitgebreid diagnosepaneel voor beide integraties.

Toon:

- Integratieversie.
- Beschikbare updates.
- Configuratiestatus.
- Beschikbare sensoren.
- Ontbrekende sensoren.
- Verouderde metingen.
- Onbeschikbare entiteiten.
- Ongeldige meetwaarden.
- Sensorconflicten.
- Conflicterende automatiseringen.
- Modelkwaliteit.
- Voorspellingsfouten.
- Historische beslissingen.
- Voorgenomen acties.
- Werkelijk uitgevoerde acties.
- Geblokkeerde acties.
- Reden van iedere blokkade.
- Veiligheidsstatus.
- Shadow Mode-status.
- Eventlogboek.
- Geanonimiseerde diagnose-export.
- Hersteladviezen.

Maak problemen begrijpelijk voor niet-technische gebruikers.

## 7. Samenwerking tussen integraties

THERMIS en AERIS moeten onafhankelijk kunnen functioneren, maar optioneel samenwerken.

Ondersteun samenwerking met ZEPHYR via gedocumenteerde entiteiten, events en interfaces.

Voorbeelden:

- AERIS levert douchedetectie aan THERMIS.
- THERMIS gebruikt ventilatiegegevens voor warmteverliesberekeningen.
- AERIS gebruikt beschikbare buiten- en binnentemperaturen.
- ZEPHYR levert elektriciteitsprijzen en zonneproductie.
- THERMIS vergelijkt gasverwarming met elektrische verwarming.
- Gedeelde aanwezigheidsinformatie.
- Gedeelde vakantie-informatie.

Voorkom circulaire afhankelijkheden en dubbele aansturing.

## 8. Bestaande configuratie

Persoonlijke inventarisatie is uitsluitend lokaal opgeslagen. Publieke implementatie gebruikt generieke configureerbare entiteiten.

## 9. Technische architectuur

Gebruik per repository een professionele structuur met minimaal:

- custom_components/thermis of custom_components/aeris
- manifest.json
- config_flow.py
- coordinator.py
- panel.py
- websocket_api.py
- diagnostics.py
- sensor.py
- binary_sensor.py
- Relevante climate-, select-, switch- en number-platformen.
- services.yaml
- core/
- translations/
- frontend/
- frontend/src/
- tests/
- docs/
- .github/workflows/
- hacs.json
- README.md
- README.nl.md
- LICENSE
- CHANGELOG.md

Gebruik:

- Asynchrone Python-code.
- Native Home Assistant-API's.
- Lit.
- TypeScript.
- Vite.
- Home Assistant WebSocket API.
- Home Assistant Recorder en statistieken.
- Versiebeheerde lokale opslag.
- Stabiele unique IDs.
- Gescheiden rekenmodellen en apparaatadapters.
- Getypeerde interfaces.
- Configuratieschema's.
- Versiebeheer en migraties.

Maak waar zinvol herbruikbare frontendcomponenten.

Voeg ook losse Home Assistant-dashboardkaarten toe voor de belangrijkste functionaliteiten.

## 10. Historie en migratie

Behoud alle bestaande historische gegevens.

Ondersteun:

- Import van bestaande configuratie.
- Import van bestaande helpers.
- Historische reconstructie.
- Bestaande statistieken.
- Graaddagenhistorie.
- Dagrecords.
- Douchehistorie.
- CSV-export.
- Optionele Google Sheets-export.
- Backtesting met bestaande meetgegevens.

Voorkom dubbeltellingen in het energiedashboard en bij historische reconstructies.

Verwijder of hernoem geen bestaande entiteiten zonder impactanalyse.

Voer geen destructieve databasebewerkingen uit.

## 11. Veiligheid en herstelmogelijkheid

Dit zijn harde voorwaarden:

- Maak vooraf een inventarisatie en herstelplan.
- Maak vóór wijzigingen een passende configuratieback-up.
- Behoud bestaande automatiseringen en helpers.
- Activeer geen nieuwe fysieke aansturing.
- Shadow Mode moet standaard actief zijn.
- Shadow Mode mag geen fysieke servicecalls uitvoeren.
- Ook frontendacties, notificatiegoedkeuringen en API-calls mogen deze blokkade niet omzeilen.
- Voorkom dubbele aansturing.
- Controleer sensorbeschikbaarheid en actualiteit.
- Respecteer apparaatlimieten.
- Respecteer vorstbescherming.
- Respecteer noodzakelijke basisventilatie.
- Zorg voor veilige herstarts.
- Zorg voor veilige terugval bij storingen.
- Maak uitschakelen van de nieuwe integraties mogelijk zonder bestaande regelingen te beschadigen.
- Publiceer geen persoonlijke gegevens, tokens, wachtwoorden, agenda-informatie of woningconfiguratie.

Vraag uitsluitend expliciete toestemming voordat actieve fysieke aansturing wordt ingeschakeld of een risicovolle, onomkeerbare wijziging wordt uitgevoerd.

## 12. GitHub en kwaliteitscontrole

Maak beide repositories openbaar.

Configureer:

- GitHub Actions.
- Python-linting.
- TypeScript-linting.
- Typechecking.
- Pytest.
- Frontendtests.
- Home Assistant-integratietests.
- Hassfest.
- HACS-validatie.
- Dependency-updates.
- Security scanning.
- Releaseautomatisering.
- Semantic versioning.
- Release notes.
- Issue templates.
- Pull request templates.
- Documentatie.
- Screenshots van de werkelijke dashboards.
- Installatie-instructies.
- Configuratievoorbeelden met fictieve gegevens.

Test minimaal:

- Shadow Mode zonder fysieke servicecalls.
- Sensorstoringen.
- Herstarts.
- Ontbrekende gegevens.
- Ongeldige tarieven.
- Dubbele kostenberekeningen.
- Handmatige overrides.
- Vakantie en afwezigheid.
- Graaddagen.
- Historische reconstructie.
- Douchedetectie.
- Ventilatiehysterese.
- Voorspellingsmodellen.
- Tijdzones en zomer-/wintertijd.
- Configuratiemigraties.
- Meerdere zones.
- WebSocket-autorisatie.
- Configuratievalidatie.
- Samenwerking tussen integraties.

Controleer de frontend visueel op desktop, tablet en mobiel, zowel in licht als donker thema.

## 13. Uitvoeringsfasen

Voer de opdracht in deze volgorde uit:

### Fase 1 – Analyse

Volledige analyse van ZEPHYR en mijn bestaande Home Assistant-configuratie.

### Fase 2 – Specificatie

Maak functionele specificaties, technische architectuur, datamodel, migratiematrix, testplan en acceptatiecriteria.

### Fase 3 – Repositories

Maak de twee openbare repositories aan en richt de ontwikkelstructuur, documentatie en CI/CD in.

### Fase 4 – THERMIS

Implementeer backend, frontend, instellingen, modellen, diagnose en tests.

### Fase 5 – AERIS

Implementeer backend, frontend, instellingen, modellen, diagnose en tests.

### Fase 6 – Samenwerking

Implementeer de optionele samenwerking tussen THERMIS, AERIS en ZEPHYR.

### Fase 7 – Validatie

Voer alle tests uit. Los fouten op. Controleer veiligheid, privacy, prestaties en gebruikerservaring.

### Fase 8 – Releases

Maak daadwerkelijk installeerbare HACS-bètareleases met gebouwde frontendbestanden.

### Fase 9 – Installatie

Installeer beide integraties via HACS in mijn Home Assistant, voor zover de beschikbare verbindingen dit ondersteunen.

Configureer ze met mijn bestaande sensoren en apparaten.

Laat bestaande regelingen intact en houd beide nieuwe integraties uitsluitend in Shadow Mode.

### Fase 10 – Praktijkvalidatie

Vergelijk de voorspelde acties met de bestaande werkelijke aansturing.

Controleer de berekeningen, grafieken, diagnose en historische gegevens.

Maak een voorstel voor verdere kalibratie en uiteindelijke omschakeling.

Activeer geen fysieke aansturing zonder mijn toestemming.

## 14. Voortgang en zelfstandigheid

Werk zelfstandig en gefaseerd door.

Houd in iedere repository een PROJECT_STATUS.md bij met:

- Voltooide werkzaamheden.
- Openstaande werkzaamheden.
- Technische beslissingen.
- Afwijkingen van de opdracht.
- Testresultaten.
- Bekende problemen.
- Volgende stappen.
- Blokkades.

Gebruik GitHub Issues en milestones voor grotere werkzaamheden.

Leg de volledige goedgekeurde opdracht vast in de projectdocumentatie, zonder persoonlijke gegevens te publiceren.

Maak regelmatig logische commits.

Controleer steeds of een functionaliteit daadwerkelijk geïmplementeerd en getest is voordat je deze als voltooid markeert.

Maak geen lege placeholders die als werkende functionaliteit worden gepresenteerd.

Als de opdracht niet binnen één sessie kan worden afgerond, leg dan alle voortgang duurzaam vast, zodat een volgende Work-sessie direct verder kan.

Stop alleen wanneer een noodzakelijke toegang ontbreekt, een veiligheidsrisico bestaat, een onomkeerbare beslissing toestemming vereist of verdere uitvoering technisch onmogelijk is.

## 15. Definitieve oplevering

Lever uiteindelijk op:

- Twee openbare GitHub-repositories.
- Twee installeerbare HACS-integraties.
- Werkende dashboards.
- Nederlandse en Engelse vertalingen.
- Volledige helpteksten.
- Werkende voorspellingsmodellen.
- Uitgebreide instellingen.
- Diagnosepanelen.
- Historische analyses.
- Geslaagde tests.
- HACS-releases.
- Lokale configuratie in Shadow Mode.
- Migratieverslag.
- Herstelprocedure.
- Overzicht van resterende verbeteringen.
- Advies voor gecontroleerde activering.

Rapporteer eerlijk welke onderdelen daadwerkelijk gereed, getest, gepubliceerd en geïnstalleerd zijn.

Begin nu met fase 1 en voer daarna de overige fasen daadwerkelijk uit.
