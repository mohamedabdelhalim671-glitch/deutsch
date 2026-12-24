KAP.push({
id:2, title:"Essen und Essgewohnheiten",
strukturen:["Infinitivkonstruktionen (um … zu, ohne … zu, statt/anstatt … zu)","Passiv (Präsens, Präteritum, Perfekt)","Passiv: Satzbau"],
grammar:G[2],
lesen:{
t1:{intro:"Sie lesen in einem Blog diesen Text.",title:"Mein Monat ohne Fertiggerichte",text:"Ich gebe es zu: Bis vor Kurzem habe ich fast jeden Abend eine Tiefkühlpizza in den Ofen geschoben. Nach der Arbeit war ich einfach zu müde, um noch zu kochen. Im Januar hat mich meine Freundin Paula zu einer Wette überredet: einen Monat lang kein Fertigessen.\n\nDie erste Woche war schwer. Ich habe jeden Abend über eine Stunde in der Küche gestanden, und zweimal ist mir das Essen angebrannt. Dann hat Paula mir einen Tipp gegeben: am Sonntag vorkochen. Seitdem koche ich sonntags einen großen Topf Gemüsesuppe oder Linsen-Curry und nehme das Essen in Dosen mit ins Büro. Meine Kollegen waren am Anfang skeptisch, inzwischen fragen sie nach meinen Rezepten.\n\nAm meisten hat mich überrascht, dass ich Geld gespart habe – ungefähr 80 Euro im Monat. Und ich fühle mich fitter. Ganz ohne Ausnahmen ging es aber nicht: Am Geburtstag meines Bruders haben wir Pizza bestellt. Paula hat das zum Glück akzeptiert.\n\nEuer Felix",items:[
{s:"Felix hat früher abends oft Fertiggerichte gegessen.",a:true,ex:"„… fast jeden Abend eine Tiefkühlpizza …“"},
{s:"Die Idee für das Experiment kam von Felix selbst.",a:false,ex:"Seine Freundin Paula hat ihn zu einer Wette überredet."},
{s:"Felix kocht jetzt jeden Abend frisch.",a:false,ex:"Er kocht sonntags vor."},
{s:"Durch das Kochen spart Felix Geld.",a:true,ex:"„… ungefähr 80 Euro im Monat.“"},
{s:"Felix hat den ganzen Monat kein Fertigessen gegessen.",a:false,ex:"Am Geburtstag seines Bruders gab es Pizza."}
]},
t2:{intro:"Lesen Sie den Zeitungsbericht und lösen Sie die Aufgaben.",title:"Essen in der Dunkelheit",text:"In Berlin gibt es ein ungewöhnliches Restaurant: Die Gäste essen dort in völliger Dunkelheit. Kellner, die selbst blind sind, führen die Besucher an ihren Tisch und servieren die Speisen. Die Idee: Wer nichts sieht, schmeckt und riecht intensiver.\n\nDas Menü wird vorher nicht verraten. Die Gäste wählen nur zwischen „Fleisch“, „Fisch“ und „vegetarisch“. Erst nach dem Essen wird ihnen im hellen Vorraum gezeigt, was sie gegessen haben. Viele sind überrascht: „Ich war sicher, dass ich Hähnchen gegessen habe – es war aber Fisch“, erzählt eine Besucherin lachend.\n\nDas Restaurant will aber nicht nur ein besonderes Erlebnis bieten. Es soll auch zeigen, wie blinde Menschen im Alltag leben. Handys und Uhren mit Leuchtziffern müssen deshalb vor dem Essen in einem Schließfach bleiben. Eine Reservierung ist am Wochenende mehrere Wochen im Voraus nötig.",items:[
{q:"In dem Restaurant …",o:["arbeiten blinde Kellner.","kochen blinde Köche.","sitzen die Gäste nur kurz im Dunkeln."],a:0,ex:"„Kellner, die selbst blind sind, … servieren die Speisen.“"},
{q:"Die Gäste …",o:["sehen das Menü vor dem Essen.","erfahren erst nach dem Essen, was sie gegessen haben.","dürfen ihr Handy als Licht benutzen."],a:1,ex:"„Erst nach dem Essen wird ihnen … gezeigt, was sie gegessen haben.“"},
{q:"Ein Ziel des Restaurants ist es, …",o:["billiges Essen anzubieten.","den Alltag blinder Menschen erfahrbar zu machen.","neue Rezepte zu testen."],a:1,ex:"„Es soll auch zeigen, wie blinde Menschen im Alltag leben.“"}
]},
t3:{intro:"Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt? Jede Anzeige nur einmal. Gibt es keine passende Anzeige, wählen Sie 0.",situations:[
{s:"Herr Lange möchte lernen, wie man italienische Pasta selbst macht.",a:"D"},
{s:"Familie Öztürk sucht ein Restaurant, in dem Kinder spielen können.",a:"B"},
{s:"Nina ernährt sich vegan und möchte abends schön essen gehen.",a:"F"},
{s:"Karl möchte sich Lebensmittel aus der Region nach Hause liefern lassen.",a:"A"},
{s:"Frau Brandt sucht einen Job als Köchin in einer Kantine.",a:"0"}
],ads:[
{k:"A",t:"Bauernkiste: Frisches Obst und Gemüse von Höfen aus der Umgebung – jeden Donnerstag direkt an Ihre Haustür. Jetzt Probekiste bestellen!"},
{k:"B",t:"Gasthaus „Zur Linde“: Gutbürgerliche Küche, großer Garten mit Spielplatz und Kinderecke. Sonntags Familienbrunch."},
{k:"C",t:"Supermarkt Frischeland: Diese Woche alle Nudelsorten 30 % billiger! Angebot gilt bis Samstag."},
{k:"D",t:"Kochschule am Markt: Kurs „Pasta wie in Bologna“ – Teig kneten, Nudeln formen, Saucen zubereiten. Samstag, 10–14 Uhr."},
{k:"E",t:"Restaurant „Meeresblick“: Fisch und Meeresfrüchte in elegantem Ambiente. Nur für Erwachsene, ab 18 Uhr."},
{k:"F",t:"„Grünzeug“ – rein pflanzliche Küche: Feines Abendmenü in fünf Gängen, ganz ohne tierische Produkte. Di–Sa ab 18 Uhr."}
]},
t4:{intro:"In einem Online-Magazin lesen Sie Kommentare zu einem Artikel über Schulessen.",question:"Ist die Person für ein Verbot von Süßigkeiten an Schulen?",texts:[
{n:"Petra, 41, Mutter",t:"Mein Sohn kauft sich in der Pause immer Schokoriegel am Automaten. Die Automaten sollten verschwinden – Kinder brauchen gesunde Pausen.",a:true,ex:"Sie will die Süßigkeiten-Automaten weg haben."},
{n:"Jonas, 16, Schüler",t:"Wir sind keine kleinen Kinder mehr. Verbote bringen nichts, dann kaufen wir die Süßigkeiten eben im Kiosk gegenüber.",a:false,ex:"„Verbote bringen nichts.“"},
{n:"Dr. Ilse Brandt, Ernährungsberaterin",t:"Ein Verbot allein reicht nicht, aber es ist ein wichtiger Schritt. Ohne Süßigkeiten in der Schule essen Kinder nachweislich mehr Obst.",a:true,ex:"Sie nennt das Verbot einen wichtigen Schritt."},
{n:"Michael, 52, Lehrer",t:"Ich halte mehr von Aufklärung. Im Unterricht kochen wir gesund und sprechen über Zucker. Das ist besser als jedes Verbot.",a:false,ex:"Er bevorzugt Aufklärung statt Verbot."},
{n:"Selin, 35, Kioskbesitzerin",t:"Ehrlich gesagt verkaufe ich gern Süßes, aber an einer Schule hat das nichts zu suchen. Da bin ich für klare Regeln.",a:true,ex:"Sie ist für klare Regeln an Schulen."}
]},
t5:{intro:"Sie essen regelmäßig in der Kantine Ihrer neuen Firma und lesen die Regeln.",title:"Kantinenordnung",text:"Öffnungszeiten: Mittagessen gibt es Montag bis Freitag von 11.30 bis 14.00 Uhr. Die Cafeteria ist von 8 bis 16 Uhr geöffnet.\nBezahlung: Bezahlt wird ausschließlich mit dem Mitarbeiterausweis. Bargeld wird nicht angenommen. Guthaben kann am Automaten im Eingangsbereich aufgeladen werden.\nGäste: Besucher können mit einem Gästebon essen, den sie am Empfang erhalten.\nGeschirr: Bitte bringen Sie Tabletts und Geschirr nach dem Essen zum Rückgabeband. Mitnahme von Geschirr ins Büro ist nicht gestattet.",items:[
{q:"In der Kantine bezahlt man …",o:["bar an der Kasse.","mit dem Mitarbeiterausweis.","am Empfang."],a:1,ex:"„Bezahlt wird ausschließlich mit dem Mitarbeiterausweis.“"},
{q:"Was ist verboten?",o:["Teller mit ins Büro zu nehmen.","Gäste mitzubringen.","um 15 Uhr einen Kaffee zu trinken."],a:0,ex:"„Mitnahme von Geschirr ins Büro ist nicht gestattet.“"}
]}
},
hoeren:{
t1:[
{script:[{sp:"Restaurant",g:"m",t:"Guten Tag, hier ist das Restaurant „Am Fluss“, mein Name ist Roth. Sie haben für Samstag einen Tisch für sechs Personen reserviert. Leider ist um 19 Uhr unser großer Tisch schon vergeben. Wir können Ihnen aber 19.30 Uhr anbieten oder um 19 Uhr zwei Tische nebeneinander. Bitte rufen Sie uns bis Freitagmittag zurück."}],items:[
{s:"Die Reservierung für Samstag ist storniert.",a:false,ex:"Es gibt nur eine Änderung der Uhrzeit bzw. der Tische."},
{q:"Das Restaurant schlägt vor, …",o:["am Sonntag zu kommen.","eine halbe Stunde später zu kommen.","mit weniger Personen zu kommen."],a:1,ex:"„Wir können Ihnen aber 19.30 Uhr anbieten …“"}
]},
{script:[{sp:"Durchsage",g:"f",t:"Liebe Kundinnen und Kunden, in unserer Frischeabteilung gibt es heute ein besonderes Angebot: Alle Bio-Äpfel aus der Region kosten nur 1,99 Euro pro Kilo. Außerdem können Sie an unserem Stand in der Käseabteilung bis 18 Uhr kostenlos verschiedene Käsesorten probieren. Wir wünschen Ihnen einen schönen Einkauf."}],items:[
{s:"Die Bio-Äpfel sind heute günstiger.",a:true,ex:"„… kosten nur 1,99 Euro pro Kilo.“"},
{q:"In der Käseabteilung …",o:["kann man Käse probieren.","gibt es Käse zum halben Preis.","ist heute geschlossen."],a:0,ex:"„… kostenlos verschiedene Käsesorten probieren.“"}
]}
],
t2:{intro:"Sie nehmen an einer Führung durch eine Schokoladenfabrik teil.",script:[{sp:"Führerin",g:"f",t:"Herzlich willkommen in unserer Schokoladenmanufaktur! Unsere Firma wurde 1952 von Familie Hellmann gegründet und wird heute in der dritten Generation geführt. Wir beginnen unsere Führung im Lager. Hier werden die Kakaobohnen aus Ghana und Ecuador gelagert. Danach sehen Sie, wie die Bohnen geröstet und gemahlen werden. Bitte fassen Sie in der Produktion nichts an und tragen Sie die Haube, die Sie am Eingang bekommen haben. Fotos sind leider nur im Verkaufsraum erlaubt. Am Ende der Führung, nach ungefähr einer Stunde, dürfen Sie in unserer Probierstube fünf Sorten probieren. Und wer möchte, kann im Anschluss in unserem Workshop seine eigene Tafel Schokolade gestalten – das kostet 8 Euro extra."}],items:[
{q:"Die Firma …",o:["gehört heute einem großen Konzern.","wird von derselben Familie geführt.","wurde vor zehn Jahren gegründet."],a:1,ex:"„… wird heute in der dritten Generation geführt.“"},
{q:"In der Produktion …",o:["darf man fotografieren.","muss man eine Haube tragen.","kann man Schokolade probieren."],a:1,ex:"„… tragen Sie die Haube, die Sie am Eingang bekommen haben.“"},
{q:"Die Führung dauert …",o:["etwa eine Stunde.","zwei Stunden.","eine halbe Stunde."],a:0,ex:"„… nach ungefähr einer Stunde …“"},
{q:"Der Workshop …",o:["ist im Preis enthalten.","kostet zusätzlich.","findet nur am Wochenende statt."],a:1,ex:"„… das kostet 8 Euro extra.“"}
]},
t3:{intro:"Sie sitzen im Bus und hören, wie zwei Freundinnen über einen Restaurantbesuch sprechen.",script:[
{sp:"Mia",g:"f",t:"Und, wie war es gestern im neuen indischen Restaurant?"},
{sp:"Lea",g:"f",t:"Das Essen war super, aber wir mussten fast eine Stunde warten, obwohl wir reserviert hatten."},
{sp:"Mia",g:"f",t:"Eine Stunde? Habt ihr euch beschwert?"},
{sp:"Lea",g:"f",t:"Ja, Daniel hat mit dem Kellner gesprochen. Am Ende haben wir den Nachtisch umsonst bekommen."},
{sp:"Mia",g:"f",t:"Na, immerhin. Was habt ihr gegessen?"},
{sp:"Lea",g:"f",t:"Ich hatte ein Gemüse-Curry. Es war ziemlich scharf, aber sehr lecker. Daniel hat Hähnchen gegessen."},
{sp:"Mia",g:"f",t:"Ich möchte da auch mal hin. Ist es teuer?"},
{sp:"Lea",g:"f",t:"Nein, es geht. Mittags gibt es sogar ein Menü für 9,90 Euro. Komm, wir gehen nächste Woche zusammen mittags hin."}
],items:[
{s:"Lea und Daniel hatten keinen Tisch reserviert.",a:false,ex:"„… obwohl wir reserviert hatten.“"},
{s:"Sie haben den Nachtisch nicht bezahlen müssen.",a:true,ex:"„… den Nachtisch umsonst bekommen.“"},
{s:"Leas Curry war mild.",a:false,ex:"„Es war ziemlich scharf.“"},
{s:"Das Restaurant ist sehr teuer.",a:false,ex:"„Nein, es geht.“ Mittagsmenü 9,90 €."},
{s:"Lea schlägt vor, zusammen mittags dort zu essen.",a:true,ex:"„… wir gehen nächste Woche zusammen mittags hin.“"}
]},
t4:{intro:"Der Moderator der Sendung „Was auf den Tisch kommt“ diskutiert mit Frau Klein, Köchin, und Herrn Yilmaz, Student, über Fast Food.",speakers:["Moderator","Frau Klein","Herr Yilmaz"],script:[
{sp:"Moderator",g:"m",t:"Guten Abend! Heute sprechen wir über Fast Food. Immer mehr Menschen essen unterwegs. Frau Klein, ist das ein Problem?"},
{sp:"Frau Klein",g:"f",t:"Ja, ich finde schon. Fast Food enthält oft zu viel Fett und Salz. Und die Menschen verlernen, selbst zu kochen. Dabei kann man in zwanzig Minuten etwas Gesundes zubereiten."},
{sp:"Herr Yilmaz",g:"m",t:"Das klingt gut, aber als Student habe ich wenig Zeit und wenig Geld. Ein Döner ist schnell und macht satt."},
{sp:"Moderator",g:"m",t:"Herr Yilmaz, kochen Sie denn gar nicht?"},
{sp:"Herr Yilmaz",g:"m",t:"Doch, am Wochenende koche ich mit meinen Mitbewohnern. Das macht Spaß und ist billiger als jedes Restaurant."},
{sp:"Frau Klein",g:"f",t:"Genau so fängt es an! Gemeinsam kochen ist auch etwas Soziales. Und übrigens: Nicht jedes Fast Food ist schlecht. Ein Salat zum Mitnehmen ist auch schnell."}
],items:[
{s:"Immer mehr Leute essen unterwegs.",a:0,ex:"So leitet der Moderator das Thema ein."},
{s:"Schnelles Essen ist für mich auch eine Frage des Geldes.",a:2,ex:"Herr Yilmaz: „… wenig Zeit und wenig Geld.“"},
{s:"Gemeinsames Kochen hat auch eine soziale Funktion.",a:1,ex:"Frau Klein: „Gemeinsam kochen ist auch etwas Soziales.“"},
{s:"Selbst kochen muss nicht lange dauern.",a:1,ex:"Frau Klein: „… in zwanzig Minuten etwas Gesundes zubereiten.“"}
]}
},
schreiben:{
t1:{task:"Sie haben letztes Wochenende mit Freunden zusammen gekocht. Ihre Freundin Sara konnte nicht kommen. Schreiben Sie Sara eine E-Mail (ca. 80 Wörter).",points:["Beschreiben Sie, was Sie gekocht haben.","Erzählen Sie, was besonders lustig oder schwierig war.","Schlagen Sie einen neuen Termin für ein gemeinsames Essen vor."]},
t2:{task:"Sie haben im Radio eine Sendung zum Thema „Fleisch – nur noch am Wochenende?“ gehört. Im Online-Forum des Senders lesen Sie folgende Meinung:",opinion:"„Ich esse jeden Tag Fleisch und finde das völlig normal. Jeder soll selbst entscheiden, was er isst. Ein fleischfreier Tag in Kantinen ist Bevormundung.“ – Thomas",words:80},
t3:{task:"Sie waren gestern Abend zum Essen bei Ihrer Kollegin Frau Hoffmann eingeladen, haben aber vergessen abzusagen und sind nicht gekommen. Schreiben Sie Frau Hoffmann eine E-Mail. Entschuldigen Sie sich und machen Sie einen Vorschlag (ca. 40 Wörter)."}
},
sprechen:{
t1:{situation:"Ihr Deutschkurs endet bald. Sie möchten zusammen ein internationales Abschlussessen organisieren, bei dem alle ein Gericht aus ihrem Land mitbringen.",points:["Wann und wo?","Wer wird eingeladen?","Welche Gerichte? (Wer bringt was mit?)","Getränke und Geschirr","Programm (Musik, Spiele …)","Aufräumen"]},
t2:{topic:"Selbst gekochtes Essen statt Fertiggerichte"},
t3:{questions:["Was ist Ihr Lieblingsgericht und wie wird es zubereitet?","Wie oft essen Sie im Restaurant?"]}
}
});
