KAP.push({
id:4, title:"Lernen und Weiterbildung",
strukturen:["Kausalangaben (weil, denn, deshalb/deswegen/darum)","Finalangaben (damit, um … zu)","Genus der Nomen"],
grammar:G[4],
lesen:{
t1:{intro:"Sie lesen in einem Blog diesen Text.",title:"Mit 45 wieder Schüler",text:"Liebe Leserinnen und Leser,\n\nletzten Herbst habe ich eine Entscheidung getroffen, die meine Familie zuerst verrückt fand: Mit 45 Jahren habe ich mich für einen Abendkurs an der Volkshochschule angemeldet, um Englisch zu lernen. In der Schule hatte ich nur Französisch, und im Beruf als Lagerleiter brauche ich Englisch immer öfter, weil unsere Firma jetzt Kunden in Skandinavien hat.\n\nDer Kurs findet zweimal pro Woche statt, dienstags und donnerstags von 18.30 bis 20 Uhr. Nach einem langen Arbeitstag ist das manchmal anstrengend. Aber unsere Lehrerin macht den Unterricht so lebendig, dass die Zeit schnell vergeht. Wir sind zwölf Teilnehmer zwischen 19 und 67 Jahren.\n\nAm meisten helfen mir kleine Lernkarten. Ich nehme sie überallhin mit und wiederhole die Wörter in der Straßenbahn. Meine Tochter fragt mich am Wochenende ab. Im Juni mache ich die Prüfung für das Niveau A2. Drückt mir die Daumen!\n\nEuer Ralf",items:[
{s:"Ralfs Familie fand die Idee mit dem Kurs sofort gut.",a:false,ex:"„… die meine Familie zuerst verrückt fand.“"},
{s:"Ralf braucht Englisch für seine Arbeit.",a:true,ex:"„… im Beruf als Lagerleiter brauche ich Englisch immer öfter.“"},
{s:"Der Kurs ist an drei Abenden pro Woche.",a:false,ex:"Zweimal pro Woche: dienstags und donnerstags."},
{s:"In Ralfs Kurs sind Menschen verschiedenen Alters.",a:true,ex:"„… zwölf Teilnehmer zwischen 19 und 67 Jahren.“"},
{s:"Ralf hat die A2-Prüfung schon bestanden.",a:false,ex:"„Im Juni mache ich die Prüfung …“ – sie liegt noch vor ihm."}
]},
t2:{intro:"Lesen Sie den Zeitungsbericht und lösen Sie die Aufgaben.",title:"Schlafen hilft beim Lernen",text:"Wer vor einer Prüfung die ganze Nacht lernt, schadet sich selbst. Das zeigt eine Studie der Universität Lübeck. Die Forscher ließen zwei Gruppen von Studierenden am Abend Vokabeln einer fremden Sprache lernen. Die eine Gruppe durfte danach acht Stunden schlafen, die andere Gruppe musste wach bleiben.\n\nAm nächsten Morgen erinnerte sich die Gruppe, die geschlafen hatte, an deutlich mehr Wörter – im Durchschnitt an 30 Prozent mehr. Der Grund: Im Schlaf wird das Gelernte im Gehirn sortiert und im Langzeitgedächtnis gespeichert. „Schlaf ist keine verlorene Zeit, sondern ein Teil des Lernens“, sagt Studienleiterin Prof. Anna Schuster.\n\nIhr Tipp für Prüfungsphasen: Den Lernstoff auf mehrere Tage verteilen, abends noch einmal kurz wiederholen und dann früh ins Bett gehen. Auch ein kurzer Mittagsschlaf von 20 Minuten könne helfen.",items:[
{q:"In der Studie …",o:["lernten die Teilnehmer die ganze Nacht.","schlief nur eine Gruppe nach dem Lernen.","mussten alle Teilnehmer früh aufstehen."],a:1,ex:"Eine Gruppe schlief acht Stunden, die andere blieb wach."},
{q:"Im Schlaf …",o:["vergisst man unwichtige Wörter.","wird das Gelernte im Gedächtnis gespeichert.","lernt man neue Wörter."],a:1,ex:"„… im Langzeitgedächtnis gespeichert.“"},
{q:"Prof. Schuster empfiehlt, …",o:["am Abend vor der Prüfung viel Neues zu lernen.","den Stoff über mehrere Tage zu verteilen.","nachts nur vier Stunden zu schlafen."],a:1,ex:"„Den Lernstoff auf mehrere Tage verteilen …“"}
]},
t3:{intro:"Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt? Jede Anzeige nur einmal. Gibt es keine passende Anzeige, wählen Sie 0.",situations:[
{s:"Herr Wolf möchte am Wochenende einen Kurs für Fotografie machen.",a:"E"},
{s:"Frau Ahmadi braucht für ihre Bewerbung Hilfe beim Lebenslauf.",a:"B"},
{s:"Tim (15) braucht Nachhilfe in Mathematik.",a:"F"},
{s:"Frau Neumann möchte online einen Excel-Kurs machen.",a:"C"},
{s:"Peter sucht einen Kochkurs für thailändische Küche.",a:"0"}
],ads:[
{k:"A",t:"VHS Mitte: Italienisch für Anfänger – Mittwochs 19–20.30 Uhr, 12 Termine, 96 €. Anmeldung online oder im Sekretariat."},
{k:"B",t:"Bewerbungstraining im Jobcenter: Wir prüfen Ihre Unterlagen, helfen beim Lebenslauf und üben das Vorstellungsgespräch. Kostenlos, Termin nach Vereinbarung."},
{k:"C",t:"Digital lernen von zu Hause: Excel kompakt – 6 Live-Online-Sitzungen à 90 Minuten. Zertifikat inklusive."},
{k:"D",t:"Computerkurs für Senioren: Erste Schritte mit Tablet und Smartphone. Langsames Tempo, kleine Gruppen. Montags vormittags."},
{k:"E",t:"Fotografie-Workshop: Ein Wochenende (Sa + So) rund um Licht, Perspektive und Bildbearbeitung. Bitte eigene Kamera mitbringen."},
{k:"F",t:"Lernhilfe Plus: Einzelnachhilfe für Schülerinnen und Schüler der Klassen 5–10 in Mathe, Deutsch und Englisch."}
]},
t4:{intro:"In einer Zeitung lesen Sie Leserbriefe zum Thema „Lernen mit Tablets in der Grundschule“.",question:"Ist die Person für Tablets im Unterricht der Grundschule?",texts:[
{n:"Frank, 44, Vater",t:"Kinder müssen in der Grundschule zuerst mit der Hand schreiben lernen. Bildschirme haben sie zu Hause schon genug.",a:false,ex:"Er lehnt Tablets ab."},
{n:"Simone, 36, Grundschullehrerin",t:"Mit Lern-Apps kann jedes Kind in seinem eigenen Tempo üben. Ich setze Tablets seit zwei Jahren ein und bin begeistert.",a:true,ex:"Sie ist begeistert von Tablets."},
{n:"Holger, 61, Großvater",t:"Die Welt ist digital. Wenn Kinder früh lernen, Technik sinnvoll zu nutzen, ist das eine gute Vorbereitung auf das Leben.",a:true,ex:"Er findet es eine gute Vorbereitung."},
{n:"Nadine, 29, Kinderärztin",t:"In meiner Praxis sehe ich immer mehr Kinder mit Augenproblemen und Konzentrationsstörungen. Die Schule sollte nicht noch mehr Bildschirmzeit bringen.",a:false,ex:"Sie will keine zusätzliche Bildschirmzeit."},
{n:"Kemal, 40, Informatiker",t:"Tablets ja – aber nur zusammen mit Büchern und Heften. Eine Stunde pro Tag halte ich für sinnvoll.",a:true,ex:"Er ist (mit Einschränkung) dafür."}
]},
t5:{intro:"Sie haben sich für einen Kurs an der Volkshochschule angemeldet und lesen die Teilnahmebedingungen.",title:"Teilnahmebedingungen der VHS",text:"Anmeldung: Die Anmeldung ist verbindlich und erfolgt online, per Post oder persönlich. Eine telefonische Anmeldung ist nicht möglich.\nBezahlung: Die Kursgebühr wird zwei Wochen vor Kursbeginn von Ihrem Konto abgebucht.\nRücktritt: Bis sieben Tage vor Kursbeginn können Sie kostenlos zurücktreten. Danach muss die volle Gebühr bezahlt werden.\nErmäßigung: Schüler, Studierende und Arbeitssuchende erhalten 30 % Ermäßigung gegen Nachweis.\nAusfall: Bei weniger als acht Anmeldungen kann der Kurs abgesagt werden. Bereits gezahlte Gebühren werden erstattet.",items:[
{q:"Man kann sich für einen Kurs …",o:["auch telefonisch anmelden.","im VHS-Büro anmelden.","nur online anmelden."],a:1,ex:"„… online, per Post oder persönlich. Eine telefonische Anmeldung ist nicht möglich.“"},
{q:"Wenn der Kurs nicht stattfindet, …",o:["bekommt man sein Geld zurück.","muss man die halbe Gebühr bezahlen.","bekommt man 30 % Ermäßigung."],a:0,ex:"„Bereits gezahlte Gebühren werden erstattet.“"}
]}
},
hoeren:{
t1:[
{script:[{sp:"Herr Lenz",g:"m",t:"Guten Abend, hier spricht Lenz von der Volkshochschule. Ihr Kurs „Deutsch für den Beruf“ fängt leider eine Woche später an, also erst am 14. Oktober, weil die Kursleiterin krank ist. Der Kursort bleibt gleich: Raum 205. Für die Verspätung bekommen alle Teilnehmer das Kursbuch kostenlos."}],items:[
{s:"Der Kurs fällt aus.",a:false,ex:"Er beginnt nur eine Woche später."},
{q:"Die Teilnehmer …",o:["müssen in einen anderen Raum gehen.","bekommen das Buch gratis.","bekommen ihr Geld zurück."],a:1,ex:"„… bekommen alle Teilnehmer das Kursbuch kostenlos.“"}
]},
{script:[{sp:"Durchsage",g:"f",t:"Eine Information für alle Studierenden: Die Universitätsbibliothek hat in der Prüfungszeit länger geöffnet, nämlich bis Mitternacht. Die Arbeitsplätze im ersten Stock können ab sofort nur noch online reserviert werden. Bitte beachten Sie: Ohne Reservierung können Sie nur im Erdgeschoss arbeiten."}],items:[
{s:"Die Bibliothek ist in der Prüfungszeit bis 24 Uhr geöffnet.",a:true,ex:"„… bis Mitternacht.“"},
{q:"Arbeitsplätze im ersten Stock …",o:["sind für Professoren reserviert.","muss man im Internet reservieren.","sind im Moment geschlossen."],a:1,ex:"„… können ab sofort nur noch online reserviert werden.“"}
]}
],
t2:{intro:"Sie hören im Radio einen Bericht über eine Lernmethode.",script:[{sp:"Reporter",g:"m",t:"Kennen Sie die Lernkartei? Diese Methode wurde schon in den Siebzigerjahren von dem Journalisten Sebastian Leitner entwickelt und ist bis heute sehr beliebt. Und so funktioniert sie: Man schreibt ein Wort auf die Vorderseite einer Karte und die Übersetzung auf die Rückseite. Alle neuen Karten kommen in das erste Fach eines Kastens. Weiß man die Antwort, wandert die Karte ein Fach weiter. Weiß man sie nicht, muss sie zurück in das erste Fach. Das Fach eins wiederholt man jeden Tag, die hinteren Fächer seltener. So lernt man vor allem die Wörter, die man noch nicht kann. Heute gibt es die Lernkartei auch als App. Sprachlehrerin Eva Roth empfiehlt aber trotzdem Papierkarten: „Wer die Wörter selbst mit der Hand schreibt, merkt sie sich besser.“"}],items:[
{q:"Die Lernkartei …",o:["ist eine ganz neue Methode.","wurde von einem Journalisten erfunden.","funktioniert nur mit einer App."],a:1,ex:"„… von dem Journalisten Sebastian Leitner entwickelt.“"},
{q:"Wenn man ein Wort nicht weiß, …",o:["kommt die Karte zurück ins erste Fach.","wirft man die Karte weg.","bleibt die Karte im gleichen Fach."],a:0,ex:"„… muss sie zurück in das erste Fach.“"},
{q:"Das erste Fach wiederholt man …",o:["einmal pro Woche.","täglich.","nur vor Prüfungen."],a:1,ex:"„Das Fach eins wiederholt man jeden Tag.“"},
{q:"Eva Roth empfiehlt Karten aus Papier, weil …",o:["sie billiger sind.","man sich handgeschriebene Wörter besser merkt.","Apps oft Fehler haben."],a:1,ex:"„Wer die Wörter selbst mit der Hand schreibt, merkt sie sich besser.“"}
]},
t3:{intro:"Sie sind in der Mensa und hören ein Gespräch zwischen zwei Studierenden.",script:[
{sp:"Ben",g:"m",t:"Hey Ayla, du siehst gestresst aus. Alles okay?"},
{sp:"Ayla",g:"f",t:"Nächste Woche habe ich die Statistikprüfung, und ich verstehe immer noch nicht alles."},
{sp:"Ben",g:"m",t:"Warum lernst du nicht mit einer Lerngruppe? Wir treffen uns jeden Mittwoch in der Bibliothek."},
{sp:"Ayla",g:"f",t:"Ich lerne eigentlich lieber allein, weil ich mich in Gruppen nicht gut konzentrieren kann."},
{sp:"Ben",g:"m",t:"Das verstehe ich. Aber in der Gruppe kann man Fragen stellen. Letzte Woche hat uns Jonas die ganze Wahrscheinlichkeitsrechnung erklärt."},
{sp:"Ayla",g:"f",t:"Hm, das klingt gut. Um wie viel Uhr trefft ihr euch?"},
{sp:"Ben",g:"m",t:"Um 16 Uhr, im zweiten Stock. Bring einfach deine Fragen mit."},
{sp:"Ayla",g:"f",t:"Okay, ich komme. Ich bringe Kuchen mit, damit ihr mich nicht wieder wegschickt!"}
],items:[
{s:"Ayla hat nächste Woche eine Prüfung.",a:true,ex:"„Nächste Woche habe ich die Statistikprüfung.“"},
{s:"Ayla lernt gern in Gruppen.",a:false,ex:"„Ich lerne eigentlich lieber allein …“"},
{s:"Die Lerngruppe trifft sich jeden Mittwoch.",a:true,ex:"„Wir treffen uns jeden Mittwoch in der Bibliothek.“"},
{s:"Ben hat der Gruppe die Wahrscheinlichkeitsrechnung erklärt.",a:false,ex:"Das hat Jonas gemacht."},
{s:"Ayla kommt zur Lerngruppe.",a:true,ex:"„Okay, ich komme.“"}
]},
t4:{intro:"Die Moderatorin der Sendung „Bildung im Gespräch“ diskutiert mit Herrn Krause, Personalchef, und Frau Dr. Lehmann, Bildungsforscherin, über Weiterbildung.",speakers:["Moderatorin","Herr Krause","Frau Dr. Lehmann"],script:[
{sp:"Moderatorin",g:"f",t:"Lebenslanges Lernen – das hört man überall. Aber nur etwa die Hälfte der Erwachsenen bildet sich regelmäßig weiter. Frau Dr. Lehmann, warum?"},
{sp:"Frau Dr. Lehmann",g:"f",t:"Der häufigste Grund ist Zeitmangel. Viele arbeiten Vollzeit und haben Familie. Außerdem sind manche Kurse sehr teuer."},
{sp:"Herr Krause",g:"m",t:"Deshalb bezahlen wir in unserer Firma die Weiterbildung, und die Kurse finden während der Arbeitszeit statt. Das lohnt sich auch für uns, denn gut ausgebildete Mitarbeiter bleiben länger."},
{sp:"Moderatorin",g:"f",t:"Machen das viele Firmen so?"},
{sp:"Frau Dr. Lehmann",g:"f",t:"Leider vor allem große Firmen. In kleinen Betrieben fehlt oft das Geld. Hier müsste der Staat mehr helfen."},
{sp:"Herr Krause",g:"m",t:"Und man darf nicht vergessen: Weiterbildung muss nicht immer ein Kurs sein. Viel lernt man auch von erfahrenen Kollegen direkt am Arbeitsplatz."}
],items:[
{s:"Nur ungefähr jeder zweite Erwachsene bildet sich weiter.",a:0,ex:"Die Moderatorin: „… nur etwa die Hälfte der Erwachsenen …“"},
{s:"Viele Menschen haben keine Zeit für Weiterbildung.",a:2,ex:"Frau Dr. Lehmann: „Der häufigste Grund ist Zeitmangel.“"},
{s:"Weiterbildung hilft, Mitarbeiter im Unternehmen zu halten.",a:1,ex:"Herr Krause: „… gut ausgebildete Mitarbeiter bleiben länger.“"},
{s:"Der Staat sollte kleine Firmen unterstützen.",a:2,ex:"Frau Dr. Lehmann: „Hier müsste der Staat mehr helfen.“"}
]}
},
schreiben:{
t1:{task:"Sie haben einen Kurs belegt und ihn erfolgreich mit einer Prüfung abgeschlossen. Berichten Sie Ihrer Freundin Lena darüber. Schreiben Sie eine E-Mail (ca. 80 Wörter).",points:["Schreiben Sie einige Details über den Kurs (Inhalt, Zeit, Preis, Note).","Begründen Sie, warum Sie den Kurs gemacht haben.","Berichten Sie, wie Sie gelernt haben, und geben Sie eine Empfehlung."]},
t2:{task:"Sie haben im Radio eine Diskussion zum Thema „Muss man im Alter noch lernen?“ gehört. Im Online-Forum des Senders finden Sie folgende Meinung:",opinion:"„Ich bin 62 und habe mein ganzes Leben gelernt. Jetzt möchte ich meine Ruhe haben. Kurse und Prüfungen sind etwas für junge Leute.“ – Werner",words:80},
t3:{task:"Sie haben sich für einen Wochenendkurs an der Volkshochschule angemeldet. Leider können Sie nicht teilnehmen. Schreiben Sie an Frau Becker vom VHS-Sekretariat. Entschuldigen Sie sich, nennen Sie den Grund und fragen Sie nach einem anderen Kurstermin (ca. 40 Wörter)."}
},
sprechen:{
t1:{situation:"Sie möchten zusammen mit einer Kursteilnehmerin/einem Kursteilnehmer eine Lerngruppe für die B1-Prüfung organisieren.",points:["Wann und wie oft treffen?","Wo? (Bibliothek, zu Hause, online?)","Wer darf mitmachen?","Welche Prüfungsteile üben?","Material (Bücher, Apps …)","Wer organisiert was?"]},
t2:{topic:"Online-Kurse oder Unterricht im Kursraum?"},
t3:{questions:["Wie lernen Sie am liebsten neue Wörter?","Welche Weiterbildung möchten Sie in Zukunft machen?"]}
}
});
