KAP.push({
id:10, title:"Medien und Aktuelles",
strukturen:["Verben mit direktem Kasus (Akkusativ, Dativ, Akkusativ + Dativ)","Nomen-Verb-Verbindungen","Präpositionen: laut, nach, zufolge"],
grammar:G[10],
lesen:{
t1:{intro:"Sie lesen in einem Blog diesen Text.",title:"Mein Leben als Buchbloggerin",text:"Hallo, liebe Bücherfreunde!\n\nVor drei Jahren habe ich diesen Blog gestartet, eigentlich nur für mich, um mich an die Bücher zu erinnern, die ich gelesen habe. Heute habe ich über 5000 Leserinnen und Leser – das hätte ich nie gedacht!\n\nPro Monat lese ich etwa sechs Bücher, meistens abends im Bett oder am Wochenende auf dem Balkon. E-Books mag ich nicht so sehr. Ich brauche das Gefühl von Papier in den Händen. Viele Verlage schicken mir inzwischen kostenlose Exemplare. Trotzdem schreibe ich immer ehrlich, was ich denke. Wenn mir ein Buch nicht gefällt, sage ich das auch.\n\nLetzten Monat wurde ich zum ersten Mal zu einer Lesung auf der Leipziger Buchmesse eingeladen. Ich durfte die Autorin, deren Krimi ich so geliebt hatte, vor Publikum interviewen. Ich war furchtbar nervös, aber es hat großen Spaß gemacht.\n\nGeld verdiene ich mit dem Blog übrigens kaum – ich arbeite weiter als Bibliothekarin.\n\nEure Svenja",items:[
{s:"Svenja hat den Blog von Anfang an für viele Leser geschrieben.",a:false,ex:"„… eigentlich nur für mich …“"},
{s:"Svenja liest lieber gedruckte Bücher als E-Books.",a:true,ex:"„Ich brauche das Gefühl von Papier in den Händen.“"},
{s:"Weil Verlage ihr Bücher schenken, schreibt Svenja nur positive Kritiken.",a:false,ex:"„Wenn mir ein Buch nicht gefällt, sage ich das auch.“"},
{s:"Auf der Buchmesse hat Svenja eine Autorin interviewt.",a:true,ex:"„Ich durfte die Autorin … interviewen.“"},
{s:"Svenja lebt von ihrem Blog.",a:false,ex:"„Geld verdiene ich mit dem Blog … kaum.“"}
]},
t2:{intro:"Lesen Sie den Zeitungsbericht und lösen Sie die Aufgaben.",title:"Nachrichten: Junge Menschen informieren sich anders",text:"Wie informieren sich junge Menschen über das, was in der Welt passiert? Einer neuen Studie zufolge spielen klassische Medien für die 14- bis 24-Jährigen kaum noch eine Rolle. Nur noch 8 Prozent lesen regelmäßig eine gedruckte Zeitung. Die wichtigste Nachrichtenquelle sind soziale Netzwerke, vor allem Videoplattformen.\n\nDas bringt Probleme mit sich. Laut der Studie können viele Jugendliche nicht sicher erkennen, ob eine Nachricht stimmt oder nicht. Fast die Hälfte gab an, schon einmal eine Falschmeldung weitergeleitet zu haben. Die Forscher fordern deshalb, dass Medienkompetenz in der Schule eine größere Rolle spielt.\n\nEs gibt aber auch gute Nachrichten: Das Interesse an Politik ist bei jungen Menschen nicht gesunken. Und viele Zeitungen reagieren: Sie produzieren kurze Erklärvideos und sind selbst auf den Plattformen aktiv, die junge Leute nutzen.",items:[
{q:"Junge Menschen informieren sich vor allem …",o:["über Zeitungen.","über soziale Netzwerke.","über das Radio."],a:1,ex:"„Die wichtigste Nachrichtenquelle sind soziale Netzwerke …“"},
{q:"Viele Jugendliche …",o:["haben schon falsche Nachrichten geteilt.","lesen jeden Tag eine Zeitung.","interessieren sich nicht für Politik."],a:0,ex:"„Fast die Hälfte gab an, schon einmal eine Falschmeldung weitergeleitet zu haben.“"},
{q:"Viele Zeitungen …",o:["verzichten auf junge Leser.","sind jetzt auch auf Videoplattformen präsent.","drucken mehr Seiten für Jugendliche."],a:1,ex:"„… sind selbst auf den Plattformen aktiv …“"}
]},
t3:{intro:"Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt? Jede Anzeige nur einmal. Gibt es keine passende Anzeige, wählen Sie 0.",situations:[
{s:"Lena möchte lernen, wie man Videos für soziale Medien schneidet.",a:"B"},
{s:"Herr Krämer sucht eine Tageszeitung, die er auf dem Tablet lesen kann.",a:"E"},
{s:"Frau Weber möchte mit ihrer Familie einen Kinderfilm im Kino sehen.",a:"A"},
{s:"Paul möchte ein Praktikum bei einem Radiosender machen.",a:"F"},
{s:"Frau Lindner sucht einen gebrauchten Fernseher.",a:"0"}
],ads:[
{k:"A",t:"Kino am Markt: Familiensonntag! Jeden Sonntag um 14 Uhr ein Kinderfilm, Eintritt für Kinder nur 4 €."},
{k:"B",t:"Workshop „Clips für Insta & Co.“: Filmen mit dem Handy, Schnitt mit kostenlosen Apps, Musik und Untertitel. Jugendzentrum, Fr 16–19 Uhr."},
{k:"C",t:"Filmclub „Klassiker“: Jeden Mittwoch alte Filme im Original mit Untertiteln, anschließend Diskussion."},
{k:"D",t:"Neuer Elektronikmarkt: Smart-TVs aller Größen – jetzt mit kostenloser Lieferung und Installation."},
{k:"E",t:"Tagesblatt digital: Ihre Zeitung als E-Paper auf Smartphone und Tablet – schon ab 5 Uhr morgens. Erster Monat gratis."},
{k:"F",t:"Radio Welle Nord sucht Praktikantinnen und Praktikanten für die Redaktion. Mindestens 3 Monate, Bewerbung per E-Mail."}
]},
t4:{intro:"In einer Zeitung lesen Sie Leserbriefe zum Thema „Handyverbot an Schulen“.",question:"Ist die Person für ein Handyverbot an Schulen?",texts:[
{n:"Andrea, 43, Mutter",t:"Meine Tochter schaut in jeder Pause aufs Handy und spricht kaum mit ihren Mitschülern. Ein Verbot würde den Kindern helfen, wieder miteinander zu reden.",a:true,ex:"Sie sieht Vorteile eines Verbots."},
{n:"Finn, 15, Schüler",t:"Wir benutzen das Handy auch im Unterricht, zum Beispiel für Recherchen oder Vokabel-Apps. Ein Verbot wäre ein Rückschritt.",a:false,ex:"„Ein Verbot wäre ein Rückschritt.“"},
{n:"Dr. Martin Kraus, Schulpsychologe",t:"Studien zeigen, dass Schüler sich ohne Handy besser konzentrieren können. Ich halte ein Verbot während der Unterrichtszeit für sinnvoll.",a:true,ex:"Er hält ein Verbot für sinnvoll."},
{n:"Petra, 51, Lehrerin",t:"Verbieten ist einfach. Besser ist es, mit den Schülern Regeln zu vereinbaren, an die sich dann alle halten. Das funktioniert bei uns sehr gut.",a:false,ex:"Sie bevorzugt gemeinsame Regeln statt Verbot."},
{n:"Murat, 38, Vater",t:"In Frankreich gibt es das Verbot schon lange, und es funktioniert. Wir sollten das auch einführen.",a:true,ex:"Er will das Verbot einführen."}
]},
t5:{intro:"Sie möchten in einem Online-Forum einer Zeitung kommentieren und lesen die Regeln.",title:"Regeln für Kommentare",text:"Registrierung: Kommentieren können nur registrierte Nutzer. Die Registrierung ist kostenlos.\nInhalt: Beleidigungen, Werbung und Links zu anderen Webseiten sind nicht erlaubt.\nPrüfung: Alle Kommentare werden vor der Veröffentlichung von unserer Redaktion geprüft. Das kann bis zu 24 Stunden dauern.\nLänge: Ein Kommentar darf maximal 1500 Zeichen lang sein.\nVerstöße: Wer mehrmals gegen die Regeln verstößt, wird gesperrt.",items:[
{q:"Kommentare …",o:["erscheinen sofort.","werden vorher von der Redaktion kontrolliert.","dürfen Links enthalten."],a:1,ex:"„Alle Kommentare werden vor der Veröffentlichung … geprüft.“"},
{q:"Wer mehrmals die Regeln nicht beachtet, …",o:["muss eine Gebühr zahlen.","darf nicht mehr kommentieren.","bekommt eine E-Mail."],a:1,ex:"„… wird gesperrt.“"}
]}
},
hoeren:{
t1:[
{script:[{sp:"Nachrichten",g:"m",t:"Berlin. Die Bundesregierung hat heute ein neues Programm für schnelles Internet auf dem Land beschlossen. Bis 2030 sollen alle Haushalte einen Glasfaseranschluss bekommen. Nach Angaben des Ministeriums kostet das Programm rund zwölf Milliarden Euro. Kritiker sagen, dass das Geld nicht ausreichen wird."}],items:[
{s:"Das Programm soll das Internet in Großstädten verbessern.",a:false,ex:"Es geht um schnelles Internet auf dem Land."},
{q:"Kritiker meinen, dass …",o:["das Programm zu spät kommt.","das Geld zu wenig ist.","Glasfaser zu teuer ist."],a:1,ex:"„… dass das Geld nicht ausreichen wird.“"}
]},
{script:[{sp:"Radio",g:"f",t:"Liebe Hörerinnen und Hörer, morgen früh ab 6 Uhr sendet Radio Stadtwelle live vom Stadtfest. Wer uns besuchen möchte: Unser Stand ist direkt am Rathausplatz. Und wer bis morgen Mittag bei uns anruft und die richtige Antwort auf unsere Quizfrage weiß, gewinnt zwei Konzertkarten."}],items:[
{s:"Der Radiosender sendet morgen vom Stadtfest.",a:true,ex:"„… sendet … live vom Stadtfest.“"},
{q:"Konzertkarten kann man gewinnen, wenn man …",o:["zum Stand kommt.","bis morgen Mittag anruft und richtig antwortet.","eine E-Mail schreibt."],a:1,ex:"„… wer bis morgen Mittag … anruft und die richtige Antwort … weiß …“"}
]}
],
t2:{intro:"Sie besuchen einen Fernsehsender und hören eine Führung.",script:[{sp:"Führer",g:"m",t:"Herzlich willkommen beim Westdeutschen Fernsehen! Wir beginnen unsere Führung im Nachrichtenstudio. Hier wird jeden Abend um 19 Uhr die Sendung „Westblick“ live produziert. Bitte sprechen Sie im Studio leise, auch wenn gerade keine Sendung läuft – die Mikrofone sind sehr empfindlich. Anschließend gehen wir in die Redaktion. Dort arbeiten etwa 60 Journalistinnen und Journalisten. Sie entscheiden jeden Morgen in einer Konferenz, welche Themen in die Sendung kommen. Danach besuchen wir die Maske, wo die Moderatoren geschminkt werden. Wer möchte, kann sich dort selbst hinter einen Nachrichtentisch setzen und ein Foto machen. Die Führung dauert insgesamt 90 Minuten. Zum Schluss bekommt jeder von Ihnen einen kleinen Gutschein für unsere Kantine."}],items:[
{q:"Im Nachrichtenstudio …",o:["darf man nicht laut sprechen.","darf man nicht fotografieren.","sieht man eine Live-Sendung."],a:0,ex:"„Bitte sprechen Sie im Studio leise …“"},
{q:"Die Themen der Sendung …",o:["bestimmt der Moderator allein.","werden morgens in einer Konferenz festgelegt.","werden von den Zuschauern gewählt."],a:1,ex:"„Sie entscheiden jeden Morgen in einer Konferenz …“"},
{q:"In der Maske können die Besucher …",o:["sich schminken lassen.","ein Foto am Nachrichtentisch machen.","mit den Moderatoren sprechen."],a:1,ex:"„… kann sich … hinter einen Nachrichtentisch setzen und ein Foto machen.“"},
{q:"Am Ende der Führung …",o:["essen alle zusammen in der Kantine.","bekommen die Besucher einen Gutschein.","sehen die Besucher die Abendsendung."],a:1,ex:"„… einen kleinen Gutschein für unsere Kantine.“"}
]},
t3:{intro:"Sie sind in einem Café und hören ein Gespräch zwischen zwei Freundinnen.",script:[
{sp:"Nora",g:"f",t:"Hast du am Wochenende den neuen Film von Fatih Akin gesehen?"},
{sp:"Katrin",g:"f",t:"Nein, ich wollte, aber die Vorstellung am Samstag war ausverkauft. Ich habe stattdessen eine Serie geschaut."},
{sp:"Nora",g:"f",t:"Welche denn?"},
{sp:"Katrin",g:"f",t:"Eine dänische Krimiserie. Ich habe alle acht Folgen an einem Wochenende gesehen. Ich konnte einfach nicht aufhören!"},
{sp:"Nora",g:"f",t:"Das passiert mir auch oft. Aber ich gehe trotzdem lieber ins Kino. Die große Leinwand ist einfach etwas anderes."},
{sp:"Katrin",g:"f",t:"Das stimmt. Sollen wir zusammen in den Akin-Film gehen? Am Dienstag ist Kinotag, da kostet es nur sechs Euro."},
{sp:"Nora",g:"f",t:"Gern, aber ich habe ihn ja schon gesehen … Na gut, er war so gut, ich schaue ihn noch einmal!"}
],items:[
{s:"Katrin hat den neuen Film am Samstag gesehen.",a:false,ex:"Die Vorstellung war ausverkauft."},
{s:"Katrin hat eine ganze Serie an einem Wochenende geschaut.",a:true,ex:"„… alle acht Folgen an einem Wochenende …“"},
{s:"Nora sieht Filme lieber zu Hause.",a:false,ex:"„… ich gehe trotzdem lieber ins Kino.“"},
{s:"Am Dienstag sind die Kinokarten billiger.",a:true,ex:"„Am Dienstag ist Kinotag, da kostet es nur sechs Euro.“"},
{s:"Nora möchte den Film nicht noch einmal sehen.",a:false,ex:"„… ich schaue ihn noch einmal!“"}
]},
t4:{intro:"Die Moderatorin der Sendung „Medienwelt“ diskutiert mit Herrn Petersen, Chefredakteur einer Zeitung, und Frau Yilmaz, Influencerin, über die Zukunft des Journalismus.",speakers:["Moderatorin","Herr Petersen","Frau Yilmaz"],script:[
{sp:"Moderatorin",g:"f",t:"Immer weniger Menschen kaufen eine Zeitung. Herr Petersen, haben Zeitungen noch eine Zukunft?"},
{sp:"Herr Petersen",g:"m",t:"Gedruckte Zeitungen werden weniger, das ist klar. Aber Journalismus wird immer gebraucht. Jemand muss Fakten prüfen und Hintergründe erklären. Das kann nicht jeder mit einem Handy."},
{sp:"Frau Yilmaz",g:"f",t:"Da muss ich widersprechen. Viele Influencer arbeiten sehr sorgfältig. Ich recherchiere jedes Thema, bevor ich ein Video mache."},
{sp:"Moderatorin",g:"f",t:"Aber Sie werden auch von Firmen bezahlt, oder?"},
{sp:"Frau Yilmaz",g:"f",t:"Ja, manchmal. Aber das kennzeichne ich immer ganz klar als Werbung. Meine Follower vertrauen mir, das will ich nicht verlieren."},
{sp:"Herr Petersen",g:"m",t:"Das ist gut. Trotzdem fehlt bei sozialen Medien oft die Kontrolle durch eine Redaktion. Bei uns lesen immer mindestens zwei Personen einen Artikel, bevor er erscheint."}
],items:[
{s:"Es gibt immer weniger Zeitungsleser.",a:0,ex:"Einleitung der Moderatorin."},
{s:"Auch in Zukunft braucht man Journalisten, die Fakten prüfen.",a:1,ex:"Herr Petersen: „Jemand muss Fakten prüfen …“"},
{s:"Bezahlte Inhalte mache ich deutlich sichtbar.",a:2,ex:"Frau Yilmaz: „… kennzeichne ich immer ganz klar als Werbung.“"},
{s:"Jeder Text wird vor der Veröffentlichung kontrolliert.",a:1,ex:"Herr Petersen: „… mindestens zwei Personen lesen einen Artikel …“"}
]}
},
schreiben:{
t1:{task:"Sie haben letzte Woche einen sehr guten Film gesehen. Schreiben Sie Ihrer Freundin Anja eine E-Mail (ca. 80 Wörter).",points:["Erzählen Sie, worum es in dem Film geht.","Erklären Sie, was Ihnen besonders gefallen hat.","Schlagen Sie vor, den Film zusammen noch einmal zu sehen oder einen anderen Film anzuschauen."]},
t2:{task:"Sie haben im Radio eine Sendung zum Thema „Brauchen wir noch gedruckte Bücher?“ gehört. Im Online-Forum des Senders lesen Sie folgende Meinung:",opinion:"„Ich lese nur noch auf meinem E-Reader. Er ist leicht, ich kann hunderte Bücher mitnehmen und die Schrift größer machen. Gedruckte Bücher sind Vergangenheit.“ – Felix",words:80},
t3:{task:"Sie haben eine Zeitung abonniert, aber seit einer Woche kommt sie nicht mehr. Schreiben Sie eine E-Mail an den Leserservice. Beschreiben Sie das Problem und bitten Sie um eine Lösung (ca. 40 Wörter)."}
},
sprechen:{
t1:{situation:"Ihr Deutschkurs möchte eine kleine Kurszeitung (online) machen. Sie und Ihr Partner/Ihre Partnerin sollen die erste Ausgabe planen.",points:["Name der Zeitung","Welche Themen?","Wer schreibt welche Artikel?","Fotos und Interviews","Wann ist Redaktionsschluss?","Wie veröffentlichen wir sie?"]},
t2:{topic:"Soziale Netzwerke als Nachrichtenquelle"},
t3:{questions:["Wie informieren Sie sich über aktuelle Nachrichten?","Welches Buch oder welchen Film können Sie empfehlen?"]}
}
});
