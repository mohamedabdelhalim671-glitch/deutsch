KAP.push({
id:1, title:"Alltag",
strukturen:["Vergangenheitsformen der Verben (Präteritum, Perfekt, haben/sein, Mischverben)","Verben mit Präpositionen (Kasus, wo-/da-Wörter)"],
grammar:G[1],
lesen:{
t1:{intro:"Sie lesen in einem Blog diesen Text.",title:"Mein neues Leben in Hamburg",text:"Hallo zusammen!\n\nSeit drei Monaten wohne ich jetzt in Hamburg. Ich bin für meinen neuen Job hierher gezogen und muss zugeben: Die ersten Wochen waren anstrengend. In meiner alten Stadt bin ich jeden Morgen mit dem Fahrrad zur Arbeit gefahren. Hier wohne ich am Stadtrand und brauche mit der S-Bahn fast 45 Minuten. Anfangs habe ich mich jeden Tag über die vollen Züge geärgert. Inzwischen nutze ich die Zeit und lese Krimis – das entspannt mich wirklich.\n\nIm Büro habe ich mich schnell eingelebt. Meine Kollegen sind sehr nett, und mittags essen wir oft zusammen in der Kantine. Nur die vielen E-Mails nerven mich: Manchmal bekomme ich 60 Stück am Tag!\n\nAm Wochenende erkunde ich die Stadt. Letzten Samstag war ich zum ersten Mal auf dem Fischmarkt. Ich bin extra um fünf Uhr aufgestanden, weil man dort früh hingehen muss. Danach habe ich mit meiner Nachbarin Jana gefrühstückt. Sie hat mir angeboten, mich zu ihrem Volleyballverein mitzunehmen. Darauf freue ich mich schon sehr, denn Sport hat mir hier bisher gefehlt.\n\nBis bald, eure Miriam",items:[
{s:"Miriam ist aus beruflichen Gründen nach Hamburg gezogen.",a:true,ex:"„Ich bin für meinen neuen Job hierher gezogen.“"},
{s:"Miriam fährt in Hamburg mit dem Fahrrad zur Arbeit.",a:false,ex:"Sie fährt mit der S-Bahn; mit dem Fahrrad ist sie in ihrer alten Stadt gefahren."},
{s:"In der S-Bahn liest sie heute Bücher, um sich zu entspannen.",a:true,ex:"„Inzwischen … lese Krimis – das entspannt mich wirklich.“"},
{s:"Mit ihren Kollegen hat sie Probleme.",a:false,ex:"„Meine Kollegen sind sehr nett.“"},
{s:"Miriam hat schon mehrmals im Volleyballverein trainiert.",a:false,ex:"Sie freut sich erst darauf – sie war noch nicht dort."}
]},
t2:{intro:"Lesen Sie den Zeitungsbericht und lösen Sie die Aufgaben.",title:"Freizeit: Bildschirm statt Bühne",text:"Die Deutschen haben an einem normalen Werktag durchschnittlich knapp vier Stunden Freizeit. Das zeigt eine aktuelle Umfrage eines Hamburger Instituts. Den größten Teil dieser Zeit verbringen die Menschen mit Medien: Auf Platz eins liegt nach wie vor das Fernsehen, das 95 Prozent der Befragten regelmäßig nutzen. Stark gestiegen ist die Nutzung des Internets, vor allem bei den unter 30-Jährigen.\n\nVerlierer der Statistik sind Kulturveranstaltungen wie Theater und Konzerte. Viele Befragte sagen, dass ihnen die Eintrittspreise zu hoch sind. Andere haben nach der Arbeit einfach keine Lust mehr, noch einmal das Haus zu verlassen. Auch persönliche Treffen mit Freunden sind seltener geworden. Die Forscher sehen das kritisch: „Wer sich nur noch digital austauscht, fühlt sich auf Dauer oft einsamer“, erklärt Studienleiter Dr. Kurt Behrens.\n\nEs gibt aber auch positive Trends: Immer mehr Menschen engagieren sich ehrenamtlich, zum Beispiel in Sportvereinen oder in der Nachbarschaftshilfe.",items:[
{q:"Laut der Umfrage …",o:["sehen fast alle Deutschen regelmäßig fern.","nutzen vor allem ältere Menschen das Internet.","haben die Deutschen weniger als drei Stunden Freizeit."],a:0,ex:"Fernsehen: 95 % der Befragten; Internet vor allem unter 30-Jährige; knapp vier Stunden Freizeit."},
{q:"Kulturveranstaltungen werden seltener besucht, weil …",o:["es nicht genug Angebote gibt.","sie vielen zu teuer sind.","sie zu spät am Abend beginnen."],a:1,ex:"„Viele Befragte sagen, dass ihnen die Eintrittspreise zu hoch sind.“"},
{q:"Die Forscher …",o:["finden die Entwicklung problematisch.","empfehlen mehr Internetnutzung.","glauben, dass Ehrenamt einsam macht."],a:0,ex:"„Die Forscher sehen das kritisch.“"}
]},
t3:{intro:"Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt? Jede Anzeige nur einmal. Gibt es keine passende Anzeige, wählen Sie 0.",situations:[
{s:"Tom möchte am Wochenende in einer Gruppe Sport im Freien machen.",a:"C"},
{s:"Frau Weber sucht einen Kurs, in dem sie lernt, ihren Alltag besser zu organisieren.",a:"E"},
{s:"Lukas möchte Krimis lesen, ohne Bücher zu kaufen.",a:"A"},
{s:"Svenja sucht jemanden, der ihren Hund am Vormittag ausführt.",a:"0"},
{s:"Herr Kaya möchte mit anderen zusammen kochen und neue Leute kennenlernen.",a:"F"}
],ads:[
{k:"A",t:"Stadtbücherei Nord – Neu: über 300 Kriminalromane in unserer Ausleihe! Mit dem Bibliotheksausweis (10 € pro Jahr) kostenlos ausleihen."},
{k:"B",t:"Krimi-Buchhandlung „Tatort“: Jeden Monat neue Bestseller. Kaufen Sie drei Bücher und bekommen Sie das vierte gratis!"},
{k:"C",t:"Lauftreff Stadtpark: Jeden Samstag um 9 Uhr laufen wir gemeinsam 5 bis 10 km. Alle Niveaus willkommen, Teilnahme kostenlos."},
{k:"D",t:"Fitnessstudio „Power“: Trainieren Sie drinnen an modernen Geräten – 24 Stunden geöffnet. Erster Monat gratis."},
{k:"E",t:"VHS-Kurs „Stressfrei durch den Tag“: Zeitmanagement, Prioritäten setzen, Pausen planen. Dienstags, 18–20 Uhr."},
{k:"F",t:"Kochen verbindet! Im Nachbarschaftszentrum kochen wir jeden Freitag gemeinsam Gerichte aus aller Welt. Neue Gesichter sind herzlich willkommen."}
]},
t4:{intro:"In einer Zeitschrift lesen Sie Kommentare zu einem Artikel über Smartphones in der Freizeit.",question:"Ist die Person für feste handyfreie Zeiten in der Freizeit?",texts:[
{n:"Anna, 34, Lehrerin",t:"Seit wir am Abend und am Sonntag die Handys in eine Schublade legen, reden wir in der Familie viel mehr miteinander. Ich kann das nur empfehlen.",a:true,ex:"Sie empfiehlt handyfreie Zeiten."},
{n:"Markus, 27, Programmierer",t:"Feste Regeln finde ich übertrieben. Ich nutze mein Handy auch in der Freizeit für Musik, Sport-Apps und Kontakte. Jeder sollte selbst entscheiden.",a:false,ex:"Er findet feste Regeln übertrieben."},
{n:"Helga, 61, Rentnerin",t:"Meine Enkel schauen ständig aufs Display, selbst beim Essen. Ein paar Stunden ohne Handy pro Tag würden ihnen guttun.",a:true,ex:"Sie wünscht sich Stunden ohne Handy."},
{n:"Deniz, 19, Student",t:"Ohne Handy fühle ich mich nicht entspannter, sondern gestresster, weil ich Nachrichten verpasse. Handyfreie Zeiten sind nichts für mich.",a:false,ex:"„Handyfreie Zeiten sind nichts für mich.“"},
{n:"Claudia, 45, Ärztin",t:"Viele Patienten schlafen schlecht, weil sie bis spät nachts am Handy sind. Eine Stunde vor dem Schlafen sollte das Gerät aus sein – das ist eine einfache Regel.",a:true,ex:"Sie empfiehlt eine feste Regel (eine Stunde vor dem Schlafen)."}
]},
t5:{intro:"Sie möchten in der Stadtbibliothek Bücher ausleihen und lesen die Benutzungsordnung.",title:"Benutzungsordnung der Stadtbibliothek",text:"Ausleihe: Für die Ausleihe benötigen Sie einen gültigen Bibliotheksausweis. Bücher können vier Wochen, DVDs eine Woche ausgeliehen werden.\nVerlängerung: Eine Verlängerung ist zweimal möglich, online oder an der Information, aber nur, wenn das Medium nicht von anderen Nutzern vorbestellt wurde.\nGebühren: Bei verspäteter Rückgabe kostet jeder Tag 0,50 € pro Medium.\nIn den Räumen: Essen ist nur im Café erlaubt. Getränke in verschlossenen Flaschen dürfen mitgebracht werden. Bitte schalten Sie Ihr Handy auf lautlos.",items:[
{q:"Eine Verlängerung ist …",o:["nur an der Information möglich.","nicht möglich, wenn jemand das Buch reserviert hat.","beliebig oft möglich."],a:1,ex:"„… nur, wenn das Medium nicht von anderen Nutzern vorbestellt wurde.“"},
{q:"In den Leseräumen darf man …",o:["Wasser aus einer geschlossenen Flasche trinken.","ein Brötchen essen.","laut telefonieren."],a:0,ex:"„Getränke in verschlossenen Flaschen dürfen mitgebracht werden.“"}
]}
},
hoeren:{
t1:[
{script:[{sp:"Jonas",g:"m",t:"Hallo Lisa, hier ist Jonas. Du, ich habe gerade gesehen, dass der Krimi-Abend im Kino am Freitag ausverkauft ist. Schade! Aber am Samstag gibt es noch Karten für die Vorstellung um 20 Uhr. Soll ich zwei Karten kaufen? Die kosten zusammen 18 Euro. Ruf mich bitte bis heute Abend zurück, sonst sind die auch weg. Tschüss!"}],items:[
{s:"Jonas hat schon Kinokarten für Freitag gekauft.",a:false,ex:"Freitag ist ausverkauft; er fragt, ob er Karten für Samstag kaufen soll."},
{q:"Lisa soll …",o:["am Samstag um 20 Uhr ins Kino kommen.","Jonas bis heute Abend anrufen.","18 Euro überweisen."],a:1,ex:"„Ruf mich bitte bis heute Abend zurück.“"}
]},
{script:[{sp:"Durchsage",g:"f",t:"Liebe Mitglieder, wegen Renovierungsarbeiten bleibt unsere Sauna ab Montag für zwei Wochen geschlossen. Der Trainingsbereich und die Kursräume sind wie gewohnt geöffnet. Der Yogakurs am Mittwoch findet ausnahmsweise schon um 17 Uhr statt. Wir bitten um Ihr Verständnis."}],items:[
{s:"Das ganze Fitnessstudio ist zwei Wochen geschlossen.",a:false,ex:"Nur die Sauna ist geschlossen; Training und Kurse sind geöffnet."},
{q:"Der Yogakurs am Mittwoch …",o:["fällt aus.","beginnt früher als sonst.","findet in der Sauna statt."],a:1,ex:"„… findet ausnahmsweise schon um 17 Uhr statt.“"}
]}
],
t2:{intro:"Sie hören im Radio einen Beitrag über eine Veranstaltung der Stadtbibliothek.",script:[{sp:"Moderatorin",g:"f",t:"Krimifans aufgepasst! Am kommenden Donnerstag lädt die Stadtbibliothek zur „Langen Krimi-Nacht“ ein. Von 19 bis 23 Uhr lesen drei Autorinnen und Autoren aus ihren neuen Büchern. Der Höhepunkt des Abends ist um 21 Uhr: Dann können die Besucher selbst Detektiv spielen und in kleinen Gruppen einen Fall lösen. Die Gewinnergruppe bekommt Büchergutscheine. Der Eintritt ist frei, aber man muss sich vorher anmelden, weil nur 80 Plätze zur Verfügung stehen. Die Anmeldung ist bis Dienstag telefonisch oder auf der Webseite der Bibliothek möglich. Für Getränke und kleine Snacks sorgt das Café im Erdgeschoss. Übrigens: Wer verkleidet als Kommissar oder Kommissarin kommt, bekommt ein Getränk gratis."}],items:[
{q:"Bei der Krimi-Nacht …",o:["liest ein bekannter Autor den ganzen Abend.","lesen mehrere Autoren aus neuen Büchern.","werden Krimis verkauft."],a:1,ex:"„… lesen drei Autorinnen und Autoren aus ihren neuen Büchern.“"},
{q:"Um 21 Uhr …",o:["können die Gäste in Gruppen einen Fall lösen.","endet die Veranstaltung.","gibt es ein Abendessen."],a:0,ex:"„Dann können die Besucher selbst Detektiv spielen …“"},
{q:"Für die Teilnahme …",o:["muss man Eintritt bezahlen.","muss man sich bis Dienstag anmelden.","braucht man einen Bibliotheksausweis."],a:1,ex:"Eintritt frei, aber Anmeldung bis Dienstag."},
{q:"Ein kostenloses Getränk bekommt man, wenn man …",o:["eine Gruppe gewinnt.","sich online anmeldet.","als Kommissar verkleidet kommt."],a:2,ex:"„Wer verkleidet als Kommissar … kommt, bekommt ein Getränk gratis.“"}
]},
t3:{intro:"Sie sitzen in der Kantine und hören, wie zwei Kollegen über ihr Wochenende sprechen.",script:[
{sp:"Tim",g:"m",t:"Na, Sandra, wie war dein Wochenende? Du siehst müde aus."},
{sp:"Sandra",g:"f",t:"Ach, frag nicht. Am Samstag wollte ich eigentlich ausschlafen, aber um sieben Uhr hat mein Nachbar angefangen zu bohren."},
{sp:"Tim",g:"m",t:"Am Samstag um sieben? Das ist doch gar nicht erlaubt!"},
{sp:"Sandra",g:"f",t:"Eben. Ich habe bei ihm geklingelt, und er hat sich sofort entschuldigt. Er wusste nicht, dass das so früh verboten ist."},
{sp:"Tim",g:"m",t:"Und am Sonntag? Konntest du dich da erholen?"},
{sp:"Sandra",g:"f",t:"Ja, am Sonntag war es schön. Ich habe mit meiner Schwester eine Radtour gemacht, ungefähr 40 Kilometer. Und du?"},
{sp:"Tim",g:"m",t:"Ich war ganz faul. Ich habe zwei Folgen „Tatort“ gesehen und Pizza bestellt. Aber nächstes Wochenende fahre ich zu meinen Eltern nach Kassel."},
{sp:"Sandra",g:"f",t:"Mit dem Zug?"},
{sp:"Tim",g:"m",t:"Nein, mit dem Auto. Mit dem Zug muss ich zweimal umsteigen, das dauert mir zu lange."}
],items:[
{s:"Sandra konnte am Samstag lange schlafen.",a:false,ex:"Um sieben Uhr hat der Nachbar gebohrt."},
{s:"Der Nachbar hat sich bei Sandra entschuldigt.",a:true,ex:"„… er hat sich sofort entschuldigt.“"},
{s:"Sandra hat am Sonntag mit ihrer Schwester eine Radtour gemacht.",a:true,ex:"„Ich habe mit meiner Schwester eine Radtour gemacht.“"},
{s:"Tim war am Wochenende im Kino.",a:false,ex:"Er hat zu Hause „Tatort“ gesehen."},
{s:"Tim fährt nächstes Wochenende mit dem Zug nach Kassel.",a:false,ex:"„Nein, mit dem Auto.“"}
]},
t4:{intro:"Die Moderatorin der Sendung „Alltag heute“ diskutiert mit Frau Berger, Psychologin, und Herrn Schulz, Vater von drei Kindern, über Freizeitstress.",speakers:["Moderatorin","Frau Berger","Herr Schulz"],script:[
{sp:"Moderatorin",g:"f",t:"Herzlich willkommen! Unser Thema heute: Freizeitstress. Viele Menschen haben das Gefühl, dass sie auch am Wochenende keine Ruhe finden. Frau Berger, woran liegt das?"},
{sp:"Frau Berger",g:"f",t:"Viele wollen ihre Freizeit perfekt nutzen. Sport, Freunde, Kultur – alles muss in zwei Tage passen. Dabei vergessen sie, dass Nichtstun auch wichtig ist. Das Gehirn braucht Pausen."},
{sp:"Herr Schulz",g:"m",t:"Das sehe ich bei uns zu Hause genau so. Meine Kinder haben Fußball, Musikschule, Schwimmen … Ich fahre am Samstag eigentlich nur Taxi."},
{sp:"Moderatorin",g:"f",t:"Aber Hobbys sind doch gut für Kinder, oder?"},
{sp:"Herr Schulz",g:"m",t:"Natürlich. Aber wir haben jetzt eine Regel: Jedes Kind darf nur noch zwei Hobbys haben. Seitdem ist der Sonntag frei, und wir unternehmen etwas zusammen."},
{sp:"Frau Berger",g:"f",t:"Das ist ein sehr guter Weg. Ich empfehle außerdem, das Handy am Wochenende öfter auszuschalten. Ständige Erreichbarkeit ist ein großer Stressfaktor."}
],items:[
{s:"Viele Menschen finden auch am Wochenende keine Ruhe.",a:0,ex:"Die Moderatorin führt das Thema so ein."},
{s:"Auch Nichtstun ist wichtig für die Erholung.",a:1,ex:"Frau Berger: „Dabei vergessen sie, dass Nichtstun auch wichtig ist.“"},
{s:"In unserer Familie gibt es eine Regel für Hobbys.",a:2,ex:"Herr Schulz: „Jedes Kind darf nur noch zwei Hobbys haben.“"},
{s:"Man sollte am Wochenende nicht immer erreichbar sein.",a:1,ex:"Frau Berger empfiehlt, das Handy öfter auszuschalten."}
]}
},
schreiben:{
t1:{task:"Sie sind vor Kurzem in eine neue Stadt gezogen und haben einen neuen Alltag. Ein Freund/Eine Freundin möchte wissen, wie es Ihnen geht. Schreiben Sie eine E-Mail (ca. 80 Wörter).",points:["Beschreiben Sie Ihren neuen Tagesablauf.","Erzählen Sie, was Sie am letzten Wochenende gemacht haben.","Machen Sie einen Vorschlag für ein Treffen."]},
t2:{task:"Sie haben im Fernsehen eine Diskussionssendung zum Thema „Freizeit – aktiv sein oder entspannen?“ gesehen. Im Online-Gästebuch der Sendung finden Sie folgende Meinung:",opinion:"„Nach einer anstrengenden Arbeitswoche will ich am Wochenende einfach nur auf dem Sofa liegen und fernsehen. Sport und Ausflüge sind für mich nur zusätzlicher Stress.“ – Stefan",words:80},
t3:{task:"Sie haben sich für die „Lange Krimi-Nacht“ der Stadtbibliothek angemeldet, können aber nicht kommen. Schreiben Sie an Frau Krüger von der Bibliothek. Entschuldigen Sie sich höflich und berichten Sie, warum Sie nicht kommen können (ca. 40 Wörter)."}
},
sprechen:{
t1:{situation:"Eine Kollegin hat bald ihren letzten Arbeitstag, weil sie in eine andere Stadt zieht. Sie möchten zusammen einen gemeinsamen Freizeitnachmittag für sie organisieren.",points:["Wann? (Wochentag, Uhrzeit)","Wo? (draußen oder drinnen?)","Aktivität (Programm)","Wer kommt mit?","Essen und Getränke","Geschenk"]},
t2:{topic:"Freizeit mit dem Smartphone – Gewinn oder Verlust?"},
t3:{questions:["Wie viele Stunden am Tag benutzen Sie Ihr Smartphone in der Freizeit?","Welche Freizeitaktivität würden Sie Kindern empfehlen?"]}
}
});
