KAP.push({
id:5, title:"Städte",
strukturen:["Relativsätze","Partizipien als Adjektive","Adjektivdeklination nach bestimmtem und unbestimmtem Artikel","Orte als Attribute (Berliner, Kölner …)","Lokale Präpositionen"],
grammar:G[5],
lesen:{
t1:{intro:"Sie lesen in einem Blog diesen Text.",title:"Ein Wochenende in Dresden",text:"Hallo zusammen!\n\nLetztes Wochenende war ich mit meiner Freundin Clara in Dresden. Wir sind am Freitagabend mit dem Fernbus angekommen und haben in einem kleinen Hotel in der Neustadt übernachtet, das uns eine Kollegin empfohlen hatte.\n\nAm Samstag haben wir zuerst die Frauenkirche besichtigt. Die Kirche, die im Krieg zerstört und erst 2005 wieder aufgebaut wurde, ist wirklich beeindruckend. Für den Blick von der Kuppel mussten wir zwar 45 Minuten anstehen, aber das hat sich gelohnt! Danach sind wir an der Elbe spazieren gegangen.\n\nAm Abend hatten wir eigentlich Karten für die Semperoper. Leider wurde die Vorstellung wegen eines technischen Problems abgesagt. Wir haben stattdessen in einem gemütlichen Restaurant gegessen. Am Sonntag hat es leider den ganzen Tag geregnet, deshalb waren wir im Museum. Fazit: Dresden ist eine wunderschöne Stadt, und ich komme bestimmt wieder – dann mit Opernkarten!\n\nEure Johanna",items:[
{s:"Johanna und Clara sind mit dem Zug nach Dresden gefahren.",a:false,ex:"Sie sind mit dem Fernbus gefahren."},
{s:"Das Hotel war ein Tipp einer Kollegin.",a:true,ex:"„… das uns eine Kollegin empfohlen hatte.“"},
{s:"Für den Aussichtspunkt mussten sie warten.",a:true,ex:"„… mussten wir zwar 45 Minuten anstehen …“"},
{s:"Johanna und Clara haben eine Oper gesehen.",a:false,ex:"Die Vorstellung wurde abgesagt."},
{s:"Am Sonntag waren sie wegen des Wetters im Museum.",a:true,ex:"„… hat es … geregnet, deshalb waren wir im Museum.“"}
]},
t2:{intro:"Lesen Sie den Zeitungsbericht und lösen Sie die Aufgaben.",title:"Gärten auf dem Dach",text:"In vielen deutschen Großstädten werden die Dächer grüner. In Hamburg zum Beispiel sind in den letzten zehn Jahren über 200 Dachgärten entstanden. Die Stadt bezahlt bis zu 60 Prozent der Kosten, wenn Hausbesitzer ihre Dächer begrünen.\n\nDie Vorteile sind groß: Pflanzen auf dem Dach speichern Regenwasser und entlasten so die Kanalisation bei starkem Regen. Im Sommer kühlen sie die Häuser, im Winter halten sie die Wärme im Gebäude. Außerdem finden Bienen und Vögel dort neuen Lebensraum.\n\nAuf manchen Dächern wird sogar Gemüse angebaut. Auf dem Dach eines Supermarktes in Berlin ernten Nachbarn Tomaten, Salat und Kräuter, die sie dann im Laden darunter verkaufen. Kritiker weisen allerdings darauf hin, dass nicht jedes Dach für einen Garten geeignet ist. Viele ältere Gebäude können das zusätzliche Gewicht nicht tragen.",items:[
{q:"Die Stadt Hamburg …",o:["verbietet Dachgärten auf alten Häusern.","unterstützt Dachgärten finanziell.","hat 200 Dachgärten selbst gebaut."],a:1,ex:"„Die Stadt bezahlt bis zu 60 Prozent der Kosten.“"},
{q:"Grüne Dächer …",o:["machen die Häuser im Sommer wärmer.","helfen bei starkem Regen.","brauchen viel Wasser aus der Leitung."],a:1,ex:"„… speichern Regenwasser und entlasten so die Kanalisation.“"},
{q:"Ein Problem ist, dass …",o:["viele alte Häuser zu schwach dafür sind.","die Nachbarn sich über Bienen beschweren.","man auf Dächern kein Gemüse anbauen darf."],a:0,ex:"„Viele ältere Gebäude können das zusätzliche Gewicht nicht tragen.“"}
]},
t3:{intro:"Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt? Jede Anzeige nur einmal. Gibt es keine passende Anzeige, wählen Sie 0.",situations:[
{s:"Familie Haas möchte die Stadt mit dem Fahrrad kennenlernen.",a:"B"},
{s:"Herr Ito interessiert sich für Architektur und moderne Gebäude.",a:"E"},
{s:"Svenja möchte abends eine lustige Stadtführung erleben.",a:"A"},
{s:"Frau Kurz sucht eine Führung in türkischer Sprache.",a:"0"},
{s:"Marco möchte einen Tag ins Grüne fahren, aber nicht mit dem Auto.",a:"F"}
],ads:[
{k:"A",t:"Nachtwächter-Tour: Mit Laterne und vielen witzigen Geschichten durch die Altstadt. Täglich 21 Uhr, Treffpunkt am Marktbrunnen."},
{k:"B",t:"Radtour „Stadt am Fluss“: 3 Stunden, 15 km, Leihräder und Kinderanhänger inklusive. Für Familien geeignet."},
{k:"C",t:"Stadtrundfahrt im Doppeldeckerbus: Hop-on-Hop-off an 12 Haltestellen, Audioguide auf Deutsch und Englisch."},
{k:"D",t:"Kunstmuseum: Sonderausstellung „Maler der Romantik“. Mittwochs freier Eintritt."},
{k:"E",t:"Führung „Neue Bauten – neue Stadt“: Vom Hafen-Viertel bis zur Glaspyramide. Mit Architektin Dr. Paula Roth. Samstags 11 Uhr."},
{k:"F",t:"Mit dem Schiff ins Grüne: Tagesausflug zum Naturpark Elbsandstein. Abfahrt 9 Uhr am Hafen, Rückkehr 18 Uhr."}
]},
t4:{intro:"In einer Lokalzeitung lesen Sie Leserbriefe zum Thema „Autofreie Innenstadt“.",question:"Ist die Person für eine autofreie Innenstadt?",texts:[
{n:"Rolf, 58, Geschäftsinhaber",t:"Meine Kunden kommen aus dem Umland, und zwar mit dem Auto. Wenn sie nicht mehr in die Stadt fahren dürfen, kaufen sie online. Das wäre das Ende vieler Läden.",a:false,ex:"Er fürchtet um seine Kunden."},
{n:"Lina, 24, Studentin",t:"Endlich könnte man in Ruhe durch die Stadt gehen, ohne Lärm und Abgase. In Kopenhagen funktioniert das wunderbar.",a:true,ex:"Sie wünscht sich Ruhe ohne Autos."},
{n:"Dieter, 72, Rentner",t:"Ich gehe schlecht und brauche mein Auto, um zum Arzt in der Innenstadt zu kommen. Wer denkt an uns ältere Menschen?",a:false,ex:"Er braucht sein Auto."},
{n:"Fatma, 39, Mutter",t:"Meine Kinder könnten allein zur Schule gehen, ohne dass ich Angst haben muss. Mehr Platz für Fußgänger und Fahrräder – ich bin sofort dabei!",a:true,ex:"„… ich bin sofort dabei!“"},
{n:"Thomas, 45, Stadtplaner",t:"Studien zeigen: In autofreien Zonen steigt der Umsatz der Geschäfte, weil die Menschen länger bleiben. Wir sollten es zumindest ausprobieren.",a:true,ex:"Er will es ausprobieren."}
]},
t5:{intro:"Sie wollen ein Museum besuchen und lesen die Besucherinformation.",title:"Besucherordnung Stadtmuseum",text:"Taschen: Rucksäcke und große Taschen müssen in den kostenlosen Schließfächern im Untergeschoss bleiben.\nFotografieren: Fotos ohne Blitz sind für private Zwecke erlaubt. Videoaufnahmen sind nicht gestattet.\nGruppen: Gruppen ab zehn Personen müssen sich mindestens eine Woche vorher anmelden.\nEintritt: Kinder unter 12 Jahren haben freien Eintritt. Jeden ersten Sonntag im Monat ist der Eintritt für alle frei.\nBarrierefreiheit: Alle Ausstellungsräume sind mit dem Aufzug erreichbar.",items:[
{q:"Im Museum darf man …",o:["Fotos ohne Blitz machen.","Videos drehen.","mit dem Rucksack in die Ausstellung gehen."],a:0,ex:"„Fotos ohne Blitz sind für private Zwecke erlaubt.“"},
{q:"Kostenlos ist der Eintritt …",o:["für Gruppen ab zehn Personen.","an jedem ersten Sonntag im Monat.","für Studierende."],a:1,ex:"„Jeden ersten Sonntag im Monat ist der Eintritt für alle frei.“"}
]}
},
hoeren:{
t1:[
{script:[{sp:"Reiseleiterin",g:"f",t:"Liebe Gäste, wir sind jetzt am Marktplatz. Sie haben jetzt eine Stunde Freizeit. Bitte seien Sie um 15 Uhr wieder hier am Brunnen, nicht am Bus! Unser Bus kann hier nicht parken und wartet in der Schillerstraße. Wer möchte, kann um 14 Uhr das Rathaus von innen besichtigen. Die Tickets bekommen Sie bei mir."}],items:[
{s:"Der Treffpunkt ist um 15 Uhr am Bus.",a:false,ex:"Treffpunkt ist der Brunnen, nicht der Bus."},
{q:"Für die Rathausbesichtigung …",o:["bekommt man Tickets bei der Reiseleiterin.","muss man in die Schillerstraße gehen.","braucht man keine Tickets."],a:0,ex:"„Die Tickets bekommen Sie bei mir.“"}
]},
{script:[{sp:"Durchsage",g:"m",t:"Achtung, eine Information der Verkehrsbetriebe: Wegen eines Stadtfestes ist die Altstadt am Samstag und Sonntag für den Verkehr gesperrt. Die Straßenbahnlinie 4 fährt eine Umleitung über den Hauptbahnhof. Bitte nutzen Sie die Parkhäuser am Stadtrand. Von dort fahren kostenlose Shuttlebusse alle zehn Minuten ins Zentrum."}],items:[
{s:"Am Wochenende kann man nicht mit dem Auto in die Altstadt fahren.",a:true,ex:"„… ist die Altstadt … für den Verkehr gesperrt.“"},
{q:"Die Shuttlebusse …",o:["kosten zwei Euro.","fahren vom Stadtrand ins Zentrum.","fahren nur am Sonntag."],a:1,ex:"„… kostenlose Shuttlebusse alle zehn Minuten ins Zentrum.“"}
]}
],
t2:{intro:"Sie machen eine Stadtführung in Weimar.",script:[{sp:"Stadtführer",g:"m",t:"Herzlich willkommen in Weimar, der Stadt, in der Goethe und Schiller gelebt haben! Wir stehen hier vor dem Deutschen Nationaltheater. Das Denkmal vor uns zeigt die beiden Dichter, die hier über viele Jahre gearbeitet haben. Unser nächstes Ziel ist das Goethehaus am Frauenplan, in dem Goethe fast fünfzig Jahre gewohnt hat. Leider ist das Haus im Moment wegen Renovierung geschlossen, deshalb sehen wir es heute nur von außen. Danach gehen wir durch den Park an der Ilm zu Goethes Gartenhaus. Dort haben Sie etwa zwanzig Minuten Zeit. Am Ende der Führung, gegen 16 Uhr, zeige ich Ihnen noch ein Café, in dem es den besten Zwiebelkuchen der Stadt gibt. Bitte bleiben Sie zusammen – die Gassen in der Altstadt sind eng, und man verliert sich schnell."}],items:[
{q:"Das Denkmal vor dem Theater zeigt …",o:["Goethe allein.","Goethe und Schiller.","einen Schauspieler."],a:1,ex:"„Das Denkmal … zeigt die beiden Dichter …“"},
{q:"Das Goethehaus …",o:["kann man heute nicht innen besichtigen.","ist ein Café.","besucht die Gruppe am Ende."],a:0,ex:"„… wegen Renovierung geschlossen, deshalb sehen wir es heute nur von außen.“"},
{q:"Am Gartenhaus …",o:["endet die Führung.","haben die Teilnehmer etwas Freizeit.","gibt es Zwiebelkuchen."],a:1,ex:"„Dort haben Sie etwa zwanzig Minuten Zeit.“"},
{q:"Der Stadtführer bittet die Gruppe, …",o:["nicht zu fotografieren.","zusammenzubleiben.","pünktlich um 16 Uhr am Theater zu sein."],a:1,ex:"„Bitte bleiben Sie zusammen …“"}
]},
t3:{intro:"Sie sind in der Straßenbahn und hören ein Gespräch zwischen zwei Nachbarn.",script:[
{sp:"Herr Pohl",g:"m",t:"Guten Morgen, Frau Lange! Haben Sie schon gehört? Auf dem Platz vor unserem Haus soll ein Parkhaus gebaut werden."},
{sp:"Frau Lange",g:"f",t:"Ja, ich habe es in der Zeitung gelesen. Ich finde das schrecklich. Der Platz ist der einzige grüne Ort in unserem Viertel."},
{sp:"Herr Pohl",g:"m",t:"Andererseits findet man abends nie einen Parkplatz. Ich suche manchmal eine halbe Stunde."},
{sp:"Frau Lange",g:"f",t:"Sie haben doch eine Monatskarte für die Straßenbahn! Ich habe mein Auto letztes Jahr verkauft und vermisse es überhaupt nicht."},
{sp:"Herr Pohl",g:"m",t:"Ja, für die Arbeit fahre ich mit der Bahn. Aber am Wochenende brauche ich das Auto für meine Mutter, sie wohnt auf dem Land."},
{sp:"Frau Lange",g:"f",t:"Am Donnerstag gibt es eine Bürgerversammlung im Rathaus. Ich gehe hin. Kommen Sie mit?"},
{sp:"Herr Pohl",g:"m",t:"Donnerstag habe ich leider Spätdienst. Aber erzählen Sie mir bitte, was dort besprochen wurde."}
],items:[
{s:"Vor dem Haus soll ein Parkhaus entstehen.",a:true,ex:"„… soll ein Parkhaus gebaut werden.“"},
{s:"Frau Lange findet die Idee gut.",a:false,ex:"„Ich finde das schrecklich.“"},
{s:"Frau Lange hat kein Auto mehr.",a:true,ex:"„Ich habe mein Auto letztes Jahr verkauft …“"},
{s:"Herr Pohl fährt mit dem Auto zur Arbeit.",a:false,ex:"„… für die Arbeit fahre ich mit der Bahn.“"},
{s:"Herr Pohl geht mit Frau Lange zur Bürgerversammlung.",a:false,ex:"Er hat Spätdienst."}
]},
t4:{intro:"Der Moderator der Sendung „Stadtgespräch“ diskutiert mit Frau Albrecht, Bürgermeisterin, und Herrn Reiter, Vertreter eines Mietervereins, über das Leben in der Stadt.",speakers:["Moderator","Frau Albrecht","Herr Reiter"],script:[
{sp:"Moderator",g:"m",t:"Immer mehr Menschen ziehen in die Städte. Das bringt auch Probleme. Herr Reiter, was ist das größte?"},
{sp:"Herr Reiter",g:"m",t:"Ganz klar die Mieten. In unserer Stadt sind sie in fünf Jahren um vierzig Prozent gestiegen. Familien mit normalem Einkommen finden kaum noch eine Wohnung."},
{sp:"Frau Albrecht",g:"f",t:"Das Problem kennen wir. Deshalb bauen wir in den nächsten drei Jahren 2000 neue Sozialwohnungen."},
{sp:"Herr Reiter",g:"m",t:"Das ist ein Anfang, aber es reicht nicht. Wir brauchen auch Regeln gegen leere Wohnungen. Viele Häuser stehen leer, weil die Besitzer auf höhere Preise warten."},
{sp:"Moderator",g:"m",t:"Was ist mit den Grünflächen? Werden die nicht weniger, wenn man mehr baut?"},
{sp:"Frau Albrecht",g:"f",t:"Wir bauen lieber in die Höhe und auf alten Industrieflächen. Die Parks bleiben, das verspreche ich."}
],items:[
{s:"Die Mieten sind in kurzer Zeit stark gestiegen.",a:2,ex:"Herr Reiter: „… in fünf Jahren um vierzig Prozent gestiegen.“"},
{s:"Die Stadt plant viele günstige Wohnungen.",a:1,ex:"Frau Albrecht: „… 2000 neue Sozialwohnungen.“"},
{s:"Manche Wohnungen bleiben absichtlich leer.",a:2,ex:"Herr Reiter: „Viele Häuser stehen leer …“"},
{s:"Neue Häuser sollen nicht auf Kosten der Parks gebaut werden.",a:1,ex:"Frau Albrecht: „Die Parks bleiben.“"}
]}
},
schreiben:{
t1:{task:"Sie haben am Wochenende eine Stadt besucht, die Sie noch nicht kannten. Schreiben Sie Ihrem Freund Paul eine E-Mail (ca. 80 Wörter).",points:["Beschreiben Sie die Stadt.","Erzählen Sie, was Sie dort gemacht haben.","Empfehlen Sie Paul etwas für einen Besuch."]},
t2:{task:"Sie haben im Fernsehen eine Sendung zum Thema „Leben in der Stadt oder auf dem Land?“ gesehen. Im Online-Gästebuch der Sendung lesen Sie folgende Meinung:",opinion:"„Ich würde nie auf dem Land wohnen. In der Stadt habe ich Kinos, Restaurants und gute Verkehrsverbindungen. Auf dem Land ist es mir viel zu langweilig.“ – Lisa",words:80},
t3:{task:"Sie haben bei einer Stadtführung Ihre Jacke im Bus vergessen. Schreiben Sie eine E-Mail an Frau Hartmann vom Touristenbüro. Beschreiben Sie die Jacke kurz und bitten Sie um Hilfe (ca. 40 Wörter)."}
},
sprechen:{
t1:{situation:"Eine Freundin aus dem Ausland besucht Sie für ein Wochenende. Sie möchten zusammen ein Programm für sie in Ihrer Stadt planen.",points:["Abholen (wann, wo?)","Sehenswürdigkeiten","Essen gehen (wo?)","Abendprogramm","Was tun bei schlechtem Wetter?","Kosten"]},
t2:{topic:"Wohnen in der Großstadt"},
t3:{questions:["Was gefällt Ihnen an Ihrer Stadt am besten?","Welche Stadt würden Sie gern einmal besuchen und warum?"]}
}
});
