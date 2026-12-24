KAP.push({
id:7, title:"Wie wir leben",
strukturen:["Nationalitätsbezeichnungen","n-Deklination maskuliner Nomen","Infinitiv mit zu","Konzessivangaben (obwohl/auch wenn, trotzdem)"],
grammar:G[7],
lesen:{
t1:{intro:"Sie lesen in einem Blog diesen Text.",title:"Ein Jahr in Deutschland – was mich überrascht hat",text:"Hallo, ich bin Kenji aus Osaka und lebe seit einem Jahr in Freiburg. Heute möchte ich euch erzählen, was mich hier am meisten überrascht hat.\n\nErstens: die Pünktlichkeit. Ich hatte gehört, dass Deutsche immer pünktlich sind. Bei Terminen stimmt das auch. Aber die Züge kommen leider oft zu spät! In Japan wäre das undenkbar.\n\nZweitens: der Sonntag. Am ersten Sonntag wollte ich einkaufen gehen und stand vor geschlossenen Geschäften. Inzwischen liebe ich diesen ruhigen Tag. Ich gehe mit meinen Kollegen wandern oder lese.\n\nDrittens: die Mülltrennung. Papier, Plastik, Bio, Glas, Restmüll – am Anfang war ich völlig verwirrt. Meine Nachbarin, Frau Huber, hat mir alles erklärt. Obwohl ich jetzt alles weiß, mache ich manchmal noch Fehler.\n\nWas ich vermisse? Gutes Sushi! Deshalb koche ich jetzt selbst und lade oft Freunde ein.\n\nEuer Kenji",items:[
{s:"Kenji wohnt seit zwölf Monaten in Deutschland.",a:true,ex:"„… lebe seit einem Jahr in Freiburg.“"},
{s:"Kenji findet, dass die deutschen Züge sehr pünktlich sind.",a:false,ex:"„… die Züge kommen leider oft zu spät!“"},
{s:"Kenji mag den Sonntag inzwischen sehr.",a:true,ex:"„Inzwischen liebe ich diesen ruhigen Tag.“"},
{s:"Kenji macht bei der Mülltrennung keine Fehler mehr.",a:false,ex:"„… mache ich manchmal noch Fehler.“"},
{s:"Kenji kocht japanisches Essen selbst.",a:true,ex:"„Deshalb koche ich jetzt selbst …“"}
]},
t2:{intro:"Lesen Sie den Zeitungsbericht und lösen Sie die Aufgaben.",title:"So lebt der durchschnittliche Deutsche",text:"Wie lebt eigentlich „der Durchschnittsdeutsche“? Das Statistische Bundesamt hat dazu interessante Zahlen veröffentlicht. Der durchschnittliche Deutsche ist 44 Jahre alt, wohnt zur Miete und lebt in einem Haushalt mit zwei Personen. Fast jeder Fünfte lebt allein, in Großstädten sogar fast jeder Zweite.\n\nBeim Wohnen gibt es große Unterschiede: Während in Deutschland nur etwa die Hälfte der Menschen in einer eigenen Wohnung oder einem eigenen Haus lebt, sind es in Spanien und Italien über 70 Prozent. Die durchschnittliche Wohnfläche pro Person liegt bei 47 Quadratmetern und ist in den letzten Jahren gestiegen.\n\nUnd in der Freizeit? Ganz vorne liegen Fernsehen, Musik hören und Zeit mit der Familie verbringen. Ein Haustier hat fast jeder zweite Haushalt – am beliebtesten sind Katzen, gefolgt von Hunden.",items:[
{q:"Der durchschnittliche Deutsche …",o:["lebt allein.","wohnt in einer Mietwohnung.","ist älter als 50 Jahre."],a:1,ex:"„… wohnt zur Miete …“"},
{q:"Im Vergleich mit Spanien und Italien …",o:["besitzen weniger Deutsche ihre Wohnung.","haben die Deutschen kleinere Wohnungen.","leben mehr Deutsche in Großstädten."],a:0,ex:"Deutschland: etwa die Hälfte; Spanien/Italien: über 70 %."},
{q:"Das beliebteste Haustier ist …",o:["der Hund.","die Katze.","der Vogel."],a:1,ex:"„… am beliebtesten sind Katzen …“"}
]},
t3:{intro:"Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt? Jede Anzeige nur einmal. Gibt es keine passende Anzeige, wählen Sie 0.",situations:[
{s:"Herr Garcia ist neu in der Stadt und möchte Kontakt zu Deutschen bekommen.",a:"D"},
{s:"Frau Novak sucht Hilfe beim Ausfüllen von Formularen für Behörden.",a:"A"},
{s:"Lisa möchte mit einer Familie aus einer anderen Kultur kochen.",a:"F"},
{s:"Herr Kim sucht eine günstige Wohnung im Zentrum.",a:"0"},
{s:"Familie Petrov möchte typische deutsche Feste kennenlernen.",a:"C"}
],ads:[
{k:"A",t:"Migrationsberatung der Caritas: Wir helfen bei Anträgen, Briefen von Ämtern und Formularen. Beratung in 6 Sprachen, kostenlos."},
{k:"B",t:"WG-Zimmer frei! 14 m² in Vierer-WG am Stadtrand, 380 € warm. Wir suchen eine ruhige Studentin."},
{k:"C",t:"Feste feiern, wie sie fallen: Unser Kulturverein lädt Neubürger zu Laternenumzug, Weihnachtsmarkt und Maifest ein. Programm auf unserer Webseite."},
{k:"D",t:"Sprachcafé „Treffpunkt“: Jeden Dienstag ab 18 Uhr treffen sich Deutsche und Menschen aus aller Welt zum Reden, Spielen und Kennenlernen."},
{k:"E",t:"Möbelbörse: Gebrauchte Möbel zu kleinen Preisen. Lieferung gegen Gebühr möglich."},
{k:"F",t:"Kochen ohne Grenzen: Familien aus Syrien, Peru und Vietnam zeigen ihre Lieblingsrezepte. Samstags im Bürgerhaus, Anmeldung erbeten."}
]},
t4:{intro:"In einer Zeitschrift lesen Sie Kommentare zum Thema „Duzen oder Siezen am Arbeitsplatz“.",question:"Ist die Person dafür, dass sich alle Kollegen duzen?",texts:[
{n:"Carla, 27, Marketing",t:"In meiner Firma duzen sich alle, auch mit der Chefin. Das schafft eine lockere Atmosphäre, und Probleme spricht man schneller an.",a:true,ex:"Sie findet das Duzen positiv."},
{n:"Herbert, 59, Bankkaufmann",t:"Das „Sie“ zeigt Respekt. Bei uns in der Bank wäre es seltsam, wenn ein Praktikant den Direktor duzt.",a:false,ex:"Er bevorzugt das Sie."},
{n:"Ömer, 34, Ingenieur",t:"Ich habe in Schweden gearbeitet, dort duzen sich alle. Ich finde das viel natürlicher und würde es mir auch in Deutschland wünschen.",a:true,ex:"Er wünscht sich das Du."},
{n:"Gabi, 48, Sekretärin",t:"Mit manchen Kollegen bin ich per Du, mit anderen nicht. Das sollte jeder selbst entscheiden. Eine Pflicht zum Duzen lehne ich ab.",a:false,ex:"Sie lehnt eine allgemeine Regel ab."},
{n:"Jens, 41, Teamleiter",t:"Seit wir uns im Team duzen, ist die Zusammenarbeit besser geworden. Hierarchien sind weniger wichtig, Ideen zählen mehr.",a:true,ex:"Er sieht Vorteile."}
]},
t5:{intro:"Sie ziehen in ein Mehrfamilienhaus und lesen die Hausordnung.",title:"Hausordnung",text:"Ruhezeiten: Zwischen 22 und 6 Uhr sowie sonn- und feiertags ist auf die Ruhe der Nachbarn besonders zu achten.\nMüll: Bitte trennen Sie den Müll. Die gelben Säcke werden alle zwei Wochen am Dienstag abgeholt und dürfen erst am Vorabend an die Straße gestellt werden.\nTreppenhaus: Die Reinigung des Treppenhauses übernehmen die Mieter abwechselnd wöchentlich. Der Plan hängt im Eingang.\nWäsche: Wäsche darf im Trockenraum im Keller getrocknet werden, nicht auf den Balkonen zur Straßenseite.",items:[
{q:"Die gelben Säcke …",o:["kann man jederzeit an die Straße stellen.","stellt man am Montagabend an die Straße.","werden jede Woche abgeholt."],a:1,ex:"Abholung am Dienstag, rausstellen erst am Vorabend."},
{q:"Seine Wäsche darf man …",o:["im Keller trocknen.","auf jedem Balkon trocknen.","im Treppenhaus aufhängen."],a:0,ex:"„… im Trockenraum im Keller …“"}
]}
},
hoeren:{
t1:[
{script:[{sp:"Frau Maier",g:"f",t:"Hallo, hier ist Maier aus dem ersten Stock. Ich wollte Ihnen nur sagen, dass am Samstag ab 18 Uhr unser Hoffest stattfindet. Jeder bringt etwas zu essen mit, Getränke gibt es vom Vermieter. Ihre Kinder sind natürlich auch herzlich eingeladen! Wenn Sie kommen, schreiben Sie sich bitte auf die Liste im Treppenhaus."}],items:[
{s:"Beim Hoffest bezahlt der Vermieter das Essen.",a:false,ex:"Der Vermieter bezahlt die Getränke; das Essen bringt jeder mit."},
{q:"Wer kommen möchte, …",o:["ruft Frau Maier an.","trägt sich in eine Liste ein.","bringt Getränke mit."],a:1,ex:"„… schreiben Sie sich bitte auf die Liste im Treppenhaus.“"}
]},
{script:[{sp:"Radio",g:"m",t:"Und nun eine Meldung aus der Region: Das internationale Kulturfest im Stadtpark wird wegen des schlechten Wetters um eine Woche verschoben. Es findet jetzt am 23. Juni statt. Bereits gekaufte Eintrittskarten bleiben gültig. Wer am neuen Termin keine Zeit hat, bekommt sein Geld an der Vorverkaufsstelle zurück."}],items:[
{s:"Das Kulturfest wurde abgesagt.",a:false,ex:"Es wurde nur verschoben."},
{q:"Die alten Eintrittskarten …",o:["kann man am neuen Termin benutzen.","muss man umtauschen.","sind nicht mehr gültig."],a:0,ex:"„Bereits gekaufte Eintrittskarten bleiben gültig.“"}
]}
],
t2:{intro:"Sie nehmen an einem Informationsabend für neue Einwohner teil.",script:[{sp:"Frau Schröder",g:"f",t:"Herzlich willkommen in Neustadt! Ich bin Frau Schröder vom Integrationsbüro. Ich möchte Ihnen heute einige wichtige Informationen geben. Zuerst: Wer neu in die Stadt zieht, muss sich innerhalb von zwei Wochen im Bürgeramt anmelden. Bitte machen Sie dafür online einen Termin, ohne Termin müssen Sie oft sehr lange warten. Zweitens: In unserer Stadtbibliothek gibt es Bücher in über zwanzig Sprachen, und für Neubürger ist der Ausweis im ersten Jahr kostenlos. Drittens möchte ich Sie zu unserem Patenprogramm einladen. Eine Patin oder ein Pate aus Neustadt zeigt Ihnen die Stadt und hilft Ihnen im Alltag. Wer Interesse hat, kann sich heute Abend am Tisch neben dem Ausgang eintragen. Zum Schluss gibt es noch einen kleinen Imbiss – bitte bedienen Sie sich."}],items:[
{q:"Neue Einwohner müssen sich …",o:["innerhalb von zwei Wochen anmelden.","bei Frau Schröder anmelden.","ohne Termin im Bürgeramt melden."],a:0,ex:"„… innerhalb von zwei Wochen im Bürgeramt anmelden.“"},
{q:"Der Bibliotheksausweis …",o:["kostet für Neubürger im ersten Jahr nichts.","gilt nur für Bücher in deutscher Sprache.","ist nur online erhältlich."],a:0,ex:"„… für Neubürger ist der Ausweis im ersten Jahr kostenlos.“"},
{q:"Die Paten …",o:["helfen bei der Anmeldung im Bürgeramt.","unterstützen Neubürger im Alltag.","geben Deutschkurse."],a:1,ex:"„… zeigt Ihnen die Stadt und hilft Ihnen im Alltag.“"},
{q:"Für das Patenprogramm …",o:["muss man einen Online-Termin machen.","kann man sich heute eintragen.","muss man Deutsch auf B1-Niveau sprechen."],a:1,ex:"„… kann sich heute Abend am Tisch … eintragen.“"}
]},
t3:{intro:"Sie sind auf einer Party und hören ein Gespräch zwischen zwei Gästen.",script:[
{sp:"Elena",g:"f",t:"Hallo! Ich bin Elena. Woher kennst du Max?"},
{sp:"Paul",g:"m",t:"Hi, ich bin Paul. Max und ich haben zusammen studiert. Und du?"},
{sp:"Elena",g:"f",t:"Ich arbeite mit seiner Freundin zusammen. Wir sind beide Architektinnen."},
{sp:"Paul",g:"m",t:"Ach, interessant! Kommst du aus Spanien? Ich höre einen kleinen Akzent."},
{sp:"Elena",g:"f",t:"Fast richtig – aus Argentinien. Aber ich lebe schon seit sechs Jahren in Hamburg."},
{sp:"Paul",g:"m",t:"Und gefällt es dir hier? Viele sagen, das Wetter ist schrecklich."},
{sp:"Elena",g:"f",t:"Das Wetter ist wirklich nicht schön, aber die Stadt liebe ich. Und die Leute sind am Anfang etwas zurückhaltend, aber wenn man sie kennt, sehr herzlich."},
{sp:"Paul",g:"m",t:"Das stimmt. Sag mal, möchtest du etwas trinken? Ich hole mir gerade eine Apfelschorle."}
],items:[
{s:"Paul kennt Max vom Studium.",a:true,ex:"„Max und ich haben zusammen studiert.“"},
{s:"Elena ist mit Max zusammen.",a:false,ex:"Sie arbeitet mit seiner Freundin zusammen."},
{s:"Elena kommt aus Spanien.",a:false,ex:"„… aus Argentinien.“"},
{s:"Elena gefällt Hamburg.",a:true,ex:"„… die Stadt liebe ich.“"},
{s:"Elena findet die Hamburger am Anfang sehr offen.",a:false,ex:"„… am Anfang etwas zurückhaltend …“"}
]},
t4:{intro:"Die Moderatorin der Sendung „Andere Länder, andere Sitten“ diskutiert mit Herrn Bauer, Interkultureller Trainer, und Frau Chen, Studentin aus China, über Höflichkeit.",speakers:["Moderatorin","Herr Bauer","Frau Chen"],script:[
{sp:"Moderatorin",g:"f",t:"Was in einem Land höflich ist, kann in einem anderen unhöflich sein. Herr Bauer, haben Sie ein Beispiel?"},
{sp:"Herr Bauer",g:"m",t:"Ein klassisches Beispiel ist die Direktheit. Deutsche sagen oft ganz direkt „Nein“ oder „Das gefällt mir nicht“. In vielen Kulturen wirkt das unhöflich."},
{sp:"Frau Chen",g:"f",t:"Das habe ich am Anfang auch erlebt. Mein Professor hat meine Arbeit sehr direkt kritisiert. Ich war geschockt. Heute weiß ich: Er wollte mir helfen."},
{sp:"Moderatorin",g:"f",t:"Gibt es auch Dinge, die Ihnen in Deutschland positiv aufgefallen sind?"},
{sp:"Frau Chen",g:"f",t:"Ja, man weiß immer, woran man ist. Wenn jemand sagt „Ich komme um drei“, dann kommt er um drei."},
{sp:"Herr Bauer",g:"m",t:"Mein Tipp für alle: Nicht sofort urteilen, sondern nachfragen. Die meisten Missverständnisse entstehen, weil wir fremdes Verhalten mit unseren eigenen Regeln bewerten."}
],items:[
{s:"Höflichkeit ist nicht überall gleich.",a:0,ex:"Einleitung der Moderatorin."},
{s:"Direkte Kritik hat mich zuerst schockiert.",a:2,ex:"Frau Chen über ihren Professor."},
{s:"Auf Aussagen der Deutschen kann man sich verlassen.",a:2,ex:"Frau Chen: „… man weiß immer, woran man ist.“"},
{s:"Man sollte bei fremdem Verhalten lieber Fragen stellen.",a:1,ex:"Herr Bauer: „Nicht sofort urteilen, sondern nachfragen.“"}
]}
},
schreiben:{
t1:{task:"Eine Freundin aus Ihrem Heimatland möchte für ein Jahr nach Deutschland kommen. Schreiben Sie ihr eine E-Mail (ca. 80 Wörter).",points:["Erzählen Sie, was in Deutschland anders ist als in Ihrem Heimatland.","Geben Sie Tipps für die ersten Wochen.","Bieten Sie Ihre Hilfe an."]},
t2:{task:"Sie haben im Fernsehen eine Sendung zum Thema „Ist Pünktlichkeit wirklich so wichtig?“ gesehen. Im Online-Gästebuch der Sendung lesen Sie folgende Meinung:",opinion:"„Zehn Minuten zu spät kommen ist doch kein Problem. Ich finde, die Deutschen sind zu streng. Das Leben ist zu kurz, um immer auf die Uhr zu schauen.“ – Marco",words:80},
t3:{task:"Ihre Nachbarin, Frau Lehmann, hat Sie zu ihrem 60. Geburtstag eingeladen. Sie können nicht kommen. Schreiben Sie ihr eine kurze Nachricht. Bedanken Sie sich, entschuldigen Sie sich und nennen Sie den Grund (ca. 40 Wörter)."}
},
sprechen:{
t1:{situation:"In Ihrem Haus wohnen viele Menschen aus verschiedenen Ländern. Sie möchten zusammen mit einem Nachbarn/einer Nachbarin ein internationales Hausfest organisieren.",points:["Wann?","Wo? (Hof, Keller, Gemeinschaftsraum?)","Wie laden wir die Nachbarn ein?","Essen und Getränke","Musik und Programm","Wer räumt auf?"]},
t2:{topic:"Typische Gewohnheiten in meinem Heimatland"},
t3:{questions:["Was war für Sie in Deutschland am Anfang am schwierigsten?","Welche deutsche Gewohnheit gefällt Ihnen?"]}
}
});
