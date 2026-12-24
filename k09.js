KAP.push({
id:9, title:"Reisen und Verkehr",
strukturen:["Plusquamperfekt","Temporale Nebensätze (bevor/ehe, nachdem)","Zweiteilige Konjunktionen (sowohl … als auch, nicht nur … sondern auch, weder … noch)","Lokale Adverbien"],
grammar:G[9],
lesen:{
t1:{intro:"Sie lesen in einem Blog diesen Text.",title:"Pech im Urlaub – oder doch Glück?",text:"Hallo, liebe Leser!\n\nEigentlich hatte ich mich so auf meinen Urlaub in Portugal gefreut. Ich hatte alles monatelang geplant: Flug, Mietwagen, ein kleines Hotel direkt am Meer. Doch schon am Flughafen fing das Chaos an. Unser Flug hatte vier Stunden Verspätung, und als wir endlich in Lissabon landeten, war mein Koffer nicht da.\n\nAm Schalter erklärte man mir, dass der Koffer in Frankfurt geblieben war. Zwei Tage musste ich mit den Sachen aus meinem Handgepäck leben. Die Fluggesellschaft hat mir zum Glück 100 Euro für neue Kleidung erstattet.\n\nAm dritten Tag dann die nächste Überraschung: Unser Mietwagen sprang nicht an. Der Vermieter brachte uns ein neues Auto – ein Cabrio, ohne Aufpreis! Damit sind wir die ganze Küste entlanggefahren.\n\nMein Fazit: Der Anfang war schrecklich, aber am Ende war es einer meiner schönsten Urlaube.\n\nEure Nadine",items:[
{s:"Nadine hat ihre Reise spontan gebucht.",a:false,ex:"„Ich hatte alles monatelang geplant.“"},
{s:"Der Flug nach Lissabon war verspätet.",a:true,ex:"„… hatte vier Stunden Verspätung …“"},
{s:"Nadines Koffer war in Portugal verloren gegangen.",a:false,ex:"Der Koffer war in Frankfurt geblieben."},
{s:"Nadine bekam Geld für neue Kleidung.",a:true,ex:"„… hat mir … 100 Euro für neue Kleidung erstattet.“"},
{s:"Für das Cabrio musste Nadine mehr bezahlen.",a:false,ex:"„… ohne Aufpreis!“"}
]},
t2:{intro:"Lesen Sie den Zeitungsbericht und lösen Sie die Aufgaben.",title:"Mit dem Nachtzug durch Europa",text:"Lange Zeit galten Nachtzüge als altmodisch. Viele Verbindungen wurden eingestellt, weil Fliegen schneller und oft billiger war. Doch jetzt erleben die Nachtzüge ein Comeback. Die Österreichischen Bundesbahnen haben in den letzten Jahren zahlreiche neue Strecken eröffnet, zum Beispiel von Wien nach Paris oder von Berlin nach Brüssel.\n\nDer Hauptgrund für die neue Beliebtheit ist der Klimaschutz. Eine Reise mit dem Zug verursacht pro Person bis zu 90 Prozent weniger CO₂ als ein Flug. Außerdem spart man eine Hotelnacht und kommt ausgeschlafen mitten in der Stadt an.\n\nAllerdings gibt es auch Kritik. Die Tickets sind oft teurer als ein Flug, besonders wenn man ein eigenes Abteil möchte. Und die Züge sind häufig schon Wochen vorher ausgebucht. Die Bahnunternehmen wollen deshalb mehr Wagen kaufen – doch die Produktion neuer Schlafwagen dauert Jahre.",items:[
{q:"Früher wurden viele Nachtzüge gestrichen, weil …",o:["sie zu unbequem waren.","Flugreisen attraktiver waren.","es zu wenige Strecken gab."],a:1,ex:"„… weil Fliegen schneller und oft billiger war.“"},
{q:"Ein Vorteil von Nachtzügen ist, dass …",o:["sie immer billiger sind als Flüge.","man sich eine Übernachtung im Hotel spart.","man am Flughafen ankommt."],a:1,ex:"„… spart man eine Hotelnacht …“"},
{q:"Ein Problem ist, dass …",o:["es nicht genug Schlafwagen gibt.","die Züge oft leer sind.","die Züge nur innerhalb Österreichs fahren."],a:0,ex:"Ausgebucht; neue Schlafwagen brauchen Jahre."}
]},
t3:{intro:"Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt? Jede Anzeige nur einmal. Gibt es keine passende Anzeige, wählen Sie 0.",situations:[
{s:"Herr und Frau Lorenz möchten eine Radreise machen, bei der ihr Gepäck transportiert wird.",a:"C"},
{s:"Jule (19) sucht eine günstige Unterkunft in Berlin.",a:"A"},
{s:"Familie Berger möchte im Sommer auf einem Bauernhof Urlaub machen.",a:"E"},
{s:"Herr Sánchez sucht eine Mitfahrgelegenheit nach Prag.",a:"0"},
{s:"Frau Dietrich braucht für ihren Urlaub jemanden, der ihre Katze versorgt.",a:"F"}
],ads:[
{k:"A",t:"Hostel „Spreeblick“ in Berlin-Mitte: Betten im Mehrbettzimmer ab 19 € pro Nacht. Küche zur Selbstversorgung, Fahrradverleih."},
{k:"B",t:"Luxusreisen: Kreuzfahrt im Mittelmeer, 14 Tage, Vollpension, Balkonkabine. Frühbucherrabatt bis 31. März."},
{k:"C",t:"Entspannt radeln an der Donau: 7 Tage von Passau nach Wien, Hotels und Gepäcktransport inklusive."},
{k:"D",t:"Busreisen nach Wien und Budapest: Jeden Freitag ab Hamburg. Tickets ab 39 €."},
{k:"E",t:"Ferien auf dem Ponyhof: Ferienwohnungen für Familien, Tiere füttern, Reiten für Kinder. Allgäu, Juni bis September."},
{k:"F",t:"Tierbetreuung zu Hause: Wir füttern Ihre Katze, spielen mit ihr und gießen die Blumen – während Sie verreist sind."}
]},
t4:{intro:"In einer Zeitung lesen Sie Leserbriefe zum Thema „Tempolimit auf Autobahnen“.",question:"Ist die Person für ein Tempolimit auf deutschen Autobahnen?",texts:[
{n:"Uwe, 52, Lkw-Fahrer",t:"Ich sehe täglich, wie gefährlich Raser sind. Mit 130 km/h gäbe es weniger schwere Unfälle. Fast alle Länder in Europa haben ein Tempolimit – warum wir nicht?",a:true,ex:"Er ist für 130 km/h."},
{n:"Susanne, 46, Vertriebsleiterin",t:"Ich fahre beruflich viel und bin froh, wenn ich auf freien Strecken schnell fahren kann. Ein Tempolimit würde mich viel Zeit kosten.",a:false,ex:"Sie will schnell fahren können."},
{n:"Jakob, 23, Student",t:"Ein Tempolimit kostet nichts und spart sofort CO₂. Für mich ist das die einfachste Klimaschutzmaßnahme überhaupt.",a:true,ex:"Er sieht Vorteile für das Klima."},
{n:"Horst, 68, Rentner",t:"Die deutschen Autobahnen gehören zu den sichersten der Welt – auch ohne Limit. Ich sehe keinen Grund, das zu ändern.",a:false,ex:"Er will nichts ändern."},
{n:"Clara, 35, Polizistin",t:"Bei Unfällen mit hoher Geschwindigkeit sind die Folgen viel schlimmer. Ich wünsche mir eine klare Grenze für alle.",a:true,ex:"Sie wünscht sich eine Grenze."}
]},
t5:{intro:"Sie fahren mit der Fähre zu einer Insel und lesen die Beförderungsbedingungen.",title:"Fährverkehr Inselreederei – Hinweise",text:"Check-in: Fahrzeuge müssen spätestens 30 Minuten vor Abfahrt am Hafen sein. Fußgänger können bis 10 Minuten vor Abfahrt an Bord gehen.\nTiere: Hunde sind an Bord erlaubt, müssen aber angeleint sein. Auf dem Sonnendeck sind keine Tiere gestattet.\nFahrräder: Die Mitnahme von Fahrrädern ist nur mit Reservierung möglich (5 € pro Fahrrad).\nWetter: Bei Sturm kann der Fährverkehr eingestellt werden. Bereits gekaufte Tickets werden dann erstattet.",items:[
{q:"Wer mit dem Auto fährt, …",o:["muss eine halbe Stunde vorher da sein.","kann bis 10 Minuten vorher kommen.","braucht keine Reservierung."],a:0,ex:"„Fahrzeuge müssen spätestens 30 Minuten vor Abfahrt am Hafen sein.“"},
{q:"Für Fahrräder …",o:["muss man nichts bezahlen.","muss man vorher reservieren.","gibt es keinen Platz."],a:1,ex:"„… nur mit Reservierung möglich (5 € pro Fahrrad).“"}
]}
},
hoeren:{
t1:[
{script:[{sp:"Durchsage",g:"m",t:"Meine Damen und Herren, am Gleis 7 fährt ein: der ICE 571 nach München über Nürnberg. Bitte beachten Sie: Heute hält der Zug in umgekehrter Wagenreihung. Die Wagen der ersten Klasse halten im Abschnitt E. Der Zug hat etwa zehn Minuten Verspätung."}],items:[
{s:"Der Zug fährt über Nürnberg nach München.",a:true,ex:"„… nach München über Nürnberg.“"},
{q:"Der Zug …",o:["fährt heute von Gleis 5.","kommt später als geplant.","hält heute nicht in Nürnberg."],a:1,ex:"„… etwa zehn Minuten Verspätung.“"}
]},
{script:[{sp:"Verkehrsfunk",g:"f",t:"Und nun der Verkehr: Auf der A9 Richtung Berlin gibt es nach einem Unfall zwischen Leipzig-West und Schkeuditz acht Kilometer Stau. Die Polizei empfiehlt, die Autobahn schon in Leipzig-West zu verlassen. Auf der A14 ist die Baustelle bei Halle seit heute Morgen beendet, dort rollt der Verkehr wieder normal."}],items:[
{s:"Auf der A9 gibt es nach einem Unfall Stau.",a:true,ex:"„… nach einem Unfall … acht Kilometer Stau.“"},
{q:"Auf der A14 …",o:["gibt es eine neue Baustelle.","fahren die Autos wieder ohne Probleme.","ist die Autobahn gesperrt."],a:1,ex:"„… dort rollt der Verkehr wieder normal.“"}
]}
],
t2:{intro:"Sie sind am Flughafen und hören eine Information für eine Reisegruppe.",script:[{sp:"Reiseleiter",g:"m",t:"Guten Morgen, liebe Reisegruppe! Willkommen auf unserer Reise nach Island. Bevor wir einchecken, noch ein paar wichtige Informationen. Unser Flug geht um 10.20 Uhr von Terminal 2. Bitte geben Sie Ihr Gepäck selbst am Schalter 34 ab, die Gruppe ist schon eingecheckt. Jeder darf einen Koffer mit maximal 23 Kilo mitnehmen. Flüssigkeiten im Handgepäck nur in kleinen Flaschen bis 100 Milliliter, das wissen Sie ja. Nach der Sicherheitskontrolle treffen wir uns am Gate B12, spätestens um 9.40 Uhr. In Reykjavik wartet dann unser Bus, der uns zuerst ins Hotel bringt. Das Abendessen ist heute im Hotel, morgen früh starten wir dann um 8 Uhr zu den Wasserfällen. Und bitte vergessen Sie nicht: In Island kann es auch im Sommer kalt sein – Sie brauchen unbedingt eine warme Jacke!"}],items:[
{q:"Die Teilnehmer müssen …",o:["noch einchecken.","nur ihr Gepäck abgeben.","ihre Tickets am Schalter abholen."],a:1,ex:"„… die Gruppe ist schon eingecheckt.“"},
{q:"Treffpunkt nach der Sicherheitskontrolle ist …",o:["Schalter 34.","Gate B12.","Terminal 2, Ausgang."],a:1,ex:"„… am Gate B12, spätestens um 9.40 Uhr.“"},
{q:"In Reykjavik fährt die Gruppe zuerst …",o:["zu den Wasserfällen.","ins Hotel.","in ein Restaurant."],a:1,ex:"„… der uns zuerst ins Hotel bringt.“"},
{q:"Der Reiseleiter erinnert die Gruppe an …",o:["warme Kleidung.","Sonnencreme.","den Reisepass."],a:0,ex:"„… Sie brauchen unbedingt eine warme Jacke!“"}
]},
t3:{intro:"Sie sitzen im Zug und hören ein Gespräch zwischen zwei Freunden.",script:[
{sp:"Lukas",g:"m",t:"Und, Sarah, wo warst du in den Ferien?"},
{sp:"Sarah",g:"f",t:"Wir waren zwei Wochen in Kroatien. Wir sind mit dem Auto gefahren, mit Zelt."},
{sp:"Lukas",g:"m",t:"Camping? Das hätte ich nicht von dir gedacht!"},
{sp:"Sarah",g:"f",t:"Ich auch nicht. Aber mein Freund wollte unbedingt. Und am Ende hat es mir besser gefallen als jedes Hotel. Wir hatten einen Platz direkt am Meer."},
{sp:"Lukas",g:"m",t:"Und das Wetter?"},
{sp:"Sarah",g:"f",t:"Fast immer Sonne. Nur in der zweiten Woche gab es ein Gewitter, und unser Zelt stand plötzlich im Wasser."},
{sp:"Lukas",g:"m",t:"Oh nein! Und dann?"},
{sp:"Sarah",g:"f",t:"Wir haben zwei Nächte in einer kleinen Pension geschlafen, bis alles wieder trocken war. Und du? Warst du weg?"},
{sp:"Lukas",g:"m",t:"Nein, ich musste arbeiten. Aber im Oktober fliege ich nach Lissabon."}
],items:[
{s:"Sarah ist mit dem Flugzeug nach Kroatien gereist.",a:false,ex:"„Wir sind mit dem Auto gefahren.“"},
{s:"Die Idee mit dem Camping kam von Sarahs Freund.",a:true,ex:"„… mein Freund wollte unbedingt.“"},
{s:"Sarah hat Camping nicht gefallen.",a:false,ex:"„… hat es mir besser gefallen als jedes Hotel.“"},
{s:"Wegen eines Gewitters haben sie in einer Pension übernachtet.",a:true,ex:"„Wir haben zwei Nächte in einer kleinen Pension geschlafen …“"},
{s:"Lukas war im Sommer in Lissabon.",a:false,ex:"Er fliegt erst im Oktober."}
]},
t4:{intro:"Der Moderator der Sendung „Unterwegs“ diskutiert mit Frau Hofmann, Verkehrsplanerin, und Herrn Graf, Pendler, über den Verkehr in Städten.",speakers:["Moderator","Frau Hofmann","Herr Graf"],script:[
{sp:"Moderator",g:"m",t:"Staus, volle Busse, kaum Parkplätze – der Verkehr in den Städten ist für viele ein Ärgernis. Herr Graf, Sie pendeln jeden Tag. Wie sieht Ihr Alltag aus?"},
{sp:"Herr Graf",g:"m",t:"Ich wohne 30 Kilometer außerhalb und fahre mit dem Auto. Morgens brauche ich manchmal über eine Stunde. Mit dem Bus wäre es noch länger, weil ich zweimal umsteigen muss."},
{sp:"Frau Hofmann",g:"f",t:"Das ist leider typisch. Viele Orte auf dem Land sind schlecht angebunden. Deshalb planen wir mehr Park-and-Ride-Plätze am Stadtrand und schnellere Buslinien."},
{sp:"Moderator",g:"m",t:"Würden Sie dann umsteigen, Herr Graf?"},
{sp:"Herr Graf",g:"m",t:"Wenn es schneller wäre, sofort. Ich stehe nicht gern im Stau. Im Zug könnte ich lesen oder arbeiten."},
{sp:"Frau Hofmann",g:"f",t:"Und das Fahrrad wird immer wichtiger. Mit dem E-Bike sind auch 20 Kilometer kein Problem mehr. Wir bauen deshalb Radschnellwege."}
],items:[
{s:"Für viele Menschen ist der Stadtverkehr ein Problem.",a:0,ex:"Einleitung des Moderators."},
{s:"Öffentliche Verkehrsmittel wären für mich langsamer.",a:2,ex:"Herr Graf: „Mit dem Bus wäre es noch länger …“"},
{s:"Ländliche Gebiete haben oft schlechte Verbindungen.",a:1,ex:"Frau Hofmann: „Viele Orte auf dem Land sind schlecht angebunden.“"},
{s:"Auch längere Strecken kann man mit dem Rad fahren.",a:1,ex:"Frau Hofmann: „Mit dem E-Bike sind auch 20 Kilometer kein Problem mehr.“"}
]}
},
schreiben:{
t1:{task:"Sie sind gerade von einer Reise zurückgekommen, bei der einiges schiefgegangen ist. Schreiben Sie Ihrem Freund Simon eine E-Mail (ca. 80 Wörter).",points:["Erzählen Sie, wohin Sie gereist sind.","Beschreiben Sie, was schiefgegangen ist.","Schreiben Sie, was trotzdem schön war."]},
t2:{task:"Sie haben im Fernsehen eine Sendung zum Thema „Fliegen – nur noch in Ausnahmefällen?“ gesehen. Im Online-Gästebuch der Sendung lesen Sie folgende Meinung:",opinion:"„Ich fliege jedes Jahr zweimal in den Urlaub. Das ist schnell und billig. Wegen des Klimas will ich nicht auf schöne Reisen verzichten.“ – Daniel",words:80},
t3:{task:"Sie haben bei einem Hotel ein Zimmer für das nächste Wochenende gebucht. Sie müssen die Reise leider absagen. Schreiben Sie eine E-Mail an das Hotel. Entschuldigen Sie sich, nennen Sie den Grund und fragen Sie nach den Stornokosten (ca. 40 Wörter)."}
},
sprechen:{
t1:{situation:"Sie möchten mit einem Freund/einer Freundin am Wochenende einen Tagesausflug machen.",points:["Wohin?","Verkehrsmittel","Abfahrt und Rückkehr","Essen (Picknick oder Restaurant?)","Was mitnehmen?","Kosten"]},
t2:{topic:"Mit dem eigenen Auto oder mit öffentlichen Verkehrsmitteln?"},
t3:{questions:["Was war Ihre schönste Reise?","Welches Verkehrsmittel benutzen Sie im Alltag am häufigsten?"]}
}
});
