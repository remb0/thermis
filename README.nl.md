# THERMIS

Zelfstandige Home Assistant-integratie voor verwarming en gas, geïnspireerd op ZEPHYR.

**Dit is een Shadow Mode-observatiebèta. De volledige opdracht is nog niet afgerond. Fysieke aansturing is geblokkeerd.** Zie [projectstatus](PROJECT_STATUS.md) voor de precieze stand en beperkingen.

Voeg in HACS/Marketplace de aangepaste integratierepository `https://github.com/remb0/thermis` toe. Schakel bètaweergave in, download een gepubliceerde bètaversie en herstart Home Assistant als HACS daarom vraagt. Voeg daarna THERMIS toe via Instellingen → Apparaten & diensten. Stel bronnen en zones in het zijbalkpaneel in; YAML is niet nodig.

Behoud bestaande automatiseringen, helpers en statistieken. Er worden geen bestaande entiteiten hernoemd, verwijderd of naar een tweede verbruiksteller gekopieerd. Ontbrekende metingen/kosten blijven onbekend. Besparing is pas aantoonbaar met een gekalibreerde referentie en bekende onzekerheid.

Het paneel bevat Plan, Thermostaat, Besparing, Instellingen en Diagnose. Er is een losse `custom:thermis-card`. De gebouwde frontend en lettertypen zitten in de integratie; Home Assistant heeft geen Node nodig.

Maak vóór installatie een geschikte back-up en controleer de voltooiing. Terugdraaien: schakel uitsluitend deze nieuwe config-entry uit. Bestaande regelingen blijven bestaan; een databaseherstel is hiervoor niet nodig. Bewaar configuratie-export met persoonlijke bronselecties privé.

Meer technische instructies: [English README](README.md), [specificatie](docs/SPECIFICATION.md), [analyse ZEPHYR](docs/ZEPHYR_ANALYSIS.md) en [volledige opdracht zonder privé-inventarisatie](docs/APPROVED_ASSIGNMENT.nl.md).

## Leerstatus en tijdlijn

**Plan → Leerstatus** toont per ruimte de bruikbare metingen, de voorwaarden voor het woningmodel en hoeveel voorspellingen met latere metingen zijn vergeleken. **Openstaande punten** geeft een knop naar de instellingen bij een ontbrekende bron. Wanneer Thermis op meer metingen wacht, staat dat erbij. Na een bronwijziging kan een nieuwe leerperiode starten. Eerdere metingen blijven zichtbaar in de historie.

Op de tijdlijn zie je de gemeten kamertemperatuur, de ingestelde thermostaattemperatuur, wanneer de cv verwarmde en het advies van Thermis. Beweeg over de grafiek voor de reden en eventuele blokkade op dat tijdstip.

## Besluitlogboek

**Berekend advies** volgt uit de regels. **Voorgesteld doel** is de uitkomst na de actieve voorwaarden. **Gemeten toestand** is wat het apparaat rapporteerde. Bij gelijke waarden zie je één regel **Advies en voorgesteld doel**. Een eventuele blokkade staat bij het besluit. In **Simulatie (Shadow)** stuurt Thermis niet automatisch. Een adviesmelding toont de gemeten temperatuur, huidige thermostaatinstelling, geadviseerde temperatuur en reden. **Negeren** verandert niets; **Advies volgen** voert dat nog geldige advies één keer daadwerkelijk uit, na hercontrole van sensoren en beveiligingen. Simulatiemodus blijft aan. Verlopen, gewijzigde of al gebruikte adviezen kunnen niet worden uitgevoerd. De aparte Shadow-test blijft een test zonder apparaatbediening.

Wil je Thermis later zelfstandig laten sturen, kies dan expliciet **Automatisch zonder meldingen**. Alleen meldingen uitschakelen verleent geen aanstuurbevoegdheid. Na een herstart moet die bevoegdheid opnieuw worden ingeschakeld.

## Alleen gebruikte ruimtes tonen

Gebruik **Instellingen → Uitsluitingen** voor ongebruikte ruimtes of hele verdiepingen. Een uitsluiting verbergt de ruimte bij Plan, Thermostaat en in het besluitlogboek en onderdrukt nieuwe voorstellen en meldingen. Metingen staan bij Diagnose. De ruimte komt terug zodra je de toepasselijke uitsluitingen opheft. Voor alleen de woonkamer kies je **Simulatie (Shadow)**, sluit je de overige ruimtes of verdiepingen uit en zet je **Aircoregeling berekenen** uit.

Bij **Diagnose** en **Thermostaat** zie je hoeveel bronnen bruikbaar zijn en hoeveel Thermis minimaal nodig heeft. Meerdere metingen van hetzelfde apparaat tellen samen als één bron. Thermis toont spreiding zodra er minstens twee bruikbare, onafhankelijke bronnen zijn.
