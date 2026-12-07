# THERMIS

Zelfstandige Home Assistant-integratie voor verwarming en gas, geïnspireerd op ZEPHYR.

**Dit is een Shadow Mode-observatiebèta. De volledige opdracht is nog niet afgerond. Fysieke aansturing is geblokkeerd.** Zie [projectstatus](PROJECT_STATUS.md) voor de precieze stand en beperkingen.

Voeg in HACS/Marketplace de aangepaste integratierepository `https://github.com/remb0/thermis` toe. Schakel bètaweergave in, download een gepubliceerde bètaversie en herstart Home Assistant als HACS daarom vraagt. Voeg daarna THERMIS toe via Instellingen → Apparaten & diensten. Stel bronnen en zones in het zijbalkpaneel in; YAML is niet nodig.

Behoud bestaande automatiseringen, helpers en statistieken. Er worden geen bestaande entiteiten hernoemd, verwijderd of naar een tweede verbruiksteller gekopieerd. Ontbrekende metingen/kosten blijven onbekend. Besparing is pas aantoonbaar met een gekalibreerde referentie en bekende onzekerheid.

Het paneel bevat Plan, Thermostaat, Besparing, Instellingen en Diagnose. Er is een losse `custom:thermis-card`. De gebouwde frontend en lettertypen zitten in de integratie; Home Assistant heeft geen Node nodig.

Maak vóór installatie een geschikte back-up en controleer de voltooiing. Terugdraaien: schakel uitsluitend deze nieuwe config-entry uit. Bestaande regelingen blijven bestaan; een databaseherstel is hiervoor niet nodig. Bewaar configuratie-export met persoonlijke bronselecties privé.

Meer technische instructies: [English README](README.md), [specificatie](docs/SPECIFICATION.md), [analyse ZEPHYR](docs/ZEPHYR_ANALYSIS.md) en [volledige opdracht zonder privé-inventarisatie](docs/APPROVED_ASSIGNMENT.nl.md).
