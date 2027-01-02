// SkyBriefing – echte Nachrichten, Stand 2. Januar 2027 (Mittags-Update). Quellen sind je Artikel angegeben.
const ARTICLES = [
  { id: "lead", cat: "Airlines", icon: "🛫", grad: "g-red", date: "2. Januar 2027", source: "Lufthansa Group / dpa", sourceUrl: "https://irreg.lufthansaexperts.com/de/current-news.html",
    title: "Lufthansa stoppt Nahost-Flüge bis 4. Januar",
    teaser: "Die Lufthansa Group setzt Flüge nach Tel Aviv, Beirut, Dubai, Amman, Erbil und Bagdad zunächst für 72 Stunden aus. Betroffene können kostenfrei umbuchen oder bekommen den Ticketpreis zurück.",
    body: ["Die Lufthansa Group hat ihre Flüge in den Nahen Osten vorübergehend ausgesetzt. Betroffen sind die Verbindungen nach Tel Aviv, Beirut, Dubai, Amman, Erbil und Bagdad. Der Flugstopp gilt ab sofort zunächst für 72 Stunden bis einschließlich 4. Januar 2027, teilte das Unternehmen am Samstagmorgen mit. Hintergrund ist die erneut aufgeflammte Lage im Iran-Krieg. Flugzeuge, die bereits zu den genannten Zielen unterwegs waren, kehrten um oder wurden umgeleitet.",
           "Auch am Flughafen Frankfurt waren die Auswirkungen zu spüren. Nach Angaben des Betreibers Fraport wurden am Samstag zwei Flüge aus Tel Aviv mit Ziel Frankfurt annulliert. Hinzu kamen sieben gestrichene Flüge verschiedener Airlines von Frankfurt in die Region, unter anderem nach Oman, Bahrain und Abu Dhabi. Fünf weitere Maschinen landeten in Frankfurt technisch zwischen, um wegen geänderter Flugrouten Treibstoff nachzutanken.",
           "Betroffene Fluggäste der Lufthansa Group können kostenfrei auf ein späteres Reisedatum umbuchen oder erhalten alternativ den vollständigen Ticketpreis zurück. Die Airline beobachtet die Lage nach eigenen Angaben laufend und steht in engem Kontakt mit den Behörden. Auch Air France setzte seine Flüge von und nach Dubai, Tel Aviv und Beirut bis einschließlich 4. Januar aus.",
           "Für Reisende heißt das: Wer in den kommenden Tagen in die Region fliegen wollte oder von dort zurückkehrt, sollte vor der Fahrt zum Flughafen den aktuellen Flugstatus bei der Airline prüfen und sich für Umbuchung oder Erstattung direkt an die Fluggesellschaft wenden. Da der Stopp zunächst bis zum 4. Januar befristet ist, kann sich die Lage danach erneut ändern. Quellen: Lufthansa Group, Mitteilung vom 02.01.2027; dpa, 02.01.2027 (Angaben von Fraport). Foto: © Jared Preston / CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/), zugeschnitten, via Wikimedia Commons."] },
  { id: "a12", cat: "Flughäfen", icon: "🏢", grad: "g-teal", date: "2. Januar 2027", source: "dpa", sourceUrl: "https://home.1und1.de/magazine/regio/berlin/ber-zaehlt-2026-passagiere-vorjahr-43106024",
    title: "BER verliert Passagiere – 2027 droht weiterer Rückgang",
    teaser: "Rund 25,8 Millionen Fluggäste zählte der Hauptstadtflughafen Berlin-Brandenburg 2026, nach 26,1 Millionen im Vorjahr. Ein Grund ist der Teil-Rückzug von Ryanair.",
    body: ["Der Hauptstadtflughafen Berlin-Brandenburg (BER) hat 2026 weniger Passagiere gezählt als im Vorjahr. Rund 25,8 Millionen Fluggäste reisten über den BER, nach 26,1 Millionen im Jahr 2025, teilte die Flughafengesellschaft mit. Auch die Zahl der Starts und Landungen sank um rund 2,6 Prozent auf etwa 188.000.",
           "Zum Rückgang trug der Teil-Rückzug von Ryanair bei. Die Airline reduzierte ihr Angebot am BER zum Winterflugplan deutlich und zog ihre Basis ab, fliegt den Flughafen aber weiter an. Im gesamten Jahr 2026 reisten mehr als 500.000 Ryanair-Passagiere weniger über den BER. Andere Airlines wie Eurowings und Wizz Air weiteten ihr Angebot am Hauptstadtflughafen dagegen aus.",
           "BER-Chefin Aletta von Massenbach verwies auf hohe staatliche Steuern und Abgaben, die die Wettbewerbsfähigkeit deutscher Flughäfen gegenüber ausländischen Standorten beeinträchtigten. Die Verkehrsentwicklung am BER sei Ausdruck der insgesamt schwachen Entwicklung des deutschen Luftverkehrsstandorts, sagte sie der Deutschen Presse-Agentur.",
           "Für 2027 rechnet die Flughafengesellschaft mit 25 bis 25,5 Millionen Fluggästen – ursprünglich waren bis zu 27 Millionen erwartet worden. Als Gründe nennt der BER die hohe Luftverkehrsteuer, die gesamtwirtschaftliche Entwicklung in Deutschland sowie geopolitische Spannungen und deren Auswirkungen auf die Kerosinpreise.",
           "Für Reisende heißt das: Auf Ryanair-Strecken ab Berlin ist die Auswahl kleiner geworden. Wer 2027 ab BER fliegt, sollte den aktuellen Flugplan prüfen und Angebote von Eurowings, Wizz Air und anderen Airlines vergleichen. Quelle: dpa, 02.01.2027 (Angaben der Flughafengesellschaft Berlin Brandenburg). Foto: Arne Müseler / arne-mueseler.com / CC-BY-SA-3.0 (https://creativecommons.org/licenses/by-sa/3.0/de/deed.de), zugeschnitten, via Wikimedia Commons."] },
  { id: "a11", cat: "Politik", icon: "💶", grad: "g-navy", date: "1. Januar 2027", source: "Rijksoverheid / Belastingdienst", sourceUrl: "https://www.rijksoverheid.nl",
    title: "Flugsteuer in den Niederlanden steigt: Türkei-Flüge kosten jetzt 49,87 Euro Steuer",
    teaser: "Seit dem 1. Januar 2027 ist die niederländische Flugsteuer nach Entfernung gestaffelt: 31,04 Euro in Europa, 49,87 Euro für die Türkei, 59,43 Euro auf der Fernstrecke.",
    body: ["Wer ab einem niederländischen Flughafen fliegt, zahlt seit dem 1. Januar 2027 eine nach Entfernung gestaffelte Flugsteuer. Bislang galt ein einheitlicher Satz von 30,25 Euro pro Passagier. Nun gibt es drei Tarife: 31,04 Euro für kurze Flüge innerhalb der Europäischen Union und bis etwa 2.000 Kilometer ab Amsterdam, 49,87 Euro für mittlere Entfernungen von etwa 2.000 bis 5.500 Kilometern und 59,43 Euro für Fernstrecken darüber. Das geht aus den Angaben der niederländischen Regierung und der Steuerverwaltung Belastingdienst hervor.",
           "Für beliebte Urlaubsziele bedeutet das spürbare Aufschläge. Flüge in die Türkei, nach Ägypten oder Marokko fallen in den mittleren Tarif: Die Steuer steigt dort von 30,25 auf 49,87 Euro pro Person, also um 19,62 Euro. Auf der Fernstrecke, etwa in die USA, sind es mit 59,43 Euro fast doppelt so viel wie bisher. Der ursprünglich geplante Höchstsatz von 74,81 Euro wurde zuvor gesenkt und an das deutsche Niveau angepasst.",
           "Entscheidend ist die Enddestination der Reise, auch bei einem Umstieg: Wer auf einem Ticket über Istanbul weiter nach Asien fliegt, zahlt den Fernstrecken-Tarif. Transferpassagiere, die in den Niederlanden nur umsteigen, und Kinder unter zwei Jahren sind von der Steuer ausgenommen. Erhoben wird sie nur beim Abflug von einem niederländischen Flughafen, bei einer Rückreise also einmal.",
           "Für Reisende aus Deutschland lohnt sich der Vergleich: Ab deutschen Flughäfen beträgt die Luftverkehrsteuer für Flüge in die Türkei 13,03 Euro pro Person, auf der Fernstrecke wie in den Niederlanden 59,43 Euro. Wer bisher über Amsterdam oder Eindhoven geflogen ist, sollte vor der Buchung den Gesamtpreis ab einem deutschen Flughafen gegenrechnen – die Steuer ist dabei nur ein Teil des Ticketpreises. Quellen: Rijksoverheid (niederländische Regierung); Belastingdienst; airportzentrale.de, Ausblick Änderungen 2027; Bundesministerium der Finanzen."] },
  { id: "a10", cat: "Politik", icon: "⚖️", grad: "g-navy", date: "1. Januar 2027", source: "Verbraucherzentrale Niedersachsen / EU-Verordnung 2026/2202", sourceUrl: "https://www.verbraucherzentrale-niedersachsen.de/wissen/reise-mobilitaet/unterwegs-sein/neue-eufluggastrechte-beschlossen-das-soll-sich-fuer-reisende-ab-2027-aendern-124212",
    title: "Neue Fluggastrechte ab Oktober 2027: Kinder sitzen kostenlos neben ihrer Begleitung",
    teaser: "Ab dem 23. Oktober 2027 gelten in der EU neue Fluggastrechte: Kinder unter 14 Jahren sitzen kostenlos neben ihrer Begleitung, ein persönlicher Gegenstand darf gratis in die Kabine.",
    body: ["Für Flugreisende in der Europäischen Union ändern sich die Rechte grundlegend – allerdings erst im Herbst 2027. Der Rat der Europäischen Union hat die Reform der EU-Fluggastrechte am 13. Juli 2026 endgültig beschlossen. Die neue Verordnung (EU) 2026/2202 wurde am 2. Oktober 2026 im Amtsblatt der Europäischen Union veröffentlicht und gilt ab dem 23. Oktober 2027. Bis dahin bleiben die bisherigen Fluggastrechte in Kraft.",
           "Zu den wichtigsten Neuerungen gehört, dass Begleitpersonen von Kindern unter 14 Jahren bei gemeinsamer Buchung einen kostenlosen benachbarten Sitzplatz erhalten müssen. Auch Schwangere und Menschen mit eingeschränkter Mobilität sollen ohne Aufpreis neben ihrer Begleitperson sitzen. Ein persönlicher Gegenstand von höchstens 40 mal 30 mal 15 Zentimetern darf kostenlos in die Kabine; der Flugpreis muss zu Beginn der Buchung einschließlich der Kosten für ein Handgepäckstück angezeigt werden. Wer den Hinflug nicht antritt, darf den gebuchten Rückflug künftig grundsätzlich trotzdem nutzen – sogenannte No-Show-Klauseln werden damit eingeschränkt.",
           "Bei der Entschädigung bleibt es bei 250 bis 600 Euro je nach Strecke, wenn das Ziel mindestens drei Stunden zu spät erreicht wird und die weiteren Voraussetzungen erfüllt sind. Neu ist, dass Fluggesellschaften die Ausgleichszahlung bei einer Ankunftsverspätung von mehr als drei und höchstens vier Stunden um 50 Prozent kürzen können. Außerdem müssen Airlines betroffene Fluggäste innerhalb von 96 Stunden nach der Ankunft elektronisch über mögliche Entschädigungsansprüche und das Antragsverfahren informieren.",
           "Wichtig für Reisende: Ansprüche aus den neuen Fluggastrechten müssen künftig innerhalb von neun Monaten geltend gemacht werden – deutlich schneller als bisher nach deutschem Recht. Wer von Verspätung, Annullierung oder Nichtbeförderung betroffen ist, sollte Buchungsbestätigung und Bordkarte aufbewahren und seine Ansprüche zeitnah prüfen. Quellen: Verbraucherzentrale Niedersachsen; airportzentrale.de, Ausblick Änderungen 2027 (EU-Verordnung 2026/2202); Rat der Europäischen Union, Pressemitteilung 13.07.2026."] },
  { id: "a9", cat: "Sicherheit", icon: "🌬️", grad: "g-navy", date: "31. Dezember 2026", source: "Deutscher Wetterdienst", sourceUrl: "https://www.dwd.de/DE/wetter/warnungen_aktuell/warnlagebericht/warnlagebericht_node.html",
    title: "Sturmtief an Neujahr: Böen bis 100 km/h im Süden",
    teaser: "Am Neujahrstag zieht ein Sturmtief über Deutschland. Im Süden drohen Böen bis 100 km/h, im Bergland orkanartige Böen – Reisende sollten ihren Flugstatus prüfen.",
    body: ["Das neue Jahr startet stürmisch: In der zweiten Tageshälfte des Neujahrstages und in der Nacht zum Samstag zieht ein Sturmtief von West nach Ost über Deutschland, wie der Deutsche Wetterdienst (DWD) in seinem Warnlagebericht vom 31. Dezember 2026 mitteilte. In der Südhälfte des Landes werden Sturm- bis schwere Sturmböen von 80 bis 100 Kilometern pro Stunde erwartet. In den dortigen Mittelgebirgen sind teils orkanartige Böen um 110 Kilometer pro Stunde möglich, in exponierten Lagen auch Orkanböen über 120 Kilometer pro Stunde. Der Höhepunkt wird voraussichtlich am Abend erreicht.",
           "Dazu kommt im Bergland kräftiger Neuschnee: In den westlichen und zentralen Mittelgebirgen sowie im Hochschwarzwald rechnet der DWD mit bis zu zehn Zentimetern Neuschnee binnen weniger Stunden; in Verbindung mit dem Sturm drohen Schneeverwehungen. Bereits in der Silvesternacht weht der Wind lebhaft aus Süd bis Südwest, örtlich sind Regen- und Schneeschauer sowie Glätte möglich.",
           "Für Reisende gilt: Bislang sind keine wetterbedingten Flugstreichungen angekündigt. Wer am Neujahrstag oder in der Nacht zum Samstag fliegt – besonders ab Flughäfen im Süden –, sollte vor Abflug den Status des Fluges bei der Airline prüfen, Benachrichtigungen der Airline aktivieren und für die Anfahrt zum Flughafen mehr Zeit einplanen. Auch auf den Straßen ist mit Behinderungen durch Sturm, Schnee und Glätte zu rechnen."] },
  { id: "a0", cat: "Arbeitswelt", icon: "🧑‍✈️", grad: "g-amber", date: "28. Dezember 2026", source: "Ufo / airliners.de", sourceUrl: "https://www.airliners.de/lufthansa-kabinenpersonal-lehnt-tarifeinigung-urabstimmung/92505",
    title: "Lufthansa-Kabine lehnt Tarifpaket ab",
    teaser: "Nur 33,78 Prozent der Ufo-Mitglieder stimmten für die Einigung. Damit ist das Paket für rund 20.000 Kabinenbeschäftigte vorerst vom Tisch.",
    body: ["Die Kabinengewerkschaft Ufo hat am 28. Dezember 2026 das Ergebnis ihrer Urabstimmung bekannt gegeben: Nur 33,78 Prozent der Mitglieder stimmten für das mit Lufthansa ausgehandelte Tarifpaket, 66,2 Prozent dagegen. Die Anfang Dezember vorgestellte Einigung für rund 20.000 Beschäftigte in der Kabine kann damit nicht wie geplant in Kraft treten.",
           "Das Paket sah eine bezahlte Arbeitsverdichtung auf Langstreckenflügen vor. Im Gegenzug hatte Lufthansa zugesichert, die Zahl der Kabinenbeschäftigten bis zum 31. März 2031 um netto mindestens 1.000 zu erhöhen und dieses Niveau bis 2035 tariflich abzusichern. Der parallel verhandelte Vergütungstarifvertrag sah eine Nullrunde für 2027 und ab dem 1. März 2028 eine Erhöhung der Grundvergütung um 2,5 Prozent vor.",
           "Ufo will das Ergebnis nun in den eigenen Gremien auswerten und über die nächsten Tarifforderungen beraten. Ob Lufthansa zu neuen Verhandlungen bereit ist, ist offen. Die separat vereinbarte Wechseloption für rund 700 Kabinenbeschäftigte der Lufthansa CityLine bleibt nach Angaben der Gewerkschaft bestehen. Für Reisende sind derzeit keine Streiks angekündigt."] },
  { id: "a1", cat: "Flughäfen", icon: "🏢", grad: "g-teal", date: "30. Dezember 2026", source: "ADV / airliners.de", sourceUrl: "https://www.airliners.de/flughafenverband-warnt-passagierminus-streichungen/92528",
    title: "Deutsche Flughäfen zählen 844.000 Passagiere weniger",
    teaser: "In den ersten sechs Wochen des Winterflugplans lag das Aufkommen vier Prozent unter dem Vorjahr. Der Verband ADV warnt vor weiteren Streckenstreichungen.",
    body: ["An den deutschen Flughäfen sind in den ersten sechs Wochen des Winterflugplans rund 844.000 Passagiere weniger gezählt worden als im Vorjahreszeitraum, ein Minus von vier Prozent. Das teilte der Flughafenverband ADV am 30. Dezember 2026 mit. Seit dem Wechsel in den Winterflugplan lag das Aufkommen demnach jede Woche unter dem Vorjahr.",
           "Der Verband führt die Entwicklung auf hohe Kerosinpreise und hohe staatliche Standortkosten in Deutschland zurück und warnt vor weiteren Kapazitätsverlagerungen ins Ausland. Er fordert Entlastungen, unter anderem bei der Luftverkehrsteuer.",
           "Von Januar bis November zählten die deutschen Flughäfen 200,8 Millionen Passagiere, 0,6 Prozent weniger als im Vorjahreszeitraum. Allein im November sank die Zahl um 3,8 Prozent."] },
  { id: "a2", cat: "Flughäfen", icon: "🧳", grad: "g-sky", date: "28. Dezember 2026", source: "Flughafen Düsseldorf / airliners.de", sourceUrl: "https://www.airliners.de/stoerung-gepaeckanlage-flughafen-duesseldorf-weihnachten/92484",
    title: "Gepäckstörung in Düsseldorf: Tausende Koffer verspätet",
    teaser: "Am zweiten Weihnachtstag war die Gepäckanlage gestört. Rund 8.500 Gepäckstücke waren betroffen und wurden nachträglich an die Urlaubsziele geschickt.",
    body: ["Am Flughafen Düsseldorf hat eine technische Störung an der Gepäckanlage am zweiten Weihnachtstag, dem 26. Dezember 2026, für lange Schlangen und verspätete Abflüge gesorgt. Betroffen war auch Technik der Bundespolizei. Gegen 11 Uhr meldete der Flughafen, der Fehler sei behoben.",
           "Alle geplanten Verbindungen fanden nach Angaben des Flughafens statt, am Morgen verspäteten sich jedoch Abflüge. Rund 8.500 Gepäckstücke waren betroffen; viele Reisende mussten ohne ihre Koffer abfliegen. Das Gepäck wurde in Absprache mit den Airlines nachträglich an die Urlaubsziele geschickt, die letzten rund 3.000 Koffer sollten sich am 28. Dezember auf den Weg machen.",
           "Was die Störung auslöste, blieb zunächst offen. Der Flughafen will den Vorfall mit der Bundespolizei und weiteren Partnern aufarbeiten. Erst wenige Tage zuvor hatte ein Netzwerkausfall den Betrieb in Düsseldorf rund eine Stunde lang unterbrochen."] },
  { id: "a3", cat: "Sicherheit", icon: "🛡️", grad: "g-navy", date: "30. Dezember 2026", source: "Flughafen München / Polizei / airliners.de", sourceUrl: "https://www.airliners.de/flughafen-muenchen-sperrt-nordbahn-verdaechtiges-paket/92515",
    title: "Verdächtiges Paket: Nordbahn in München drei Stunden gesperrt",
    teaser: "Ein Paket mit Kabeln im Frachtzentrum löste einen Polizeieinsatz aus. Es handelte sich wohl um ein Temperaturmessgerät. Verspätungen gab es nicht.",
    body: ["Ein verdächtiges Paket in einem Frachtzentrum hat am Dienstag, dem 29. Dezember 2026, am Flughafen München zur Sperrung der Nordbahn geführt. Von 15:45 bis 18:45 Uhr gab es dort keine Starts und Landungen, wie ein Flughafensprecher mitteilte.",
           "Das Paket war bei einer Routinekontrolle aufgefallen, weil sich darin Kabel befanden. Die Polizei gab nach einem mehrstündigen Einsatz Entwarnung: Es handelte sich demnach um ein Gerät mit Kabeln, das möglicherweise zur Temperaturmessung dient.",
           "Der Flugverkehr lief während der Sperrung vollständig über die Südbahn. Verspätungen oder Ausfälle gab es nach Angaben des Flughafens nicht, auch weil zwischen den Jahren etwas weniger Flüge unterwegs sind."] },
  { id: "a4", cat: "Airlines", icon: "🛫", grad: "g-red", date: "28. Dezember 2026", source: "Lufthansa Group / airliners.de", sourceUrl: "https://www.airliners.de/lufthansa-group-ueberflug-luftraum-havanna-us-angriff-kuba-vorsorglich/92497",
    title: "Lufthansa Group meidet Luftraum über Havanna",
    teaser: "Nach dem US-Angriff auf Kuba setzten die Airlines der Gruppe Überflüge über Havanna vorsorglich für mindestens 24 Stunden aus. Direkte Kuba-Flüge gibt es nicht.",
    body: ["Die Airlines der Lufthansa Group haben nach dem US-Angriff auf Kuba den Überflug über den Luftraum von Havanna vorsorglich für mindestens 24 Stunden ausgesetzt. Das teilte der Konzern am 28. Dezember 2026 mit. Damit folge man einer von den US-Behörden erlassenen Überflugsbeschränkung für dieses Gebiet.",
           "Im aktuellen Flugplan fliege keine Fluggesellschaft der Lufthansa Group Kuba direkt an, so eine Sprecherin. Flüge in die Karibikregion seien bislang nicht gestrichen worden. Die Sicherheit der Fluggäste und Crews habe oberste Priorität.",
           "Der Konzern kündigte an, die weitere Entwicklung und ihre Auswirkungen auf das Flugprogramm laufend zu bewerten. Reisende in die Karibik sollten den Status ihres Fluges vor Abflug bei ihrer Airline prüfen."] },
  { id: "a5", cat: "Airlines", icon: "🎫", grad: "g-sky", date: "28. Dezember 2026", source: "Eurowings / airliners.de", sourceUrl: "https://www.airliners.de/eurowings-rechnet-2027-steigenden-ticketpreisen/92453",
    title: "Eurowings stellt Kunden auf höhere Ticketpreise 2027 ein",
    teaser: "CEO Max Kownatzki hält zweistellige Preiserhöhungen für rechnerisch naheliegend. Grund sind die gestiegenen Kerosinkosten.",
    body: ["Eurowings stellt ihre Kunden auf höhere Ticketpreise im Jahr 2027 ein. Bei dem Anstieg der Energiekosten seien prozentual zweistellige Erhöhungen rechnerisch naheliegend, sagte Eurowings-CEO Max Kownatzki im Interview mit airliners.de. Die Airline dürfe die Nachfrage aber nicht überfordern.",
           "Den Anstieg der Kerosinkosten könne Eurowings derzeit nicht vollständig an die Kunden weitergeben, so Kownatzki. Zu Beginn der Kerosinkrise sei die Airline beim Kerosin zu 85 Prozent abgesichert gewesen.",
           "Auch Lufthansa-Group-Chef Carsten Spohr hatte Anfang November erklärt, die Ticketpreise würden 2027 zweistellig steigen. Für 2027 erwartet der Branchenverband IATA eine weltweite Kerosinrechnung der Airlines, die 18 Prozent über dem Wert dieses Jahres liegt."] },
  { id: "a6", cat: "Industrie", icon: "🏭", grad: "g-slate", date: "28. Dezember 2026", source: "Air Data News / airliners.de", sourceUrl: "https://www.airliners.de/airbus-fehlen-inoffizieller-zaehlung-73-auslieferungen-jahresziel/92493",
    title: "Airbus: Noch 73 Auslieferungen bis zum Jahresziel",
    teaser: "Bis zum 25. Dezember lieferte Airbus nach inoffizieller Zählung rund 797 Verkehrsflugzeuge aus. Für das Ziel von rund 870 fehlten noch 73 Übergaben.",
    body: ["Airbus hat bis zum 25. Dezember 2026 rund 797 Verkehrsflugzeuge ausgeliefert und damit mehr als im gesamten Vorjahr. Das ergibt eine inoffizielle Zählung des Portals Air Data News auf Basis von Daten des Dienstes Planespotters. Die Zahl kann von den offiziellen Airbus-Angaben abweichen.",
           "Für das Jahresziel von rund 870 Maschinen fehlten demnach noch 73 Übergaben in sechs Tagen. Allein im Dezember kam der Hersteller bis dahin auf 88 Auslieferungen, darunter 63 Maschinen der A320-Neo-Familie und zehn A350.",
           "Die offiziellen Jahreszahlen veröffentlicht Airbus üblicherweise Anfang Januar. Engpässe bei Triebwerken und Zulieferteilen hatten die Produktion im Jahr 2026 gebremst."] },
  { id: "a7", cat: "Nachhaltigkeit", icon: "🌱", grad: "g-green", date: "9. Dezember 2026", source: "EU-Kommission / Bundesverkehrsministerium", sourceUrl: "https://www.aerointernational.de/aviation-nachrichten/esaf-foerderung-drei-laender-buendeln-milliarden-fuer-synthetisches-kerosin.html",
    title: "2,1 Milliarden Euro für synthetisches Kerosin genehmigt",
    teaser: "Die EU-Kommission hat die Förderung von Deutschland, Österreich und Luxemburg für eSAF freigegeben. Deutschland trägt bis zu zwei Milliarden Euro bei.",
    body: ["Die Europäische Kommission hat am 3. Dezember 2026 die Beihilfen Deutschlands, Österreichs und Luxemburgs für synthetisches Flugzeugbenzin genehmigt. Das Programm hat einen Umfang von rund 2,1 Milliarden Euro; Deutschland steuert bis zu zwei Milliarden Euro bei, Österreich und Luxemburg je bis zu 60 Millionen Euro.",
           "Gefördert wird sogenanntes eSAF: synthetisches Kerosin, das mit erneuerbarem Strom im Power-to-Liquid-Verfahren hergestellt wird. Es soll mindestens 70 Prozent der Treibhausgasemissionen gegenüber fossilem Kerosin einsparen und kann bis zu 50 Prozent konventionellem Kerosin beigemischt werden.",
           "Die EU-Verordnung ReFuelEU Aviation schreibt ab 2030 Mindestanteile synthetischer Kraftstoffe im Tankmix vor. Das Auswahlverfahren für die Förderung soll 2027 abgeschlossen sein; wann die ersten Mengen an deutschen Flughäfen getankt werden, ist noch offen."] },
  { id: "a8", cat: "Politik", icon: "🏛️", grad: "g-red", date: "30. Dezember 2026", source: "airliners.de", sourceUrl: "https://www.airliners.de/ostrava-muenchen-warschau-pso-ausschreibung/92522",
    title: "Region will Flüge Ostrava–München staatlich sichern",
    teaser: "Die tschechische Region Mährisch-Schlesien will Verbindungen nach München und Warschau über eine gemeinwirtschaftliche Verpflichtung ausschreiben.",
    body: ["Die tschechische Region Mährisch-Schlesien will Flüge von Ostrava nach München und Warschau über eine gemeinwirtschaftliche Verpflichtung (PSO) sichern. Anlass ist der Rückzug von Lot, die am 3. Januar 2027 letztmals zwischen Warschau und Ostrava fliegt.",
           "Die Region würde den Betreibern Kosten aus ihrem Haushalt ausgleichen und will so den Zugang zu großen Drehkreuzen erhalten, in München zum Netz der Lufthansa Group. Zunächst müssen die Pläne der EU-Kommission gemeldet werden; danach soll das Vergabeverfahren beginnen. Betreiber und Frequenzen stehen noch nicht fest.",
           "Lot bedient die Verbindung nach Ostrava seit 2020, zuletzt viermal pro Woche, und begründet das Aus mit geringer Nachfrage im Winter und hohen Kerosinpreisen. Auch in Deutschland werben Vertreter der Luftfahrt für staatlich geförderte Strecken."] },
];

const CATS = ["alle", "Airlines", "Flughäfen", "Industrie", "Politik", "Arbeitswelt", "Nachhaltigkeit", "Sicherheit"];
const grid = document.getElementById("grid");
const workGrid = document.getElementById("work-grid");
const filtersEl = document.getElementById("filters");
const emptyEl = document.getElementById("empty");
let activeFilter = "alle";

function cardHTML(a) {
  return `<article class="card card-click" data-article="${a.id}" tabindex="0" role="button" aria-label="Artikel öffnen: ${a.title}">
    <div class="card-visual ${a.grad}" aria-hidden="true"><span>${a.icon}</span></div>
    <span class="kicker">${a.cat} · ${a.date}</span>
    <h3>${a.title}</h3>
    <p>${a.teaser}</p>
    <p class="meta">Redaktion SkyBriefing · Quelle: ${a.source}</p>
  </article>`;
}

function renderGrid() {
  const items = ARTICLES.filter(a => a.id !== "lead" && (activeFilter === "alle" || a.cat === activeFilter));
  grid.innerHTML = items.map(cardHTML).join("");
  emptyEl.hidden = items.length > 0;
  bindCards(grid);
}

function renderFilters() {
  filtersEl.innerHTML = CATS.map(c =>
    `<button class="filter-btn${c === activeFilter ? " active" : ""}" data-filter="${c}">${c === "alle" ? "Alle" : c}</button>`).join("");
  filtersEl.querySelectorAll(".filter-btn").forEach(b =>
    b.addEventListener("click", () => setFilter(b.dataset.filter)));
}

function setFilter(cat) {
  activeFilter = cat;
  renderFilters();
  renderGrid();
}

function bindCards(scope) {
  scope.querySelectorAll("[data-article]").forEach(el => {
    el.addEventListener("click", () => openArticle(el.dataset.article));
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openArticle(el.dataset.article); } });
  });
}

// Morgen-Briefing: erste fünf Themen
document.getElementById("briefing-list").innerHTML =
  ARTICLES.slice(1, 6).map(a => `<li><a href="#" data-article="${a.id}"><strong>${a.cat}:</strong> ${a.title}</a></li>`).join("");
bindCards(document.getElementById("briefing-list"));
bindCards(document.querySelector(".hero"));

workGrid.innerHTML = ARTICLES.filter(a => a.cat === "Arbeitswelt").map(cardHTML).join("");
bindCards(workGrid);

// Masthead-Navigation setzt den Filter
document.querySelectorAll(".cats a[data-filter]").forEach(a =>
  a.addEventListener("click", () => setFilter(a.dataset.filter)));

// Datum im Kopf
document.getElementById("today").textContent =
  new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

// Modal
const modal = document.getElementById("modal");
function openArticle(id) {
  const a = ARTICLES.find(x => x.id === id);
  if (!a) return;
  document.getElementById("modal-visual").textContent = a.icon;
  document.getElementById("modal-visual").className = "modal-visual " + a.grad;
  document.getElementById("modal-kicker").textContent = a.cat + " · " + a.date;
  document.getElementById("modal-title").textContent = a.title;
  document.getElementById("modal-meta").innerHTML = `Redaktion SkyBriefing · ${a.date} · Quelle: <a href="${a.sourceUrl}" target="_blank" rel="noopener">${a.source}</a>`;
  document.getElementById("modal-body").innerHTML = a.body.map(p => `<p>${p}</p>`).join("");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").focus();
}
function closeModal() { modal.hidden = true; document.body.style.overflow = ""; }
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

// Newsletter (Platzhalter, noch kein Versand) – Einwilligung (DSGVO/KVKK) ist Pflicht
document.getElementById("newsletter-form").addEventListener("submit", e => {
  e.preventDefault();
  const msg = document.getElementById("newsletter-msg");
  const email = document.getElementById("newsletter-email");
  const consent = document.getElementById("newsletter-consent");
  if (!email.value || !email.checkValidity()) {
    msg.textContent = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
    email.focus();
    return;
  }
  if (!consent.checked) {
    msg.textContent = "Bitte bestätigen Sie die Einwilligung zum Newsletter-Versand (Datenschutzerklärung).";
    consent.focus();
    return;
  }
  msg.textContent =
    "Vielen Dank! Die Anmeldung wird mit dem offiziellen Start freigeschaltet (Double-Opt-in).";
  e.target.reset();
});

renderFilters();
renderGrid();
