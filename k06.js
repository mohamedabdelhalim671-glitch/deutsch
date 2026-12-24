KAP.push({
id:6, title:"Gesundheit und Fitness",
strukturen:["Reflexive Verben und Reflexivpronomen (Akk./Dat.)","Stellung der Reflexivpronomen","Konjunktiv II: Vorschläge und Meinungsäußerung","Konditionalangaben (wenn/falls)","Konsekutivangaben (sonst/andernfalls)","Präpositionen: bei, gegen, trotz, zu"],
grammar:G[6],
lesen:{
t1:{intro:"Sie lesen in einem Blog diesen Text.",title:"Mein Weg zum ersten Halbmarathon",text:"Hallo Sportfreunde!\n\nVor einem Jahr bin ich nach zwei Kilometern völlig außer Atem stehen geblieben. Heute kann ich stolz sagen: Ich habe meinen ersten Halbmarathon geschafft – 21 Kilometer in 2 Stunden und 15 Minuten!\n\nAngefangen hat alles nach einem Gespräch mit meinem Hausarzt. Mein Blutdruck war zu hoch, und er hat mir geraten, mich mehr zu bewegen. Ich habe mich dann einem Lauftreff in meinem Stadtteil angeschlossen. Wir laufen dreimal pro Woche zusammen, und die Gruppe motiviert mich sehr.\n\nNatürlich gab es auch Rückschläge. Im Frühjahr habe ich mich am Knie verletzt und musste sechs Wochen pausieren. In dieser Zeit bin ich viel geschwommen, damit ich fit bleibe. Ganz wichtig: Ich habe auch meine Ernährung umgestellt und esse jetzt weniger Fleisch.\n\nMein nächstes Ziel? Nächstes Jahr möchte ich unter zwei Stunden bleiben!\n\nEuer Markus",items:[
{s:"Markus war schon immer ein guter Läufer.",a:false,ex:"Vor einem Jahr war er nach zwei Kilometern außer Atem."},
{s:"Der Arzt hat Markus empfohlen, mehr Sport zu machen.",a:true,ex:"„… er hat mir geraten, mich mehr zu bewegen.“"},
{s:"Markus trainiert allein.",a:false,ex:"Er läuft mit einem Lauftreff."},
{s:"Während seiner Verletzung hat Markus gar keinen Sport gemacht.",a:false,ex:"Er ist viel geschwommen."},
{s:"Markus möchte seine Zeit beim nächsten Halbmarathon verbessern.",a:true,ex:"„… möchte ich unter zwei Stunden bleiben.“"}
]},
t2:{intro:"Lesen Sie den Zeitungsbericht und lösen Sie die Aufgaben.",title:"Mittagsschlaf im Büro",text:"In Spanien ist die Siesta Tradition, in Deutschland dagegen gilt der Mittagsschlaf oft noch als faul. Doch das ändert sich langsam. Immer mehr Unternehmen richten Ruheräume ein, in denen sich die Mitarbeiter nach dem Mittagessen kurz hinlegen können.\n\nSchlafforscher begrüßen diese Entwicklung. Ein kurzes Nickerchen von 10 bis 20 Minuten verbessert die Konzentration und senkt das Risiko für Fehler. Wichtig ist aber, nicht zu lange zu schlafen: Wer länger als eine halbe Stunde schläft, kommt in den Tiefschlaf und fühlt sich danach oft müder als vorher.\n\nEin Versicherungsunternehmen in Köln hat gute Erfahrungen gemacht. Seit drei Jahren gibt es dort einen „Powernap-Raum“ mit bequemen Liegen. „Am Anfang haben sich viele geschämt, den Raum zu benutzen“, berichtet die Personalchefin. „Heute ist er fast immer besetzt – man muss ihn sogar reservieren.“",items:[
{q:"In Deutschland …",o:["ist der Mittagsschlaf schon lange normal.","haben viele noch ein negatives Bild vom Mittagsschlaf.","verbieten viele Firmen den Mittagsschlaf."],a:1,ex:"„… gilt der Mittagsschlaf oft noch als faul.“"},
{q:"Schlafforscher empfehlen, …",o:["mittags mindestens eine Stunde zu schlafen.","nur kurz zu schlafen.","nach dem Mittagsschlaf Kaffee zu trinken."],a:1,ex:"10 bis 20 Minuten; nicht länger als eine halbe Stunde."},
{q:"In der Kölner Firma …",o:["ist der Ruheraum sehr beliebt.","benutzt niemand den Ruheraum.","dürfen nur Chefs den Raum nutzen."],a:0,ex:"„Heute ist er fast immer besetzt …“"}
]},
t3:{intro:"Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt? Jede Anzeige nur einmal. Gibt es keine passende Anzeige, wählen Sie 0.",situations:[
{s:"Frau Schmidt hat Rückenschmerzen und sucht einen passenden Kurs.",a:"C"},
{s:"Herr Duran möchte mit dem Rauchen aufhören.",a:"E"},
{s:"Mia (8) soll schwimmen lernen.",a:"A"},
{s:"Joachim möchte nachts im Fitnessstudio trainieren.",a:"0"},
{s:"Anna möchte Yoga in der Natur machen.",a:"F"}
],ads:[
{k:"A",t:"Seepferdchen-Kurse im Hallenbad: Schwimmen lernen für Kinder von 5 bis 10 Jahren. Kleine Gruppen, erfahrene Trainer."},
{k:"B",t:"Aqua-Fitness für Senioren: Sanftes Training im warmen Wasser. Dienstags und freitags, 10 Uhr."},
{k:"C",t:"Gesunder Rücken: Gymnastikkurs mit Physiotherapeutin. Die Krankenkasse übernimmt bis zu 80 % der Kosten."},
{k:"D",t:"FitPoint Studio: Geräte, Sauna, Kurse. Öffnungszeiten 6–22 Uhr. Jetzt 3 Monate zum halben Preis!"},
{k:"E",t:"Rauchfrei in 6 Wochen: Gruppenprogramm der Gesundheitsberatung, mittwochs 18 Uhr. Erstes Treffen kostenlos."},
{k:"F",t:"Yoga im Stadtpark: Von Mai bis September jeden Sonntag um 9 Uhr auf der großen Wiese. Bitte Matte mitbringen."}
]},
t4:{intro:"In einem Online-Magazin lesen Sie Kommentare zum Thema „Gesundheits-Apps“.",question:"Findet die Person Gesundheits-Apps nützlich?",texts:[
{n:"Jana, 31, Verkäuferin",t:"Meine App erinnert mich daran, genug Wasser zu trinken und abends rechtzeitig schlafen zu gehen. Seitdem habe ich viel weniger Kopfschmerzen.",a:true,ex:"Die App hilft ihr."},
{n:"Bernd, 55, Lehrer",t:"Ich habe mehrere Apps ausprobiert. Nach zwei Wochen habe ich sie wieder gelöscht, weil mich die ständigen Nachrichten nur genervt haben.",a:false,ex:"Sie haben ihn genervt."},
{n:"Dr. Elif Arslan, Hausärztin",t:"Bei Patienten mit Diabetes sehe ich große Erfolge. Die Werte werden regelmäßig gespeichert, und ich kann die Therapie besser anpassen.",a:true,ex:"Sie sieht große Erfolge."},
{n:"Klaus, 67, Rentner",t:"Meine Daten gehören mir. Ich will nicht, dass Firmen wissen, wie viel ich schlafe oder wie mein Puls ist. Solche Apps kommen mir nicht aufs Handy.",a:false,ex:"Er lehnt die Apps ab."},
{n:"Sophie, 22, Studentin",t:"Ohne meine Lauf-App wäre ich nie so regelmäßig joggen gegangen. Ich sehe meine Fortschritte, und das motiviert.",a:true,ex:"Die App motiviert sie."}
]},
t5:{intro:"Sie sind neu in einer Arztpraxis und lesen die Praxisinformation.",title:"Informationen für Patienten",text:"Termine: Bitte vereinbaren Sie Termine telefonisch oder online. Ohne Termin können Sie nur in der offenen Sprechstunde (Mo–Fr 8–9 Uhr) kommen.\nVersichertenkarte: Bringen Sie bei jedem ersten Besuch im Quartal Ihre Versichertenkarte mit.\nAbsagen: Bitte sagen Sie Termine mindestens 24 Stunden vorher ab.\nRezepte: Wiederholungsrezepte können Sie per Telefon bestellen und am nächsten Werktag ab 14 Uhr abholen.\nNotfälle: Außerhalb der Sprechzeiten wählen Sie bitte die 116 117.",items:[
{q:"Ohne Termin kann man …",o:["jeden Tag bis 18 Uhr kommen.","morgens zwischen 8 und 9 Uhr kommen.","gar nicht in die Praxis kommen."],a:1,ex:"Offene Sprechstunde Mo–Fr 8–9 Uhr."},
{q:"Ein telefonisch bestelltes Rezept …",o:["kann man am nächsten Werktag abholen.","wird per Post geschickt.","bekommt man sofort."],a:0,ex:"„… am nächsten Werktag ab 14 Uhr abholen.“"}
]}
},
hoeren:{
t1:[
{script:[{sp:"Praxis",g:"f",t:"Guten Tag, Herr Wagner, hier ist die Praxis Dr. Fischer. Ihre Blutwerte sind da, alles ist in Ordnung. Sie brauchen also nicht noch einmal vorbeizukommen. Ihr Termin am Donnerstag ist damit nicht mehr nötig. Wenn Sie trotzdem Fragen haben, rufen Sie uns gern an."}],items:[
{s:"Herrn Wagners Blutwerte sind schlecht.",a:false,ex:"„… alles ist in Ordnung.“"},
{q:"Herr Wagner …",o:["muss am Donnerstag in die Praxis kommen.","braucht den Termin am Donnerstag nicht mehr.","soll ein neues Rezept abholen."],a:1,ex:"„Ihr Termin am Donnerstag ist damit nicht mehr nötig.“"}
]},
{script:[{sp:"Radio",g:"m",t:"Und nun der Gesundheitstipp der Woche: Die Erkältungszeit hat begonnen. Waschen Sie sich regelmäßig die Hände und lüften Sie Ihre Wohnung mehrmals am Tag, auch wenn es draußen kalt ist. Und: Antibiotika helfen nicht gegen Erkältungen, denn sie werden meistens von Viren verursacht. Besser sind viel Tee, Ruhe und Schlaf."}],items:[
{s:"Man sollte im Winter die Fenster geschlossen lassen.",a:false,ex:"Man soll mehrmals am Tag lüften."},
{q:"Gegen Erkältungen …",o:["helfen Antibiotika gut.","helfen Ruhe und viel Trinken.","hilft nur ein Arztbesuch."],a:1,ex:"„Besser sind viel Tee, Ruhe und Schlaf.“"}
]}
],
t2:{intro:"Sie hören im Radio einen Bericht über ein Hausmittel.",script:[{sp:"Moderatorin",g:"f",t:"Heute geht es in unserer Reihe „Omas Hausmittel“ um die Zwiebel. Schon unsere Großeltern wussten: Bei Ohrenschmerzen kann ein Zwiebelsäckchen helfen. Dafür schneidet man eine Zwiebel klein, erwärmt sie kurz und legt sie in ein dünnes Tuch. Das warme Säckchen legt man dann für etwa zwanzig Minuten auf das Ohr. Gegen Husten wird oft Zwiebelsirup empfohlen: Zwiebel klein schneiden, mit Honig oder Zucker mischen und einige Stunden stehen lassen. Den Saft nimmt man dann mehrmals täglich mit einem Löffel. Aber Vorsicht: Hausmittel ersetzen keinen Arzt. Wenn die Schmerzen nach zwei bis drei Tagen nicht besser werden oder wenn Fieber dazukommt, sollte man unbedingt eine Praxis aufsuchen. Und für Kinder unter einem Jahr ist Honig nicht geeignet."}],items:[
{q:"Das Zwiebelsäckchen hilft bei …",o:["Kopfschmerzen.","Ohrenschmerzen.","Bauchschmerzen."],a:1,ex:"„Bei Ohrenschmerzen kann ein Zwiebelsäckchen helfen.“"},
{q:"Das Säckchen bleibt …",o:["ungefähr zwanzig Minuten auf dem Ohr.","die ganze Nacht auf dem Ohr.","zwei bis drei Tage liegen."],a:0,ex:"„… für etwa zwanzig Minuten auf das Ohr.“"},
{q:"Zum Arzt sollte man gehen, wenn …",o:["man keinen Honig hat.","man Fieber bekommt.","man Husten hat."],a:1,ex:"„… oder wenn Fieber dazukommt …“"},
{q:"Honig …",o:["ist für Babys nicht geeignet.","hilft gegen Fieber.","sollte man warm machen."],a:0,ex:"„… für Kinder unter einem Jahr ist Honig nicht geeignet.“"}
]},
t3:{intro:"Sie sind im Fitnessstudio und hören ein Gespräch zwischen einem Trainer und einer neuen Kundin.",script:[
{sp:"Trainer",g:"m",t:"Hallo, Frau Peters! Schön, dass Sie da sind. Was möchten Sie mit dem Training erreichen?"},
{sp:"Frau Peters",g:"f",t:"Ich sitze den ganzen Tag im Büro und habe oft Nackenschmerzen. Ich möchte vor allem meinen Rücken stärken."},
{sp:"Trainer",g:"m",t:"Gut. Dann empfehle ich Ihnen zweimal pro Woche Krafttraining an den Geräten und einmal unseren Kurs „Gesunder Rücken“."},
{sp:"Frau Peters",g:"f",t:"Ist der Kurs im Preis enthalten?"},
{sp:"Trainer",g:"m",t:"Ja, alle Kurse sind in Ihrem Vertrag enthalten. Nur für die Sauna zahlen Sie fünf Euro extra pro Besuch."},
{sp:"Frau Peters",g:"f",t:"Und wie lange sollte ein Training dauern?"},
{sp:"Trainer",g:"m",t:"Am Anfang reichen 45 Minuten. Wichtig ist, dass Sie sich vorher zehn Minuten aufwärmen, sonst verletzen Sie sich leicht. Nächste Woche machen wir dann einen ersten Test."}
],items:[
{s:"Frau Peters hat oft Schmerzen im Nacken.",a:true,ex:"„… habe oft Nackenschmerzen.“"},
{s:"Der Trainer empfiehlt dreimal pro Woche Krafttraining.",a:false,ex:"Zweimal Krafttraining + einmal Kurs."},
{s:"Für den Rückenkurs muss Frau Peters extra bezahlen.",a:false,ex:"Alle Kurse sind im Vertrag enthalten."},
{s:"Die Sauna kostet zusätzlich.",a:true,ex:"„… für die Sauna zahlen Sie fünf Euro extra.“"},
{s:"Vor dem Training soll sie sich aufwärmen.",a:true,ex:"„… dass Sie sich vorher zehn Minuten aufwärmen.“"}
]},
t4:{intro:"Der Moderator der Sendung „Fit im Alltag“ diskutiert mit Frau Dr. Roth, Sportmedizinerin, und Herrn Kühn, Leiter einer Grundschule, über Bewegung bei Kindern.",speakers:["Moderator","Frau Dr. Roth","Herr Kühn"],script:[
{sp:"Moderator",g:"m",t:"Kinder bewegen sich heute weniger als früher – das sagen viele Studien. Frau Dr. Roth, ist das wirklich so schlimm?"},
{sp:"Frau Dr. Roth",g:"f",t:"Ja, leider. Nur ein Viertel der Kinder bewegt sich eine Stunde pro Tag, wie es die Weltgesundheitsorganisation empfiehlt. Die Folgen sind Übergewicht und Haltungsschäden."},
{sp:"Herr Kühn",g:"m",t:"Wir merken das in der Schule. Viele Kinder können nicht mehr rückwärts laufen oder auf einem Bein stehen. Deshalb haben wir jetzt jeden Morgen zehn Minuten Bewegungspause."},
{sp:"Moderator",g:"m",t:"Und wie reagieren die Kinder darauf?"},
{sp:"Herr Kühn",g:"m",t:"Sie lieben es! Und die Lehrer sagen, dass die Kinder danach besser aufpassen."},
{sp:"Frau Dr. Roth",g:"f",t:"Das passt zu unseren Ergebnissen. Aber die Eltern sind genauso wichtig. Wer sein Kind jeden Tag mit dem Auto zur Schule bringt, nimmt ihm eine wichtige Bewegungschance."}
],items:[
{s:"Viele Studien zeigen, dass Kinder heute weniger aktiv sind.",a:0,ex:"So beginnt der Moderator."},
{s:"Nur wenige Kinder bewegen sich genug.",a:1,ex:"Frau Dr. Roth: „Nur ein Viertel der Kinder …“"},
{s:"Nach der Bewegung können sich die Schüler besser konzentrieren.",a:2,ex:"Herr Kühn: „… dass die Kinder danach besser aufpassen.“"},
{s:"Eltern sollten ihre Kinder nicht immer mit dem Auto fahren.",a:1,ex:"Frau Dr. Roth zum Thema Auto und Schulweg."}
]}
},
schreiben:{
t1:{task:"Sie waren eine Woche krank und konnten nicht zum Training Ihrer Fußballmannschaft gehen. Schreiben Sie Ihrem Freund Daniel aus dem Team eine E-Mail (ca. 80 Wörter).",points:["Erklären Sie, was Sie hatten und wie es Ihnen jetzt geht.","Fragen Sie, was beim Training passiert ist.","Schlagen Sie vor, gemeinsam für das nächste Spiel zu trainieren."]},
t2:{task:"Sie haben im Radio eine Sendung zum Thema „Sollte man jeden Tag Sport treiben?“ gehört. Im Online-Forum des Senders lesen Sie folgende Meinung:",opinion:"„Ich habe keine Zeit für Sport. Ich gehe zu Fuß zum Bus und arbeite im Garten. Das reicht völlig, um gesund zu bleiben.“ – Monika",words:80},
t3:{task:"Sie haben morgen einen Termin bei Ihrer Zahnärztin, Frau Dr. Wolf. Sie müssen ihn leider absagen. Schreiben Sie der Praxis eine E-Mail. Entschuldigen Sie sich, nennen Sie den Grund und bitten Sie um einen neuen Termin (ca. 40 Wörter)."}
},
sprechen:{
t1:{situation:"Ihre Firma möchte einen „Gesundheitstag“ für alle Mitarbeiter organisieren. Sie und Ihr Kollege/Ihre Kollegin sollen ihn planen.",points:["Wann? (Datum, Dauer)","Welche Aktivitäten? (Sport, Vorträge …)","Gesundes Essen","Wer leitet die Angebote?","Ort","Wie informieren wir die Kollegen?"]},
t2:{topic:"Gesund leben – aber wie?"},
t3:{questions:["Was tun Sie, wenn Sie eine Erkältung haben?","Welche Hausmittel kennen Sie aus Ihrem Heimatland?"]}
}
});
