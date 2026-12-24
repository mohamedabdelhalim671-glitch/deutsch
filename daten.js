// Aufgaben der zwölf Kapitel. Bei Auswahlaufgaben steht die richtige Lösung immer zuerst.
const DATA=[
 {
  "n": 1,
  "t": "Über den Umgang mit der Zeit",
  "G": [
   [
    "Bevor der Autor seinen ersten Roman veröffentlichte, ___ er jahrelang als Kellner ___.",
    [
     "hatte … gearbeitet",
     "war … gearbeitet",
     "hat … gearbeiten",
     "würde … arbeiten"
    ],
    "Plusquamperfekt: Das Arbeiten war vor dem Veröffentlichen. arbeiten bildet das Perfekt mit haben."
   ],
   [
    "Als wir am Bahnhof ankamen, ___ der Zug schon ___.",
    [
     "war … abgefahren",
     "hatte … abgefahren",
     "ist … abfahren",
     "wurde … abgefahren"
    ],
    "abfahren bildet Perfekt und Plusquamperfekt mit sein."
   ],
   [
    "Der berühmte Maler ___ jeden Morgen zuerst seine Post, danach begann er zu arbeiten.",
    [
     "las",
     "lies",
     "lesen",
     "liest"
    ],
    "Präteritum von lesen: er las."
   ],
   [
    "Früher ___ die Schriftstellerin nachts, weil es im Haus dann ruhig war.",
    [
     "schrieb",
     "schreibte",
     "schreib",
     "geschrieben"
    ],
    "schreiben – schrieb – geschrieben"
   ],
   [
    "Der Philosoph ___ seinen Spaziergang immer pünktlich um halb vier.",
    [
     "begann",
     "begonn",
     "beginnte",
     "begonnen"
    ],
    "beginnen – begann – begonnen"
   ],
   [
    "Viele Menschen verzichten ___ ihre Mittagspause, um früher nach Hause gehen zu können.",
    [
     "auf",
     "für",
     "an",
     "von"
    ],
    "verzichten auf + Akkusativ"
   ],
   [
    "Der Kurs besteht ___ drei Teilen: Planung, Durchführung und Kontrolle.",
    [
     "aus",
     "auf",
     "von",
     "in"
    ],
    "bestehen aus + Dativ"
   ],
   [
    "Ich muss mich erst ___ gewöhnen, um fünf Uhr aufzustehen.",
    [
     "daran",
     "darauf",
     "damit",
     "darüber"
    ],
    "sich gewöhnen an + Akkusativ; vor einem Infinitivsatz: daran"
   ],
   [
    "„___ beschäftigt sich der Artikel?“ – „Mit den Folgen von Stress.“",
    [
     "Womit",
     "Mit wem",
     "Worüber",
     "Woran"
    ],
    "sich beschäftigen mit; bei Sachen: womit"
   ],
   [
    "„___ hast du dich so geärgert?“ – „Über meinen Nachbarn. Er ist wieder zu spät gekommen.“",
    [
     "Über wen",
     "Worüber",
     "Auf wen",
     "Über wem"
    ],
    "sich ärgern über + Akkusativ; bei Personen: über wen"
   ],
   [
    "___ er einen genauen Plan hatte, wurde er mit der Arbeit nicht fertig.",
    [
     "Obwohl",
     "Trotzdem",
     "Trotz",
     "Deshalb"
    ],
    "obwohl leitet einen Nebensatz ein, das Verb steht am Ende."
   ],
   [
    "___ des schlechten Wetters ging der Komponist jeden Tag spazieren.",
    [
     "Trotz",
     "Obwohl",
     "Trotzdem",
     "Zwar"
    ],
    "trotz ist eine Präposition mit Genitiv."
   ],
   [
    "Das Buch hat über achthundert Seiten, ___ habe ich es in einer Woche gelesen.",
    [
     "trotzdem",
     "obwohl",
     "trotz",
     "weil"
    ],
    "trotzdem verbindet zwei Hauptsätze und steht hier auf Position 1."
   ],
   [
    "___ der Prüfungszeit ist die Bibliothek bis Mitternacht geöffnet.",
    [
     "Während",
     "Seitdem",
     "Als",
     "Bis"
    ],
    "während + Genitiv nennt einen Zeitraum."
   ],
   [
    "Der Antrag muss ___ von zwei Wochen beantwortet werden.",
    [
     "innerhalb",
     "außerhalb",
     "während",
     "binnen"
    ],
    "innerhalb von + Dativ; binnen steht ohne „von“."
   ]
  ],
  "L1": {
   "i": "Sie lesen in einem Forum, wie Menschen mit ihrer Zeit umgehen.",
   "P": [
    [
     "Annika",
     "Ich bin Krankenschwester im Schichtdienst, deshalb sieht bei mir jede Woche anders aus. Früher habe ich versucht, alles im Kopf zu behalten, und ständig etwas vergessen. Heute schreibe ich jeden Sonntag einen Plan für die kommenden sieben Tage, ganz altmodisch auf Papier. Apps habe ich ausprobiert, aber die vielen Hinweise auf dem Handy haben mich nur nervös gemacht. Wichtig ist mir, dass im Plan auch Zeit für mich selbst steht. Wer diese Zeit nicht einträgt, bekommt sie nämlich nie."
    ],
    [
     "Boris",
     "Pläne sind nichts für mich. Ich arbeite als freier Fotograf und entscheide morgens, worauf ich Lust habe. Das klingt nach Chaos, funktioniert aber seit zwölf Jahren. Meine besten Ideen kommen ohnehin, wenn ich nichts tue. Manchmal sitze ich einen halben Tag im Café und schaue den Leuten zu. Meine Frau findet das unmöglich und ruft mich regelmäßig an, damit ich keinen Kundentermin verpasse. Ohne sie hätte ich sicher schon einige Aufträge verloren."
    ],
    [
     "Carla",
     "Seit der Geburt meiner Zwillinge weiß ich, was Zeit wert ist. Vorher habe ich abends stundenlang Serien gesehen, jetzt habe ich vielleicht eine freie Stunde am Tag. Die nutze ich zum Lesen, denn dabei kann ich am besten abschalten. Damit mein Mann und ich nicht ständig diskutieren, wer was macht, haben wir die Aufgaben im Haushalt fest verteilt. Er kocht und kauft ein, ich kümmere mich um Wäsche und Papierkram. Seitdem streiten wir deutlich weniger."
    ],
    [
     "Deniz",
     "In meinem Beruf als Projektleiter war ich lange stolz darauf, immer erreichbar zu sein. Dann bin ich krank geworden, und mein Arzt hat gesagt, dass es so nicht weitergehen kann. Seit einem Jahr bleibt mein Diensthandy nach achtzehn Uhr aus. Zuerst hatte ich Angst vor der Reaktion meiner Chefin, aber sie hat es sofort akzeptiert. Überraschend ist, dass ich heute in weniger Stunden genauso viel schaffe. Ich habe nämlich gelernt, auch einmal Nein zu sagen."
    ]
   ],
   "Q": [
    [
     "Wer braucht die Hilfe einer anderen Person, um Termine einzuhalten?",
     1
    ],
    [
     "Wer hat aus gesundheitlichen Gründen sein Verhalten geändert?",
     3
    ],
    [
     "Wer plant immer eine ganze Woche im Voraus?",
     0
    ],
    [
     "Wer hat durch eine klare Aufteilung der Arbeit weniger Konflikte?",
     2
    ],
    [
     "Wer lehnt feste Pläne grundsätzlich ab?",
     1
    ],
    [
     "Wer findet digitale Hilfsmittel eher störend?",
     0
    ],
    [
     "Wer hat heute viel weniger Freizeit als früher?",
     2
    ],
    [
     "Wer ist nach Feierabend für die Firma nicht mehr zu erreichen?",
     3
    ],
    [
     "Wer glaubt, dass Nichtstun kreativ macht?",
     1
    ]
   ]
  },
  "L2": {
   "h": "Warum wir Bücher wieder langsam lesen sollten",
   "x": [
    "Eine Minute pro Seite, ein Buch pro Tag: Im Internet versprechen zahlreiche Kurse, dass man mit der richtigen Technik dreimal so schnell lesen kann. {1} Schließlich wächst die Zahl der Texte, die wir im Beruf und privat lesen müssen, von Jahr zu Jahr.",
    "Leseforscher sind jedoch skeptisch. {2} Wer nur über die Zeilen fliegt, erkennt zwar das Thema, vergisst aber viele Einzelheiten schon nach wenigen Minuten. Bei einem Werbebrief ist das kein Problem, bei einem Vertrag oder einem Roman dagegen schon.",
    "In mehreren Städten gibt es deshalb eine Gegenbewegung. {3} Dort sitzen zwanzig oder dreißig Menschen eine Stunde lang schweigend in einem Raum und lesen, jeder in seinem eigenen Buch. {4} Danach darf man sich unterhalten, muss es aber nicht.",
    "„Am Anfang fiel es mir schwer, länger als zehn Minuten bei einer Sache zu bleiben“, erzählt eine Teilnehmerin aus Leipzig. {5} Heute schafft sie wieder ganze Kapitel ohne Pause.",
    "Auch für die Gesundheit kann langsames Lesen gut sein. Viele Menschen berichten, dass sie nach einer halben Stunde mit einem Buch leichter einschlafen. {6} Auf dem Bildschirm warten nämlich immer auch Nachrichten, Bilder und Werbung."
   ],
   "S": [
    "Für viele Berufstätige klingt das verlockend.",
    "Sie weisen darauf hin, dass mit dem Tempo das Verständnis sinkt.",
    "Man trifft sich zu sogenannten stillen Lesestunden in Cafés oder Bibliotheken.",
    "Handys müssen während dieser Zeit ausgeschaltet bleiben.",
    "Ständig habe sie das Bedürfnis gehabt, auf ihr Telefon zu schauen.",
    "Das gilt allerdings nur für gedruckte Bücher und nicht für das Lesen am Smartphone.",
    "Deshalb werden in Deutschland kaum noch Romane verkauft.",
    "Die Teilnahme kostet für Mitglieder nur die Hälfte."
   ]
  },
  "L3": {
   "h": "Der Tag beginnt um vier",
   "x": [
    "Wenn Paul Reimann aufsteht, schlafen seine Nachbarn noch tief. Der 41-jährige Lehrer aus Freiburg gehört zu den Menschen, die freiwillig um vier Uhr morgens aus dem Bett steigen. Angefangen hat er damit vor drei Jahren, als er neben dem Beruf ein Sachbuch schreiben wollte und abends regelmäßig am Schreibtisch einschlief.",
    "„Die ersten Wochen waren furchtbar“, erinnert er sich. „Ich war im Unterricht müde und meine Schüler haben das natürlich gemerkt.“ Erst als er auch früher ins Bett ging, wurde es besser. Inzwischen liegt er spätestens um neun unter der Decke. Das Buch ist längst erschienen, das frühe Aufstehen hat er trotzdem beibehalten. Die stillen Stunden vor der Arbeit seien für ihn die schönsten des Tages.",
    "Im Internet ist frühes Aufstehen zu einer regelrechten Mode geworden. Wer erfolgreich sein will, so heißt es in vielen Videos, müsse vor allen anderen wach sein. Die Schlafforscherin Helene Marquardt sieht das kritisch. Ob jemand morgens oder abends leistungsfähig sei, hänge vor allem von der inneren Uhr ab, und diese sei zu einem großen Teil angeboren. „Wer sich gegen seine Natur zwingt, ist nicht fleißiger, sondern nur müder“, sagt sie.",
    "Entscheidend sei nicht, wann man aufstehe, sondern wie viele Stunden man insgesamt schlafe. Marquardt fordert deshalb, dass Schulen und Firmen ihre Zeiten flexibler gestalten. Einige Unternehmen, die sie berät, haben den Beginn der Arbeitszeit bereits freigegeben. Dort gebe es weniger Fehler, und die Beschäftigten seien zufriedener.",
    "Auch Reimann hat eine Kehrseite kennengelernt. Freunde, die ihn abends einladen, hören meistens ein Nein, und Kinofilme sieht er nur noch am Wochenende. „Meine Freundin arbeitet in einem Restaurant und kommt um Mitternacht nach Hause“, erzählt er. „Unter der Woche schreiben wir uns Zettel.“ Weiterempfehlen möchte er sein Modell daher nicht. Jeder müsse selbst herausfinden, welcher Rhythmus zu ihm passe."
   ],
   "Q": [
    [
     "Warum begann Paul Reimann, früher aufzustehen?",
     [
      "Er brauchte Zeit für ein eigenes Projekt.",
      "Er konnte nachts nicht mehr gut schlafen.",
      "Er wollte sich besser auf den Unterricht vorbereiten."
     ]
    ],
    [
     "Was half ihm, sich an den neuen Rhythmus zu gewöhnen?",
     [
      "Er ging abends früher schlafen.",
      "Er arbeitete weniger Stunden in der Schule.",
      "Er machte nach dem Unterricht eine Pause."
     ]
    ],
    [
     "Was denkt Helene Marquardt über das frühe Aufstehen?",
     [
      "Es passt nicht zu jedem Menschen.",
      "Es macht die meisten Menschen erfolgreicher.",
      "Man kann es mit etwas Fleiß leicht lernen."
     ]
    ],
    [
     "Was ist nach Marquardts Meinung am wichtigsten?",
     [
      "Die gesamte Dauer des Schlafs",
      "Der Zeitpunkt des Aufstehens",
      "Die Ruhe vor dem Einschlafen"
     ]
    ],
    [
     "Was erfährt man über Firmen mit freiem Arbeitsbeginn?",
     [
      "Die Mitarbeiter arbeiten dort genauer.",
      "Die Mitarbeiter bekommen dort mehr Geld.",
      "Die Mitarbeiter arbeiten dort länger."
     ]
    ],
    [
     "Welchen Nachteil hat Reimanns Lebensweise?",
     [
      "Er sieht andere Menschen seltener.",
      "Er ist am Wochenende oft müde.",
      "Er findet keine Zeit mehr zum Schreiben."
     ]
    ]
   ]
  },
  "L4": {
   "i": "Eine Zeitschrift fragt: Sollte man Kindern feste Zeiten für die Handynutzung geben?",
   "T": [
    "Ohne klare Regeln geht es bei uns nicht. Unsere Tochter darf eine Stunde pro Tag ans Handy, danach kommt es in eine Schublade. Am Anfang gab es Tränen, heute fragt sie nicht einmal mehr nach.",
    "Eltern, die beim Abendessen selbst Nachrichten tippen, brauchen sich über ihre Kinder nicht zu wundern. Kinder machen nach, was sie sehen. Also sollten zuerst die Erwachsenen das Gerät weglegen.",
    "Entscheidend ist doch nicht die Dauer, sondern was ein Kind am Handy tut. Eine Stunde Vokabeln lernen ist etwas ganz anderes als eine Stunde sinnlose Videos. Deshalb interessiert mich der Inhalt mehr als die Uhr.",
    "Mein Sohn ist vierzehn. In diesem Alter muss er lernen, selbst Verantwortung zu übernehmen. Ich vertraue ihm und mische mich nur ein, wenn die Noten schlechter werden.",
    "Statt ständig zu verbieten, sollte man etwas Besseres bieten. Seit meine Kinder im Sportverein sind und wir am Wochenende wandern, liegt das Handy von allein in der Ecke.",
    "Warum sollen eigentlich nur die Familien das Problem lösen? In der Schule könnte man viel mehr über den richtigen Umgang mit Medien sprechen. Dafür müsste es ein eigenes Fach geben.",
    "Als Kind hatte ich gar kein Handy und habe trotzdem Freunde gefunden. Damals haben wir einfach an der Tür geklingelt. Das kann sich heute niemand mehr vorstellen.",
    "Ein gutes Handy für ein Kind kostet mehrere hundert Euro. Das können sich viele Familien gar nicht leisten, und dann wird ein Kind in der Klasse schnell zum Außenseiter."
   ],
   "H": [
    "Feste Grenzen haben sich bewährt",
    "Eltern müssen ein Vorbild sein",
    "Inhalt ist wichtiger als Zeit",
    "Jugendliche sollen selbst entscheiden",
    "Interessante Hobbys statt Verbote",
    "Auch Lehrer tragen Verantwortung"
   ]
  },
  "L5": {
   "h": "Benutzungsordnung der Stadtbibliothek",
   "i": "Sie möchten die Stadtbibliothek nutzen und lesen die Benutzungsordnung.",
   "H": [
    "Verspätete Rückgabe",
    "Verhalten in den Leseräumen",
    "Verlust und Beschädigung",
    "Öffnungszeiten",
    "Anmeldung und Ausweis",
    "Reservierung von Medien",
    "Kopien und Ausdrucke",
    "Veranstaltungen"
   ],
   "P": [
    "Die Leihfrist beträgt für Bücher vier Wochen, für Filme und Spiele eine Woche. Wird diese Frist überschritten, ist für jeden weiteren Tag eine Gebühr zu entrichten. Eine Erinnerung per E-Mail erfolgt freiwillig; die Gebühr wird auch dann fällig, wenn keine Nachricht eingegangen ist.",
    "Telefongespräche sind nur im Eingangsbereich gestattet. Essen darf nicht mitgebracht werden, Getränke sind in verschließbaren Flaschen erlaubt. Taschen und Mäntel sind in den Schließfächern unterzubringen. Personen, die andere wiederholt stören, können des Hauses verwiesen werden.",
    "Vor der Ausleihe hat die Benutzerin oder der Benutzer den Zustand der Medien zu prüfen und erkennbare Mängel zu melden. Wer ein Buch mit fehlenden oder beschriebenen Seiten zurückgibt, muss den Preis für ein neues Exemplar bezahlen. Dasselbe gilt, wenn ein Medium nicht mehr auffindbar ist."
   ]
  },
  "H1": [
   {
    "D": [
     [
      "K",
      "Guten Tag, hier ist die Praxis Doktor Lenz. Sie haben am Donnerstag um zehn Uhr einen Termin bei uns."
     ],
     [
      "T",
      "Ja, richtig. Gibt es ein Problem?"
     ],
     [
      "K",
      "Leider ist die Ärztin am Donnerstag auf einer Fortbildung. Könnten Sie auch am Freitag kommen?"
     ],
     [
      "T",
      "Freitags arbeite ich bis sechzehn Uhr. Danach wäre es möglich."
     ],
     [
      "K",
      "Dann trage ich Sie um halb fünf ein. Bringen Sie bitte Ihre alten Röntgenbilder mit, die Versichertenkarte haben wir schon eingelesen."
     ]
    ],
    "rf": [
     "Die Praxis möchte den Termin verschieben.",
     1
    ],
    "q": [
     "Was soll der Mann mitbringen?",
     [
      "Seine Röntgenbilder",
      "Seine Versichertenkarte",
      "Eine Liste seiner Medikamente"
     ]
    ]
   },
   {
    "D": [
     [
      "A",
      "Du, Lisa, hast du das Buch schon zu Ende gelesen, das ich dir geliehen habe?"
     ],
     [
      "R",
      "Ehrlich gesagt bin ich nach hundert Seiten nicht weitergekommen. Die Geschichte ist spannend, aber es gibt so viele Personen, dass ich ständig zurückblättern muss."
     ],
     [
      "A",
      "Das ging mir am Anfang genauso. Ich habe mir dann eine kleine Liste mit allen Namen gemacht."
     ],
     [
      "R",
      "Gute Idee! Das probiere ich am Wochenende aus. Brauchst du es bald zurück?"
     ],
     [
      "A",
      "Nein, lass dir ruhig Zeit."
     ]
    ],
    "rf": [
     "Lisa hat das Buch bis zum Ende gelesen.",
     0
    ],
    "q": [
     "Was findet Lisa an dem Buch schwierig?",
     [
      "Die große Zahl der Figuren",
      "Die langweilige Handlung",
      "Die altmodische Sprache"
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Und nun ein Hinweis für alle Hörerinnen und Hörer, die gern lesen. Am kommenden Samstag öffnen die Buchhandlungen der Innenstadt ihre Türen bis Mitternacht. In zwölf Geschäften lesen Autorinnen und Autoren aus ihren neuen Büchern. Der Eintritt ist frei, Sie brauchen aber für jede Lesung eine Platzkarte. Diese bekommen Sie ab sofort direkt in den Buchhandlungen, nicht im Internet. Bei Regen finden alle Lesungen wie geplant statt."
     ]
    ],
    "rf": [
     "Für die Lesungen muss man Eintritt bezahlen.",
     0
    ],
    "q": [
     "Wo bekommt man die Platzkarten?",
     [
      "In den Geschäften",
      "Auf einer Internetseite",
      "Beim Radiosender"
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Frau Sommer, Sie sehen müde aus. Ist alles in Ordnung?"
     ],
     [
      "K",
      "Ach, ich komme mit meinen Aufgaben einfach nicht hinterher. Kaum sitze ich am Bericht, klingelt das Telefon."
     ],
     [
      "T",
      "Dann leiten Sie Ihre Anrufe doch vormittags auf meinen Apparat um. Ich bin diese Woche ohnehin im Büro."
     ],
     [
      "K",
      "Das würden Sie machen? Damit wäre mir sehr geholfen."
     ],
     [
      "T",
      "Selbstverständlich. Hauptsache, der Bericht liegt am Freitag auf dem Tisch."
     ]
    ],
    "rf": [
     "Frau Sommer wird bei der Arbeit oft unterbrochen.",
     1
    ],
    "q": [
     "Was bietet der Kollege an?",
     [
      "Er nimmt ihre Anrufe entgegen.",
      "Er schreibt einen Teil des Berichts.",
      "Er verlängert die Frist für den Bericht."
     ]
    ]
   },
   {
    "D": [
     [
      "R",
      "Hallo Tim, hier ist Jule. Ich stehe gerade am Bahnhof, und mein Zug fällt aus. Der nächste fährt erst in einer Stunde, deshalb schaffe ich es nicht pünktlich zum Kino. Geht bitte ohne mich hinein, ich will nicht, dass ihr meinetwegen den Anfang verpasst. Meine Karte könnt ihr an der Kasse zurückgeben. Wir treffen uns dann nach dem Film im Restaurant. Den Tisch habe ich für neun Uhr reserviert, auf meinen Namen."
     ]
    ],
    "rf": [
     "Jule möchte, dass die Freunde auf sie warten.",
     0
    ],
    "q": [
     "Wo möchte Jule ihre Freunde treffen?",
     [
      "Im Restaurant",
      "Am Bahnhof",
      "An der Kinokasse"
     ]
    ]
   }
  ],
  "H2": {
   "i": "Sie hören im Radio ein Interview mit einer Zeitforscherin.",
   "D": [
    [
     "T",
     "Guten Morgen, liebe Hörerinnen und Hörer. Bei mir im Studio ist Doktor Carolin Eberhard. Sie erforscht, wie Menschen Zeit erleben. Frau Doktor Eberhard, warum haben wir ständig das Gefühl, zu wenig Zeit zu haben?"
    ],
    [
     "K",
     "Guten Morgen! Das ist tatsächlich erstaunlich, denn wir haben heute mehr Freizeit als unsere Großeltern. Das Problem ist, dass wir viel mehr Möglichkeiten haben. Wer am Abend zwischen zwanzig Angeboten wählen kann, denkt immer an die neunzehn Dinge, die er gerade verpasst."
    ],
    [
     "T",
     "Sie haben für eine Studie Tagebücher ausgewertet. Was haben Sie herausgefunden?"
    ],
    [
     "K",
     "Wir haben vierhundert Personen gebeten, zwei Wochen lang jede Tätigkeit zu notieren. Am meisten hat uns überrascht, wie oft sie unterbrochen wurden, im Durchschnitt alle elf Minuten. Und meistens waren es keine anderen Menschen, sondern sie selbst: Sie haben ohne Grund aufs Handy geschaut."
    ],
    [
     "T",
     "Und wie fühlt sich so ein Tag am Ende an?"
    ],
    [
     "K",
     "Er kommt uns kurz und leer vor. Unser Gedächtnis speichert nämlich vor allem neue und besondere Erlebnisse. Viele kleine Unterbrechungen hinterlassen keine Erinnerung. Deshalb vergeht auch ein Urlaub in einem fremden Land scheinbar langsamer als eine normale Arbeitswoche, wenn man später daran denkt."
    ],
    [
     "T",
     "Was raten Sie unseren Hörern? Einen besseren Kalender?"
    ],
    [
     "K",
     "Nein, gerade nicht. Die meisten Kalender sind schon zu voll. Ich empfehle, jeden Tag eine Stunde ganz leer zu lassen. Nicht für Sport, nicht für die Familie, sondern ohne Plan. Das kostet am Anfang Mut."
    ],
    [
     "T",
     "Machen Sie das selbst auch so?"
    ],
    [
     "K",
     "Ich versuche es. Bei mir ist es die Stunde nach dem Mittagessen. Meine Kollegen wissen, dass sie mich dann nicht stören sollen. Früher habe ich in dieser Zeit E-Mails beantwortet, und nachmittags war ich dann müde. Heute gehe ich meistens einfach durch den Park."
    ],
    [
     "T",
     "Und was sollten Firmen anders machen?"
    ],
    [
     "K",
     "Sie sollten weniger Sitzungen ansetzen. In einer Firma, mit der wir zusammenarbeiten, gibt es mittwochs keine einzige Besprechung mehr. Dieser Tag ist inzwischen bei allen der beliebteste der Woche."
    ],
    [
     "T",
     "Frau Doktor Eberhard, herzlichen Dank für das Gespräch."
    ]
   ],
   "Q": [
    [
     "Warum fehlt uns nach Meinung der Forscherin scheinbar die Zeit?",
     [
      "Weil wir aus zu vielen Angeboten wählen können",
      "Weil wir weniger Freizeit haben als früher",
      "Weil wir im Beruf immer mehr leisten müssen"
     ]
    ],
    [
     "Was hat Frau Eberhard in der Studie überrascht?",
     [
      "Die Menschen unterbrechen sich meistens selbst.",
      "Die Menschen werden oft von Kollegen gestört.",
      "Die Menschen telefonieren am Tag sehr lange."
     ]
    ],
    [
     "Woran erinnern wir uns besonders gut?",
     [
      "An ungewöhnliche Erlebnisse",
      "An regelmäßige Tätigkeiten",
      "An anstrengende Arbeitstage"
     ]
    ],
    [
     "Was empfiehlt Frau Eberhard?",
     [
      "Täglich eine Stunde ohne festen Plan",
      "Täglich eine Stunde Bewegung an der Luft",
      "Einen Kalender mit genauen Zeiten"
     ]
    ],
    [
     "Was macht sie selbst nach dem Mittagessen?",
     [
      "Sie geht meistens spazieren.",
      "Sie beantwortet Nachrichten.",
      "Sie spricht mit ihren Kollegen."
     ]
    ],
    [
     "Was hat eine Partnerfirma geändert?",
     [
      "Sie hat einen Tag ohne Sitzungen eingeführt.",
      "Sie hat allen den Mittwoch freigegeben.",
      "Sie hat die Dauer der Sitzungen verkürzt."
     ]
    ]
   ]
  },
  "H3": {
   "i": "Sie hören im Radio ein Gespräch zum Thema „Lesen Jugendliche noch Bücher?“.",
   "s": [
    "Moderator",
    "Frau Thiele, Buchhändlerin",
    "Herr Okafor, Lehrer"
   ],
   "D": [
    [
     "T",
     "Lesen Jugendliche überhaupt noch Bücher? Darüber spreche ich heute mit Frau Thiele, die seit zwanzig Jahren eine Buchhandlung führt, und mit Herrn Okafor, Deutschlehrer an einer Gesamtschule. Ich selbst habe in der Schule übrigens nur gelesen, was ich lesen musste. Frau Thiele, ist das heute noch schlimmer?"
    ],
    [
     "K",
     "Überhaupt nicht. Zu mir kommen heute mehr junge Leute als vor zehn Jahren. Sie filmen ihre Lieblingsbücher und empfehlen sie im Internet weiter. Einen Roman, der dort beliebt ist, muss ich manchmal dreimal in der Woche nachbestellen."
    ],
    [
     "A",
     "Das freut mich, aber ich erlebe im Unterricht etwas anderes. Die Unterschiede werden immer größer. Einige Schüler lesen jede Woche ein Buch, andere haben zu Hause kein einziges. Um diese Jugendlichen mache ich mir Sorgen."
    ],
    [
     "T",
     "Liegt das nicht auch an den Büchern, die in der Schule gelesen werden? Viele davon sind über hundert Jahre alt."
    ],
    [
     "A",
     "Da haben Sie einen Punkt getroffen. In meiner Klasse dürfen die Schüler deshalb jedes zweite Buch selbst aussuchen. Letztes Jahr haben sie sich für einen Comic entschieden, und wir hatten die besten Diskussionen seit Langem."
    ],
    [
     "K",
     "Comics finde ich großartig. Viele Eltern sagen in meinem Laden zu ihrem Kind: Nimm doch lieber ein richtiges Buch! Das ärgert mich jedes Mal. Wer mit Freude Comics liest, greift später auch zum Roman."
    ],
    [
     "A",
     "Bei manchen ist das so. Ganz so optimistisch bin ich allerdings nicht. Lange Texte muss man üben, das kommt nicht von allein."
    ],
    [
     "T",
     "Und das Handy? Ist es nicht der größte Feind des Buches?"
    ],
    [
     "K",
     "Ich sehe das nicht so. Dieselben Geräte, vor denen alle warnen, bringen mir ja die Kunden in den Laden."
    ],
    [
     "A",
     "In der Schule wünsche ich mir trotzdem klare Regeln. Bei uns bleiben die Telefone seit einem Jahr im Schrank, und auf dem Pausenhof sehe ich wieder Kinder mit einem Buch in der Hand."
    ],
    [
     "T",
     "Das hätte ich nicht erwartet. Vielen Dank Ihnen beiden!"
    ]
   ],
   "Q": [
    [
     "Junge Leute machen im Internet Werbung für Bücher.",
     1
    ],
    [
     "Manche Kinder wachsen ganz ohne Bücher auf.",
     2
    ],
    [
     "Die Bücher im Unterricht sind teilweise zu alt.",
     0
    ],
    [
     "Eltern sollten Comics nicht schlechtmachen.",
     1
    ],
    [
     "Das Lesen langer Texte braucht Training.",
     2
    ],
    [
     "Ein Handyverbot hatte eine positive Wirkung.",
     2
    ]
   ]
  },
  "H4": {
   "i": "Sie hören einen Vortrag über das Aufschieben von Aufgaben.",
   "D": [
    [
     "E",
     "Meine sehr verehrten Damen und Herren, herzlich willkommen zu unserem Vortragsabend an der Volkshochschule. Mein Name ist Eva Lindner, ich bin Psychologin und berate seit fünfzehn Jahren Studierende. Heute geht es um ein Thema, das fast jeder kennt: das Aufschieben von wichtigen Aufgaben."
    ],
    [
     "E",
     "Zuerst möchte ich mit einem Vorurteil aufräumen. Menschen, die etwas aufschieben, sind nicht faul. Im Gegenteil: Sie putzen die Fenster, sortieren ihre Bücher oder backen einen Kuchen. Sie tun sehr viel, nur eben nicht das, was sie eigentlich tun müssten."
    ],
    [
     "E",
     "Warum ist das so? Meistens steckt ein unangenehmes Gefühl dahinter. Man hat Angst, die Aufgabe nicht gut genug zu erledigen. Besonders häufig betrifft das Menschen, die sehr hohe Ansprüche an sich selbst haben. Solange man nicht anfängt, kann man auch nicht scheitern."
    ],
    [
     "E",
     "Ein Beispiel aus meiner Beratung: Ein Student hatte alle Prüfungen mit sehr guten Noten bestanden. Nur seine Abschlussarbeit hatte er seit zwei Jahren nicht begonnen. Als wir die Arbeit in ganz kleine Schritte zerlegt haben, ging es plötzlich. Der erste Schritt war, eine Datei anzulegen und ihr einen Namen zu geben. Das dauerte eine Minute."
    ],
    [
     "E",
     "Damit bin ich schon bei meinem wichtigsten Rat. Nehmen Sie sich vor, nur fünf Minuten zu arbeiten. Danach dürfen Sie aufhören. Sie werden sehen: In den meisten Fällen machen Sie weiter, denn das Anfangen ist der schwerste Teil."
    ],
    [
     "E",
     "Weniger hilfreich sind dagegen lange Listen. Wer morgens zwanzig Punkte aufschreibt, ist abends enttäuscht, weil er nur acht geschafft hat. Schreiben Sie höchstens drei Aufgaben auf, und beginnen Sie mit der unangenehmsten."
    ],
    [
     "E",
     "Und wenn es doch einmal nicht klappt? Dann seien Sie nicht zu streng mit sich. Untersuchungen haben gezeigt, dass Studierende, die sich das Aufschieben verzeihen, vor der nächsten Prüfung früher mit dem Lernen beginnen. Schlechtes Gewissen lähmt, Verständnis hilft."
    ],
    [
     "E",
     "Zum Schluss noch ein Hinweis: Wenn das Aufschieben Ihr Leben stark belastet, holen Sie sich Unterstützung. An vielen Universitäten ist die Beratung kostenlos. Im Anschluss an den Vortrag beantworte ich gern Ihre Fragen. Eine Zusammenfassung liegt am Ausgang für Sie bereit. Vielen Dank."
    ]
   ],
   "Q": [
    [
     "Wen berät Frau Lindner beruflich?",
     [
      "Menschen, die studieren",
      "Lehrkräfte an Volkshochschulen",
      "Führungskräfte in Unternehmen"
     ]
    ],
    [
     "Was sagt sie über Menschen, die Aufgaben aufschieben?",
     [
      "Sie beschäftigen sich mit anderen Dingen.",
      "Sie arbeiten grundsätzlich nicht gern.",
      "Sie bemerken ihr Verhalten meistens nicht."
     ]
    ],
    [
     "Wer schiebt besonders oft etwas auf?",
     [
      "Menschen, die von sich selbst viel erwarten",
      "Menschen, die wenig Erfahrung haben",
      "Menschen, die viele Aufgaben gleichzeitig haben"
     ]
    ],
    [
     "Was war das Problem des Studenten?",
     [
      "Er hatte mit der Abschlussarbeit nicht angefangen.",
      "Er hatte in den Prüfungen schlechte Noten.",
      "Er hatte seine Datei aus Versehen gelöscht."
     ]
    ],
    [
     "Was ist der wichtigste Rat von Frau Lindner?",
     [
      "Man soll sich zuerst nur eine kurze Zeit vornehmen.",
      "Man soll nach fünf Minuten immer eine Pause machen.",
      "Man soll die Aufgaben mit anderen gemeinsam lösen."
     ]
    ],
    [
     "Was sagt sie über lange Aufgabenlisten?",
     [
      "Sie führen am Abend zu Unzufriedenheit.",
      "Sie helfen besonders am frühen Morgen.",
      "Sie sollten mindestens acht Punkte haben."
     ]
    ],
    [
     "Was haben Untersuchungen gezeigt?",
     [
      "Wer sich verzeiht, fängt beim nächsten Mal früher an.",
      "Wer ein schlechtes Gewissen hat, lernt mehr.",
      "Wer streng mit sich ist, bekommt bessere Noten."
     ]
    ],
    [
     "Was bekommen die Zuhörer am Ausgang?",
     [
      "Den Inhalt des Vortrags in Kurzform",
      "Die Adressen der Beratungsstellen",
      "Einen Termin für ein Gespräch"
     ]
    ]
   ]
  },
  "S1": {
   "t": "Immer erreichbar?",
   "i": "Sie schreiben einen Forumsbeitrag zum Thema „Ständige Erreichbarkeit“.",
   "p": [
    "Äußern Sie Ihre Meinung dazu, dass viele Menschen Tag und Nacht erreichbar sind.",
    "Nennen Sie Gründe, warum viele ihr Handy nie ausschalten.",
    "Nennen Sie andere Möglichkeiten, mit Nachrichten umzugehen.",
    "Nennen Sie Vorteile dieser Möglichkeiten."
   ],
   "m": "Heutzutage sind viele Menschen rund um die Uhr erreichbar. Meiner Meinung nach ist das eine problematische Entwicklung, obwohl das Handy unseren Alltag natürlich erleichtert.\n\nEin wichtiger Grund für dieses Verhalten ist die Angst, etwas zu verpassen. Viele Beschäftigte glauben außerdem, dass ihr Chef sofort eine Antwort erwartet. Deshalb lesen sie sogar im Urlaub ihre E-Mails. Früher hingegen war man nach Feierabend einfach nicht zu sprechen, und trotzdem funktionierte die Arbeit.\n\nEs gibt jedoch andere Möglichkeiten. Man könnte zum Beispiel nur dreimal am Tag Nachrichten beantworten und das Handy ab acht Uhr abends ausschalten. Auch Firmen könnten festlegen, dass am Wochenende keine E-Mails verschickt werden.\n\nDas hätte viele Vorteile: Man könnte sich besser konzentrieren, würde ruhiger schlafen und hätte mehr Zeit für Familie und Freunde. Ich selbst habe es ausprobiert und fühle mich seitdem viel entspannter.\n\nZusammenfassend bin ich davon überzeugt, dass niemand immer erreichbar sein muss. Wer sein Handy bewusst nutzt, gewinnt Zeit und Lebensqualität."
  },
  "S2": {
   "i": "Sie besuchen nach der Arbeit einen Deutschkurs. Wegen eines Projekts in Ihrer Firma können Sie drei Wochen lang erst eine Stunde später kommen. Schreiben Sie eine Nachricht an Ihre Kursleiterin, Frau Behrens.",
   "p": [
    "Zeigen Sie Verständnis dafür, dass Pünktlichkeit im Kurs wichtig ist.",
    "Beschreiben Sie Ihre Situation.",
    "Machen Sie einen Vorschlag, wie Sie den Stoff nachholen können.",
    "Bitten Sie um eine Antwort."
   ],
   "m": "Sehr geehrte Frau Behrens,\n\nich weiß, dass Pünktlichkeit in Ihrem Kurs sehr wichtig ist, weil verspätete Teilnehmer den Unterricht stören. Leider habe ich im Moment ein Problem.\n\nMeine Firma hat ein dringendes Projekt übernommen. Deshalb muss ich in den nächsten drei Wochen bis achtzehn Uhr arbeiten und könnte erst eine Stunde nach Kursbeginn da sein.\n\nTrotzdem möchte ich auf keinen Fall den Anschluss verlieren. Wäre es möglich, dass Sie mir die Aufgaben der ersten Stunde per E-Mail schicken? Ich würde sie am Wochenende bearbeiten und Ihnen montags abgeben. Eine andere Teilnehmerin hat mir außerdem angeboten, mir ihre Notizen zu geben.\n\nÜber eine kurze Antwort würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\n[Ihr Name]"
  },
  "P1": [
   [
    "Lesen: gedruckt oder digital",
    [
     "Beschreiben Sie mehrere Formen (zum Beispiel gedrucktes Buch, E-Book, Hörbuch).",
     "Beschreiben Sie eine Form genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ],
   [
    "Zeit sparen im Alltag",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Planung, Lieferdienste, Aufgaben teilen).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ]
  ],
  "P2": {
   "q": "Sollte der Unterricht in Schulen erst um neun Uhr beginnen?",
   "p": [
    "Konzentration der Schülerinnen und Schüler",
    "Arbeitszeiten der Eltern",
    "Freizeit am Nachmittag",
    "Situation in Ihrem Heimatland"
   ]
  }
 },
 {
  "n": 2,
  "t": "Berufliche Tätigkeiten",
  "G": [
   [
    "Weil eine Kollegin krank war, ___ ich gestern bis zwanzig Uhr arbeiten.",
    [
     "musste",
     "müsste",
     "gemusst",
     "muss"
    ],
    "Präteritum von müssen: ich musste (ohne Umlaut)."
   ],
   [
    "Der Techniker hat den Fehler leider nicht ___.",
    [
     "finden können",
     "gefunden können",
     "finden gekonnt",
     "können finden"
    ],
    "Perfekt der Modalverben mit zweitem Verb: haben + Infinitiv + Infinitiv."
   ],
   [
    "Ich habe die Aufgabe nicht erledigt, weil ich sie nicht ___.",
    [
     "gekonnt habe",
     "können habe",
     "habe gekonnt",
     "gekonnt bin"
    ],
    "Ohne zweites Verb steht das Partizip gekonnt; im Nebensatz steht habe am Ende."
   ],
   [
    "Wenn ich mehr Berufserfahrung ___, würde ich mich um die Stelle bewerben.",
    [
     "hätte",
     "habe",
     "wäre",
     "hatte"
    ],
    "Irrealer Wunsch in der Gegenwart: Konjunktiv II von haben."
   ],
   [
    "An deiner Stelle ___ ich mit der Personalabteilung sprechen.",
    [
     "würde",
     "wäre",
     "hätte",
     "wurde"
    ],
    "Ratschlag: würde + Infinitiv"
   ],
   [
    "Wenn wir früher angefangen ___, wären wir jetzt schon fertig.",
    [
     "hätten",
     "wären",
     "haben",
     "würden"
    ],
    "Konjunktiv II der Vergangenheit: hätte + Partizip II. anfangen bildet das Perfekt mit haben."
   ],
   [
    "Wenn Herr Maurer pünktlich gekommen ___, hätte die Sitzung um neun beginnen können.",
    [
     "wäre",
     "hätte",
     "würde",
     "war"
    ],
    "Konjunktiv II der Vergangenheit: kommen bildet das Perfekt mit sein, also wäre."
   ],
   [
    "Der Bericht ist voller Fehler. Du ___ ihn vorher noch einmal lesen ___.",
    [
     "hättest … sollen",
     "hättest … gesollt",
     "wärst … sollen",
     "würdest … gesollt"
    ],
    "Kritik an der Vergangenheit: hätte + Infinitiv + sollen"
   ],
   [
    "Die Besprechung wurde verschoben, ___ der Abteilungsleiter auf Dienstreise war.",
    [
     "weil",
     "denn",
     "deshalb",
     "wegen"
    ],
    "weil leitet einen Nebensatz ein, das Verb steht am Ende."
   ],
   [
    "Frau Vogel kommt heute nicht ins Büro, ___ sie arbeitet von zu Hause.",
    [
     "denn",
     "weil",
     "da",
     "deshalb"
    ],
    "Nach denn steht ein Hauptsatz, das Verb bleibt auf Position 2."
   ],
   [
    "Der Kunde war mit dem Service unzufrieden. ___ hat er sich schriftlich beschwert.",
    [
     "Deshalb",
     "Weil",
     "Denn",
     "Da"
    ],
    "deshalb steht auf Position 1, danach folgt das Verb."
   ],
   [
    "___ eines Streiks konnten viele Beschäftigte nicht zur Arbeit fahren.",
    [
     "Wegen",
     "Weil",
     "Deswegen",
     "Da"
    ],
    "wegen + Genitiv"
   ],
   [
    "Er hat seinen Fehler ___ Angst vor einer Kündigung verschwiegen.",
    [
     "aus",
     "vor",
     "von",
     "bei"
    ],
    "aus + Gefühl nennt den Grund für eine bewusste Handlung."
   ],
   [
    "Als die Praktikantin die Zusage bekam, weinte sie ___ Freude.",
    [
     "vor",
     "aus",
     "von",
     "mit"
    ],
    "vor + Gefühl bei einer Reaktion des Körpers, die man nicht steuert"
   ],
   [
    "Ich möchte mich ___ die Stelle als Buchhalterin bewerben.",
    [
     "um",
     "für",
     "an",
     "auf"
    ],
    "sich bewerben um + Akkusativ"
   ]
  ],
  "L1": {
   "i": "Sie lesen in einem Forum, wie Menschen über ihren Beruf denken.",
   "P": [
    [
     "Edith",
     "Nach dem Abitur haben mir alle geraten zu studieren. Ich habe stattdessen eine Ausbildung zur Tischlerin gemacht, und meine Eltern waren zunächst enttäuscht. Heute führe ich eine Werkstatt mit fünf Angestellten. Am schönsten ist für mich, dass ich abends sehe, was ich geschafft habe. Körperlich ist die Arbeit allerdings hart, mein Rücken macht mir manchmal Probleme. Trotzdem würde ich mich jederzeit wieder so entscheiden."
    ],
    [
     "Farid",
     "Ich arbeite in einer Bank und verdiene gut, aber ehrlich gesagt langweile ich mich. Die Aufgaben sind seit Jahren dieselben. Eine Kündigung kommt für mich zurzeit nicht infrage, denn wir haben gerade ein Haus gekauft. Deshalb hole ich mir die Freude woanders: Zweimal pro Woche gebe ich Kindern kostenlos Nachhilfe in Mathematik. Dort habe ich das Gefühl, wirklich gebraucht zu werden."
    ],
    [
     "Gesine",
     "Mit zweiundfünfzig habe ich noch einmal ganz neu angefangen. Die Firma, in der ich als Sekretärin gearbeitet hatte, musste schließen. Zuerst war ich verzweifelt, dann habe ich eine Umschulung zur Altenpflegerin gemacht. In der Klasse war ich mit Abstand die Älteste. Heute verdiene ich etwas weniger als früher, aber ich gehe lieber zur Arbeit. Meine Lebenserfahrung hilft mir bei den Gesprächen mit den Bewohnern sehr."
    ],
    [
     "Henrik",
     "Mein Traum war immer, mein eigener Chef zu sein. Vor vier Jahren habe ich mit einem Freund ein kleines Café eröffnet. Im ersten Jahr haben wir kaum etwas verdient und uns oft gestritten, vor allem über Geld. Inzwischen läuft das Geschäft, doch Urlaub kenne ich fast nur noch aus Erzählungen. Wer sich selbstständig machen möchte, sollte unbedingt genug Geld gespart haben. Das haben wir damals unterschätzt."
    ]
   ],
   "Q": [
    [
     "Wer engagiert sich neben dem Beruf für andere?",
     1
    ],
    [
     "Wer hat erst in höherem Alter den Beruf gewechselt?",
     2
    ],
    [
     "Wer hat gegen den Wunsch der Familie gehandelt?",
     0
    ],
    [
     "Wer hatte Konflikte mit einem Geschäftspartner?",
     3
    ],
    [
     "Wer freut sich darüber, das Ergebnis der Arbeit direkt zu sehen?",
     0
    ],
    [
     "Wer bleibt aus finanziellen Gründen in seinem Beruf?",
     1
    ],
    [
     "Wer findet, dass man vor einer Firmengründung Geld zurücklegen sollte?",
     3
    ],
    [
     "Wer hat unfreiwillig seine Stelle verloren?",
     2
    ],
    [
     "Wer hat fast nie frei?",
     3
    ]
   ]
  },
  "L2": {
   "h": "Die Probezeit für beide Seiten",
   "x": [
    "Ein Tag im neuen Betrieb, bevor der Vertrag unterschrieben wird: Immer mehr Firmen laden Bewerberinnen und Bewerber zum Probearbeiten ein. {1} Man lernt die Kolleginnen kennen, sieht den Arbeitsplatz und bekommt eine kleine Aufgabe.",
    "Für die Unternehmen liegt der Vorteil auf der Hand. {2} Ob jemand freundlich mit Kunden umgeht oder unter Druck ruhig bleibt, zeigt sich erst in der Praxis.",
    "Aber auch die Bewerber profitieren. {3} Sie hatte bereits zwei Zusagen und konnte sich nicht entscheiden. Beim Probearbeiten merkte sie, dass in einem der Büros niemand miteinander sprach. {4}",
    "Allerdings gibt es auch Kritik. Manche Betriebe lassen Bewerber tagelang ohne Bezahlung arbeiten. {5} Wer dagegen wie ein normaler Angestellter eingesetzt wird, hat in der Regel Anspruch auf Lohn.",
    "Fachleute raten deshalb, vorher alles Wichtige zu klären. {6} So lassen sich Missverständnisse vermeiden, und beide Seiten können sich auf das Wesentliche konzentrieren: herauszufinden, ob sie zueinander passen."
   ],
   "S": [
    "Dabei geht es um mehr als um ein normales Vorstellungsgespräch.",
    "In einem Lebenslauf stehen nämlich nur Noten und Abschlüsse.",
    "Das bestätigt die 28-jährige Grafikerin Pia Wendt.",
    "Daraufhin entschied sie sich für die andere Firma.",
    "Erlaubt ist unbezahltes Probearbeiten aber nur, wenn es beim kurzen Kennenlernen bleibt.",
    "Dazu gehören die Dauer, die Aufgaben und die Frage der Bezahlung.",
    "Seitdem schreibt sie keine Bewerbungen mehr mit der Hand.",
    "Die Fahrt zur Arbeit dauert im Durchschnitt eine halbe Stunde."
   ]
  },
  "L3": {
   "h": "Chef auf Zeit",
   "x": [
    "In der Möbelfabrik Brandner in der Nähe von Bielefeld wechselt die Führung jedes Jahr im Januar. Dann wählen die 85 Beschäftigten aus ihren eigenen Reihen drei Personen, die für zwölf Monate die Abteilungen leiten. Danach kehren diese an ihren alten Arbeitsplatz zurück.",
    "Die Idee stammt von Ruth Brandner, die den Betrieb vor acht Jahren von ihrem Vater geerbt hat. „Bei uns wollte niemand mehr Führungskraft werden“, erzählt sie. Dreimal hatte sie eine Stelle ausgeschrieben, dreimal meldete sich kein einziger Mitarbeiter. In Gesprächen erfuhr sie, dass viele die Verantwortung nicht grundsätzlich ablehnten. Sie fürchteten vielmehr, nie wieder in ihren eigentlichen Beruf zurückzukönnen.",
    "Mit der Begrenzung auf ein Jahr änderte sich das. Im ersten Durchgang gab es elf Kandidaten. Wer gewählt wird, bekommt eine Schulung und monatlich 300 Euro zusätzlich. Eine von ihnen war die Polsterin Mirela Stanić. „Vorher habe ich oft über die Chefs geschimpft“, gibt sie zu. „Jetzt weiß ich, wie schwer es ist, es allen recht zu machen.“ Besonders unangenehm sei es gewesen, Kollegen zu kritisieren, mit denen sie seit Jahren befreundet war.",
    "Unproblematisch ist das Modell nicht. Größere Projekte dauern länger als ein Jahr, und mit jedem Wechsel geht Wissen verloren. Seit zwei Jahren arbeiten deshalb die alten und die neuen Leiter den ganzen Dezember zusammen. Auch einige Kunden waren anfangs irritiert, weil sie ständig neue Ansprechpartner hatten. Für sie ist nun dauerhaft Ruth Brandner selbst zuständig.",
    "Der Arbeitssoziologe Jens Overbeck hält den Versuch für interessant, warnt jedoch vor zu großen Erwartungen. In kleinen Betrieben, in denen sich alle kennen, könne so etwas gelingen. In einem Konzern mit Tausenden Angestellten seien die Aufgaben der Führungskräfte zu komplex. Brandner stört das nicht. Ihr sei wichtig, dass die Stimmung im Betrieb stimme. Gekündigt hat in den letzten drei Jahren nur eine Person, und die ist in Rente gegangen."
   ],
   "Q": [
    [
     "Wie werden in der Fabrik Führungskräfte bestimmt?",
     [
      "Die Belegschaft wählt sie aus dem Kollegenkreis.",
      "Frau Brandner sucht sie persönlich aus.",
      "Sie bewerben sich von außerhalb der Firma."
     ]
    ],
    [
     "Warum wollte früher niemand eine Abteilung leiten?",
     [
      "Man hatte Angst, den alten Beruf dauerhaft aufzugeben.",
      "Man fand das zusätzliche Gehalt viel zu niedrig.",
      "Man wollte grundsätzlich keine Verantwortung tragen."
     ]
    ],
    [
     "Was hat Mirela Stanić durch ihre Aufgabe gelernt?",
     [
      "Sie hat mehr Verständnis für Vorgesetzte.",
      "Sie kann besser mit Kunden umgehen.",
      "Sie möchte in Zukunft immer führen."
     ]
    ],
    [
     "Was wurde eingeführt, damit weniger Wissen verloren geht?",
     [
      "Eine gemeinsame Übergangszeit von einem Monat",
      "Eine längere Schulung vor dem ersten Arbeitstag",
      "Eine Verlängerung der Amtszeit auf zwei Jahre"
     ]
    ],
    [
     "Was gilt heute für den Kontakt mit Kunden?",
     [
      "Die Kunden haben immer dieselbe Ansprechpartnerin.",
      "Die Kunden wählen ihre Ansprechpartner selbst.",
      "Die Kunden bekommen jedes Jahr einen Brief."
     ]
    ],
    [
     "Was meint Jens Overbeck?",
     [
      "Das Modell eignet sich eher für kleinere Firmen.",
      "Das Modell sollte in Konzernen getestet werden.",
      "Das Modell verschlechtert die Stimmung im Betrieb."
     ]
    ]
   ]
  },
  "L4": {
   "i": "Eine Zeitschrift fragt: Sollten alle Gehälter in einer Firma offen bekannt sein?",
   "T": [
    "Nur wenn alle Zahlen auf dem Tisch liegen, kann man erkennen, ob Frauen für dieselbe Arbeit schlechter bezahlt werden. Solange darüber geschwiegen wird, ändert sich nichts. Offenheit ist der erste Schritt zu mehr Gerechtigkeit.",
    "Mein Gehalt ist meine Privatsache. Ich erzähle meinen Kollegen ja auch nicht, wie viel ich gespart habe oder was mein Arzt gesagt hat. Das geht niemanden etwas an.",
    "Ich habe das in einer früheren Firma erlebt. Nachdem die Listen veröffentlicht worden waren, sprach das halbe Team nicht mehr miteinander. Jeder fand, dass der andere zu viel bekommt.",
    "Es würde genügen, wenn man für jede Position den niedrigsten und den höchsten Betrag kennt. Dann weiß man ungefähr, wo man steht, ohne dass einzelne Namen genannt werden.",
    "Wer sich bewirbt, steht oft vor der Frage, welche Summe er nennen soll. Mit offenen Gehältern könnte man viel sicherer in das Gespräch gehen und würde sich nicht unter Wert verkaufen.",
    "In Schweden kann man das Einkommen seiner Nachbarn schon lange erfragen, und das Land funktioniert trotzdem. Wir sollten uns ansehen, welche Erfahrungen man dort gemacht hat.",
    "Geld allein macht nicht zufrieden. Ich habe eine gut bezahlte Stelle aufgegeben, weil mir die Arbeit keinen Spaß gemacht hat. Diesen Schritt habe ich nie bereut.",
    "In unserem Betrieb wurde das Weihnachtsgeld gestrichen, angeblich wegen der schlechten Auftragslage. Gleichzeitig hat die Geschäftsführung neue Dienstwagen bestellt. So verliert man das Vertrauen."
   ],
   "H": [
    "Mehr Fairness durch Offenheit",
    "Darüber spricht man nicht",
    "Offenheit führt zu Streit",
    "Ein Mittelweg reicht aus",
    "Bessere Chancen bei Verhandlungen",
    "Von anderen Ländern lernen"
   ]
  },
  "L5": {
   "h": "Arbeitsordnung der Firma Lindhof",
   "i": "Sie arbeiten neu in der Firma Lindhof und lesen die Arbeitsordnung.",
   "H": [
    "Krankmeldung",
    "Private Nutzung von Geräten",
    "Nebentätigkeiten",
    "Urlaubsplanung",
    "Überstunden",
    "Dienstreisen",
    "Arbeitskleidung",
    "Pausenregelung"
   ],
   "P": [
    "Kann eine Mitarbeiterin oder ein Mitarbeiter die Arbeit nicht aufnehmen, ist die Abteilungsleitung noch vor Dienstbeginn telefonisch zu verständigen. Dabei ist anzugeben, wie lange das Fehlen voraussichtlich dauert. Ab dem dritten Tag ist zusätzlich eine ärztliche Bescheinigung erforderlich.",
    "Computer und Telefone werden ausschließlich für betriebliche Zwecke zur Verfügung gestellt. In dringenden Fällen darf ein kurzes persönliches Gespräch geführt werden. Das Speichern eigener Fotos oder Programme ist aus Sicherheitsgründen untersagt.",
    "Wer außerhalb der Firma einer weiteren bezahlten Beschäftigung nachgehen will, benötigt vorher die schriftliche Zustimmung der Personalabteilung. Sie wird erteilt, sofern die Leistung im Betrieb nicht darunter leidet und kein Konkurrenzunternehmen betroffen ist."
   ]
  },
  "H1": [
   {
    "D": [
     [
      "K",
      "Personalabteilung, Schuster, guten Tag."
     ],
     [
      "A",
      "Guten Tag, mein Name ist Kaminski. Ich habe mich vor drei Wochen als Lagerist beworben und noch nichts gehört."
     ],
     [
      "K",
      "Einen Moment bitte. Ja, hier sind Ihre Unterlagen. Es haben sich ungewöhnlich viele Leute gemeldet, deshalb dauert es diesmal länger. Es fehlt übrigens noch Ihr Führerschein. Könnten Sie uns eine Kopie schicken?"
     ],
     [
      "A",
      "Natürlich, das mache ich noch heute."
     ],
     [
      "K",
      "Dann bekommen Sie bis Ende nächster Woche Bescheid."
     ]
    ],
    "rf": [
     "Herr Kaminski hat eine Absage bekommen.",
     0
    ],
    "q": [
     "Was soll Herr Kaminski tun?",
     [
      "Ein Dokument nachreichen",
      "Nächste Woche anrufen",
      "Ein neues Formular ausfüllen"
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Hast du schon gehört? Frau Yilmaz verlässt uns zum Monatsende."
     ],
     [
      "R",
      "Ja, sie hat es mir gestern erzählt. Sie zieht mit ihrer Familie nach Hamburg, weil ihr Mann dort eine Professur bekommen hat."
     ],
     [
      "T",
      "Schade, sie war die Beste im ganzen Team. Sollen wir ihr etwas schenken?"
     ],
     [
      "R",
      "Auf jeden Fall. Blumen bekommt sie sicher von der Chefin. Ich dachte eher an ein Fotobuch mit Bildern von uns allen."
     ],
     [
      "T",
      "Schöne Idee! Ich suche heute Abend die Fotos heraus."
     ]
    ],
    "rf": [
     "Frau Yilmaz geht, weil sie eine bessere Stelle gefunden hat.",
     0
    ],
    "q": [
     "Was wollen die beiden schenken?",
     [
      "Ein Buch mit Fotos",
      "Einen Blumenstrauß",
      "Einen Reiseführer für Hamburg"
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Sie möchten sich beruflich verändern, wissen aber nicht wie? Dann besuchen Sie am Mittwoch die Jobmesse in der Stadthalle. Über neunzig Unternehmen aus der Region stellen sich vor. Neu in diesem Jahr: Fachleute prüfen kostenlos Ihre Bewerbungsunterlagen. Bringen Sie dafür einfach einen Ausdruck mit. Eine Anmeldung ist nur für die Vorträge am Nachmittag notwendig. Und wer mit Bus oder Bahn kommt, fährt mit der Eintrittskarte gratis."
     ]
    ],
    "rf": [
     "Man kann auf der Messe seine Bewerbung überprüfen lassen.",
     1
    ],
    "q": [
     "Wofür muss man sich anmelden?",
     [
      "Für die Vorträge",
      "Für die Beratung",
      "Für den Eintritt"
     ]
    ]
   },
   {
    "D": [
     [
      "K",
      "Herr Peters, haben Sie kurz Zeit? Es geht um die Präsentation gestern."
     ],
     [
      "A",
      "Oh je, war sie so schlecht?"
     ],
     [
      "K",
      "Im Gegenteil, inhaltlich war sie ausgezeichnet. Nur hatten Sie zu viel Text auf den Folien. Die Kunden haben gelesen, statt Ihnen zuzuhören."
     ],
     [
      "A",
      "Stimmt, das ist mir auch aufgefallen. Beim nächsten Mal nehme ich mehr Bilder."
     ],
     [
      "K",
      "Genau. Im Juni gibt es dazu ein Seminar, da melde ich Sie gern an."
     ]
    ],
    "rf": [
     "Die Chefin war mit dem Inhalt der Präsentation zufrieden.",
     1
    ],
    "q": [
     "Was kritisiert die Chefin?",
     [
      "Die Folien enthielten zu viel Text.",
      "Herr Peters hat zu leise gesprochen.",
      "Die Präsentation war viel zu lang."
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Guten Tag, Frau Neumann, hier spricht Wolf von der Firma Elektro Wolf. Wir hatten für morgen früh acht Uhr die Installation Ihrer neuen Lampen vereinbart. Leider ist mein Mitarbeiter ausgefallen, und allein schaffe ich die Arbeit nicht. Ich könnte am Donnerstag zur gleichen Zeit kommen. Als Entschuldigung berechne ich Ihnen die Anfahrt nicht. Bitte rufen Sie mich heute bis achtzehn Uhr zurück, ob Ihnen das passt. Vielen Dank!"
     ]
    ],
    "rf": [
     "Herr Wolf kommt morgen allein.",
     0
    ],
    "q": [
     "Was bietet Herr Wolf an?",
     [
      "Die Fahrtkosten entfallen.",
      "Die Lampen werden billiger.",
      "Er kommt erst am Abend."
     ]
    ]
   }
  ],
  "H2": {
   "i": "Sie hören im Radio ein Interview mit einem Mann, der einen ungewöhnlichen Beruf hat.",
   "D": [
    [
     "K",
     "Willkommen bei „Beruf und Leben“. Mein Gast heute ist Matthias Kern. Er arbeitet dort, wo andere Urlaub machen: auf einem Leuchtturm in der Nordsee. Herr Kern, Leuchtturmwärter gibt es doch eigentlich gar nicht mehr, oder?"
    ],
    [
     "T",
     "Das stimmt. Das Licht wird längst von einem Computer gesteuert. Ich bin für das Gebäude verantwortlich, führe Besuchergruppen und halte mehrmals im Jahr Trauungen ab. Bei uns kann man nämlich heiraten."
    ],
    [
     "K",
     "Wie sind Sie zu dieser Stelle gekommen?"
    ],
    [
     "T",
     "Durch Zufall. Ich war Versicherungskaufmann in Hannover und habe auf der Insel Ferien gemacht. Beim Bäcker hing ein Zettel: Mitarbeiter gesucht. Ich habe noch am selben Tag angerufen, ohne meiner Frau etwas zu sagen."
    ],
    [
     "K",
     "Und wie hat sie reagiert?"
    ],
    [
     "T",
     "Sie hat gelacht. Sie dachte, ich mache einen Witz. Dann haben wir drei Nächte lang diskutiert. Am Ende haben wir beschlossen, es ein Jahr zu versuchen. Das ist jetzt neun Jahre her."
    ],
    [
     "K",
     "Was ist an Ihrer Arbeit besonders anstrengend? Die vielen Treppen?"
    ],
    [
     "T",
     "An die 180 Stufen gewöhnt man sich. Schwieriger ist der Winter. Von November bis März kommt kaum jemand, und bei Sturm fährt keine Fähre. Einmal waren wir acht Tage lang von allem abgeschnitten. Da muss man sich selbst beschäftigen können."
    ],
    [
     "K",
     "Womit beschäftigen Sie sich dann?"
    ],
    [
     "T",
     "Ich repariere, was im Sommer kaputtgegangen ist, und ich schreibe an einem Buch über die Geschichte des Turms. Es soll im nächsten Frühjahr erscheinen."
    ],
    [
     "K",
     "Vermissen Sie manchmal Ihr altes Leben?"
    ],
    [
     "T",
     "Das Gehalt vielleicht, ich verdiene heute deutlich weniger. Aber die Hektik im Büro fehlt mir kein bisschen. Nur meine Eltern sehe ich leider zu selten, das ist der einzige Punkt, der mir wirklich leidtut."
    ],
    [
     "K",
     "Was sagen Sie Menschen, die auch davon träumen, etwas ganz anderes zu machen?"
    ],
    [
     "T",
     "Probieren Sie es zuerst auf Zeit aus. Nehmen Sie unbezahlten Urlaub, statt sofort zu kündigen. Dann merken Sie schnell, ob der Traum auch im Alltag funktioniert."
    ],
    [
     "K",
     "Herr Kern, vielen Dank für das Gespräch."
    ]
   ],
   "Q": [
    [
     "Was gehört zu den Aufgaben von Herrn Kern?",
     [
      "Er zeigt Gästen den Leuchtturm.",
      "Er schaltet abends das Licht an.",
      "Er steuert den Computer des Turms."
     ]
    ],
    [
     "Wie hat er von der Stelle erfahren?",
     [
      "Durch einen Aushang in einem Geschäft",
      "Durch eine Anzeige in der Zeitung",
      "Durch einen Freund auf der Insel"
     ]
    ],
    [
     "Wie hat seine Frau zuerst reagiert?",
     [
      "Sie hat die Idee nicht ernst genommen.",
      "Sie war sofort begeistert davon.",
      "Sie war sehr wütend auf ihn."
     ]
    ],
    [
     "Was findet Herr Kern am schwierigsten?",
     [
      "Die ruhige Zeit im Winter",
      "Die vielen Stufen im Turm",
      "Die vielen Besucher im Sommer"
     ]
    ],
    [
     "Was bedauert er an seinem neuen Leben?",
     [
      "Dass er seine Eltern nicht oft besucht",
      "Dass er seine Kollegen verloren hat",
      "Dass er kaum Zeit zum Schreiben hat"
     ]
    ],
    [
     "Was rät er anderen Menschen?",
     [
      "Man sollte die neue Tätigkeit zuerst testen.",
      "Man sollte möglichst schnell kündigen.",
      "Man sollte vorher viel Geld sparen."
     ]
    ]
   ]
  },
  "H3": {
   "i": "Sie hören im Radio ein Gespräch zum Thema „Duzen oder Siezen am Arbeitsplatz?“.",
   "s": [
    "Moderatorin",
    "Herr Falk, Unternehmer",
    "Frau Arslan, Beraterin"
   ],
   "D": [
    [
     "K",
     "Duzen oder Siezen? In vielen Firmen wird darüber heftig diskutiert. Bei mir sind Herr Falk, Inhaber einer Werbeagentur, und Frau Arslan, die Unternehmen in Fragen der Kommunikation berät. Herr Falk, in Ihrer Agentur duzen sich alle?"
    ],
    [
     "T",
     "Ja, vom Praktikanten bis zu mir. Wir haben das vor fünf Jahren eingeführt. Seitdem kommen die Leute viel schneller mit neuen Ideen zu mir. Das Sie war wie eine geschlossene Tür."
    ],
    [
     "R",
     "Das höre ich oft, und es freut mich für Ihre Firma. Aber ein Du verändert die Hierarchie nicht. Sie bleiben derjenige, der über Gehälter entscheidet. Manche Angestellte vergessen das und sind dann überrascht, wenn es ernst wird."
    ],
    [
     "K",
     "Ich muss gestehen, dass ich mich beim Siezen wohler fühle. In meiner ersten Redaktion wurde ich ungefragt geduzt, und das war mir unangenehm."
    ],
    [
     "R",
     "Genau das ist der Punkt. Es sollte immer ein Angebot sein und kein Befehl. Ich empfehle, neue Mitarbeiter am ersten Tag zu fragen, was ihnen lieber ist."
    ],
    [
     "T",
     "Bei uns wäre das schwierig. Wenn einer gesiezt wird und alle anderen geduzt werden, gehört er nicht richtig dazu. Deshalb steht das Du bei uns schon in der Stellenanzeige."
    ],
    [
     "K",
     "Und wie ist es mit den Kunden, Herr Falk?"
    ],
    [
     "T",
     "Da warte ich ab. Wenn der Kunde Sie sagt, sage ich auch Sie. Man darf niemanden überfallen."
    ],
    [
     "R",
     "Da sind wir uns einig. Interessant ist übrigens, dass nicht immer die Jüngeren das Du wollen. In meinen Seminaren erlebe ich oft Berufsanfänger, die das Sie als Zeichen von Respekt schätzen."
    ],
    [
     "K",
     "Gibt es denn auch einen Kompromiss?"
    ],
    [
     "R",
     "Ja, den Vornamen mit Sie. In vielen internationalen Firmen klappt das gut. Es klingt freundlich, hält aber einen gewissen Abstand."
    ],
    [
     "T",
     "Für mich klingt das wie im Fernsehen vor vierzig Jahren. Aber jeder, wie er mag!"
    ],
    [
     "K",
     "Mit diesem Satz beenden wir unser Gespräch. Vielen Dank!"
    ]
   ],
   "Q": [
    [
     "Durch das Du werden Vorschläge schneller gemacht.",
     1
    ],
    [
     "Auch beim Duzen bleiben die Machtverhältnisse gleich.",
     2
    ],
    [
     "Es war peinlich, ohne Erlaubnis geduzt zu werden.",
     0
    ],
    [
     "Schon vor der Bewerbung soll klar sein, dass alle sich duzen.",
     1
    ],
    [
     "Auch junge Leute wollen manchmal gesiezt werden.",
     2
    ],
    [
     "Es gibt eine Lösung zwischen Du und Sie.",
     2
    ]
   ]
  },
  "H4": {
   "i": "Sie hören einen Vortrag zum Thema „Wie Teams gut zusammenarbeiten“.",
   "D": [
    [
     "T",
     "Guten Abend, meine Damen und Herren. Ich freue mich, dass Sie trotz des schlechten Wetters so zahlreich gekommen sind. Mein Name ist Georg Hartwig, ich war dreißig Jahre lang Trainer im Mannschaftssport und berate heute Unternehmen. Ich möchte mit Ihnen darüber sprechen, warum manche Teams erfolgreich sind und andere nicht."
    ],
    [
     "T",
     "Viele glauben, man müsse nur die besten Leute zusammenbringen. Das ist ein Irrtum. Ich habe einmal eine Mannschaft trainiert, in der fünf Nationalspieler waren. Wir sind Letzter geworden, denn jeder wollte der Star sein. Ein Team braucht unterschiedliche Rollen."
    ],
    [
     "T",
     "Was ist also entscheidend? An erster Stelle steht das Vertrauen. Man muss eine dumme Frage stellen dürfen, ohne ausgelacht zu werden. In vielen Besprechungen schweigen die Leute, weil sie fürchten, sich zu blamieren. Damit gehen der Firma wertvolle Hinweise verloren."
    ],
    [
     "T",
     "Der zweite Punkt sind klare Ziele. Fragen Sie morgen einmal fünf Kollegen, woran Ihre Abteilung gerade arbeitet. Wenn Sie fünf verschiedene Antworten bekommen, haben Sie ein Problem. Ein gutes Ziel passt in einen einzigen Satz."
    ],
    [
     "T",
     "Drittens: die Größe. Meine Erfahrung ist, dass fünf bis acht Personen am besten zusammenarbeiten. Sind es mehr, verstecken sich einige hinter den anderen. Sind es weniger, fehlen oft wichtige Fähigkeiten."
    ],
    [
     "T",
     "Nun werden Sie fragen: Und was ist mit Konflikten? Viele Führungskräfte möchten sie vermeiden. Ich sage: Ein Team ohne Streit ist nicht harmonisch, sondern gleichgültig. Wichtig ist nur, dass über die Sache gestritten wird und nicht über die Person."
    ],
    [
     "T",
     "Noch ein Wort zu gemeinsamen Ausflügen. Ein Nachmittag im Klettergarten ist nett, aber er löst keine Probleme, die man im Büro hat. Viel wirksamer ist es, jeden Freitag zehn Minuten darüber zu sprechen, was in der Woche gut und was schlecht gelaufen ist."
    ],
    [
     "T",
     "Wenn Sie mehr erfahren möchten: Im Herbst erscheint mein neues Buch. Heute Abend können Sie sich dort drüben in eine Liste eintragen, dann schicke ich Ihnen das erste Kapitel kostenlos zu. Ich danke Ihnen für Ihre Aufmerksamkeit."
    ]
   ],
   "Q": [
    [
     "Was hat Herr Hartwig früher gemacht?",
     [
      "Er hat Sportmannschaften trainiert.",
      "Er hat in der Nationalmannschaft gespielt.",
      "Er hat ein großes Unternehmen geleitet."
     ]
    ],
    [
     "Warum hatte seine Mannschaft mit den Nationalspielern keinen Erfolg?",
     [
      "Alle wollten im Mittelpunkt stehen.",
      "Einige waren zu oft verletzt.",
      "Sie haben zu wenig trainiert."
     ]
    ],
    [
     "Warum schweigen viele Leute in Besprechungen?",
     [
      "Sie haben Angst vor einer Blamage.",
      "Sie sind schlecht vorbereitet.",
      "Sie finden die Themen langweilig."
     ]
    ],
    [
     "Was sagt er über Ziele?",
     [
      "Man muss sie sehr kurz formulieren können.",
      "Man sollte immer fünf davon festlegen.",
      "Man sollte sie jede Woche ändern."
     ]
    ],
    [
     "Was passiert in zu großen Teams?",
     [
      "Manche leisten weniger als die anderen.",
      "Es fehlen bestimmte Fähigkeiten.",
      "Es entstehen zu viele Freundschaften."
     ]
    ],
    [
     "Was denkt er über Konflikte?",
     [
      "Sie gehören zu einem guten Team.",
      "Führungskräfte sollten sie verhindern.",
      "Sie entstehen nur durch unfreundliche Personen."
     ]
    ],
    [
     "Was empfiehlt er statt gemeinsamer Ausflüge?",
     [
      "Ein kurzes Gespräch am Ende der Woche",
      "Ein gemeinsames Essen am Freitag",
      "Ein Training mit einem Berater"
     ]
    ],
    [
     "Wie bekommt man das kostenlose Kapitel?",
     [
      "Man schreibt seinen Namen auf eine Liste.",
      "Man bestellt das neue Buch im Herbst.",
      "Man fragt den Referenten nach dem Vortrag."
     ]
    ]
   ]
  },
  "S1": {
   "t": "Die Vier-Tage-Woche",
   "i": "Sie schreiben einen Forumsbeitrag zum Thema „Vier Tage arbeiten statt fünf“.",
   "p": [
    "Äußern Sie Ihre Meinung zur Vier-Tage-Woche.",
    "Nennen Sie Gründe, warum sich viele Beschäftigte dieses Modell wünschen.",
    "Nennen Sie andere Möglichkeiten, Beruf und Privatleben besser zu vereinbaren.",
    "Nennen Sie Vorteile dieser Möglichkeiten."
   ],
   "m": "Immer mehr Firmen testen die Vier-Tage-Woche. Ich halte dieses Modell grundsätzlich für eine gute Idee, obwohl es nicht für jeden Beruf geeignet ist.\n\nViele Beschäftigte wünschen sich einen freien Tag mehr, weil sie unter Stress leiden. Außerdem haben Eltern kaum Zeit für ihre Kinder, wenn beide berufstätig sind. Wer drei Tage am Stück frei hat, kann sich besser erholen und kommt am Montag motivierter zur Arbeit.\n\nIn einem Krankenhaus oder einer Schule ist das Modell jedoch schwer umzusetzen, denn dort muss immer jemand da sein. Es gibt aber andere Möglichkeiten, zum Beispiel flexible Arbeitszeiten, Teilzeit oder Arbeit von zu Hause.\n\nDiese Lösungen haben den Vorteil, dass jeder seinen Tag selbst planen kann. Man spart Zeit, weil der Weg zur Arbeit wegfällt, und kann private Termine leichter erledigen.\n\nInsgesamt bin ich der Meinung, dass Firmen und Angestellte gemeinsam entscheiden sollten, welches Modell passt. Wichtig ist nicht, wie lange man im Büro sitzt, sondern wie gut man arbeitet."
  },
  "S2": {
   "i": "Sie machen ein Praktikum in einer Firma. Nächste Woche sollen Sie auf einer Messe helfen, aber an diesem Tag haben Sie eine wichtige Prüfung an der Universität. Schreiben Sie eine Nachricht an Ihren Vorgesetzten, Herrn Sander.",
   "p": [
    "Zeigen Sie Verständnis dafür, dass auf der Messe viele Helfer gebraucht werden.",
    "Erklären Sie, warum Sie nicht kommen können.",
    "Machen Sie einen Vorschlag für eine andere Lösung.",
    "Bitten Sie um eine Antwort."
   ],
   "m": "Sehr geehrter Herr Sander,\n\nvielen Dank, dass Sie mich für die Messe am kommenden Mittwoch eingeplant haben. Mir ist bewusst, dass an diesem Tag jede Hilfe gebraucht wird.\n\nLeider habe ich genau am Mittwoch eine Prüfung an der Universität. Der Termin wurde erst gestern bekannt gegeben und lässt sich nicht verschieben. Wenn ich nicht teilnähme, würde ich ein ganzes Semester verlieren.\n\nIch würde das Team aber gern auf andere Weise unterstützen. Ich könnte zum Beispiel am Dienstag beim Aufbau des Standes helfen und am Donnerstag den ganzen Tag auf der Messe arbeiten. Außerdem habe ich mit Herrn Yıldız gesprochen, der bereit wäre, am Mittwoch für mich einzuspringen.\n\nWären Sie mit dieser Lösung einverstanden? Über eine kurze Rückmeldung würde ich mich freuen.\n\nMit freundlichen Grüßen\n[Ihr Name]"
  },
  "P1": [
   [
    "Wege in den Beruf",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Ausbildung, Studium, Praktikum).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ],
   [
    "Eine neue Stelle suchen",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Stellenanzeigen, Jobmessen, persönliche Kontakte).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ]
  ],
  "P2": {
   "q": "Sollten Beschäftigte selbst entscheiden dürfen, ob sie zu Hause oder im Büro arbeiten?",
   "p": [
    "Kontakt zu Kolleginnen und Kollegen",
    "Zeit und Kosten für den Arbeitsweg",
    "Konzentration",
    "Kontrolle durch Vorgesetzte"
   ]
  }
 },
 {
  "n": 3,
  "t": "Konsum und seine Folgen",
  "G": [
   [
    "Wenn man ständig Werbung sieht, beeinflusst ___ das mehr, als man denkt.",
    [
     "einen",
     "einem",
     "man",
     "eines"
    ],
    "Akkusativ von man: einen"
   ],
   [
    "Ein freundlicher Verkäufer hilft ___ bei der Auswahl.",
    [
     "einem",
     "einen",
     "man",
     "eine"
    ],
    "Dativ von man: einem (helfen + Dativ)"
   ],
   [
    "In dieser Fabrik ___ jeden Tag Tausende Flaschen gereinigt.",
    [
     "werden",
     "worden",
     "sind",
     "haben"
    ],
    "Passiv Präsens: werden + Partizip II"
   ],
   [
    "Der neue Supermarkt ist im vergangenen Monat eröffnet ___.",
    [
     "worden",
     "geworden",
     "wurde",
     "werden"
    ],
    "Passiv Perfekt: sein + Partizip II + worden"
   ],
   [
    "Das Paket ___ gestern an die falsche Adresse geliefert.",
    [
     "wurde",
     "wird",
     "würde",
     "ist"
    ],
    "Passiv Präteritum: wurde + Partizip II"
   ],
   [
    "Alte Batterien dürfen nicht in den Hausmüll ___.",
    [
     "geworfen werden",
     "werfen werden",
     "geworfen worden",
     "werden geworfen"
    ],
    "Passiv mit Modalverb: Partizip II + werden am Ende"
   ],
   [
    "Die Ware hätte schon letzte Woche ___.",
    [
     "geliefert werden müssen",
     "liefern werden müssen",
     "geliefert worden müssen",
     "müssen geliefert werden"
    ],
    "Konjunktiv II der Vergangenheit im Passiv: hätte + Partizip II + werden + müssen"
   ],
   [
    "Dieser Fleck lässt sich nur mit heißem Wasser ___.",
    [
     "entfernen",
     "entfernt",
     "zu entfernen",
     "entfernt werden"
    ],
    "sich lassen + Infinitiv ohne zu"
   ],
   [
    "Die Rechnung ist innerhalb von vierzehn Tagen ___.",
    [
     "zu bezahlen",
     "bezahlen",
     "bezahlt zu werden",
     "zu bezahlt"
    ],
    "sein + zu + Infinitiv = muss bezahlt werden"
   ],
   [
    "Das Wasser aus diesem Brunnen kann man trinken. Es ist ___.",
    [
     "trinkbar",
     "getrunken",
     "trinkend",
     "trinklich"
    ],
    "Adjektive auf -bar: trinkbar = kann getrunken werden"
   ],
   [
    "Die Schrift auf der Verpackung war so klein, ___ ich sie nicht lesen konnte.",
    [
     "dass",
     "sodass",
     "weil",
     "damit"
    ],
    "so + Adjektiv im Hauptsatz, dann dass im Nebensatz"
   ],
   [
    "Das Gerät war schon nach zwei Wochen kaputt, ___ ich es zurückschicken musste.",
    [
     "sodass",
     "infolge",
     "deshalb",
     "folglich"
    ],
    "sodass leitet einen Nebensatz mit einer Folge ein."
   ],
   [
    "Die Nachfrage ist stark gestiegen. ___ haben die Hersteller die Preise erhöht.",
    [
     "Infolgedessen",
     "Sodass",
     "Infolge",
     "Sonst"
    ],
    "infolgedessen steht auf Position 1, danach folgt das Verb."
   ],
   [
    "___ der langen Trockenheit sind die Preise für Gemüse gestiegen.",
    [
     "Infolge",
     "Infolgedessen",
     "Sodass",
     "Folglich"
    ],
    "infolge + Genitiv"
   ],
   [
    "Beeil dich, ___ sind die besten Angebote weg!",
    [
     "sonst",
     "sodass",
     "deshalb",
     "trotzdem"
    ],
    "sonst nennt eine negative Folge, wenn etwas nicht passiert."
   ]
  ],
  "L1": {
   "i": "Sie lesen in einem Forum, wie Menschen über das Einkaufen denken.",
   "P": [
    [
     "Irina",
     "Vor zwei Jahren habe ich mir vorgenommen, ein Jahr lang keine neue Kleidung zu kaufen. Meine Freundinnen haben gewettet, dass ich es keine drei Monate schaffe. Ich habe gewonnen! Es war leichter als gedacht, denn mein Schrank war ohnehin voll. Seitdem kaufe ich wieder etwas, aber nur noch gebraucht. Auf dem Flohmarkt finde ich oft Stücke, die sonst niemand hat, und das macht mir viel mehr Freude als jedes Kaufhaus."
    ],
    [
     "Jakob",
     "Ich gebe offen zu, dass ich gern einkaufe. Nach einer anstrengenden Woche gönne ich mir etwas Schönes, und dann geht es mir besser. Leider habe ich dabei früher den Überblick verloren und musste mir Geld von meinem Bruder leihen. Heute nehme ich nur noch Bargeld mit und lasse die Karte zu Hause. Ist das Geld weg, gehe ich nach Hause. So einfach ist das. Meine Schulden habe ich inzwischen zurückgezahlt."
    ],
    [
     "Katja",
     "Bei uns auf dem Dorf gibt es nur einen kleinen Laden, deshalb bestelle ich fast alles im Internet. Ich weiß, dass das wegen der vielen Pakete nicht ideal ist. Aber ohne Auto habe ich kaum eine andere Wahl. Damit weniger Lieferwagen fahren, sammeln wir in der Nachbarschaft unsere Wünsche und geben eine gemeinsame Bestellung auf. Das spart Verpackung, und nebenbei trinken wir zusammen Kaffee."
    ],
    [
     "Lorenz",
     "Als Elektriker sehe ich täglich, was weggeworfen wird: Toaster, Lampen, sogar fast neue Fernseher. Oft fehlt nur eine kleine Schraube. Ich nehme solche Geräte mit und bringe sie in meiner Garage wieder in Ordnung. Dann verschenke ich sie an Familien, die wenig Geld haben. Die Hersteller müssten meiner Meinung nach verpflichtet werden, Ersatzteile mindestens zehn Jahre lang anzubieten. Sonst wird sich nie etwas ändern."
    ]
   ],
   "Q": [
    [
     "Wer fordert neue Regeln für die Industrie?",
     3
    ],
    [
     "Wer hatte früher finanzielle Probleme?",
     1
    ],
    [
     "Wer organisiert das Einkaufen zusammen mit anderen?",
     2
    ],
    [
     "Wer kauft nur noch Sachen aus zweiter Hand?",
     0
    ],
    [
     "Wer macht anderen mit reparierten Dingen eine Freude?",
     3
    ],
    [
     "Wer kauft ein, um sich besser zu fühlen?",
     1
    ],
    [
     "Wer hat ein persönliches Ziel erreicht, obwohl andere es nicht glaubten?",
     0
    ],
    [
     "Wer hat in der Nähe kaum Möglichkeiten zum Einkaufen?",
     2
    ],
    [
     "Wer benutzt einen Trick, um weniger auszugeben?",
     1
    ]
   ]
  },
  "L2": {
   "h": "Rettung für krummes Gemüse",
   "x": [
    "Eine Karotte mit zwei Beinen, eine Gurke in Form eines Fragezeichens: Solches Gemüse schmeckt genauso gut wie jedes andere. {1} Es wird gleich nach der Ernte aussortiert, weil es nicht der Norm entspricht.",
    "Zwei Studentinnen aus Münster wollten das nicht hinnehmen. {2} Dort fragten sie nach Ware, die sonst auf dem Feld liegen bleibt. Viele Landwirte reagierten zuerst misstrauisch. {3} Heute arbeitet die junge Firma mit vierzig Höfen zusammen.",
    "Das Prinzip ist einfach. {4} Was genau darin liegt, wissen sie vorher nicht, denn das hängt von der Ernte ab. Ein Zettel mit Rezepten hilft, falls jemand nicht weiß, was man aus gelben Rüben kochen kann.",
    "Reich sind die Gründerinnen damit noch nicht geworden. {5} Trotzdem möchten sie ihr Angebot im nächsten Jahr auf weitere Städte ausdehnen.",
    "Verbraucherschützer begrüßen die Idee, weisen aber auf ein größeres Problem hin. {6} Wer Verschwendung vermeiden will, sollte deshalb auch in der eigenen Küche genauer planen."
   ],
   "S": [
    "Trotzdem kommt es selten in den Supermarkt.",
    "Sie fuhren mit einem geliehenen Transporter von Bauernhof zu Bauernhof.",
    "Als sie aber merkten, dass sie einen fairen Preis bekamen, änderte sich das.",
    "Die Kunden bestellen eine Kiste, die einmal pro Woche vor die Tür gestellt wird.",
    "Der Transport ist teuer und der Gewinn pro Kiste gering.",
    "Die meisten Lebensmittel werden nämlich in privaten Haushalten weggeworfen.",
    "Deshalb schmecken gerade Gurken besonders bitter.",
    "Danach haben beide ihr Medizinstudium abgeschlossen."
   ]
  },
  "L3": {
   "h": "Ein Jahr ohne Plastik",
   "x": [
    "Als Familie Hollmann aus Kassel beschloss, zwölf Monate lang auf Plastik zu verzichten, glaubte die Großmutter an einen Scherz. Vier Personen, zwei davon Teenager, und keine Chipstüte mehr im Haus? „Ich habe ihnen eine Woche gegeben“, sagt sie lachend. Inzwischen ist das Jahr vorbei, und die Familie zieht eine gemischte Bilanz.",
    "Auslöser war ein Schulprojekt der Tochter Nele. Sie sollte sieben Tage lang den gesamten Abfall der Familie fotografieren. Als am Ende zwei volle Säcke im Flur standen, waren alle erschrocken. „Wir hatten uns immer für umweltbewusst gehalten“, sagt der Vater Sebastian Hollmann.",
    "Die ersten Wochen waren von langen Wegen geprägt. Milch in Glasflaschen gab es im einen Geschäft, Käse ohne Verpackung im anderen. Vor allem kostete das Einkaufen Zeit: Statt einer Stunde waren die Eltern jeden Samstag fast den ganzen Vormittag unterwegs. Finanziell glich sich vieles aus. Manches war teurer, dafür kaufte die Familie kaum noch Süßigkeiten und Fertiggerichte.",
    "Streit gab es trotzdem. Der sechzehnjährige Jonas wollte nicht auf seine Lieblingschips verzichten und aß sie heimlich bei Freunden. Als das herauskam, einigte man sich auf eine Regel: Außer Haus darf jeder tun, was er möchte. „Wenn man alles verbietet, macht am Ende niemand mehr mit“, meint die Mutter. An einer Stelle kapitulierte die Familie vollständig: Bei Medikamenten gab es keine Alternative.",
    "Die Umweltberaterin Sina Kroll findet solche Versuche nützlich, weil sie zeigen, wo sich Müll leicht vermeiden lässt. Zugleich warnt sie davor, die gesamte Verantwortung bei den Verbrauchern zu suchen. Solange die Industrie fast alles in Folie verpacke, könne eine einzelne Familie wenig bewirken.",
    "Und heute? Die Hollmanns sind weniger streng geworden. Käse kaufen sie wieder abgepackt, Seife und Waschmittel stellen sie weiterhin selbst her. Der Müllsack ist nur noch ein Viertel so schwer wie früher. Und die Großmutter? Sie geht jetzt mit einem Stoffbeutel zum Markt."
   ],
   "Q": [
    [
     "Wie reagierte die Großmutter zuerst auf den Plan?",
     [
      "Sie nahm ihn nicht ernst.",
      "Sie wollte sofort mitmachen.",
      "Sie machte sich große Sorgen."
     ]
    ],
    [
     "Was war der Anlass für das Experiment?",
     [
      "Eine Aufgabe für die Schule",
      "Ein Artikel in der Zeitung",
      "Ein Streit mit den Nachbarn"
     ]
    ],
    [
     "Was war am Anfang das größte Problem?",
     [
      "Das Einkaufen dauerte viel länger.",
      "Die Lebensmittel waren viel teurer.",
      "Die Geschäfte wollten nicht helfen."
     ]
    ],
    [
     "Wie löste die Familie den Konflikt mit Jonas?",
     [
      "Sie erlaubte Ausnahmen außerhalb der Wohnung.",
      "Sie kaufte ihm Chips in einer Papiertüte.",
      "Sie verbot ihm die Besuche bei Freunden."
     ]
    ],
    [
     "Was kritisiert Sina Kroll?",
     [
      "Man erwartet zu viel von den Verbrauchern.",
      "Man verzichtet auf zu viele Produkte.",
      "Man informiert Familien nicht genug."
     ]
    ],
    [
     "Was gilt für die Familie heute?",
     [
      "Sie produziert viel weniger Müll als früher.",
      "Sie lebt wieder genauso wie vor dem Versuch.",
      "Sie kauft ihr Waschmittel jetzt auf dem Markt."
     ]
    ]
   ]
  },
  "L4": {
   "i": "Eine Zeitschrift fragt: Sollte Werbung für Kinder verboten werden?",
   "T": [
    "Kleine Kinder können Werbung und Programm noch gar nicht unterscheiden. Sie glauben einfach, was sie sehen. Das auszunutzen, finde ich unfair, und deshalb gehört diese Werbung verboten.",
    "Verbote bringen nichts, denn Kinder sehen Plakate, Videos und Verpackungen überall. Man müsste ihnen lieber früh erklären, wie Werbung funktioniert. Dann fallen sie nicht mehr darauf herein.",
    "Ob mein Sohn das Spielzeug aus dem Fernsehen bekommt, entscheide immer noch ich. Ein klares Nein im Geschäft ist manchmal unangenehm, aber das gehört zur Erziehung dazu.",
    "Viele Sendungen für Kinder werden durch Anzeigen bezahlt. Würde man sie streichen, müssten die Sender sparen. Am Ende gäbe es dann weniger gute Programme.",
    "Am schlimmsten finde ich die Reklame für Süßigkeiten und Limonade. Unsere Kinder werden immer dicker, und trotzdem wird überall für Zucker geworben. Hier sollte man zuerst eingreifen.",
    "Mich ärgern vor allem die Stars im Internet. Sie tun so, als wären sie Freunde, und empfehlen in Wahrheit bezahlte Produkte. Das müsste viel deutlicher gekennzeichnet werden.",
    "Ich sammle seit meiner Jugend alte Werbeplakate. Manche sind richtige Kunstwerke. Meine Sammlung war sogar schon einmal in einem Museum zu sehen.",
    "Früher gab es im Ort drei Spielzeuggeschäfte, heute keines mehr. Alles wird online bestellt. Für die Kinder ist das traurig, weil sie nichts mehr in die Hand nehmen können."
   ],
   "H": [
    "Kinder müssen geschützt werden",
    "Aufklären statt verbieten",
    "Die Eltern haben das letzte Wort",
    "Ohne Werbung fehlt das Geld",
    "Gefahr für die Gesundheit",
    "Versteckte Werbung sichtbar machen"
   ]
  },
  "L5": {
   "h": "Allgemeine Geschäftsbedingungen",
   "i": "Sie möchten in einem Onlineshop bestellen und lesen die Geschäftsbedingungen.",
   "H": [
    "Rückgabe der Ware",
    "Lieferung",
    "Zahlung",
    "Garantie und Reparatur",
    "Datenschutz",
    "Vertragsabschluss",
    "Gutscheine",
    "Kundenkonto"
   ],
   "P": [
    "Sie können bestellte Artikel innerhalb von 30 Tagen ohne Angabe von Gründen an uns zurücksenden. Voraussetzung ist, dass sie unbenutzt und vollständig sind. Die Kosten der Rücksendung trägt der Kunde. Der Kaufpreis wird erstattet, sobald das Paket bei uns eingetroffen ist.",
    "Die Bestellung wird in der Regel nach zwei Werktagen verschickt. Sind einzelne Artikel vorübergehend nicht verfügbar, werden diese ohne weitere Versandkosten nachgesandt. Wird niemand angetroffen, hinterlegt der Bote das Paket in der nächsten Filiale.",
    "Der Rechnungsbetrag ist sofort nach Eingang der Bestellung fällig. Er kann per Kreditkarte oder Überweisung beglichen werden. Bei Neukunden behalten wir uns vor, bestimmte Möglichkeiten auszuschließen. Bei Verzug werden Mahngebühren erhoben."
   ]
  },
  "H1": [
   {
    "D": [
     [
      "R",
      "Guten Tag, ich habe diese Kaffeemaschine vor drei Wochen bei Ihnen gekauft, und jetzt wird der Kaffee nicht mehr heiß."
     ],
     [
      "T",
      "Das tut mir leid. Haben Sie den Kassenzettel dabei?"
     ],
     [
      "R",
      "Ja, hier bitte. Ich hätte gern mein Geld zurück."
     ],
     [
      "T",
      "Das geht leider nicht sofort. Wir müssen das Gerät zuerst an den Hersteller schicken. Aber ich kann Ihnen für diese Zeit eine andere Maschine leihen."
     ],
     [
      "R",
      "Na gut, dann machen wir es so."
     ]
    ],
    "rf": [
     "Die Kundin bekommt ihr Geld sofort zurück.",
     0
    ],
    "q": [
     "Was bietet der Verkäufer an?",
     [
      "Ein Gerät zum Ausleihen",
      "Eine neue Kaffeemaschine",
      "Eine Reparatur im Geschäft"
     ]
    ]
   },
   {
    "D": [
     [
      "K",
      "Ich war gestern in diesem neuen Laden, in dem man alles ohne Verpackung kaufen kann. Kennst du den?"
     ],
     [
      "A",
      "Nur vom Vorbeigehen. Ist der nicht furchtbar teuer?"
     ],
     [
      "K",
      "Reis und Nudeln kosten kaum mehr als im Supermarkt. Nur beim Käse war ich überrascht, wie teuer er ist. Dafür habe ich genau so viel genommen, wie ich brauche."
     ],
     [
      "A",
      "Und wie transportierst du alles?"
     ],
     [
      "K",
      "Man bringt eigene Gläser mit. Am Samstag gehe ich wieder hin. Komm doch mit!"
     ]
    ],
    "rf": [
     "In dem Laden sind alle Produkte viel teurer als im Supermarkt.",
     0
    ],
    "q": [
     "Was braucht man, wenn man dort einkauft?",
     [
      "Eigene Behälter",
      "Eine Kundenkarte",
      "Eine Einkaufsliste"
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Achtung, eine wichtige Information für Verbraucher. Die Firma Sonnental ruft ihren Apfelsaft in der Literflasche zurück. In einzelnen Flaschen wurden kleine Glasstücke gefunden. Betroffen sind nur Flaschen, die bis Ende März haltbar sind. Trinken Sie den Saft auf keinen Fall. Sie können die Flaschen in jedem Supermarkt abgeben und erhalten den Kaufpreis auch ohne Kassenzettel zurück. Andere Säfte der Firma sind nicht betroffen."
     ]
    ],
    "rf": [
     "Man bekommt das Geld nur mit Kassenzettel zurück.",
     0
    ],
    "q": [
     "Was ist das Problem mit dem Saft?",
     [
      "Es kann Glas darin sein.",
      "Er ist schon zu alt.",
      "Die Flaschen sind undicht."
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Sag mal, Sabine, wirfst du den Stuhl etwa weg?"
     ],
     [
      "E",
      "Ja, ein Bein ist locker, und ich habe schon einen neuen bestellt."
     ],
     [
      "T",
      "Das ist doch in zehn Minuten repariert! Gib ihn mir, meine Tochter zieht nächste Woche in ihre erste Wohnung und hat noch kaum Möbel."
     ],
     [
      "E",
      "Wirklich? Dann nimm ihn gern mit. Im Keller steht auch noch eine Lampe, die ich nicht mehr brauche."
     ],
     [
      "T",
      "Perfekt, die schaue ich mir gleich an."
     ]
    ],
    "rf": [
     "Der Mann möchte den Stuhl weitergeben.",
     1
    ],
    "q": [
     "Warum braucht die Tochter Möbel?",
     [
      "Sie zieht von zu Hause aus.",
      "Ihre alten Möbel sind kaputt.",
      "Sie eröffnet ein eigenes Büro."
     ]
    ]
   },
   {
    "D": [
     [
      "A",
      "Guten Tag, Frau Berger, hier ist der Kundendienst von Möbel Hansen. Es geht um Ihren neuen Schrank. Leider wurde bei der Produktion eine Tür beschädigt, deshalb verzögert sich die Lieferung um zwei Wochen. Wenn Sie nicht so lange warten möchten, könnten wir Ihnen das Modell aus unserer Ausstellung bringen, und zwar zwanzig Prozent günstiger. Es ist allerdings weiß und nicht grau. Bitte geben Sie uns per E-Mail Bescheid, wie Sie sich entscheiden."
     ]
    ],
    "rf": [
     "Der bestellte Schrank kommt später als geplant.",
     1
    ],
    "q": [
     "Was ist anders bei dem Schrank aus der Ausstellung?",
     [
      "Er hat eine andere Farbe.",
      "Er hat eine Tür weniger.",
      "Er hat eine andere Größe."
     ]
    ]
   }
  ],
  "H2": {
   "i": "Sie hören im Radio ein Interview mit einer Frau, die einen Tauschladen gegründet hat.",
   "D": [
    [
     "T",
     "Herzlich willkommen beim „Thema am Mittag“. In Bremen gibt es ein Geschäft, in dem man ohne Geld einkaufen kann. Gegründet hat es Annette Wiegand. Frau Wiegand, wie funktioniert das?"
    ],
    [
     "R",
     "Hallo! Wer etwas bringt, bekommt dafür Punkte, und mit diesen Punkten kann er sich etwas anderes aussuchen. Eine Jacke hat zum Beispiel fünf Punkte, ein Buch hat einen. Wichtig ist, dass die Sachen sauber sind und funktionieren."
    ],
    [
     "T",
     "Wie sind Sie auf die Idee gekommen?"
    ],
    [
     "R",
     "Nach dem Tod meiner Tante musste ich ihr Haus ausräumen. Auf dem Dachboden standen Kisten mit Geschirr, noch originalverpackt. Sie hatte es für besondere Gelegenheiten aufgehoben, und die kamen nie. Da habe ich gedacht: Diese Dinge müssen zu Menschen, die sie benutzen."
    ],
    [
     "T",
     "Wer kommt zu Ihnen?"
    ],
    [
     "R",
     "Am Anfang dachte ich, dass vor allem Menschen mit wenig Geld kommen. Das stimmt nur zum Teil. Viele könnten sich alles neu kaufen, wollen es aber nicht. Und erstaunlich viele junge Eltern sind dabei, denn Kinder wachsen ja schnell aus allem heraus."
    ],
    [
     "T",
     "Gibt es Dinge, die Sie nicht annehmen?"
    ],
    [
     "R",
     "Ja, große Möbel, weil uns der Platz fehlt. Und leider auch Lexika. Die will wirklich niemand mehr haben. Am schnellsten sind Fahrräder weg, die stehen oft nicht einmal eine Stunde bei uns."
    ],
    [
     "T",
     "Wie bezahlen Sie die Miete, wenn bei Ihnen kein Geld fließt?"
    ],
    [
     "R",
     "Das ist unser schwierigster Punkt. Die Stadt hat uns im ersten Jahr unterstützt, danach nicht mehr. Seit letztem Herbst haben wir im hinteren Raum ein kleines Café. Dort bezahlt man ganz normal, und davon können wir die Miete finanzieren."
    ],
    [
     "T",
     "Sind alle Kunden ehrlich?"
    ],
    [
     "R",
     "Fast alle. Einmal hat jemand etwas bei uns geholt und danach im Internet verkauft. Das hat mich geärgert. Aber deshalb kontrolliere ich nicht jeden. Ohne Vertrauen würde so ein Laden keinen Sinn ergeben."
    ],
    [
     "T",
     "Und was wünschen Sie sich für die Zukunft?"
    ],
    [
     "R",
     "Dass ich nicht mehr alles allein organisieren muss. Wir haben zwar zwölf freiwillige Helfer, aber ich suche jemanden, der die Leitung mit mir teilt."
    ],
    [
     "T",
     "Vielleicht hört ja gerade jemand zu. Danke für Ihren Besuch, Frau Wiegand!"
    ]
   ],
   "Q": [
    [
     "Wie kauft man im Laden von Frau Wiegand ein?",
     [
      "Man sammelt Punkte mit gebrauchten Dingen.",
      "Man bezahlt für jede Sache einen festen Preis.",
      "Man arbeitet einige Stunden im Laden mit."
     ]
    ],
    [
     "Wie kam sie auf die Idee?",
     [
      "Sie fand unbenutzte Sachen im Haus einer Verwandten.",
      "Sie hatte zu wenig Geld für neues Geschirr.",
      "Sie hatte selbst zu viele Dinge gekauft."
     ]
    ],
    [
     "Was sagt sie über ihre Kunden?",
     [
      "Viele hätten genug Geld für neue Dinge.",
      "Die meisten haben sehr wenig Geld.",
      "Junge Leute kommen nur selten."
     ]
    ],
    [
     "Was ist im Laden besonders beliebt?",
     [
      "Räder",
      "Bücher",
      "Möbel"
     ]
    ],
    [
     "Womit wird die Miete heute bezahlt?",
     [
      "Mit den Einnahmen aus dem Café",
      "Mit der Unterstützung der Stadt",
      "Mit dem Verkauf im Internet"
     ]
    ],
    [
     "Was wünscht sich Frau Wiegand?",
     [
      "Eine zweite Person für die Leitung",
      "Einen größeren Raum für den Laden",
      "Eine bessere Kontrolle der Kunden"
     ]
    ]
   ]
  },
  "H3": {
   "i": "Sie hören im Radio ein Gespräch zum Thema „Sollten Geschäfte auch am Sonntag öffnen?“.",
   "s": [
    "Moderator",
    "Frau Pohl, Ladenbesitzerin",
    "Herr Seidel, Gewerkschafter"
   ],
   "D": [
    [
     "T",
     "In Deutschland bleiben die meisten Geschäfte sonntags geschlossen. Soll das so bleiben? Das diskutiere ich mit Frau Pohl, die ein Schuhgeschäft besitzt, und mit Herrn Seidel von der Gewerkschaft. Frau Pohl, was meinen Sie?"
    ],
    [
     "E",
     "Ich würde gern selbst entscheiden, wann ich öffne. Im Internet kann man rund um die Uhr Schuhe bestellen, und ich muss zusehen, wie meine Kunden abwandern. Das ist kein fairer Wettbewerb."
    ],
    [
     "A",
     "Ich verstehe Ihre Sorge. Aber denken Sie an die Verkäuferinnen. Viele arbeiten schon jeden Samstag. Der Sonntag ist oft der einzige Tag, an dem die ganze Familie zusammen ist."
    ],
    [
     "E",
     "Bei mir würde niemand gezwungen. Zwei meiner Mitarbeiterinnen sind Studentinnen, die würden gern sonntags arbeiten, weil sie unter der Woche Vorlesungen haben."
    ],
    [
     "T",
     "Ich gebe zu, dass ich mich als Kunde manchmal ärgere, wenn am Sonntag die Milch fehlt und alles zu ist."
    ],
    [
     "A",
     "Dann müssen Sie besser planen! Im Ernst: Die Menschen haben nicht mehr Geld, nur weil länger geöffnet ist. Sie verteilen ihre Einkäufe bloß auf sieben Tage. Der Umsatz steigt also nicht."
    ],
    [
     "E",
     "Das sehe ich anders. An den vier Sonntagen, an denen wir im Jahr öffnen dürfen, verdiene ich mehr als an einem normalen Samstag."
    ],
    [
     "A",
     "Eben weil es selten ist! Wäre jeder Sonntag offen, gäbe es diesen Effekt nicht mehr."
    ],
    [
     "T",
     "Es geht aber auch um die Stimmung in der Stadt. Sonntags wirken manche Innenstädte wie ausgestorben."
    ],
    [
     "A",
     "Dafür braucht man keine Kaufhäuser. Man könnte Konzerte veranstalten oder Museen gratis öffnen. Eine Stadt ist mehr als ein Einkaufszentrum."
    ],
    [
     "E",
     "Da stimme ich Ihnen sogar zu. Aber warum nicht beides? Nach dem Museum könnten die Leute bei mir vorbeischauen."
    ],
    [
     "T",
     "Vielleicht wäre das ein Kompromiss. Ich danke Ihnen für die lebhafte Diskussion!"
    ]
   ],
   "Q": [
    [
     "Der Onlinehandel hat einen ungerechten Vorteil.",
     1
    ],
    [
     "Der freie Sonntag ist für Familien wichtig.",
     2
    ],
    [
     "Manche Angestellte hätten Interesse an Sonntagsarbeit.",
     1
    ],
    [
     "Es ist lästig, sonntags nichts einkaufen zu können.",
     0
    ],
    [
     "Durch längere Öffnungszeiten wird insgesamt nicht mehr gekauft.",
     2
    ],
    [
     "Kulturelle Angebote könnten die Innenstadt beleben.",
     2
    ]
   ]
  },
  "H4": {
   "i": "Sie hören einen Vortrag zum Thema „Was passiert mit unserer alten Kleidung?“.",
   "D": [
    [
     "K",
     "Liebe Gäste, schön, dass Sie heute in unser Umweltzentrum gekommen sind. Ich heiße Dorothea Lang und habe zwanzig Jahre lang als Einkäuferin für ein großes Modehaus gearbeitet. Vor sechs Jahren habe ich die Seite gewechselt. Heute erzähle ich Ihnen, was mit unserer Kleidung geschieht, wenn wir sie nicht mehr tragen wollen."
    ],
    [
     "K",
     "Beginnen wir in Ihrem Schrank. Wenn ich Menschen frage, wie viele Kleidungsstücke sie besitzen, nennen sie meistens die Hälfte der richtigen Zahl. Und vieles davon wurde höchstens zweimal getragen. Zählen Sie heute Abend einmal nach!"
    ],
    [
     "K",
     "Irgendwann kommt die Hose in den Container an der Straßenecke. Viele denken, dass sie dann direkt an arme Menschen in der eigenen Stadt verschenkt wird. Das ist nur selten der Fall. Das meiste wird verkauft, sortiert und ins Ausland transportiert."
    ],
    [
     "K",
     "In den Sortierbetrieben entscheiden Mitarbeiter in wenigen Sekunden: Ist das Stück noch gut, oder wird daraus ein Putzlappen? Diese Arbeit kann bis heute keine Maschine wirklich ersetzen, denn man muss den Stoff fühlen."
    ],
    [
     "K",
     "Warum macht man aus alten Pullovern nicht einfach neue? Das Problem sind die gemischten Stoffe. Wenn Baumwolle und Kunststoff miteinander verbunden sind, lassen sie sich kaum noch trennen. Ein Pullover aus reiner Wolle ist dagegen viel leichter wiederzuverwerten. Schauen Sie deshalb beim Kauf auf das kleine Etikett."
    ],
    [
     "K",
     "Was können Sie noch tun? Am besten ist es, Kleidung länger zu tragen. Lernen Sie, einen Knopf anzunähen. Das klingt altmodisch, aber in meinen Kursen sitzen inzwischen mehr Zwanzigjährige als Rentner, und auch immer mehr Männer."
    ],
    [
     "K",
     "Kritisch sehe ich dagegen die Rabatte, die manche Geschäfte geben, wenn man alte Kleidung zurückbringt. Das klingt umweltfreundlich. In Wirklichkeit sollen Sie damit nur dazu gebracht werden, sofort wieder etwas Neues zu kaufen."
    ],
    [
     "K",
     "Zum Abschluss lade ich Sie herzlich ein: Am ersten Sonntag im Monat findet hier unsere Tauschparty statt. Bringen Sie höchstens zehn Teile mit, und nehmen Sie mit, was Ihnen gefällt. Der Eintritt ist frei, wir bitten nur um einen Kuchen für das Büfett. Vielen Dank für Ihr Interesse!"
    ]
   ],
   "Q": [
    [
     "Was hat Frau Lang früher gemacht?",
     [
      "Sie hat für ein Modeunternehmen gearbeitet.",
      "Sie hat ein Umweltzentrum gegründet.",
      "Sie hat selbst Kleidung entworfen."
     ]
    ],
    [
     "Was passiert, wenn sie nach der Zahl der Kleidungsstücke fragt?",
     [
      "Die Leute schätzen viel zu niedrig.",
      "Die Leute wollen nicht antworten.",
      "Die Leute zählen sofort alles nach."
     ]
    ],
    [
     "Was geschieht mit den meisten Sachen aus dem Container?",
     [
      "Sie werden in andere Länder gebracht.",
      "Sie werden in der Stadt verschenkt.",
      "Sie werden sofort verbrannt."
     ]
    ],
    [
     "Was sagt sie über die Arbeit in den Sortierbetrieben?",
     [
      "Man braucht dafür noch immer Menschen.",
      "Man braucht dafür moderne Maschinen.",
      "Man braucht dafür eine lange Ausbildung."
     ]
    ],
    [
     "Welche Kleidung lässt sich gut wiederverwerten?",
     [
      "Kleidung aus nur einem Material",
      "Kleidung aus gemischten Stoffen",
      "Kleidung mit einem kleinen Etikett"
     ]
    ],
    [
     "Wer besucht ihre Nähkurse?",
     [
      "Vor allem junge Leute",
      "Vor allem ältere Leute",
      "Nur Männer"
     ]
    ],
    [
     "Wie bewertet sie die Rabatte für alte Kleidung?",
     [
      "Sie dienen vor allem dem Verkauf.",
      "Sie schützen die Umwelt wirklich.",
      "Sie sind viel zu niedrig."
     ]
    ],
    [
     "Was soll man zur Tauschparty mitbringen?",
     [
      "Etwas zu essen",
      "Etwas Kleingeld",
      "Mindestens zehn Teile"
     ]
    ]
   ]
  },
  "S1": {
   "t": "Reparieren statt wegwerfen",
   "i": "Sie schreiben einen Forumsbeitrag zum Thema „Wegwerfgesellschaft“.",
   "p": [
    "Äußern Sie Ihre Meinung dazu, dass viele Dinge schnell weggeworfen werden.",
    "Nennen Sie Gründe für dieses Verhalten.",
    "Nennen Sie andere Möglichkeiten, mit alten oder kaputten Dingen umzugehen.",
    "Nennen Sie Vorteile dieser Möglichkeiten."
   ],
   "m": "In unserer Gesellschaft werden Dinge oft weggeworfen, obwohl man sie noch benutzen könnte. Ich finde diese Entwicklung sehr bedenklich, denn sie schadet der Umwelt und kostet viel Geld.\n\nEin Grund dafür ist, dass neue Geräte häufig billiger sind als eine Reparatur. Außerdem lassen sich viele Produkte gar nicht mehr öffnen, sodass nicht einmal ein Fachmann sie reparieren kann. Auch die Werbung spielt eine Rolle, weil sie uns ständig neue Wünsche einredet.\n\nEs gibt jedoch gute Alternativen. Kaputte Sachen können in einem Reparaturcafé mit Hilfe von Freiwilligen in Ordnung gebracht werden. Was man nicht mehr braucht, kann man verschenken, verkaufen oder tauschen.\n\nDie Vorteile liegen auf der Hand: Es entsteht weniger Müll, wertvolle Rohstoffe werden gespart, und andere Menschen freuen sich über die Dinge. Nebenbei lernt man etwas Neues.\n\nMeines Erachtens sollten auch die Hersteller verpflichtet werden, Ersatzteile anzubieten. Sonst wird der Müllberg immer weiter wachsen, und unsere Kinder müssen später die Folgen tragen."
  },
  "S2": {
   "i": "Sie arbeiten in einem Kaufhaus. Am Samstag sollen Sie bei einem großen Sonderverkauf arbeiten, aber an diesem Tag heiratet Ihre Schwester. Schreiben Sie eine Nachricht an Ihre Vorgesetzte, Frau Maurer.",
   "p": [
    "Zeigen Sie Verständnis dafür, dass am Samstag viele Verkäufer gebraucht werden.",
    "Beschreiben Sie Ihre Situation.",
    "Machen Sie einen Vorschlag, wie das Problem gelöst werden kann.",
    "Bitten Sie um eine Antwort."
   ],
   "m": "Sehr geehrte Frau Maurer,\n\nich habe gesehen, dass ich für den Sonderverkauf am Samstag eingeteilt bin. Mir ist klar, dass an diesem Tag besonders viele Kunden kommen und deshalb jede Verkäuferin gebraucht wird.\n\nLeider heiratet meine Schwester genau an diesem Samstag. Die Feier findet in einer anderen Stadt statt, sodass ich auch nicht früher oder später kommen kann. Es tut mir leid, dass ich Ihnen das erst jetzt mitteile.\n\nIch habe bereits nach einer Lösung gesucht: Meine Kollegin Frau Demir wäre bereit, meinen Dienst zu übernehmen. Dafür würde ich am folgenden Samstag für sie arbeiten. Außerdem könnte ich am Freitagabend länger bleiben und die Ware vorbereiten.\n\nWären Sie damit einverstanden? Ich würde mich über eine kurze Antwort sehr freuen.\n\nMit freundlichen Grüßen\n[Ihr Name]"
  },
  "P1": [
   [
    "Einkaufen heute",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Supermarkt, Wochenmarkt, Internet).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ],
   [
    "Weniger Müll im Alltag",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Mehrweg, Reparieren, Tauschen).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ]
  ],
  "P2": {
   "q": "Sollte Plastikverpackung im Supermarkt verboten werden?",
   "p": [
    "Umwelt",
    "Haltbarkeit der Lebensmittel",
    "Preise für die Kunden",
    "Situation in Ihrem Heimatland"
   ]
  }
 },
 {
  "n": 4,
  "t": "Städte und Gebäude",
  "G": [
   [
    "Das neue Rathaus ist viel ___ als das alte.",
    [
     "höher",
     "hoher",
     "höchsten",
     "mehr hoch"
    ],
    "hoch – höher – am höchsten"
   ],
   [
    "Von allen Stadtteilen gefällt mir die Altstadt ___.",
    [
     "am besten",
     "am guten",
     "besser",
     "die beste"
    ],
    "gut – besser – am besten; beim Verb steht am + Superlativ."
   ],
   [
    "Der Fernsehturm gehört zu den ___ Bauwerken des Landes.",
    [
     "höchsten",
     "hohe",
     "am höchsten",
     "höchste"
    ],
    "Superlativ vor dem Nomen, Dativ Plural: den höchsten"
   ],
   [
    "Die Wohnung ist nicht so hell, ___ ich gehofft hatte.",
    [
     "wie",
     "als",
     "dass",
     "ob"
    ],
    "nicht so + Adjektiv + wie"
   ],
   [
    "Die Renovierung hat länger gedauert, ___ wir erwartet hatten.",
    [
     "als",
     "wie",
     "dass",
     "da"
    ],
    "Komparativ + als"
   ],
   [
    "Je weiter man aus dem Zentrum hinausfährt, ___.",
    [
     "desto billiger werden die Wohnungen",
     "desto die Wohnungen werden billiger",
     "desto werden die Wohnungen billiger",
     "die Wohnungen werden desto billiger"
    ],
    "je + Komparativ + Nebensatz, desto + Komparativ + Verb"
   ],
   [
    "Das ist das Hochhaus, von ___ ich dir erzählt habe.",
    [
     "dem",
     "das",
     "dessen",
     "der"
    ],
    "erzählen von + Dativ; das Hochhaus: von dem"
   ],
   [
    "Die Nachbarn, mit ___ wir uns gut verstehen, ziehen leider aus.",
    [
     "denen",
     "den",
     "deren",
     "die"
    ],
    "Relativpronomen im Dativ Plural: denen"
   ],
   [
    "Die Architektin, ___ Entwurf den Wettbewerb gewann, kommt aus Graz.",
    [
     "deren",
     "dessen",
     "der",
     "die"
    ],
    "Relativpronomen im Genitiv, feminin: deren"
   ],
   [
    "Der Stadtteil, ___ wir gewohnt haben, wurde komplett umgebaut.",
    [
     "in dem",
     "in den",
     "wohin",
     "woher"
    ],
    "wohnen in + Dativ (Wo?): in dem"
   ],
   [
    "Alles, ___ der Vermieter versprochen hat, steht im Vertrag.",
    [
     "was",
     "das",
     "welches",
     "wo"
    ],
    "Nach alles, nichts, etwas steht das Relativpronomen was."
   ],
   [
    "In Berlin gibt es viele Altbauten, ___ in meiner Heimatstadt fast nur moderne Häuser stehen.",
    [
     "während",
     "dagegen",
     "im Gegensatz zu",
     "trotzdem"
    ],
    "während leitet einen Nebensatz mit einem Gegensatz ein."
   ],
   [
    "Im Erdgeschoss ist es dunkel. Die oberen Etagen sind ___ sehr hell.",
    [
     "dagegen",
     "während",
     "wohingegen",
     "gegenüber"
    ],
    "dagegen steht im Hauptsatz und zeigt einen Gegensatz."
   ],
   [
    "Wir haben uns für eine Wohnung mit ___ Blick auf den Fluss entschieden.",
    [
     "schönem",
     "schönen",
     "schöner",
     "schönes"
    ],
    "Adjektiv ohne Artikel, Dativ maskulin (der Blick): -em"
   ],
   [
    "Trotz ___ Lage ist die Miete nicht besonders hoch.",
    [
     "zentraler",
     "zentralen",
     "zentrale",
     "zentralem"
    ],
    "Adjektiv ohne Artikel, Genitiv feminin (die Lage): -er"
   ]
  ],
  "L1": {
   "i": "Sie lesen in einem Forum, wie Menschen wohnen.",
   "P": [
    [
     "Milan",
     "Seit einem halben Jahr lebe ich in einer Wohngemeinschaft mit drei Rentnern. Für mein Zimmer bezahle ich fast nichts, dafür helfe ich im Garten und beim Einkaufen. Meine Freunde haben mich zuerst ausgelacht. Inzwischen kommen sie gern vorbei, weil Herr Krause wunderbar kocht. Nur laute Musik ist nach zwanzig Uhr nicht erlaubt. Daran musste ich mich erst gewöhnen, aber für mein Studium ist die Ruhe eigentlich gut."
    ],
    [
     "Nadja",
     "Wir haben fünf Jahre lang nach einem Haus im Grünen gesucht und es endlich gefunden. Die Kinder waren begeistert, doch ich habe den Schritt schon bereut. Mein Weg zur Arbeit dauert jetzt neunzig Minuten statt fünfzehn. Der letzte Bus fährt um neunzehn Uhr, sodass ich abends ständig jemanden abholen muss. Mein Mann arbeitet zu Hause und versteht nicht, warum ich zurück in die Stadt möchte."
    ],
    [
     "Oskar",
     "Meine Wohnung liegt im vierzehnten Stock. Viele rümpfen die Nase, wenn sie Hochhaus hören, und denken an Lärm und Schmutz. Dabei kennt man sich bei uns, und jeden Sommer feiern wir gemeinsam auf der Wiese. Der Blick über die Stadt ist großartig. Ärgerlich ist nur der Aufzug, der mindestens einmal im Monat ausfällt. Ausziehen würde ich deswegen aber nie, ich wohne hier seit meiner Kindheit."
    ],
    [
     "Petra",
     "Ich habe mir ein Haus auf Rädern gebaut, zweiundzwanzig Quadratmeter groß. Nach meiner Scheidung wollte ich mit weniger auskommen. Das Bauen habe ich mir mit Videos selbst beigebracht, nur für die Elektrik kam ein Fachmann. Am schwierigsten war nicht das Bauen, sondern einen Platz zu finden, auf dem ich legal stehen darf. Die Behörden wussten einfach nicht, wie sie mit mir umgehen sollten."
    ]
   ],
   "Q": [
    [
     "Wer ist mit dem neuen Wohnort unzufrieden?",
     1
    ],
    [
     "Wer arbeitet für einen Teil der Miete?",
     0
    ],
    [
     "Wer hatte Schwierigkeiten mit Ämtern?",
     3
    ],
    [
     "Wer lebt schon sehr lange am selben Ort?",
     2
    ],
    [
     "Wer muss am Abend Rücksicht auf Mitbewohner nehmen?",
     0
    ],
    [
     "Wer hat sich handwerkliche Fähigkeiten selbst angeeignet?",
     3
    ],
    [
     "Wer ärgert sich über Vorurteile gegenüber der eigenen Wohnform?",
     2
    ],
    [
     "Wer verliert viel Zeit durch den Arbeitsweg?",
     1
    ],
    [
     "Wer hat das Leben nach einer Trennung verändert?",
     3
    ]
   ]
  },
  "L2": {
   "h": "Ein Garten auf dem Dach",
   "x": [
    "Wer im Sommer durch die Innenstadt von Essen geht, spürt die Hitze zwischen den Häusern. {1} Dort oben, auf dem Dach eines ehemaligen Parkhauses, summen Bienen, und es riecht nach Tomaten.",
    "Den Garten hat eine Gruppe von Nachbarn angelegt. {2} Erst als ein Gutachter bestätigt hatte, dass das Dach das Gewicht der Erde trägt, durften sie beginnen. {3} Einen Aufzug gab es nämlich nicht.",
    "Heute arbeiten hier rund sechzig Menschen. {4} Bezahlt wird mit Zeit: Wer eine Fläche nutzt, hilft zwei Stunden im Monat bei gemeinsamen Aufgaben. {5} Eine Rentnerin aus Portugal zeigt zum Beispiel den Studenten, wie man Bohnen richtig pflanzt.",
    "Auch die Stadt ist inzwischen überzeugt. Messungen haben ergeben, dass die Wohnungen unter dem Dach im Sommer deutlich kühler bleiben. {6} Drei Schulen und ein Krankenhaus haben bereits Interesse angemeldet."
   ],
   "S": [
    "Fünf Stockwerke höher ist es dagegen angenehm.",
    "Zwei Jahre lang mussten sie auf die Genehmigung warten.",
    "Tausende Eimer wurden anschließend zu Fuß nach oben getragen.",
    "Jeder von ihnen hat ein eigenes kleines Beet.",
    "Dabei lernen sich Leute kennen, die sonst kaum miteinander sprechen würden.",
    "Deshalb sollen in den nächsten Jahren weitere Dächer bepflanzt werden.",
    "Aus diesem Grund sind dort keine Besucher erlaubt.",
    "Das Parkhaus wird jeden Morgen um sechs Uhr geöffnet."
   ]
  },
  "L3": {
   "h": "Das Kaufhaus, in dem man jetzt lernt",
   "x": [
    "Dreißig Jahre lang kauften die Bewohner von Hollerstadt im Kaufhaus am Markt ihre Hemden, Töpfe und Weihnachtsgeschenke. Dann schloss es, und der graue Bau mit den verklebten Fenstern wurde zum Symbol für die sterbende Innenstadt. Heute stehen dort, wo früher Parfüm verkauft wurde, Bücherregale. Seit September befindet sich in dem Gebäude die Gesamtschule.",
    "Dass es so weit kam, ist der Architektin Yvonne Tesch zu verdanken. Der Stadtrat hatte den Abriss bereits beschlossen, als sie in einer Bürgerversammlung aufstand und ihre Zeichnungen zeigte. „Ein Kaufhaus hat hohe Räume, breite Treppen und stabile Decken“, erklärte sie damals. „Genau das braucht eine Schule.“ Außerdem werde bei einem Umbau viel weniger Material verbraucht als bei einem Neubau.",
    "Billig war das Projekt nicht. Weil Kaufhäuser kaum Fenster haben, fehlte im Inneren das Tageslicht. Man schnitt deshalb eine große Öffnung in alle Decken und setzte ein Glasdach darauf. Allein das verschlang ein Fünftel des Geldes. Am Ende kostete der Umbau etwa so viel wie ein neues Haus, dafür war er anderthalb Jahre früher fertig.",
    "Die Schülerinnen und Schüler haben sich schnell eingelebt. Besonders die alten Rolltreppen gefallen ihnen, obwohl sie nicht mehr fahren: Auf den Stufen sitzen sie in den Pausen. Die Lehrerin Britta Heim ist ebenfalls zufrieden, hat aber einen Wunsch. Einen richtigen Schulhof gibt es nicht, und der Marktplatz vor der Tür ist mittwochs und samstags voller Stände.",
    "Den größten Gewinn hatte wohl die Nachbarschaft. Mit achthundert Jugendlichen kehrte das Leben zurück. Zwei Bäckereien und eine Buchhandlung haben neu eröffnet. Einige Anwohner klagen zwar über den Lärm, doch die Mehrheit freut sich. Aus anderen Städten reisen inzwischen Delegationen an. Tesch rät ihnen, nichts zu kopieren: Jedes Gebäude müsse man zuerst genau kennenlernen, bevor man entscheide, was daraus werden könne."
   ],
   "Q": [
    [
     "Was wollte die Stadt ursprünglich mit dem Kaufhaus machen?",
     [
      "Sie wollte es abreißen lassen.",
      "Sie wollte es wieder eröffnen.",
      "Sie wollte es günstig verkaufen."
     ]
    ],
    [
     "Warum hielt Yvonne Tesch das Gebäude für geeignet?",
     [
      "Es hat viel Platz und ist solide gebaut.",
      "Es liegt sehr nah an der alten Schule.",
      "Es hat große Fenster und viel Licht."
     ]
    ],
    [
     "Was sagt der Text über die Kosten?",
     [
      "Der Umbau war ungefähr so teuer wie ein Neubau.",
      "Der Umbau war viel billiger als ein Neubau.",
      "Der Umbau wurde wegen der Treppen sehr teuer."
     ]
    ],
    [
     "Was machen die Jugendlichen mit den Rolltreppen?",
     [
      "Sie nutzen sie als Sitzplätze.",
      "Sie fahren damit in ihre Klassen.",
      "Sie haben sie selbst repariert."
     ]
    ],
    [
     "Was fehlt der Lehrerin Britta Heim?",
     [
      "Ein eigener Platz im Freien",
      "Ein ruhiger Raum für Lehrer",
      "Ein größerer Unterrichtsraum"
     ]
    ],
    [
     "Was empfiehlt Yvonne Tesch anderen Städten?",
     [
      "Für jedes Haus eine eigene Lösung zu suchen",
      "Das Modell von Hollerstadt zu übernehmen",
      "Zuerst die Anwohner nach ihrer Meinung zu fragen"
     ]
    ]
   ]
  },
  "L4": {
   "i": "Eine Zeitschrift fragt: Sollten Autos aus der Innenstadt verbannt werden?",
   "T": [
    "Seit bei uns die Hauptstraße gesperrt ist, kann ich wieder bei offenem Fenster schlafen. Keine Motoren, kein Hupen. Ich wünsche allen Städten diese Stille.",
    "Mein Mann sitzt im Rollstuhl. Ohne Auto kommen wir weder zum Arzt noch ins Theater. Bei solchen Plänen vergisst man gern, dass nicht jeder zu Fuß gehen kann.",
    "Ich führe ein Möbelgeschäft im Zentrum. Niemand trägt einen Tisch in die Straßenbahn. Wenn die Kunden nicht mehr vor die Tür fahren können, muss ich schließen.",
    "Bevor man etwas verbietet, müssen Busse und Bahnen besser werden. Bei uns fährt nur zweimal pro Stunde ein Bus, und der ist überfüllt. Erst das Angebot, dann das Verbot!",
    "Wo heute Autos parken, könnten Kinder spielen und Bäume wachsen. In unserer Straße wurden Parkplätze durch Bänke ersetzt, und plötzlich reden die Nachbarn wieder miteinander.",
    "Man sollte es erst einmal an einem Sonntag im Monat versuchen. Dann sieht man, was funktioniert und was nicht. Danach kann man immer noch über den nächsten Schritt entscheiden.",
    "Elektroautos sind zurzeit noch viel zu teuer. Ich habe mich beim Händler beraten lassen und dann doch wieder einen gebrauchten Diesel gekauft.",
    "Radfahrer halten sich oft an keine Regeln. Neulich wäre ich fast mit einem zusammengestoßen, der bei Rot gefahren ist. Hier müsste die Polizei strenger kontrollieren."
   ],
   "H": [
    "Endlich Ruhe vor der Tür",
    "Nicht jeder kann verzichten",
    "Schlecht für den Handel",
    "Zuerst bessere Verbindungen",
    "Mehr Platz zum Leben",
    "Langsam testen statt sofort verbieten"
   ]
  },
  "L5": {
   "h": "Hausordnung Lindenstraße 14",
   "i": "Sie sind in eine neue Wohnung eingezogen und lesen die Hausordnung.",
   "H": [
    "Ruhezeiten",
    "Reinigung des Treppenhauses",
    "Haustiere",
    "Müllentsorgung",
    "Sicherheit und Brandschutz",
    "Benutzung des Aufzugs",
    "Heizen und Lüften",
    "Gäste und Untervermietung"
   ],
   "P": [
    "Musizieren und laute Tätigkeiten sind zwischen 13 und 15 Uhr sowie ab 22 Uhr zu unterlassen. An Sonn- und Feiertagen gilt dies ganztägig. Fernseher sind so einzustellen, dass andere Mietparteien nicht gestört werden. Feiern sind den Nachbarn rechtzeitig anzukündigen.",
    "Die Bewohner einer Etage sind abwechselnd dafür zuständig, Stufen und Fenster einmal wöchentlich zu säubern. Wer verreist, hat selbst für eine Vertretung zu sorgen. Außergewöhnliche Verschmutzungen sind von demjenigen zu beseitigen, der sie verursacht hat.",
    "Für kleine Tiere wie Vögel oder Fische ist keine Erlaubnis nötig. Hunde und Katzen dürfen nur nach schriftlicher Zustimmung des Vermieters gehalten werden. Auf dem Spielplatz sind sie nicht gestattet, im Hof müssen sie an der Leine geführt werden."
   ]
  },
  "H1": [
   {
    "D": [
     [
      "R",
      "Hallo, ich rufe wegen der Wohnung in der Gartenstraße an. Ist sie noch frei?"
     ],
     [
      "A",
      "Ja, aber es gibt schon einige Interessenten. Sie hat drei Zimmer, einen Balkon und kostet neunhundert Euro warm."
     ],
     [
      "R",
      "Das klingt gut. Darf man denn eine Katze halten?"
     ],
     [
      "A",
      "Das ist kein Problem, die Nachbarn haben auch eine. Allerdings liegt die Wohnung im vierten Stock, und es gibt keinen Aufzug."
     ],
     [
      "R",
      "Das macht mir nichts aus. Wann kann ich sie ansehen?"
     ],
     [
      "A",
      "Morgen um siebzehn Uhr."
     ]
    ],
    "rf": [
     "In dem Haus sind Haustiere erlaubt.",
     1
    ],
    "q": [
     "Was ist der Nachteil der Wohnung?",
     [
      "Man muss viele Treppen steigen.",
      "Sie hat leider keinen Balkon.",
      "Sie liegt an einer lauten Straße."
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Und, wie gefällt es dir in Dresden?"
     ],
     [
      "K",
      "Die Stadt ist wunderschön, vor allem abends am Fluss. Nur Leute kennenzulernen ist schwerer, als ich dachte. Im Büro sind alle nett, aber nach Feierabend geht jeder nach Hause."
     ],
     [
      "T",
      "Hast du es schon mit einem Verein versucht? Ich habe in Köln im Chor meine besten Freunde gefunden."
     ],
     [
      "K",
      "Singen kann ich leider gar nicht! Aber vielleicht gehe ich in eine Klettergruppe, das wollte ich schon immer."
     ]
    ],
    "rf": [
     "Die Frau hat in Dresden schnell Freunde gefunden.",
     0
    ],
    "q": [
     "Was will die Frau vielleicht machen?",
     [
      "Klettern gehen",
      "In einem Chor singen",
      "Nach Köln umziehen"
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Und hier die Verkehrsmeldungen für unsere Stadt. Wegen Bauarbeiten bleibt die Alte Brücke von Freitagabend bis Montag früh gesperrt. Autofahrer benutzen bitte die Nordbrücke. Dort ist mit langen Wartezeiten zu rechnen. Fußgänger und Radfahrer können die Alte Brücke weiterhin passieren. Die Straßenbahnlinie vier fährt nur bis zum Museum, von dort bringen Busse Sie auf die andere Seite des Flusses. Lassen Sie das Auto also am besten stehen."
     ]
    ],
    "rf": [
     "Mit dem Fahrrad kann man die Alte Brücke benutzen.",
     1
    ],
    "q": [
     "Was gilt für die Straßenbahnlinie vier?",
     [
      "Sie fährt nur einen Teil der Strecke.",
      "Sie fährt über die Nordbrücke.",
      "Sie fährt am Wochenende gar nicht."
     ]
    ]
   },
   {
    "D": [
     [
      "R",
      "Entschuldigung, Herr Nachbar, haben Sie einen Moment? Bei mir tropft Wasser von der Decke im Bad."
     ],
     [
      "T",
      "Oh nein! Das kommt bestimmt von meiner Waschmaschine. Ich schalte sie sofort aus."
     ],
     [
      "R",
      "Danke. Der Fleck ist zum Glück noch klein."
     ],
     [
      "T",
      "Ich melde den Schaden gleich meiner Versicherung. Und ich rufe einen Handwerker, der sich beide Wohnungen ansieht. Haben Sie morgen Vormittag Zeit?"
     ],
     [
      "R",
      "Ab zehn bin ich zu Hause."
     ]
    ],
    "rf": [
     "Der Schaden wurde durch den Regen verursacht.",
     0
    ],
    "q": [
     "Was macht der Nachbar?",
     [
      "Er kümmert sich um einen Handwerker.",
      "Er repariert die Decke selbst.",
      "Er kauft eine neue Waschmaschine."
     ]
    ]
   },
   {
    "D": [
     [
      "A",
      "Meine Damen und Herren, wir stehen jetzt vor dem alten Wasserturm. Er wurde 1902 gebaut und versorgte die ganze Stadt mit Wasser. Seit 1985 ist er außer Betrieb. Lange wusste niemand, was man damit anfangen sollte. Vor zehn Jahren hat ihn dann ein Künstlerpaar gekauft und acht Wohnungen darin eingerichtet. Von innen können wir ihn deshalb leider nicht besichtigen. Einen herrlichen Ausblick haben Sie aber gleich vom Turm der Kirche, zu der wir jetzt gehen."
     ]
    ],
    "rf": [
     "Die Gruppe besichtigt den Wasserturm von innen.",
     0
    ],
    "q": [
     "Wozu wird der Wasserturm heute genutzt?",
     [
      "Als Wohnhaus",
      "Als Museum",
      "Als Aussichtspunkt"
     ]
    ]
   }
  ],
  "H2": {
   "i": "Sie hören im Radio ein Interview mit einer Architektin.",
   "D": [
    [
     "A",
     "Guten Tag und herzlich willkommen zur „Stadtstunde“. Zu Gast ist die Architektin Judith Amann. Sie baut Häuser aus Holz, und zwar mitten in der Großstadt. Frau Amann, warum gerade Holz?"
    ],
    [
     "K",
     "Ein Grund ist natürlich die Umwelt. Holz wächst nach, und bei der Herstellung von Beton entstehen viele schädliche Gase. Aber für mich persönlich war etwas anderes entscheidend: Mein Großvater war Zimmermann. In seiner Werkstatt habe ich als Kind meine Ferien verbracht, und diesen Geruch habe ich nie vergessen."
    ],
    [
     "A",
     "Viele Menschen denken bei Holz sofort an Feuer. Ist das nicht gefährlich?"
    ],
    [
     "K",
     "Diese Frage höre ich in jedem Gespräch. Dicke Holzbalken brennen sehr langsam. Außen entsteht eine schwarze Schicht, die das Innere schützt. Stahl dagegen wird bei großer Hitze plötzlich weich. Die Feuerwehr weiß bei Holz also ziemlich genau, wie viel Zeit bleibt."
    ],
    [
     "A",
     "Sie haben gerade ein Haus mit sieben Stockwerken fertiggestellt. Was war die größte Herausforderung?"
    ],
    [
     "K",
     "Nicht die Technik, sondern die Genehmigung. Vierzehn Monate haben wir darauf gewartet, während das Bauen selbst nur sechs Monate gedauert hat. Die Wände wurden nämlich in einer Halle vorbereitet und auf der Baustelle bloß noch zusammengesetzt."
    ],
    [
     "A",
     "Wie haben die Nachbarn das erlebt?"
    ],
    [
     "K",
     "Sehr positiv! Auf einer normalen Baustelle leidet man monatelang unter Lärm und Staub. Bei uns war es so ruhig, dass eine ältere Dame gefragt hat, wann wir denn endlich anfangen. Da stand schon der dritte Stock."
    ],
    [
     "A",
     "Sind die Wohnungen teurer als andere?"
    ],
    [
     "K",
     "Beim Bau zahlt man ungefähr acht Prozent mehr. Dafür sind die Heizkosten niedriger. Nach etwa fünfzehn Jahren hat sich das ausgeglichen."
    ],
    [
     "A",
     "Wohnen Sie selbst in einem Holzhaus?"
    ],
    [
     "K",
     "Leider nein! Ich lebe in einem Altbau aus dem Jahr 1910, in dem alles knarrt und zieht. Mein Mann möchte dort nicht weg, weil er vom Balkon aus das Fußballstadion sieht."
    ],
    [
     "A",
     "Und welches Gebäude würden Sie gern einmal entwerfen?"
    ],
    [
     "K",
     "Kein Museum und keinen Turm. Ich träume von einem Kindergarten, in dem die Kinder die Wände selbst verändern können."
    ],
    [
     "A",
     "Das klingt wunderbar. Vielen Dank, Frau Amann."
    ]
   ],
   "Q": [
    [
     "Warum arbeitet Frau Amann vor allem mit Holz?",
     [
      "Sie verbindet damit Erinnerungen an ihre Kindheit.",
      "Sie hat früher als Zimmerin gearbeitet.",
      "Sie hält Holz für das billigste Material."
     ]
    ],
    [
     "Was sagt sie über Holz und Feuer?",
     [
      "Man kann das Verhalten von Holz gut vorhersagen.",
      "Holz wird bei großer Hitze plötzlich weich.",
      "Holz ist gefährlicher als Stahl."
     ]
    ],
    [
     "Was war beim letzten Projekt am schwierigsten?",
     [
      "Das lange Warten auf die Erlaubnis",
      "Die Arbeit in großer Höhe",
      "Der Transport der fertigen Wände"
     ]
    ],
    [
     "Wie war die Bauzeit für die Nachbarn?",
     [
      "Sie wurden kaum gestört.",
      "Sie beschwerten sich über Staub.",
      "Sie mussten zeitweise ausziehen."
     ]
    ],
    [
     "Was erfährt man über die Kosten?",
     [
      "Langfristig gleichen sich die Kosten aus.",
      "Der Bau ist billiger als mit Beton.",
      "Die Bewohner bezahlen mehr für die Heizung."
     ]
    ],
    [
     "Was möchte Frau Amann gern bauen?",
     [
      "Ein Gebäude für Kinder",
      "Ein Museum aus Holz",
      "Ein eigenes Holzhaus"
     ]
    ]
   ]
  },
  "H3": {
   "i": "Sie hören im Radio ein Gespräch zum Thema „Leben in der Stadt oder auf dem Land?“.",
   "s": [
    "Moderatorin",
    "Herr Brandt, Landarzt",
    "Frau Celik, Stadtplanerin"
   ],
   "D": [
    [
     "R",
     "Immer mehr junge Familien denken darüber nach, aufs Land zu ziehen. Eine gute Idee? Bei mir sind Herr Brandt, der in einem Dorf mit achthundert Einwohnern als Arzt arbeitet, und die Stadtplanerin Frau Celik. Herr Brandt, Sie sind vor zehn Jahren aus Berlin weggezogen. Warum?"
    ],
    [
     "T",
     "Ich wollte meine Patienten wirklich kennen. In der Klinik in Berlin habe ich manche Leute nur einmal gesehen. Hier weiß ich, wer Kummer hat und wer nicht genug isst."
    ],
    [
     "K",
     "Das kann ich gut nachvollziehen. Trotzdem mache ich mir Gedanken, wenn alle ins Grüne ziehen. Für jedes neue Haus verschwindet ein Stück Natur, und die Leute fahren dann wieder mit dem Auto in die Stadt."
    ],
    [
     "R",
     "Ich bin selbst auf einem Bauernhof groß geworden und konnte es mit achtzehn kaum erwarten, in die Stadt zu gehen. Heute fehlt mir manchmal der Sternenhimmel."
    ],
    [
     "T",
     "Romantisch ist es allerdings nicht immer. Wer hier einen Facharzt braucht, fährt fünfzig Kilometer. Für ältere Leute ohne Führerschein ist das ein echtes Problem."
    ],
    [
     "K",
     "Deshalb brauchen wir in den Dörfern neue Ideen. Ich begleite gerade ein Projekt, bei dem ein alter Gasthof zum Zentrum wird: unten ein Laden, oben Arbeitsplätze mit schnellem Internet."
    ],
    [
     "T",
     "So etwas würde ich mir bei uns auch wünschen. In unserem Dorf stehen elf Häuser leer. Man sollte zuerst diese renovieren, bevor man am Rand neue baut."
    ],
    [
     "K",
     "Allerdings kostet eine Renovierung oft mehr als ein Neubau. Dafür müsste es Geld vom Staat geben."
    ],
    [
     "R",
     "Und wie ist es mit den Kosten insgesamt? Lebt man auf dem Land billiger?"
    ],
    [
     "K",
     "Das glauben viele. Die Miete ist niedriger, aber oft braucht eine Familie zwei Autos. Wenn man das mitrechnet, bleibt vom Vorteil wenig übrig."
    ],
    [
     "T",
     "Dafür kommt jeden Herbst jemand mit einem Korb Äpfel vorbei. So etwas kann man nicht in Euro ausrechnen."
    ],
    [
     "R",
     "Ein schönes Schlusswort. Ich danke Ihnen beiden."
    ]
   ],
   "Q": [
    [
     "Auf dem Land hat man einen engeren Kontakt zu den Menschen.",
     1
    ],
    [
     "Der Umzug aufs Land kann der Umwelt schaden.",
     2
    ],
    [
     "Als junger Mensch wollte ich unbedingt in die Stadt.",
     0
    ],
    [
     "Die medizinische Versorgung auf dem Land ist nicht einfach.",
     1
    ],
    [
     "Leere Gebäude sollten vor Neubauten genutzt werden.",
     1
    ],
    [
     "Das Leben auf dem Land ist finanziell kaum günstiger.",
     2
    ]
   ]
  },
  "H4": {
   "i": "Sie hören einen Vortrag zum Thema „Was macht eine Stadt lebenswert?“.",
   "D": [
    [
     "T",
     "Meine Damen und Herren, ich begrüße Sie herzlich in unserem Stadtmuseum. Mein Name ist Ulrich Senn. Ich bin von Haus aus Geograf und habe in den letzten vier Jahren in siebzehn Städten gelebt, immer für einige Monate. Ich wollte herausfinden, wann Menschen sich in ihrer Stadt wohlfühlen."
    ],
    [
     "T",
     "Ich habe erwartet, dass die Menschen über Theater, Einkaufsstraßen oder berühmte Gebäude sprechen. Doch auf meine Frage, was ihnen an ihrer Stadt am wichtigsten sei, nannten die meisten etwas ganz Kleines: eine Bank unter einem Baum, den Bäcker, der ihren Namen kennt, den Platz, auf dem abends Leute sitzen."
    ],
    [
     "T",
     "Entscheidend ist also, was man zu Fuß erreicht. Fachleute sprechen von der Stadt der kurzen Wege. Schule, Arzt, Supermarkt und Park sollten nicht weiter als fünfzehn Minuten entfernt sein. In einer Stadt, die ich nicht nennen möchte, brauchte ich für einen Liter Milch eine halbe Stunde mit dem Auto."
    ],
    [
     "T",
     "Der zweite Punkt ist das Tempo. Wo Autos nur dreißig fahren dürfen, bleiben die Menschen öfter stehen und unterhalten sich. Ich habe das auf zwei fast gleichen Straßen gezählt. In der ruhigen Straße gab es dreimal so viele Gespräche."
    ],
    [
     "T",
     "Nun könnte man meinen, dass vor allem reiche Städte lebenswert sind. Das kann ich nicht bestätigen. Am wohlsten habe ich mich in einer ehemaligen Industriestadt gefühlt, die kaum Geld hat. Dort haben die Bewohner selbst Verantwortung übernommen und zum Beispiel ein Schwimmbad gerettet, das geschlossen werden sollte."
    ],
    [
     "T",
     "Vorsichtig bin ich bei sehr teuren Prachtbauten. Ein neues Opernhaus bringt Touristen, das ist richtig. Aber wenn in den Wohnvierteln gleichzeitig die Bibliotheken schließen, ist den Bewohnern nicht geholfen."
    ],
    [
     "T",
     "Mein Rat an die Politik lautet daher: Fragen Sie die Kinder! Sie sehen, wo ein Zebrastreifen fehlt und wo es dunkel und unheimlich ist. In einer der Städte gibt es ein Kinderparlament, dessen Vorschläge tatsächlich umgesetzt werden müssen."
    ],
    [
     "T",
     "Zum Schluss möchte ich Sie zu einem Spaziergang einladen. Wir treffen uns am Sonntag um elf Uhr vor dem Museum und schauen uns gemeinsam das Viertel an. Bringen Sie bitte einen Fotoapparat oder Ihr Handy mit, denn wir wollen schöne und hässliche Orte fotografieren. Aus den Bildern entsteht im Mai eine Ausstellung. Herzlichen Dank."
    ]
   ],
   "Q": [
    [
     "Wie hat Herr Senn seine Erfahrungen gesammelt?",
     [
      "Er hat in vielen Städten eine Zeit lang gewohnt.",
      "Er hat viele Städte kurz als Tourist besucht.",
      "Er hat viele Briefe von Bewohnern gelesen."
     ]
    ],
    [
     "Was ist den meisten Menschen in ihrer Stadt wichtig?",
     [
      "Kleine Dinge in ihrer Umgebung",
      "Bekannte Sehenswürdigkeiten",
      "Ein großes Angebot an Geschäften"
     ]
    ],
    [
     "Was bedeutet „Stadt der kurzen Wege“?",
     [
      "Alles Wichtige ist schnell zu Fuß erreichbar.",
      "Die Straßen im Zentrum sind sehr kurz.",
      "Man kommt mit dem Auto schnell ans Ziel."
     ]
    ],
    [
     "Was hat er auf den zwei Straßen beobachtet?",
     [
      "Bei langsamem Verkehr reden die Leute mehr.",
      "Bei schnellem Verkehr gibt es mehr Unfälle.",
      "Beide Straßen waren gleich beliebt."
     ]
    ],
    [
     "Was gefiel ihm in der ehemaligen Industriestadt?",
     [
      "Das Engagement der Einwohner",
      "Das neu gebaute Schwimmbad",
      "Das viele Geld für Kultur"
     ]
    ],
    [
     "Was denkt er über teure Prachtbauten?",
     [
      "Sie nützen den Bewohnern nicht immer.",
      "Sie locken kaum Touristen an.",
      "Sie sind für jede Stadt notwendig."
     ]
    ],
    [
     "Was empfiehlt er der Politik?",
     [
      "Kinder nach ihrer Meinung zu fragen",
      "Mehr Schulen im Zentrum zu bauen",
      "Die Beleuchtung überall zu erneuern"
     ]
    ],
    [
     "Was sollen die Teilnehmer am Sonntag machen?",
     [
      "Fotos vom Viertel aufnehmen",
      "Die neue Ausstellung ansehen",
      "Müll im Viertel einsammeln"
     ]
    ]
   ]
  },
  "S1": {
   "t": "Bezahlbares Wohnen",
   "i": "Sie schreiben einen Forumsbeitrag zum Thema „Hohe Mieten in den Großstädten“.",
   "p": [
    "Äußern Sie Ihre Meinung zu den hohen Mieten in vielen Großstädten.",
    "Nennen Sie Gründe, warum trotzdem so viele Menschen in der Großstadt leben möchten.",
    "Nennen Sie andere Möglichkeiten zu wohnen.",
    "Nennen Sie Vorteile dieser Wohnformen."
   ],
   "m": "In vielen Großstädten sind die Mieten in den letzten Jahren stark gestiegen. Meiner Ansicht nach ist das ungerecht, weil sich Familien und Studierende eine Wohnung im Zentrum kaum noch leisten können.\n\nTrotzdem wollen viele Menschen in der Großstadt leben. Dort gibt es mehr Arbeitsplätze als auf dem Land, die Verkehrsverbindungen sind besser, und das kulturelle Angebot ist größer. Besonders junge Leute, die studieren möchten, haben oft keine andere Wahl.\n\nEs gibt aber Alternativen. Man kann zum Beispiel in einer Wohngemeinschaft leben oder in eine kleinere Stadt ziehen, die in der Nähe liegt. Interessant finde ich auch Häuser, in denen Jung und Alt zusammen wohnen.\n\nDiese Wohnformen haben viele Vorteile: Je mehr Personen sich die Kosten teilen, desto günstiger wird es. Außerdem ist man nicht allein und kann sich gegenseitig helfen. In kleineren Städten ist es zudem ruhiger und grüner.\n\nAbschließend möchte ich betonen, dass auch der Staat mehr bezahlbare Wohnungen bauen sollte."
  },
  "S2": {
   "i": "In Ihrer Firma ziehen am Montag alle Abteilungen in ein neues Gebäude um, und alle sollen beim Packen helfen. Sie bekommen aber am selben Tag eine neue Küche in Ihre Wohnung geliefert. Schreiben Sie eine Nachricht an Ihren Vorgesetzten, Herrn Lorenz.",
   "p": [
    "Zeigen Sie Verständnis dafür, dass alle beim Umzug gebraucht werden.",
    "Beschreiben Sie Ihre Situation.",
    "Machen Sie einen Vorschlag, wie Sie trotzdem helfen können.",
    "Bitten Sie um eine Antwort."
   ],
   "m": "Sehr geehrter Herr Lorenz,\n\nam kommenden Montag zieht unsere Abteilung in das neue Gebäude um. Ich verstehe natürlich, dass an diesem Tag alle mithelfen sollen, damit wir schnell wieder arbeiten können.\n\nLeider wird genau am Montag meine neue Küche geliefert. Auf diesen Termin habe ich drei Monate gewartet, und die Firma kann mir erst im nächsten Monat einen anderen anbieten. Da ich allein wohne, muss ich selbst zu Hause sein.\n\nIch möchte meine Kollegen aber nicht im Stich lassen. Deshalb schlage ich vor, dass ich meine Unterlagen und die gemeinsamen Schränke bereits am Freitagabend packe. Außerdem könnte ich am Dienstag zwei Stunden früher kommen und beim Einrichten der Büros helfen.\n\nWären Sie damit einverstanden? Für eine kurze Antwort wäre ich Ihnen sehr dankbar.\n\nMit freundlichen Grüßen\n[Ihr Name]"
  },
  "P1": [
   [
    "Wohnformen",
    [
     "Beschreiben Sie mehrere Formen (zum Beispiel allein, in einer Wohngemeinschaft, mit mehreren Generationen).",
     "Beschreiben Sie eine Form genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ],
   [
    "Unterwegs in der Stadt",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Fahrrad, Bus und Bahn, Auto).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ]
  ],
  "P2": {
   "q": "Sollten alte Gebäude erhalten oder durch moderne ersetzt werden?",
   "p": [
    "Kosten",
    "Aussehen und Geschichte der Stadt",
    "Umwelt und Energie",
    "Bedarf an neuen Wohnungen"
   ]
  }
 },
 {
  "n": 5,
  "t": "Risiken und Nebenwirkungen",
  "G": [
   [
    "Herr Adler hustet stark und hat hohes Fieber. Er ___ krank sein.",
    [
     "muss",
     "darf",
     "möchte",
     "will"
    ],
    "müssen + Infinitiv: Der Sprecher ist sich fast sicher."
   ],
   [
    "Das ___ nicht Frau Kern gewesen sein, sie liegt doch im Krankenhaus.",
    [
     "kann",
     "will",
     "möchte",
     "musste"
    ],
    "nicht können: Der Sprecher hält etwas für unmöglich."
   ],
   [
    "Die Behandlung ___ ungefähr zwei Wochen dauern, genau weiß es die Ärztin noch nicht.",
    [
     "dürfte",
     "durfte",
     "dürfen",
     "darf"
    ],
    "dürfte (Konjunktiv II) drückt eine wahrscheinliche Vermutung aus."
   ],
   [
    "„Wo ist Jan?“ – „Er ___ wohl noch im Wartezimmer sitzen.“",
    [
     "wird",
     "wurde",
     "werde",
     "worden"
    ],
    "werden + wohl + Infinitiv drückt eine Vermutung aus."
   ],
   [
    "Der Patient ist nicht zum Termin erschienen. Vielleicht ___ er ihn vergessen haben.",
    [
     "könnte",
     "konnte",
     "können",
     "gekonnt"
    ],
    "könnte + Infinitiv Perfekt: Vermutung über die Vergangenheit"
   ],
   [
    "Die Tabletten lagen gestern noch hier. Jemand muss sie ___.",
    [
     "weggenommen haben",
     "wegnehmen haben",
     "weggenommen sein",
     "weggenommen worden"
    ],
    "Vermutung über die Vergangenheit: Modalverb + Partizip II + haben"
   ],
   [
    "___ wirkt das neue Mittel sehr schnell, bewiesen ist das aber noch nicht.",
    [
     "Vermutlich",
     "Zweifellos",
     "Tatsächlich",
     "Selbstverständlich"
    ],
    "vermutlich zeigt, dass man etwas nicht sicher weiß."
   ],
   [
    "Sie geht jeden Tag eine Stunde spazieren, ___ gesund zu bleiben.",
    [
     "um",
     "damit",
     "für",
     "zum"
    ],
    "um … zu + Infinitiv: Das Subjekt ist in beiden Sätzen gleich."
   ],
   [
    "Die Ärztin spricht langsam, ___ der Patient alles versteht.",
    [
     "damit",
     "um",
     "dafür",
     "zum"
    ],
    "damit: Die Subjekte sind verschieden, das Verb steht am Ende."
   ],
   [
    "___ Schutz vor Ansteckung tragen hier alle Besucher eine Maske.",
    [
     "Zum",
     "Um",
     "Damit",
     "Zur"
    ],
    "zum + Nomen nennt ein Ziel; der Schutz: zum Schutz"
   ],
   [
    "Dieses Gerät braucht man ___ Messen des Blutdrucks.",
    [
     "zum",
     "um",
     "für",
     "damit"
    ],
    "zum + Infinitiv als Nomen: zum Messen"
   ],
   [
    "Ich trinke abends keinen Kaffee mehr, ___ ich besser einschlafen kann.",
    [
     "damit",
     "um",
     "zum",
     "dafür"
    ],
    "damit + Nebensatz; nach um steht kein Subjekt."
   ],
   [
    "Sie hat eine Versicherung abgeschlossen, um im Notfall gut ___.",
    [
     "versorgt zu werden",
     "versorgen zu werden",
     "zu versorgt werden",
     "werden versorgt"
    ],
    "Infinitiv Passiv mit zu: Partizip II + zu + werden"
   ],
   [
    "___ einer schnelleren Heilung sollten Sie das Bein ruhig halten.",
    [
     "Zwecks",
     "Damit",
     "Um",
     "Dafür"
    ],
    "zwecks + Genitiv nennt ein Ziel und klingt sehr formell."
   ],
   [
    "Man erzählt, dass ein Forscher ein Wundermittel entdeckt hat. Er ___ es im Urwald gefunden haben.",
    [
     "soll",
     "will",
     "muss",
     "darf"
    ],
    "sollen + Infinitiv Perfekt: Man gibt weiter, was andere erzählen."
   ]
  ],
  "L1": {
   "i": "Sie lesen in einem Forum, wie Menschen mit ihrer Gesundheit umgehen.",
   "P": [
    [
     "Gudrun",
     "Früher bin ich wegen jeder Kleinigkeit zum Arzt gelaufen. Dann ist mein Hausarzt in Rente gegangen, und bei uns im Ort gibt es keinen Nachfolger. Jetzt überlege ich genau, ob sich die lange Fahrt lohnt. Gegen Husten trinke ich Salbeitee aus dem eigenen Garten, so wie es schon meine Großmutter gemacht hat. Meistens bin ich nach einer Woche wieder gesund. Nur bei Schmerzen in der Brust würde ich keine Minute warten."
    ],
    [
     "Tarek",
     "Ich gebe zu, dass ich lange im Internet nach Krankheiten gesucht habe. Einmal hatte ich Kopfschmerzen und war nach zwei Stunden überzeugt, dass ich nur noch ein Jahr zu leben habe. In Wirklichkeit brauchte ich bloß eine Brille! Meine Ärztin hat mich danach gebeten, sie direkt zu fragen. Daran halte ich mich. Heute schreibe ich meine Fragen auf einen Zettel und nehme ihn in die Praxis mit."
    ],
    [
     "Silvia",
     "Vor drei Jahren bin ich beim Skifahren schwer gestürzt. Die Ärzte meinten, ich könne vielleicht nie wieder richtig laufen. Das wollte ich nicht akzeptieren. Jeden Morgen habe ich zwei Stunden geübt, auch wenn es wehgetan hat. Im letzten Herbst habe ich an einem Stadtlauf teilgenommen, fünf Kilometer! Ski fahre ich allerdings nicht mehr. Das Risiko ist mir einfach zu groß, seit ich zwei kleine Kinder habe."
    ],
    [
     "Norbert",
     "Meine Frau sagt, ich sei der schlechteste Patient der Welt. Sie hat recht. Ich lese jeden Beipackzettel, und wenn dort zwanzig Nebenwirkungen stehen, nehme ich die Tablette lieber nicht. Neulich hatte ich deshalb eine schwere Entzündung und musste ins Krankenhaus. Seitdem rufe ich in der Apotheke an, wenn mir etwas Angst macht. Dort erklärt man mir geduldig, wie selten die meisten dieser Nebenwirkungen sind."
    ]
   ],
   "Q": [
    [
     "Wer hat eine Sportart aufgegeben, um sich nicht wieder zu verletzen?",
     2
    ],
    [
     "Wer hat wegen eines Verdachts unnötig Angst gehabt?",
     1
    ],
    [
     "Wer benutzt ein Hausmittel aus der Familie?",
     0
    ],
    [
     "Wer lässt sich telefonisch beraten?",
     3
    ],
    [
     "Wer hat sich trotz einer schlechten Prognose erholt?",
     2
    ],
    [
     "Wer bereitet sich auf den Arztbesuch vor?",
     1
    ],
    [
     "Wer hat keinen Arzt mehr in der Nähe?",
     0
    ],
    [
     "Wer musste wegen des eigenen Verhaltens in eine Klinik?",
     3
    ],
    [
     "Wer hat heute aus familiären Gründen weniger Mut zum Risiko?",
     2
    ]
   ]
  },
  "L2": {
   "h": "Lachen auf Rezept",
   "x": [
    "Im Kinderkrankenhaus von Erfurt klopft es an der Zimmertür. {1} Die Frau trägt eine rote Nase, viel zu große Schuhe und einen weißen Kittel mit bunten Knöpfen.",
    "Sie heißt Doktor Pustekuchen und ist natürlich keine echte Ärztin. {2} Drei Jahre lang hat sie auf Bühnen gespielt, bevor sie eine spezielle Ausbildung zur Klinikclownin machte.",
    "Die Arbeit verlangt viel Gefühl. {3} Deshalb fragt sie immer zuerst an der Tür, ob sie eintreten darf. Sagt ein Kind Nein, dann geht sie wieder.",
    "Dass Humor den kleinen Patienten guttut, beobachten die Pflegekräfte jeden Tag. {4} Manche vergessen vor einer Operation sogar für einige Minuten ihre Angst.",
    "Bezahlt wird das Angebot nicht von den Krankenkassen. {5} Vor Weihnachten kommt besonders viel Geld zusammen, im Sommer dagegen wird es manchmal knapp.",
    "Inzwischen besuchen die Clowns auch Altenheime. {6} Oft genügt dann ein altes Lied, und plötzlich singt der ganze Raum mit."
   ],
   "S": [
    "Herein kommt aber keine Krankenschwester mit Tabletten.",
    "Hinter der Figur steckt die Schauspielerin Ines Volkmer.",
    "Nicht jedes Kind möchte nämlich zum Lachen gebracht werden.",
    "Nach dem Besuch essen viele Kinder wieder mit mehr Appetit.",
    "Der Verein ist vollständig auf Spenden angewiesen.",
    "Dort treffen sie auf Menschen, die sich an vieles nicht mehr erinnern können.",
    "Das Krankenhaus wurde deshalb vor zwei Jahren geschlossen.",
    "Aus diesem Grund dürfen Clowns keine Schuhe tragen."
   ]
  },
  "L3": {
   "h": "Die Stadt, die gemeinsam abnahm",
   "x": [
    "Alles begann mit einem kaputten Stuhl. Als Bürgermeister Rolf Hagedorn bei einer Sitzung mit seinem Stuhl zusammenbrach, lachte zuerst der ganze Saal und am Ende auch er selbst. „An diesem Abend habe ich mich zum ersten Mal seit Jahren auf eine Waage gestellt“, erzählt er. Eine Woche später machte er den 6000 Einwohnern von Neuwalde einen ungewöhnlichen Vorschlag: Zusammen sollten sie in einem Jahr zehn Tonnen abnehmen.",
    "Auf dem Marktplatz wurde eine alte Waage für Tiere aufgestellt. Jeden ersten Samstag im Monat stiegen die Teilnehmer in Gruppen darauf. So erfuhr niemand das Gewicht eines Einzelnen, was vielen den Schritt erleichterte. Auf einer großen Tafel stand nur, wie viel die Stadt insgesamt verloren hatte.",
    "Entscheidend war aber nicht die Waage, sondern das, was drumherum entstand. Eine Bäckerin entwickelte ein Brot mit weniger Salz, der Sportverein öffnete seine Halle auch für Anfänger, und zwei pensionierte Lehrer gründeten eine Gruppe, die jeden Abend eine Stunde durch den Wald ging. Diese Gruppe gibt es heute noch.",
    "Kritik kam von der Ernährungsberaterin Miriam Stolz. Sie befürchtete, dass sich schlanke und dicke Bürger gegenseitig beobachten würden. Auch schnelle Diäten machten ihr Sorgen. Sie überzeugte den Bürgermeister deshalb davon, kostenlose Beratungen anzubieten. „Wer in vier Wochen zehn Kilo verlieren will, wird eher krank als gesund“, sagt sie.",
    "Das Ziel hat die Stadt übrigens nicht erreicht. Nach zwölf Monaten waren es knapp sieben Tonnen. Enttäuscht war trotzdem kaum jemand. Der Hausarzt des Ortes berichtet, dass viele seiner Patienten jetzt niedrigere Blutdruckwerte haben und weniger Medikamente benötigen.",
    "Und der Bürgermeister? Er hat elf Kilo verloren und drei davon wieder zugenommen. Den kaputten Stuhl hat er behalten. Er steht in seinem Büro, damit er nicht vergisst, wie alles angefangen hat."
   ],
   "Q": [
    [
     "Was war der Anlass für die Aktion?",
     [
      "Dem Bürgermeister passierte etwas Peinliches.",
      "Der Hausarzt hatte vor Krankheiten gewarnt.",
      "Viele Bürger beschwerten sich über das Essen."
     ]
    ],
    [
     "Warum wog man die Menschen in Gruppen?",
     [
      "Man wollte die Daten der Einzelnen schützen.",
      "Man wollte an den Samstagen Zeit sparen.",
      "Man hatte nur für einen Monat eine Waage."
     ]
    ],
    [
     "Was gibt es noch immer in Neuwalde?",
     [
      "Regelmäßige Spaziergänge am Abend",
      "Eine offene Sporthalle für Lehrer",
      "Einen Markt mit gesundem Brot"
     ]
    ],
    [
     "Was kritisierte Miriam Stolz?",
     [
      "Dass einige zu schnell abnehmen könnten",
      "Dass die Beratungen zu teuer waren",
      "Dass zu wenige Bürger mitmachten"
     ]
    ],
    [
     "Welches Ergebnis hatte die Aktion?",
     [
      "Man verfehlte das Ziel, war aber zufrieden.",
      "Man erreichte das Ziel schon vor Jahresende.",
      "Man war vom Ergebnis allgemein enttäuscht."
     ]
    ],
    [
     "Warum hat der Bürgermeister den Stuhl noch?",
     [
      "Er soll ihn an den Anfang erinnern.",
      "Er möchte ihn noch reparieren lassen.",
      "Er will ihn für einen guten Zweck verkaufen."
     ]
    ]
   ]
  },
  "L4": {
   "i": "Eine Zeitschrift fragt: Sollten Krankenkassen Menschen belohnen, die gesund leben?",
   "T": [
    "Wer dreimal pro Woche Sport treibt und nicht raucht, verursacht viel weniger Kosten. Es ist nur gerecht, wenn diese Menschen am Ende des Jahres etwas Geld zurückbekommen.",
    "Meine Schwester hat seit ihrer Geburt ein krankes Herz. Sie kann keinen Marathon laufen, egal, wie sehr sie sich bemüht. Bei solchen Modellen bezahlen am Ende immer die, die ohnehin schon Pech gehabt haben.",
    "Damit man die Belohnung bekommt, muss man ständig Daten über Schritte und Schlaf senden. Was macht die Kasse damit in zehn Jahren? Ich möchte nicht, dass jemand weiß, wann ich auf dem Sofa liege.",
    "Bei mir hat es funktioniert. Ohne den kleinen Bonus hätte ich nie mit dem Schwimmen angefangen. Inzwischen gehe ich, weil es mir Freude macht, und nicht mehr wegen der dreißig Euro.",
    "Viel sinnvoller wäre es, schon in der Grundschule anzusetzen. Dort könnten Kinder lernen, gesund zu kochen und sich zu bewegen. Mit vierzig ändert kaum noch jemand seine Gewohnheiten.",
    "Wer kontrolliert denn, ob das alles stimmt? Mein Nachbar bindet seinen Schrittzähler dem Hund um. So sammelt er Punkte, ohne einen Meter zu gehen.",
    "In unserem Krankenhaus fehlen seit Jahren Pflegekräfte. Meine Kollegen arbeiten oft zehn Tage ohne Pause. Darüber sollte man endlich einmal in der Politik sprechen.",
    "Ich habe die Krankenkasse vor Kurzem gewechselt. Der Antrag war in zehn Minuten ausgefüllt, und die neue Karte kam schon nach einer Woche mit der Post."
   ],
   "H": [
    "Wer auf sich achtet, soll profitieren",
    "Unfair gegenüber Kranken",
    "Meine Daten gehören mir",
    "Der erste Schritt fällt leichter",
    "Früh beginnen statt spät belohnen",
    "Betrug ist zu einfach"
   ]
  },
  "L5": {
   "h": "Hausordnung der Klinik am Stadtwald",
   "i": "Sie werden im Krankenhaus aufgenommen und lesen die Hausordnung.",
   "H": [
    "Besuchszeiten",
    "Wertsachen",
    "Verlassen der Klinik",
    "Mahlzeiten",
    "Aufnahme und Anmeldung",
    "Rauchverbot",
    "Telefon und Fernsehen",
    "Eigene Medikamente"
   ],
   "P": [
    "Angehörige und Freunde sind täglich zwischen 14 und 19 Uhr willkommen. Mehr als zwei Personen sollen sich nicht gleichzeitig im Zimmer aufhalten. Bei ärztlichen Untersuchungen haben sie den Raum zu verlassen. Wer erkältet ist, wird gebeten, zu Hause zu bleiben.",
    "Schmuck und größere Geldbeträge sollten nach Möglichkeit nicht mitgebracht werden. Andernfalls können sie gegen eine Quittung an der Kasse hinterlegt werden. Für Gegenstände, die im Zimmer aufbewahrt werden, übernimmt die Klinik keine Haftung.",
    "Patientinnen und Patienten dürfen sich im Haus und im Park frei bewegen, sofern der Arzt nichts anderes angeordnet hat. Ein Aufenthalt außerhalb des Geländes ist nur mit schriftlicher Genehmigung erlaubt. Die Station ist in jedem Fall vorher zu informieren."
   ]
  },
  "H1": [
   {
    "D": [
     [
      "E",
      "Apotheke am Markt, guten Tag."
     ],
     [
      "A",
      "Guten Tag, mein Name ist Vogt. Ich habe gestern bei Ihnen Tropfen für meine Tochter bestellt. Sind sie schon da?"
     ],
     [
      "E",
      "Ich sehe nach. Ja, sie sind heute früh gekommen. Sie müssen aber im Kühlschrank liegen, sonst verlieren sie ihre Wirkung."
     ],
     [
      "A",
      "Gut, dass Sie das sagen. Ich hole sie nach der Arbeit ab, so gegen halb sieben."
     ],
     [
      "E",
      "Dann beeilen Sie sich bitte, mittwochs schließen wir schon um sechs. Wir können sie Ihnen aber auch nach Hause bringen."
     ],
     [
      "A",
      "Das wäre wunderbar!"
     ]
    ],
    "rf": [
     "Die Tropfen sind schon in der Apotheke.",
     1
    ],
    "q": [
     "Wie bekommt Herr Vogt die Tropfen?",
     [
      "Die Apotheke liefert sie ihm.",
      "Er holt sie nach der Arbeit ab.",
      "Seine Tochter holt sie ab."
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Na, wie war dein erster Abend beim Yoga?"
     ],
     [
      "K",
      "Furchtbar! Alle konnten mit den Händen den Boden berühren, nur ich nicht. Und am nächsten Tag tat mir alles weh."
     ],
     [
      "T",
      "Dann gehst du also nicht wieder hin?"
     ],
     [
      "K",
      "Doch, schon. Die Lehrerin hat gesagt, das sei am Anfang normal. Und ehrlich gesagt habe ich danach so gut geschlafen wie seit Monaten nicht mehr."
     ],
     [
      "T",
      "Das könnte ich auch gebrauchen. Nimmst du mich nächsten Dienstag mit?"
     ]
    ],
    "rf": [
     "Die Frau will mit dem Yoga aufhören.",
     0
    ],
    "q": [
     "Was war für die Frau positiv?",
     [
      "Sie konnte danach besser schlafen.",
      "Sie war beweglicher als die anderen.",
      "Sie hatte danach keine Schmerzen."
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Und nun ein Hinweis des Gesundheitsamts. Seit einer Woche steigt die Zahl der Grippekranken in unserer Region stark an. Ältere Menschen und Personen mit chronischen Krankheiten sollten sich möglichst bald impfen lassen. Am Donnerstag und Freitag ist das ohne Termin im Rathaus möglich, jeweils von neun bis siebzehn Uhr. Bringen Sie bitte Ihren Impfpass mit. Wer schon Fieber hat, kommt bitte nicht, sondern ruft zuerst in der Hausarztpraxis an."
     ]
    ],
    "rf": [
     "Für die Impfung im Rathaus braucht man einen Termin.",
     0
    ],
    "q": [
     "Was sollen Menschen mit Fieber tun?",
     [
      "Ihre Arztpraxis anrufen",
      "Mit dem Impfpass ins Rathaus gehen",
      "Eine Woche zu Hause bleiben"
     ]
    ]
   },
   {
    "D": [
     [
      "K",
      "Herr Lukas, was ist denn mit Ihrer Hand passiert?"
     ],
     [
      "A",
      "Ach, ich wollte am Wochenende ein Regal aufbauen und bin mit dem Messer abgerutscht. Es musste genäht werden."
     ],
     [
      "K",
      "Das klingt ja schlimm. Können Sie denn überhaupt am Computer arbeiten?"
     ],
     [
      "A",
      "Mit der linken Hand geht es, nur eben langsam. Der Arzt wollte mich krankschreiben, aber wir haben doch morgen die Sitzung."
     ],
     [
      "K",
      "Gehen Sie nach Hause! Die Sitzung schaffen wir auch ohne Sie."
     ]
    ],
    "rf": [
     "Herr Lukas hat sich bei der Arbeit im Büro verletzt.",
     0
    ],
    "q": [
     "Was möchte die Kollegin?",
     [
      "Herr Lukas soll sich ausruhen.",
      "Herr Lukas soll zum Arzt gehen.",
      "Herr Lukas soll die Sitzung leiten."
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Guten Tag, Frau Mertens, hier spricht Doktor Seifert von der Praxis am Kanal. Ihre Blutwerte sind heute angekommen. Machen Sie sich keine Sorgen, es ist nichts Ernstes. Ihnen fehlt nur Eisen, und das erklärt auch Ihre Müdigkeit. Ich habe Ihnen ein Rezept ausgestellt, das Sie am Empfang abholen können. In drei Monaten sollten wir die Werte noch einmal kontrollieren. Den Termin dafür machen Sie bitte gleich mit meiner Kollegin aus."
     ]
    ],
    "rf": [
     "Der Arzt findet die Ergebnisse nicht gefährlich.",
     1
    ],
    "q": [
     "Was soll Frau Mertens abholen?",
     [
      "Ein Rezept",
      "Neue Blutwerte",
      "Eine Krankmeldung"
     ]
    ]
   }
  ],
  "H2": {
   "i": "Sie hören im Radio ein Interview mit einer Schlafmedizinerin.",
   "D": [
    [
     "T",
     "Guten Morgen und willkommen bei „Gesund am Vormittag“. Zu Gast ist heute Doktor Helga Rottmann. Sie leitet seit zwölf Jahren ein Schlaflabor. Frau Doktor Rottmann, schlafen wir wirklich schlechter als früher?"
    ],
    [
     "E",
     "Guten Morgen! Das lässt sich gar nicht so leicht beantworten. Wir schlafen im Durchschnitt nur ein paar Minuten weniger als unsere Großeltern. Aber wir machen uns viel mehr Gedanken darüber. Wer nachts auf die Uhr schaut und rechnet, wie viele Stunden ihm noch bleiben, der schläft garantiert nicht ein."
    ],
    [
     "T",
     "Wer kommt denn zu Ihnen ins Labor?"
    ],
    [
     "E",
     "Ganz unterschiedliche Menschen. Auffällig ist, dass viele erst dann kommen, wenn der Partner es nicht mehr aushält, meistens wegen des Schnarchens. Der Patient selbst sagt oft: Ich habe doch gar kein Problem!"
    ],
    [
     "T",
     "Und was passiert in so einer Nacht bei Ihnen?"
    ],
    [
     "E",
     "Die Patienten bekommen ein normales Zimmer, das eher an ein Hotel erinnert als an ein Krankenhaus. Dann befestigen wir ungefähr zwanzig Kabel am Kopf und am Körper. Alle fragen, wie man damit schlafen soll. Überraschenderweise klappt es fast immer. Manche schlafen bei uns sogar besser als zu Hause."
    ],
    [
     "T",
     "Woran liegt das?"
    ],
    [
     "E",
     "Vermutlich daran, dass bei uns niemand erwartet, dass sie gut schlafen. Der Druck ist weg. Außerdem müssen die Handys draußen bleiben, das ist bei uns Pflicht."
    ],
    [
     "T",
     "Viele Leute nehmen Schlaftabletten. Was halten Sie davon?"
    ],
    [
     "E",
     "Für einige Tage können sie sinnvoll sein, zum Beispiel nach einem Todesfall in der Familie. Aber der Körper gewöhnt sich schnell daran. Ich habe eine Patientin, die nach zwanzig Jahren von den Tabletten losgekommen ist. Das hat Monate gedauert."
    ],
    [
     "T",
     "Haben Sie einen Tipp, den jeder sofort umsetzen kann?"
    ],
    [
     "E",
     "Stehen Sie jeden Tag zur gleichen Zeit auf, auch am Sonntag. Das ist wichtiger als die Uhrzeit, zu der man ins Bett geht. Und wenn Sie nachts wach liegen, stehen Sie auf und lesen Sie etwas Langweiliges."
    ],
    [
     "T",
     "Schlafen Sie selbst eigentlich gut?"
    ],
    [
     "E",
     "Meistens ja. Nur wenn ich am nächsten Tag ein Interview habe, liege ich wach. Letzte Nacht zum Beispiel habe ich bis zwei Uhr die Bedienungsanleitung meiner Waschmaschine gelesen!"
    ],
    [
     "T",
     "Dann danke ich Ihnen besonders herzlich, dass Sie gekommen sind."
    ]
   ],
   "Q": [
    [
     "Was sagt Frau Rottmann über den Schlaf früher und heute?",
     [
      "Wir sorgen uns heute mehr um den Schlaf.",
      "Wir schlafen heute viel weniger als früher.",
      "Unsere Großeltern hatten schlechtere Betten."
     ]
    ],
    [
     "Warum kommen viele Patienten ins Schlaflabor?",
     [
      "Weil sich der Partner gestört fühlt",
      "Weil sie selbst sehr darunter leiden",
      "Weil der Hausarzt sie dazu zwingt"
     ]
    ],
    [
     "Was überrascht viele im Labor?",
     [
      "Dass man trotz der Kabel schlafen kann",
      "Dass die Zimmer so unbequem sind",
      "Dass man sein Handy benutzen darf"
     ]
    ],
    [
     "Wie beurteilt sie Schlaftabletten?",
     [
      "Sie helfen nur für kurze Zeit.",
      "Man sollte sie grundsätzlich verbieten.",
      "Der Körper verträgt sie über Jahre gut."
     ]
    ],
    [
     "Was empfiehlt sie allen Hörern?",
     [
      "Immer zur selben Zeit aufzustehen",
      "Sonntags etwas länger zu schlafen",
      "Möglichst früh ins Bett zu gehen"
     ]
    ],
    [
     "Was hat Frau Rottmann in der letzten Nacht gemacht?",
     [
      "Sie hat etwas Uninteressantes gelesen.",
      "Sie hat sich auf das Interview vorbereitet.",
      "Sie hat ihre Waschmaschine repariert."
     ]
    ]
   ]
  },
  "H3": {
   "i": "Sie hören im Radio ein Gespräch zum Thema „Extremsport: Mut oder Leichtsinn?“.",
   "s": [
    "Moderatorin",
    "Herr Brunner, Kletterer",
    "Frau Osei, Notärztin"
   ],
   "D": [
    [
     "K",
     "Ohne Seil auf einen Felsen klettern oder mit dem Fallschirm von einer Brücke springen: Warum tun Menschen das? Darüber spreche ich mit Herrn Brunner, der seit fünfundzwanzig Jahren klettert, und mit Frau Osei, die als Notärztin im Rettungshubschrauber arbeitet. Herr Brunner, haben Sie denn gar keine Angst?"
    ],
    [
     "T",
     "Doch, natürlich! Angst ist sogar notwendig, denn sie macht mich vorsichtig. Gefährlich sind nicht die Ängstlichen, sondern die, die sich für unverletzlich halten."
    ],
    [
     "E",
     "Das kann ich bestätigen. Ich hole jedes Wochenende Menschen vom Berg, die sich überschätzt haben. Viele tragen Turnschuhe und haben ein Video im Internet gesehen."
    ],
    [
     "K",
     "Ich selbst bekomme ja schon auf einer Leiter weiche Knie. Aber bei einem Fußballspiel verletzen sich doch auch viele Leute, oder?"
    ],
    [
     "E",
     "Ja, die meisten Sportunfälle passieren beim Fußball. Nur sind die Folgen selten so schwer. Ein gebrochener Finger ist etwas anderes als ein Sturz aus vierzig Metern Höhe."
    ],
    [
     "T",
     "Man darf aber nicht vergessen, was der Sport einem gibt. Oben auf dem Gipfel lösen sich meine Sorgen in Luft auf. Dieses Gefühl kann mir kein Medikament ersetzen."
    ],
    [
     "K",
     "Wer soll die Rettung eigentlich bezahlen? Ein Einsatz mit dem Hubschrauber kostet mehrere tausend Euro."
    ],
    [
     "E",
     "Wenn wir anfangen, nach der Schuld zu fragen, wo hören wir dann auf? Müssen Raucher ihre Behandlung bald auch selbst bezahlen? Ich rette jeden, ohne zu fragen, wie es passiert ist."
    ],
    [
     "T",
     "Ich finde trotzdem, dass jeder, der ein solches Risiko eingeht, eine eigene Versicherung haben sollte. Ich bezahle dafür siebzig Euro im Jahr, das kann sich wirklich jeder leisten."
    ],
    [
     "E",
     "Eine Versicherung ist sicher vernünftig. Noch wichtiger wäre mir aber eine gute Ausbildung. Wer einen Kurs gemacht hat, landet viel seltener bei mir im Hubschrauber."
    ],
    [
     "T",
     "Da sind wir einer Meinung. Ich habe erst nach drei Jahren mit einem Lehrer meine erste schwierige Tour gemacht."
    ],
    [
     "K",
     "Dann bleibe ich lieber auf dem Boden. Ich danke Ihnen beiden!"
    ]
   ],
   "Q": [
    [
     "Angst ist beim Klettern etwas Nützliches.",
     1
    ],
    [
     "Schon geringe Höhen machen mir Probleme.",
     0
    ],
    [
     "Das Internet verführt Menschen zu gefährlichen Touren.",
     2
    ],
    [
     "Jeder hat ein Recht auf Hilfe, egal, wer schuld ist.",
     2
    ],
    [
     "Risikosportler sollten sich zusätzlich versichern.",
     1
    ],
    [
     "Mit gutem Unterricht gibt es weniger Unfälle.",
     2
    ]
   ]
  },
  "H4": {
   "i": "Sie hören einen Vortrag zum Thema „Warum wir Risiken falsch einschätzen“.",
   "D": [
    [
     "A",
     "Liebe Zuhörerinnen und Zuhörer, herzlich willkommen zu unserer Reihe „Wissen am Donnerstag“. Mein Name ist Clemens Hofer. Ich habe viele Jahre bei einer Versicherung gearbeitet und unterrichte heute Mathematik an einer Hochschule. Beruflich beschäftige ich mich also seit Langem mit der Frage, wovor man wirklich Angst haben sollte."
    ],
    [
     "A",
     "Fangen wir mit einem Beispiel an. Wer hat Angst vor Haien? Ich sehe viele Hände. Und wer hat Angst vor der Treppe zu Hause? Niemand. Dabei verunglücken im Haushalt jedes Jahr Tausende Menschen, während Unfälle mit Haien extrem selten sind."
    ],
    [
     "A",
     "Woher kommt dieser Irrtum? Unser Gehirn merkt sich Bilder und keine Zahlen. Ein Flugzeugabsturz ist tagelang in den Nachrichten. Dass am selben Tag viele Menschen im Straßenverkehr verletzt wurden, erfahren wir dagegen kaum. Deshalb halten wir das Seltene für häufig."
    ],
    [
     "A",
     "Ein zweiter Punkt ist das Gefühl der Kontrolle. Im Auto sitze ich selbst am Steuer, im Flugzeug nicht. Also fühle ich mich im Auto sicherer, obwohl das Gegenteil stimmt. Interessant ist, dass Beifahrer viel öfter Angst haben als Fahrer."
    ],
    [
     "A",
     "Drittens unterschätzen wir alles, was langsam geschieht. Eine einzige Zigarette tut nicht weh, und ein Tag ohne Bewegung auch nicht. Die Folgen kommen erst nach zwanzig Jahren. Gerade solche Gewohnheiten sind aber für unsere Gesundheit am gefährlichsten."
    ],
    [
     "A",
     "Vorsicht ist auch bei Zahlen in der Werbung geboten. Wenn es heißt, ein Mittel senke das Risiko um fünfzig Prozent, dann klingt das großartig. Vielleicht erkranken aber ohne das Mittel nur zwei von tausend Menschen und mit dem Mittel einer. Fragen Sie deshalb immer: Wie viele Menschen sind das genau?"
    ],
    [
     "A",
     "Was folgt daraus für den Alltag? Ich will Ihnen nicht den Spaß am Leben verderben. Ein Leben ohne Risiko gibt es nicht, und es wäre auch furchtbar langweilig. Ich selbst fahre leidenschaftlich gern Motorrad, allerdings nie ohne Schutzkleidung und nie bei Regen."
    ],
    [
     "A",
     "Zum Schluss eine kleine Aufgabe für Sie: Schreiben Sie heute Abend drei Dinge auf, vor denen Sie Angst haben, und suchen Sie dann die passenden Zahlen dazu. Sie werden staunen! In zwei Wochen spricht hier meine Kollegin Frau Doktor Winter über gesunde Ernährung. Und jetzt freue ich mich auf Ihre Fragen."
    ]
   ],
   "Q": [
    [
     "Was macht Herr Hofer heute beruflich?",
     [
      "Er unterrichtet an einer Hochschule.",
      "Er arbeitet bei einer Versicherung.",
      "Er hält Vorträge für Schwimmer."
     ]
    ],
    [
     "Was sagt er über Unfälle zu Hause?",
     [
      "Sie sind viel häufiger als Unfälle mit Haien.",
      "Sie passieren meistens älteren Menschen.",
      "Sie stehen jeden Tag in den Zeitungen."
     ]
    ],
    [
     "Warum halten wir seltene Gefahren für häufig?",
     [
      "Weil Medien ausführlich darüber berichten",
      "Weil wir in der Schule zu wenig rechnen",
      "Weil wir sie selbst schon erlebt haben"
     ]
    ],
    [
     "Was sagt er über das Autofahren?",
     [
      "Man fühlt sich sicherer, als man ist.",
      "Beifahrer haben seltener Angst als Fahrer.",
      "Es ist weniger gefährlich als das Fliegen."
     ]
    ],
    [
     "Welche Risiken nehmen wir zu wenig ernst?",
     [
      "Schlechte Gewohnheiten über viele Jahre",
      "Plötzliche Krankheiten im Alter",
      "Unbekannte Medikamente aus dem Ausland"
     ]
    ],
    [
     "Was soll man bei Werbung für Medikamente tun?",
     [
      "Nach den genauen Zahlen fragen",
      "Den Preis mit anderen vergleichen",
      "Prozentzahlen immer glauben"
     ]
    ],
    [
     "Wie geht er selbst mit Risiken um?",
     [
      "Er hat ein gefährliches Hobby, schützt sich aber.",
      "Er vermeidet alles, was gefährlich ist.",
      "Er fährt bei jedem Wetter Motorrad."
     ]
    ],
    [
     "Was sollen die Zuhörer am Abend tun?",
     [
      "Ihre Ängste notieren und überprüfen",
      "Eine Frage für Frau Winter aufschreiben",
      "Ihren Speiseplan für die Woche ändern"
     ]
    ]
   ]
  },
  "S1": {
   "t": "Gesund leben im Alltag",
   "i": "Sie schreiben einen Forumsbeitrag zum Thema „Zu wenig Bewegung“.",
   "p": [
    "Äußern Sie Ihre Meinung dazu, dass sich viele Menschen zu wenig bewegen.",
    "Nennen Sie Gründe für dieses Verhalten.",
    "Nennen Sie Möglichkeiten, mehr Bewegung in den Alltag zu bringen.",
    "Nennen Sie Vorteile dieser Möglichkeiten."
   ],
   "m": "Viele Menschen verbringen den größten Teil des Tages im Sitzen. Ich halte das für sehr bedenklich, weil unser Körper für Bewegung gemacht ist.\n\nEin wichtiger Grund dafür ist die Arbeit am Computer. Außerdem sind viele abends so müde, dass sie nur noch auf dem Sofa liegen möchten. Auch das Auto und das Smartphone dürften eine große Rolle spielen, denn sie nehmen uns viele Wege ab.\n\nDabei muss man kein Leistungssportler werden, um etwas für seine Gesundheit zu tun. Man könnte zum Beispiel die Treppe statt des Aufzugs benutzen, mit dem Fahrrad zur Arbeit fahren oder in der Mittagspause spazieren gehen. Firmen könnten zudem Sportkurse anbieten, damit auch Berufstätige mitmachen können.\n\nDiese Möglichkeiten kosten wenig oder gar kein Geld und lassen sich leicht in den Alltag einbauen. Wer sich regelmäßig bewegt, schläft besser, ist seltener krank und hat bessere Laune.\n\nInsgesamt bin ich davon überzeugt, dass schon kleine Schritte viel bewirken. Man muss nur damit anfangen, am besten noch heute."
  },
  "S2": {
   "i": "Sie arbeiten in einem Büro. Am Donnerstag sollen Sie eine Schulung für neue Kollegen leiten, aber an diesem Tag haben Sie einen wichtigen Untersuchungstermin im Krankenhaus. Schreiben Sie eine Nachricht an Ihre Vorgesetzte, Frau Reinhardt.",
   "p": [
    "Zeigen Sie Verständnis dafür, dass die Schulung wichtig ist.",
    "Beschreiben Sie Ihre Situation.",
    "Machen Sie einen Vorschlag für eine andere Lösung.",
    "Bitten Sie um eine Antwort."
   ],
   "m": "Sehr geehrte Frau Reinhardt,\n\nfür den kommenden Donnerstag haben Sie mich für die Leitung der Schulung eingeplant. Ich weiß, wie wichtig dieser Tag für die neuen Kolleginnen und Kollegen ist.\n\nLeider habe ich genau an diesem Vormittag einen Untersuchungstermin im Krankenhaus. Ich habe drei Monate darauf gewartet, und mein Arzt hat mir dringend geraten, ihn nicht zu verschieben. Deshalb kann ich am Donnerstag erst gegen fünfzehn Uhr im Büro sein.\n\nDamit die Schulung trotzdem stattfinden kann, möchte ich Ihnen einen Vorschlag machen: Herr Bellmann kennt das Programm sehr gut und könnte den ersten Teil übernehmen. Meine Unterlagen würde ich ihm schon am Dienstag geben und alles mit ihm besprechen. Den zweiten Teil am Nachmittag könnte ich dann selbst leiten.\n\nWären Sie damit einverstanden? Über eine kurze Antwort würde ich mich freuen.\n\nMit freundlichen Grüßen\n[Ihr Name]"
  },
  "P1": [
   [
    "Etwas für die Gesundheit tun",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Sport, gesunde Ernährung, genug Schlaf).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ],
   [
    "Hilfe bei leichten Krankheiten",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Arztbesuch, Apotheke, Hausmittel).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ]
  ],
  "P2": {
   "q": "Sollte das Rauchen an allen öffentlichen Orten verboten werden?",
   "p": [
    "Gesundheit der anderen Menschen",
    "persönliche Freiheit",
    "Kontrolle und Strafen",
    "Situation in Ihrem Heimatland"
   ]
  }
 },
 {
  "n": 6,
  "t": "Lernen und studieren",
  "G": [
   [
    "An meiner Universität studiert auch ein ___ aus meinem Heimatdorf.",
    [
     "Bekannter",
     "Bekannte",
     "Bekannten",
     "Bekanntes"
    ],
    "Adjektiv als Nomen, Nominativ maskulin nach ein: ein Bekannter"
   ],
   [
    "Die Bibliothek ist für alle ___ kostenlos.",
    [
     "Studierenden",
     "Studierende",
     "Studierender",
     "Studierendem"
    ],
    "Nach alle hat das Partizip als Nomen die Endung -en: alle Studierenden"
   ],
   [
    "Der Professor sprach lange mit einer ___ über ihre Abschlussarbeit.",
    [
     "Studierenden",
     "Studierende",
     "Studierender",
     "Studierendes"
    ],
    "Dativ feminin nach einer: mit einer Studierenden"
   ],
   [
    "Unsere Firma sucht zwei neue ___ für den Herbst.",
    [
     "Auszubildende",
     "Auszubildenden",
     "Auszubildender",
     "Auszubildendem"
    ],
    "Akkusativ Plural ohne Artikel: zwei neue Auszubildende"
   ],
   [
    "___ man durch die Prüfung fällt, darf man sie einmal wiederholen.",
    [
     "Falls",
     "Bei",
     "Ob",
     "Ohne"
    ],
    "falls leitet einen Nebensatz mit einer Bedingung ein."
   ],
   [
    "___ du Hilfe, kannst du mich jederzeit anrufen.",
    [
     "Brauchst",
     "Wenn",
     "Falls",
     "Bei"
    ],
    "Bedingungssatz ohne wenn: Das Verb steht auf Position 1."
   ],
   [
    "___ Krankheit muss man dem Prüfungsamt ein Attest vorlegen.",
    [
     "Bei",
     "Wenn",
     "Falls",
     "Sofern"
    ],
    "bei + Dativ nennt eine Bedingung; danach steht ein Nomen."
   ],
   [
    "___ Abitur kann man an dieser Hochschule nur in Ausnahmefällen studieren.",
    [
     "Ohne",
     "Wenn",
     "Sofern",
     "Sonst"
    ],
    "ohne + Akkusativ: wenn man kein Abitur hat"
   ],
   [
    "Der Kurs findet statt, ___ sich mindestens acht Personen anmelden.",
    [
     "sofern",
     "bei",
     "sonst",
     "trotzdem"
    ],
    "sofern (= wenn) leitet einen Nebensatz ein."
   ],
   [
    "Ich komme heute zur Lerngruppe, ___, ich muss länger arbeiten.",
    [
     "es sei denn",
     "falls",
     "sofern",
     "außer wenn"
    ],
    "Nach es sei denn kann ein Hauptsatz folgen: ich muss …"
   ],
   [
    "Er hat ___ den Text gelesen noch die Aufgaben gelöst.",
    [
     "weder",
     "nicht nur",
     "entweder",
     "sowohl"
    ],
    "weder … noch: das eine nicht und das andere auch nicht"
   ],
   [
    "Das Studium ist zwar anstrengend, ___ es macht mir großen Spaß.",
    [
     "aber",
     "sondern",
     "noch",
     "oder"
    ],
    "zwar … aber verbindet zwei gegensätzliche Aussagen."
   ],
   [
    "Sie spricht nicht nur Spanisch, ___ auch Arabisch.",
    [
     "sondern",
     "aber",
     "als",
     "noch"
    ],
    "nicht nur … sondern auch"
   ],
   [
    "___ in den Ferien als auch am Wochenende ist der Lesesaal geöffnet.",
    [
     "Sowohl",
     "Weder",
     "Entweder",
     "Zwar"
    ],
    "sowohl … als auch: beides"
   ],
   [
    "Einerseits möchte ich im Ausland studieren, ___ würde mir meine Familie fehlen.",
    [
     "andererseits",
     "sondern",
     "weder",
     "sowohl"
    ],
    "einerseits … andererseits nennt zwei Seiten einer Sache."
   ]
  ],
  "L1": {
   "i": "Sie lesen in einem Forum, wie Menschen lernen.",
   "P": [
    [
     "Emil",
     "Mit siebenundsechzig habe ich mich an der Universität eingeschrieben, für Geschichte. Nach vierzig Jahren als Busfahrer wollte ich endlich wissen, was in all den Büchern steht. Die jungen Leute im Seminar waren zuerst höflich und etwas distanziert. Heute fragen sie mich, wie es früher wirklich war, und helfen mir mit dem Computer. Eine Prüfung muss ich nicht ablegen. Ich habe es trotzdem getan und wurde Zweitbester!"
    ],
    [
     "Farida",
     "Ich lerne am besten, wenn ich mich bewege. In der Schule hieß es immer, ich solle ruhig sitzen, und meine Noten waren entsprechend schlecht. Jetzt nehme ich den Stoff mit dem Handy auf und höre ihn beim Joggen. Vor der letzten Prüfung bin ich fast hundert Kilometer gelaufen. Meine Mitbewohnerin lacht darüber, aber ich habe bestanden und bin nebenbei richtig fit geworden."
    ],
    [
     "Konrad",
     "Nach drei Semestern Jura habe ich aufgehört. Es war der Wunsch meines Vaters, nicht meiner. Das Gespräch mit ihm war schrecklich, wir haben danach monatelang kaum miteinander geredet. Inzwischen mache ich eine Ausbildung zum Koch und stehe jeden Morgen gern auf. Letzte Woche saß mein Vater zum ersten Mal in unserem Restaurant. Er hat nichts gesagt, aber zweimal nachbestellt."
    ],
    [
     "Leonie",
     "Ich studiere Medizin und arbeite an drei Abenden in einer Bar, denn meine Eltern können mich nicht unterstützen. Dafür habe ich gelernt, jede freie Minute zu nutzen. Im Bus wiederhole ich Vokabeln, in der Pause lese ich. Was mir fehlt, ist Schlaf. Im nächsten Semester bekomme ich endlich ein Stipendium, um das ich mich dreimal beworben habe. Dann kann ich die Bar aufgeben."
    ]
   ],
   "Q": [
    [
     "Wer muss neben dem Studium Geld verdienen?",
     3
    ],
    [
     "Wer hat das Studium abgebrochen?",
     2
    ],
    [
     "Wer lernt freiwillig, ohne einen Abschluss zu brauchen?",
     0
    ],
    [
     "Wer hat eine ungewöhnliche Lernmethode?",
     1
    ],
    [
     "Wer hat nach mehreren Versuchen Erfolg gehabt?",
     3
    ],
    [
     "Wer hatte wegen der Berufswahl Streit in der Familie?",
     2
    ],
    [
     "Wer profitiert vom Austausch mit jüngeren Menschen?",
     0
    ],
    [
     "Wer hatte früher Schwierigkeiten in der Schule?",
     1
    ],
    [
     "Wer hat sein Berufsleben schon hinter sich?",
     0
    ]
   ]
  },
  "L2": {
   "h": "Die Schule ohne Noten",
   "x": [
    "An der Gesamtschule in Lindental gibt es seit fünf Jahren keine Zeugnisse mit Zahlen mehr. {1} Darin steht genau, was ein Kind schon kann und woran es noch arbeiten sollte.",
    "Die Idee kam von einer Mathematiklehrerin. {2} Kaum hatten sie die Zahl gesehen, legten sie das Heft weg, ohne die Hinweise zu lesen.",
    "Viele Eltern waren anfangs dagegen. {3} Bei den ersten Elternabenden wurde deshalb laut gestritten, und zwei Familien wechselten sogar die Schule.",
    "Inzwischen hat sich die Lage beruhigt. {4} Wer etwas nicht verstanden hat, fragt heute eher nach, statt sich zu verstecken.",
    "Ganz ohne Mühe geht es allerdings nicht. {5} Für eine einzige Klasse sitzen sie oft mehrere Wochenenden am Schreibtisch.",
    "In der neunten Klasse kehren die Noten dann doch zurück. {6} Die Schüler haben in dieser Zeit aber gelernt, sich selbst einzuschätzen, und erschrecken nicht mehr so leicht."
   ],
   "S": [
    "Stattdessen bekommen die Schülerinnen und Schüler zweimal im Jahr einen langen Brief.",
    "Ihr war aufgefallen, dass sich die Kinder nur für die Note am Ende der Arbeit interessierten.",
    "Sie fürchteten, dass ihre Kinder ohne Druck nicht mehr lernen würden.",
    "Untersuchungen zeigen, dass die Kinder hier weniger Angst vor Fehlern haben.",
    "Die Lehrkräfte brauchen viel mehr Zeit für die Bewertung als früher.",
    "Für eine Bewerbung um einen Ausbildungsplatz sind sie nämlich notwendig.",
    "Daraufhin wurde der Mathematikunterricht vollständig gestrichen.",
    "Deswegen beginnt der Unterricht dort erst um zehn Uhr."
   ]
  },
  "L3": {
   "h": "Der Hörsaal im Bus",
   "x": [
    "Wenn der gelbe Bus auf den Dorfplatz von Niederau rollt, stehen schon zwanzig Leute bereit, einige mit Klappstuhl. Am Steuer sitzt Professorin Anke Wieland, 58, Physikerin. Einmal im Monat fährt sie mit ihren Studierenden in Orte, in denen es keine Hochschule, kein Kino und oft nicht einmal mehr einen Laden gibt. Dort hält sie Vorlesungen, kostenlos und für jeden.",
    "Die Idee entstand auf einer Zugfahrt. Eine ältere Frau hatte Wieland gefragt, was sie beruflich mache. „Als ich es erklärt hatte, sagte sie: Schade, dass so etwas nie zu uns kommt“, erinnert sich die Professorin. Der Satz ließ sie nicht mehr los. Ein halbes Jahr später kaufte sie von ihrem eigenen Geld einen ausrangierten Schulbus. Die Universität beteiligte sich erst, als eine Zeitung darüber berichtet hatte.",
    "Im Bus riecht es nach Kaffee und Lötzinn. Statt langer Formeln gibt es Versuche zum Anfassen. Warum fällt ein Kreisel nicht um? Wieso ist der Himmel blau? Die Studierenden müssen antworten, ohne Fachwörter zu benutzen. Das sei schwieriger als jede Prüfung, sagt die Studentin Paula Engel. „Erst wenn ich etwas einem Achtjährigen erklären kann, habe ich es selbst verstanden.“",
    "Nicht alle Kollegen sind begeistert. Einer warf Wieland vor, die Wissenschaft zum Jahrmarkt zu machen. Sie nimmt das gelassen. Viele Menschen hätten das Vertrauen in die Forschung verloren, meint sie, weil sie nie mit Forschern gesprochen hätten. Bei ihr dürfe jeder widersprechen, und davon werde kräftig Gebrauch gemacht.",
    "Besonders stolz ist sie auf einen Gast der ersten Stunde. Der Landwirt Jonas Beck kam zunächst nur, weil seine Tochter ihn mitgenommen hatte. Dann stellte er so viele Fragen, dass Wieland ihm ein Buch schenkte. Heute, mit 41 Jahren, studiert er neben der Arbeit Umwelttechnik.",
    "Im nächsten Jahr soll ein zweiter Bus dazukommen, diesmal mit Themen aus der Medizin. Nur einen Fahrer sucht Wieland noch. Bisher hat sich niemand gefunden, der sowohl einen Busführerschein als auch Freude an langen Diskussionen hat."
   ],
   "Q": [
    [
     "Für wen sind die Vorlesungen von Anke Wieland gedacht?",
     [
      "Für alle Bewohner kleiner Orte",
      "Für Kinder aus Dörfern ohne Schule",
      "Für Studierende, die auf dem Land wohnen"
     ]
    ],
    [
     "Was brachte sie auf die Idee?",
     [
      "Die Bemerkung einer Mitreisenden",
      "Der Artikel einer Zeitung",
      "Der Auftrag ihrer Universität"
     ]
    ],
    [
     "Was ist für die Studierenden besonders schwer?",
     [
      "Alles mit einfachen Worten zu erklären",
      "Die Versuche im Bus vorzubereiten",
      "So viele Prüfungen zu bestehen"
     ]
    ],
    [
     "Wie reagiert Wieland auf Kritik?",
     [
      "Sie lässt sich davon nicht stören.",
      "Sie ändert ihre Vorlesungen sofort.",
      "Sie spricht nicht mehr mit den Kollegen."
     ]
    ],
    [
     "Was erfährt man über Jonas Beck?",
     [
      "Er hat durch den Bus zu einem Studium gefunden.",
      "Er hat seine Arbeit als Landwirt aufgegeben.",
      "Er hat ein Buch über Umwelttechnik geschrieben."
     ]
    ],
    [
     "Was fehlt für den zweiten Bus noch?",
     [
      "Eine geeignete Person am Steuer",
      "Das Geld für den Kauf",
      "Ein passendes Thema"
     ]
    ]
   ]
  },
  "L4": {
   "i": "Eine Zeitschrift fragt: Sollte ein Studium für alle kostenlos sein?",
   "T": [
    "Ob jemand Ärztin wird, darf nicht davon abhängen, was die Eltern verdienen. Sobald eine Hochschule Geld verlangt, bleiben begabte junge Leute zu Hause. Deshalb kommt für mich nur ein freier Zugang infrage.",
    "Ich bin Bäcker und musste meinen Meisterkurs selbst bezahlen, fast achttausend Euro. Warum soll ich mit meinen Steuern auch noch das Studium anderer finanzieren? Entweder ist jede Ausbildung gratis oder keine.",
    "In Australien zahlt man die Gebühren erst zurück, wenn man gut verdient. Wer wenig bekommt, muss nichts zahlen. Das finde ich klug, denn am Anfang wird niemand abgeschreckt.",
    "Was nichts kostet, wird nicht ernst genommen. In meinem Semester waren Leute eingeschrieben, die nur die billige Fahrkarte für Bus und Bahn wollten. Mit einer kleinen Gebühr würde sich mancher genauer überlegen, was er will.",
    "Die Gebühren sind gar nicht das Hauptproblem. Ein Zimmer kostet in unserer Stadt sechshundert Euro, dazu kommen Bücher und Essen. Wer wirklich helfen will, muss Wohnheime bauen.",
    "Gut ausgebildete Menschen sind der einzige Rohstoff, den wir haben. Jeder Euro, den der Staat in die Universitäten steckt, kommt später mehrfach zurück. Davon profitieren auch die, die nie studiert haben.",
    "In der Mensa schmeckt es seit dem neuen Koch viel besser. Sogar die Professoren stehen jetzt in der Schlange. Nur die Portionen könnten etwas größer sein.",
    "Meine Tochter lernt für das Abitur und schläft kaum noch. Früher war der Stoff meiner Meinung nach übersichtlicher. Die Lehrpläne müssten dringend gekürzt werden."
   ],
   "H": [
    "Bildung darf keine Frage des Geldes sein",
    "Ungerecht gegenüber Handwerkern",
    "Erst verdienen, dann bezahlen",
    "Ein Preis sorgt für mehr Ernst",
    "Das Leben ist teurer als die Hochschule",
    "Eine Investition, die sich für alle lohnt"
   ]
  },
  "L5": {
   "h": "Prüfungsordnung der Hochschule Rheintal",
   "i": "Sie beginnen ein Studium und lesen die Prüfungsordnung.",
   "H": [
    "Rücktritt von einer Prüfung",
    "Täuschungsversuche",
    "Wiederholung von Prüfungen",
    "Anmeldung zu Prüfungen",
    "Bekanntgabe der Noten",
    "Dauer des Studiums",
    "Abschlussarbeit",
    "Anerkennung von Leistungen"
   ],
   "P": [
    "Kann eine Studierende oder ein Studierender an einem angemeldeten Termin nicht teilnehmen, ist dies dem Prüfungsamt unverzüglich mitzuteilen. Bei Krankheit ist spätestens nach drei Tagen ein ärztliches Attest einzureichen. Fehlt eine ausreichende Begründung, gilt der Versuch als nicht bestanden.",
    "Während der Klausur dürfen nur die ausdrücklich erlaubten Hilfsmittel auf dem Tisch liegen. Werden Mobiltelefone oder fremde Aufzeichnungen benutzt, wird die Arbeit mit der Note 5 bewertet. In schweren Fällen kann der Ausschluss vom Studium erfolgen.",
    "Wurde eine Klausur nicht bestanden, kann sie höchstens zweimal erneut abgelegt werden. Der nächste Versuch hat innerhalb eines Jahres zu erfolgen. Bestandene Klausuren können nicht noch einmal geschrieben werden, um die Note zu verbessern."
   ]
  },
  "H1": [
   {
    "D": [
     [
      "E",
      "Studienberatung, Lorenz, guten Tag."
     ],
     [
      "T",
      "Guten Tag, ich heiße Bakri. Ich interessiere mich für das Fach Maschinenbau und wollte fragen, ob ich vorher ein Praktikum machen muss."
     ],
     [
      "E",
      "Ja, acht Wochen in einem technischen Betrieb. Sechs davon sollten Sie vor dem ersten Semester schaffen, den Rest können Sie in den Ferien nachholen."
     ],
     [
      "T",
      "Und bis wann muss ich mich bewerben?"
     ],
     [
      "E",
      "Bis zum fünfzehnten Juli, ausschließlich über unsere Internetseite. Papierunterlagen schicken wir zurück."
     ]
    ],
    "rf": [
     "Herr Bakri muss das ganze Praktikum vor dem Studium machen.",
     0
    ],
    "q": [
     "Wie soll sich Herr Bakri bewerben?",
     [
      "Im Internet",
      "Per Post",
      "Persönlich in der Beratung"
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Du siehst ja gut gelaunt aus, Ben. Hast du etwa deine Note bekommen?"
     ],
     [
      "A",
      "Ja, und zwar eine Eins! Dabei dachte ich nach der mündlichen Prüfung, ich sei durchgefallen. Der Professor hat keine Miene verzogen."
     ],
     [
      "E",
      "Siehst du, die ganze Aufregung war umsonst. Feierst du heute Abend?"
     ],
     [
      "A",
      "Eigentlich wollte ich schlafen, denn ich habe drei Wochen lang kaum ein Auge zugemacht. Aber am Samstag koche ich für alle, du kommst doch?"
     ],
     [
      "E",
      "Gern! Ich bringe den Nachtisch mit."
     ]
    ],
    "rf": [
     "Ben hatte nach der Prüfung ein schlechtes Gefühl.",
     1
    ],
    "q": [
     "Was macht Ben heute Abend?",
     [
      "Er ruht sich aus.",
      "Er kocht für Freunde.",
      "Er feiert mit dem Professor."
     ]
    ]
   },
   {
    "D": [
     [
      "K",
      "Liebe Studierende, hier eine wichtige Durchsage der Universitätsbibliothek. Wegen eines technischen Fehlers schließen wir heute schon um achtzehn Uhr statt um Mitternacht. Bitte räumen Sie Ihre Arbeitsplätze und die Schließfächer bis spätestens viertel vor sechs. Bücher können Sie heute nur noch am Schalter im Erdgeschoss ausleihen, denn die Automaten funktionieren nicht. Rückgaben sind wie immer am Eingang möglich. Ab morgen früh um acht Uhr sind wir wieder normal für Sie da."
     ]
    ],
    "rf": [
     "Die Bibliothek ist morgen wieder wie gewohnt geöffnet.",
     1
    ],
    "q": [
     "Wo kann man heute noch Bücher ausleihen?",
     [
      "Am Schalter im Erdgeschoss",
      "An den Automaten",
      "Am Eingang der Bibliothek"
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Frau Sandner, Sie wollten wegen des Sprachkurses mit mir sprechen?"
     ],
     [
      "K",
      "Ja, die Gruppe ist mir ehrlich gesagt zu leicht. Ich habe die meisten Themen schon in der Schule gehabt."
     ],
     [
      "T",
      "Das ist mir auch aufgefallen. Sie könnten in die höhere Stufe wechseln, die trifft sich allerdings freitags."
     ],
     [
      "K",
      "Freitags arbeite ich leider bis abends. Gibt es keine andere Möglichkeit?"
     ],
     [
      "T",
      "Doch, ich könnte Ihnen zusätzliche Aufgaben geben, und Sie helfen im Kurs den Schwächeren. Dabei lernt man selbst am meisten."
     ],
     [
      "K",
      "Einverstanden, das probieren wir."
     ]
    ],
    "rf": [
     "Frau Sandner findet den Kurs zu schwierig.",
     0
    ],
    "q": [
     "Welche Lösung finden die beiden?",
     [
      "Sie bekommt zusätzliche Aufgaben.",
      "Sie wechselt in die höhere Stufe.",
      "Sie kommt nur noch am Freitag."
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Hallo Marek, hier ist Svenja aus der Lerngruppe. Es geht um morgen. Bei mir zu Hause wird gerade das Bad renoviert, und bei dem Lärm können wir nicht arbeiten. Ich habe deshalb in der Bibliothek einen Gruppenraum reserviert, Nummer zwölf, von zehn bis vierzehn Uhr. Bring bitte das Statistikbuch mit, meins habe ich Tim geliehen. Kaffee dürfen wir dort leider nicht trinken, aber danach können wir ja in die Mensa gehen. Bis morgen!"
     ]
    ],
    "rf": [
     "Die Lerngruppe trifft sich morgen bei Svenja zu Hause.",
     0
    ],
    "q": [
     "Was soll Marek mitbringen?",
     [
      "Ein Buch",
      "Kaffee für alle",
      "Den Schlüssel für den Raum"
     ]
    ]
   }
  ],
  "H2": {
   "i": "Sie hören im Radio ein Interview mit einem Gedächtnistrainer.",
   "D": [
    [
     "K",
     "Guten Tag, liebe Hörerinnen und Hörer. Mein Gast kann sich in fünf Minuten hundert Zahlen merken. Er heißt Valentin Krug und bringt anderen Menschen bei, wie man das macht. Herr Krug, hatten Sie schon als Kind ein besonderes Gedächtnis?"
    ],
    [
     "A",
     "Guten Tag! Nein, überhaupt nicht. Ich war in der Schule bekannt dafür, dass ich ständig etwas vergaß: Sportsachen, Hausaufgaben, einmal sogar meinen kleinen Bruder an der Bushaltestelle. In Latein bin ich fast sitzen geblieben, weil ich mir die Vokabeln nicht merken konnte."
    ],
    [
     "K",
     "Und wie kam die Wende?"
    ],
    [
     "A",
     "Mit neunzehn hatte ich einen Unfall und lag sechs Wochen im Krankenhaus. Mir war furchtbar langweilig. Mein Bettnachbar, ein pensionierter Zauberer, zeigte mir einen Trick, mit dem er sich ganze Kartenspiele merkte. Das hat mich nicht mehr losgelassen."
    ],
    [
     "K",
     "Können Sie uns den Trick verraten?"
    ],
    [
     "A",
     "Gern, er ist über zweitausend Jahre alt. Man geht in Gedanken durch die eigene Wohnung und legt an jedem Ort etwas ab. Wenn Sie Milch, Brot und Batterien kaufen wollen, stellen Sie sich vor, dass Milch aus dem Briefkasten läuft, auf dem Sofa ein Brot schläft und die Badewanne voller Batterien ist. Je verrückter das Bild ist, desto besser bleibt es im Kopf."
    ],
    [
     "K",
     "Wer besucht Ihre Kurse? Vor allem Studierende?"
    ],
    [
     "A",
     "Früher ja. Seit einigen Jahren kommen immer mehr Berufstätige, die sich Namen besser merken wollen. Einen Kunden nach einem Jahr mit Namen zu begrüßen, das macht Eindruck."
    ],
    [
     "K",
     "Im Handy steht doch alles. Wozu soll ich mir noch etwas merken?"
    ],
    [
     "A",
     "Das werde ich in jedem Kurs gefragt. Natürlich muss niemand mehr Telefonnummern auswendig lernen. Aber gute Ideen entstehen, wenn wir Dinge verbinden, die schon in unserem Kopf sind. Wer nichts im Kopf hat, der kann auch nichts verbinden."
    ],
    [
     "K",
     "Was machen die meisten Menschen beim Lernen falsch?"
    ],
    [
     "A",
     "Sie lesen denselben Text fünfmal. Das fühlt sich gut an, bringt aber wenig. Klappen Sie das Buch zu und erzählen Sie laut, was darin stand. Das ist anstrengend, und genau deshalb wirkt es."
    ],
    [
     "K",
     "Vergessen Sie selbst denn nie etwas?"
    ],
    [
     "A",
     "Doch, ständig! Heute Morgen habe ich meinen Regenschirm im Zug liegen lassen. Mein Gedächtnis ist nur so gut wie meine Aufmerksamkeit, und ich habe eben an unser Gespräch gedacht."
    ],
    [
     "K",
     "Das nehme ich als Kompliment. Vielen Dank, Herr Krug!"
    ]
   ],
   "Q": [
    [
     "Wie war Herr Krug als Schüler?",
     [
      "Er war sehr vergesslich.",
      "Er war in Latein der Beste.",
      "Er war oft allein."
     ]
    ],
    [
     "Wer hat ihm die Methode gezeigt?",
     [
      "Ein anderer Patient",
      "Ein Arzt im Krankenhaus",
      "Sein kleiner Bruder"
     ]
    ],
    [
     "Was ist bei der Methode wichtig?",
     [
      "Man stellt sich ungewöhnliche Bilder vor.",
      "Man geht dabei in der Wohnung herum.",
      "Man schreibt alles auf eine Liste."
     ]
    ],
    [
     "Wer kommt heute häufiger in seine Kurse?",
     [
      "Menschen, die im Beruf stehen",
      "Studierende vor den Prüfungen",
      "Rentner, die viel vergessen"
     ]
    ],
    [
     "Warum braucht man nach seiner Meinung trotz Handy ein gutes Gedächtnis?",
     [
      "Weil dadurch neue Ideen entstehen",
      "Weil man Telefonnummern wissen muss",
      "Weil Geräte oft kaputtgehen"
     ]
    ],
    [
     "Was rät er zum Lernen?",
     [
      "Den Inhalt mit eigenen Worten wiederzugeben",
      "Einen Text mehrmals gründlich zu lesen",
      "Nur kurze und einfache Texte zu benutzen"
     ]
    ]
   ]
  },
  "H3": {
   "i": "Sie hören im Radio ein Gespräch zum Thema „Hausaufgaben: notwendig oder überflüssig?“.",
   "s": [
    "Moderator",
    "Frau Yildiz, Schulleiterin",
    "Herr Kampmann, Vater"
   ],
   "D": [
    [
     "A",
     "Millionen Kinder sitzen jeden Nachmittag über ihren Heften. Muss das sein? Im Studio begrüße ich Frau Yildiz, die eine Grundschule leitet, und Herrn Kampmann, Vater von drei Kindern. Ich habe meine Hausaufgaben früher meistens im Bus abgeschrieben, das muss ich gestehen. Frau Yildiz, an Ihrer Schule gibt es keine mehr. Warum?"
    ],
    [
     "E",
     "Weil sie ungerecht sind. Manche Kinder haben Eltern, die ihnen helfen, andere sind nachmittags allein. Die Hausaufgabe misst dann nicht das Kind, sondern die Familie."
    ],
    [
     "T",
     "Das mag sein. Aber ohne Hausaufgaben erfahre ich überhaupt nicht mehr, was meine Kinder lernen. Wenn ich frage, höre ich nur: nichts Besonderes."
    ],
    [
     "E",
     "Dafür haben wir eine andere Lösung gefunden. Jeden Freitag bringen die Kinder eine Mappe mit ihren Arbeiten nach Hause. Die dürfen Sie gern in Ruhe anschauen."
    ],
    [
     "A",
     "Aber muss man nicht auch lernen, allein zu arbeiten? Später im Studium sagt einem ja niemand, was man tun soll."
    ],
    [
     "T",
     "Genau das ist mein Punkt. Mein Ältester ist aufs Gymnasium gewechselt und war völlig überfordert, weil er es nicht gewohnt war, selbst zu planen."
    ],
    [
     "E",
     "Selbstständigkeit üben wir auch, nur eben vormittags. Es gibt jeden Tag eine Stunde, in der die Kinder ihre Aufgaben selbst wählen. Eine Lehrerin ist dabei und kann helfen."
    ],
    [
     "T",
     "Das klingt gut, ich gebe es zu. Und unsere Abende sind tatsächlich friedlicher geworden. Früher gab es bei uns jeden zweiten Tag Tränen wegen Mathematik."
    ],
    [
     "A",
     "Dann sehe ich hier ja fast einen Konsens! Herr Kampmann, was wünschen Sie sich noch?"
    ],
    [
     "T",
     "Dass die Kinder wenigstens zu Hause lesen. Zehn Minuten am Abend, das sollte Pflicht sein."
    ],
    [
     "E",
     "Lesen ja, Pflicht nein. Sobald etwas Pflicht ist, verliert es seinen Zauber. Lesen Sie Ihren Kindern lieber vor, das wirkt am besten."
    ],
    [
     "A",
     "Mit diesem Tipp verabschiede ich mich. Vielen Dank für Ihren Besuch!"
    ]
   ],
   "Q": [
    [
     "Hausaufgaben benachteiligen einen Teil der Kinder.",
     1
    ],
    [
     "Als Schüler war ich nicht immer ehrlich.",
     0
    ],
    [
     "Ich möchte wissen, was im Unterricht passiert.",
     2
    ],
    [
     "Eigene Entscheidungen üben die Kinder am Vormittag.",
     1
    ],
    [
     "Ohne Hausaufgaben gibt es in der Familie weniger Streit.",
     2
    ],
    [
     "Zwang nimmt die Freude am Lesen.",
     1
    ]
   ]
  },
  "H4": {
   "i": "Sie hören einen Vortrag zum Thema „Fremdsprachen lernen als Erwachsener“.",
   "D": [
    [
     "E",
     "Guten Abend, meine Damen und Herren! Ich freue mich, dass der Saal so voll ist. Mein Name ist Ursula Bittner. Ich habe Sprachwissenschaft studiert, fünfzehn Jahre als Dolmetscherin gearbeitet und leite seit dem Frühjahr das Sprachenzentrum dieser Stadt. Heute möchte ich Ihnen Mut machen, noch einmal eine neue Sprache zu lernen."
    ],
    [
     "E",
     "Fast jeder glaubt, dass Kinder Sprachen viel schneller lernen. Das stimmt so nicht. Bei der Aussprache sind Kinder im Vorteil. Regeln und Wörter lernen Erwachsene in derselben Zeit aber sogar schneller, denn sie wissen schon, wie Sprache funktioniert. Kinder haben einfach mehr Zeit und weniger Angst."
    ],
    [
     "E",
     "Und damit bin ich beim größten Hindernis: der Angst vor Fehlern. Ich habe Teilnehmer erlebt, die nach drei Jahren Unterricht noch nie im Ausland ein Brot gekauft haben. Sie wollten erst perfekt sein. Wer auf die Perfektion wartet, wird nie sprechen."
    ],
    [
     "E",
     "Wie viel muss man lernen? Lieber jeden Tag eine Viertelstunde als am Samstag zwei Stunden. Unser Gehirn braucht Pausen, um Neues zu speichern. Verbinden Sie das Lernen mit etwas, das Sie ohnehin tun. Ich selbst habe Italienisch beim Bügeln gelernt. Seitdem denke ich bei jedem Hemd an unregelmäßige Verben."
    ],
    [
     "E",
     "Oft werde ich gefragt, ob Lernprogramme auf dem Handy einen Kurs ersetzen. Für Wörter sind sie wunderbar. Aber ein Programm merkt nicht, wenn Sie traurig sind, und es lacht nicht über Ihre Witze. Sprache ist Begegnung. Suchen Sie sich also echte Gesprächspartner."
    ],
    [
     "E",
     "Ein Wort zum Alter: In meinem Arabischkurs sitzt eine Dame von einundachtzig Jahren. Sie hat angefangen, weil ihr neuer Nachbar aus Syrien kommt. Inzwischen trinken die beiden jeden Mittwoch zusammen Tee. Sie braucht etwas länger als die anderen, aber sie hat noch keine einzige Stunde versäumt."
    ],
    [
     "E",
     "Und bitte vergleichen Sie sich nicht mit anderen. Es wird immer jemanden geben, der schneller ist. Vergleichen Sie sich mit sich selbst vor einem halben Jahr. Nehmen Sie heute einen kurzen Text auf und hören Sie ihn sich im Sommer wieder an. Sie werden lachen und stolz sein."
    ],
    [
     "E",
     "Zum Schluss noch etwas Praktisches. Nächste Woche können Sie bei uns kostenlos an Probestunden in neun Sprachen teilnehmen. Eine Anmeldung ist nicht nötig, kommen Sie einfach vorbei. Das Programm finden Sie auf Ihren Stühlen. Vielen Dank fürs Zuhören!"
    ]
   ],
   "Q": [
    [
     "Seit wann leitet Frau Bittner das Sprachenzentrum?",
     [
      "Seit dem Frühjahr",
      "Seit fünfzehn Jahren",
      "Seit ihrem Studium"
     ]
    ],
    [
     "Worin sind Kinder nach ihrer Meinung besser?",
     [
      "In der Aussprache",
      "Beim Verstehen von Regeln",
      "Beim Lernen neuer Wörter"
     ]
    ],
    [
     "Was ist das größte Problem vieler Erwachsener?",
     [
      "Sie wollen keine Fehler machen.",
      "Sie reisen zu selten ins Ausland.",
      "Sie besuchen zu wenig Unterricht."
     ]
    ],
    [
     "Wie sollte man am besten lernen?",
     [
      "Täglich eine kurze Zeit",
      "Zwei Stunden am Wochenende",
      "Nur dann, wenn man Lust hat"
     ]
    ],
    [
     "Was sagt sie über Lernprogramme?",
     [
      "Sie eignen sich gut für den Wortschatz.",
      "Sie sind besser als ein teurer Kurs.",
      "Sie helfen gegen die Angst vor Gesprächen."
     ]
    ],
    [
     "Warum lernt die alte Dame Arabisch?",
     [
      "Wegen eines Nachbarn",
      "Wegen einer Reise nach Syrien",
      "Wegen ihrer Enkelkinder"
     ]
    ],
    [
     "Mit wem soll man sich vergleichen?",
     [
      "Mit dem eigenen früheren Können",
      "Mit den schnellsten Teilnehmern",
      "Mit Menschen im gleichen Alter"
     ]
    ],
    [
     "Was kann man nächste Woche machen?",
     [
      "Ohne Anmeldung Sprachen ausprobieren",
      "Einen Kurs zum halben Preis buchen",
      "Das Programm am Eingang abholen"
     ]
    ]
   ]
  },
  "S1": {
   "t": "Lernen im Internet",
   "i": "Sie schreiben einen Forumsbeitrag zum Thema „Digitaler Unterricht statt Klassenzimmer“.",
   "p": [
    "Äußern Sie Ihre Meinung zum Lernen im Internet.",
    "Nennen Sie Gründe, warum viele Menschen lieber zu Hause lernen.",
    "Nennen Sie andere Möglichkeiten, etwas Neues zu lernen.",
    "Nennen Sie Vorteile dieser Möglichkeiten."
   ],
   "m": "Immer mehr Kurse finden heute im Internet statt. Ich sehe diese Entwicklung grundsätzlich positiv, obwohl sie auch Schwächen hat.\n\nViele Menschen lernen lieber zu Hause, weil sie sich ihre Zeit frei einteilen können. Wer auf dem Land wohnt oder kleine Kinder hat, spart sich außerdem den weiten Weg. Nicht zuletzt sind digitale Kurse oft billiger als Unterricht in einer Schule.\n\nEs gibt jedoch auch andere Möglichkeiten. Man kann zum Beispiel einen Kurs an der Volkshochschule besuchen, eine Lerngruppe gründen oder sich mit einem Partner treffen, der die Sprache spricht.\n\nDer größte Vorteil ist der persönliche Kontakt. In einer Gruppe motiviert man sich gegenseitig, und falls man etwas nicht versteht, kann man sofort nachfragen. Zudem entstehen dabei nicht selten Freundschaften.\n\nMeiner Ansicht nach sollte man beide Formen verbinden: Einerseits kann man Wörter und Regeln gut allein am Computer üben, andererseits braucht man für das Sprechen echte Menschen. So lernt man nicht nur schneller, sondern auch mit mehr Freude."
  },
  "S2": {
   "i": "Sie besuchen an der Universität ein Seminar. Nächste Woche sollen Sie ein Referat halten, aber Ihr Computer ist kaputtgegangen und Sie haben einen Teil Ihrer Arbeit verloren. Schreiben Sie eine Nachricht an Ihre Dozentin, Frau Professor Albrecht.",
   "p": [
    "Zeigen Sie Verständnis dafür, dass Termine im Seminar wichtig sind.",
    "Beschreiben Sie Ihre Situation.",
    "Machen Sie einen Vorschlag für eine Lösung.",
    "Bitten Sie um eine Antwort."
   ],
   "m": "Sehr geehrte Frau Professor Albrecht,\n\nam kommenden Dienstag soll ich in Ihrem Seminar mein Referat halten. Mir ist bewusst, dass der Plan für das Semester feststeht und Änderungen für alle unangenehm sind.\n\nLeider ist gestern mein Computer kaputtgegangen. Dabei habe ich ungefähr die Hälfte meiner Präsentation verloren, weil ich die letzten Seiten noch nicht gespeichert hatte. Bis Dienstag kann ich den Teil nicht in guter Qualität neu schreiben.\n\nIch habe deshalb mit Herrn Dorn gesprochen, der sein Referat eine Woche später halten soll. Er ist schon fertig und wäre bereit, mit mir zu tauschen. Falls das nicht möglich ist, könnte ich am Dienstag auch nur den ersten Teil vorstellen und den Rest schriftlich nachreichen.\n\nWelche Lösung wäre Ihnen lieber? Für eine kurze Antwort wäre ich Ihnen sehr dankbar.\n\nMit freundlichen Grüßen\n[Ihr Name]"
  },
  "P1": [
   [
    "Eine Fremdsprache lernen",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Sprachkurs, Aufenthalt im Ausland, Lernen im Internet).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ],
   [
    "Lernen im Erwachsenenalter",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Abendkurs, Studium, Lernen im Beruf).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ]
  ],
  "P2": {
   "q": "Sollten Noten in der Schule abgeschafft werden?",
   "p": [
    "Motivation der Schülerinnen und Schüler",
    "Druck und Angst",
    "Vergleich von Leistungen",
    "Situation in Ihrem Heimatland"
   ]
  }
 },
 {
  "n": 7,
  "t": "Unterwegs",
  "G": [
   [
    "Haben Sie sich die Adresse dieses ___ notiert?",
    [
     "Touristen",
     "Tourist",
     "Tourists",
     "Touristens"
    ],
    "n-Deklination: der Tourist, des Touristen"
   ],
   [
    "Ich habe den ___ gegenüber gefragt, ob der Platz noch frei ist.",
    [
     "Herrn",
     "Herr",
     "Herren",
     "Herrs"
    ],
    "n-Deklination: der Herr, den Herrn; Plural: die Herren"
   ],
   [
    "Der Reiseleiter half einem ___, den schweren Koffer zu tragen.",
    [
     "Kunden",
     "Kunde",
     "Kundem",
     "Kundes"
    ],
    "n-Deklination im Dativ: der Kunde, einem Kunden"
   ],
   [
    "Die Schreibweise des ___ auf der Fahrkarte ist leider falsch.",
    [
     "Namens",
     "Name",
     "Names",
     "Namen"
    ],
    "der Name hat im Genitiv die Endung -ns: des Namens"
   ],
   [
    "Der gerade ___ Zug fährt heute weiter nach Wien.",
    [
     "einfahrende",
     "einfahrend",
     "eingefahren",
     "einfahrenden"
    ],
    "Partizip I als Adjektiv, Nominativ maskulin nach der: -e"
   ],
   [
    "Die im letzten Jahr ___ Brücke ist schon wieder gesperrt.",
    [
     "gebaute",
     "bauende",
     "gebauten",
     "gebaut"
    ],
    "Partizip II mit passiver Bedeutung: die Brücke, die gebaut wurde"
   ],
   [
    "Wegen der ___ Straße mussten wir einen Umweg fahren.",
    [
     "gesperrten",
     "sperrenden",
     "gesperrte",
     "gesperrter"
    ],
    "Partizip II als Adjektiv, Genitiv feminin nach der: -en"
   ],
   [
    "Die soeben ___ Passagiere warten auf ihr Gepäck.",
    [
     "gelandeten",
     "landeten",
     "gelandete",
     "gelandet"
    ],
    "Partizip II von landen als Adjektiv, Nominativ Plural nach die: -en"
   ],
   [
    "Hinter mir im Flugzeug saß ein laut ___ Kind.",
    [
     "weinendes",
     "weinende",
     "geweintes",
     "weinenden"
    ],
    "Partizip I: ein Kind, das weint; Nominativ neutral nach ein: -es"
   ],
   [
    "Unser Hotel liegt direkt ___ Strand, nur wenige Schritte vom Wasser entfernt.",
    [
     "am",
     "an den",
     "ans",
     "zum"
    ],
    "Wo? an + Dativ: am Strand"
   ],
   [
    "Im Sommer fahren wir jedes Jahr ___ Meer.",
    [
     "ans",
     "am",
     "im",
     "beim"
    ],
    "Wohin? an + Akkusativ: ans Meer"
   ],
   [
    "Gehen Sie immer den Fluss ___, dann sehen Sie bald die Burg.",
    [
     "entlang",
     "gegenüber",
     "durch",
     "herum"
    ],
    "entlang steht nach dem Nomen im Akkusativ."
   ],
   [
    "___ des Stadtzentrums gibt es kaum Parkplätze.",
    [
     "Innerhalb",
     "In",
     "Zwischen",
     "Durch"
    ],
    "innerhalb + Genitiv"
   ],
   [
    "Das Reisebüro befindet sich gegenüber ___ Bahnhof.",
    [
     "dem",
     "den",
     "des",
     "der"
    ],
    "gegenüber + Dativ; der Bahnhof: dem Bahnhof"
   ],
   [
    "Nächstes Jahr fliegen wir ___ Schweiz.",
    [
     "in die",
     "nach",
     "in der",
     "zur"
    ],
    "Länder mit Artikel: Wohin? in + Akkusativ"
   ]
  ],
  "L1": {
   "i": "Sie lesen in einem Forum, wie Menschen reisen.",
   "P": [
    [
     "Wiebke",
     "Ich bin beruflich fast hundert Tage im Jahr unterwegs. Von den Städten sehe ich meistens nur den Bahnhof und einen Konferenzraum. Deshalb habe ich mir angewöhnt, morgens um sechs eine Stunde durch die Straßen zu laufen, bevor die Termine beginnen. So habe ich Lissabon im Regen und Oslo im Schnee kennengelernt. Im eigenen Urlaub fahre ich dagegen nirgendwohin. Da genieße ich einfach meinen Balkon."
    ],
    [
     "Rafael",
     "Nach dem Abitur bin ich ohne Plan losgefahren, nur mit dem Rucksack und achthundert Euro. In Griechenland war das Geld weg. Ich habe dann bei einem Bauern Oliven geerntet und durfte dafür bei seiner Familie wohnen. Aus zwei Wochen wurden fünf Monate. Meine Eltern haben sich furchtbare Sorgen gemacht. Heute spreche ich fließend Griechisch und besuche die Familie jedes Jahr."
    ],
    [
     "Hilde",
     "Seit dem Tod meines Mannes verreise ich nur noch in der Gruppe. Allein im Restaurant zu sitzen, ist nichts für mich. Es gibt Anbieter, die sich auf Reisende über sechzig spezialisiert haben. Alles ist organisiert, vom Koffer bis zur Theaterkarte. Meine Kinder finden das langweilig, aber ich habe dabei zwei gute Freundinnen gefunden. Mit ihnen telefoniere ich jeden Sonntag."
    ],
    [
     "Joscha",
     "Vor vier Jahren habe ich beschlossen, nicht mehr zu fliegen, und zwar wegen des Klimas. Am Anfang haben meine Freunde die Augen verdreht. Letzten Sommer bin ich mit dem Zug bis nach Istanbul gefahren, vier Tage lang. In den Abteilen habe ich mehr Menschen kennengelernt als in zehn Urlauben davor. Billiger als ein Flug war es leider nicht, im Gegenteil. Das sollte die Politik endlich ändern."
    ]
   ],
   "Q": [
    [
     "Wer hat auf einer Reise eine Sprache gelernt?",
     1
    ],
    [
     "Wer verzichtet aus Überzeugung auf ein Verkehrsmittel?",
     3
    ],
    [
     "Wer bleibt in den Ferien am liebsten zu Hause?",
     0
    ],
    [
     "Wer mag es, wenn andere alles vorbereiten?",
     2
    ],
    [
     "Wer musste unterwegs arbeiten, um weiter reisen zu können?",
     1
    ],
    [
     "Wer findet umweltfreundliches Reisen zu teuer?",
     3
    ],
    [
     "Wer nutzt die frühen Stunden, um etwas zu sehen?",
     0
    ],
    [
     "Wer möchte unterwegs nicht einsam sein?",
     2
    ],
    [
     "Wer ist länger geblieben als geplant?",
     1
    ]
   ]
  },
  "L2": {
   "h": "Der Nachtzug kommt zurück",
   "x": [
    "Abends in Hamburg einsteigen und morgens in Zürich aufwachen: Vor zwanzig Jahren war das ganz normal. {1} Die Strecken lohnten sich nicht mehr, weil Flüge für neununddreißig Euro zu haben waren.",
    "Seit Kurzem ändert sich das Bild. {2} Auf manchen Verbindungen muss man inzwischen Monate im Voraus buchen, um noch ein Bett zu bekommen.",
    "Für viele Fahrgäste ist die Umwelt der wichtigste Grund. {3} Man spart eine Übernachtung im Hotel und kommt mitten in der Stadt an statt an einem weit entfernten Flughafen.",
    "Bequem ist die Reise aber nicht immer. {4} Wer einen leichten Schlaf hat, sollte Ohrstöpsel einpacken oder das teurere Einzelabteil wählen.",
    "Den Bahnen selbst fehlt es vor allem an Wagen. {5} Neue sind zwar bestellt, doch bis sie fahren, werden noch einige Jahre vergehen.",
    "Die Studentin Alma Berg stört das wenig. {6} In dem alten Speisewagen habe sie einmal bis drei Uhr früh mit einem Musiker aus Bologna diskutiert, erzählt sie. So etwas erlebe man im Flugzeug nie."
   ],
   "S": [
    "Dann wurden fast alle Nachtzüge abgeschafft.",
    "Die Nachfrage ist so groß wie seit Langem nicht mehr.",
    "Andere schätzen eher die praktischen Vorteile.",
    "In einem Abteil liegen bis zu sechs Personen, und irgendjemand schnarcht immer.",
    "Viele von ihnen stammen noch aus den Siebzigerjahren.",
    "Für sie gehört das Unperfekte einfach dazu.",
    "Deswegen dürfen in den Zügen keine Musiker mehr mitfahren.",
    "Danach wurde der Flughafen um eine Landebahn erweitert."
   ]
  },
  "L3": {
   "h": "Post vom Ende der Welt",
   "x": [
    "Die Insel Trollholm hat im Winter elf Einwohner, vierhundert Schafe und einen Briefkasten. Seit vier Jahren gehört auch Lennart Voss dazu, früher Bankangestellter in Frankfurt. Zweimal pro Woche steigt er in ein kleines Boot und bringt Pakete, Zeitungen und Medikamente von der Hauptinsel herüber. Sein Büro ist jetzt das Meer.",
    "Dass er hier gelandet ist, war nicht geplant. Voss wollte eigentlich nur drei Tage wandern. Dann wurde das Wetter so schlecht, dass kein Schiff mehr fuhr. Neun Tage saß er fest, wohnte bei der Lehrerin Solveig und half ihr, das Dach zu reparieren. „Als das Schiff endlich kam, hätte ich mich freuen müssen“, sagt er. „Stattdessen war ich traurig.“ Ein Jahr später kündigte er.",
    "Die Einheimischen warteten erst einmal ab. Viele Fremde waren schon mit großen Plänen gekommen und nach dem ersten Winter wieder verschwunden. Man grüßte ihn freundlich, lud ihn aber nicht ein. Das änderte sich, als Voss bei Sturm hinausfuhr, um einem kranken Fischer ein Medikament zu holen. Am nächsten Abend standen drei Torten vor seiner Tür.",
    "Das Leben ist einfacher geworden, aber keineswegs leichter. Zum Zahnarzt braucht er einen ganzen Tag. Frisches Gemüse gibt es im Januar kaum, und wenn das Internet ausfällt, dann manchmal für eine Woche. Am meisten hat er allerdings unterschätzt, wie dunkel es ist. Im Dezember geht die Sonne erst gegen zehn Uhr auf und verschwindet am frühen Nachmittag wieder.",
    "Trotzdem bekommt er jede Woche Briefe von Menschen, die ebenfalls aussteigen möchten. Voss beantwortet sie alle mit der Hand. Er rät niemandem ab, stellt aber immer dieselbe Frage: „Wovor laufen Sie weg?“ Wer vor sich selbst fliehe, werde auf einer Insel nicht glücklich, denn dort sei man mit sich allein.",
    "Im Sommer kommen inzwischen mehr Wanderer nach Trollholm, auch wegen eines Films über den Postboten. Darüber sind nicht alle froh. Voss selbst fährt in dieser Zeit am liebsten nach Frankfurt. Nach zwei Wochen Lärm, sagt er, wisse er wieder genau, warum er gegangen sei."
   ],
   "Q": [
    [
     "Was macht Lennart Voss auf der Insel?",
     [
      "Er versorgt die Bewohner mit Lieferungen.",
      "Er arbeitet für eine Bank im Internet.",
      "Er kümmert sich um die vielen Schafe."
     ]
    ],
    [
     "Warum blieb er beim ersten Besuch länger?",
     [
      "Er konnte wegen des Wetters nicht abfahren.",
      "Er hatte der Lehrerin seine Hilfe versprochen.",
      "Er wollte die ganze Insel zu Fuß erkunden."
     ]
    ],
    [
     "Wie gewann er das Vertrauen der Bewohner?",
     [
      "Er half in einer gefährlichen Situation.",
      "Er lud alle zum Kuchenessen ein.",
      "Er blieb länger als einen Winter."
     ]
    ],
    [
     "Was hatte er sich nicht so schwierig vorgestellt?",
     [
      "Die kurzen Tage im Winter",
      "Den weiten Weg zum Zahnarzt",
      "Das Leben ohne Internet"
     ]
    ],
    [
     "Was rät er Menschen, die ihm schreiben?",
     [
      "Über ihre Gründe nachzudenken",
      "Zuerst im Sommer zu kommen",
      "Auf keinen Fall zu kündigen"
     ]
    ],
    [
     "Was sagt der Text über den Sommer?",
     [
      "Voss verlässt dann gern die Insel.",
      "Voss führt dann viele Wanderer.",
      "Voss dreht dann einen neuen Film."
     ]
    ]
   ]
  },
  "L4": {
   "i": "Eine Zeitschrift fragt: Sollten beliebte Reiseziele die Zahl der Touristen begrenzen?",
   "T": [
    "Ich wohne in einer Altstadt, in der an manchen Tagen auf jeden Bewohner fünf Besucher kommen. Die Bäckerei ist weg, dafür gibt es sieben Läden mit Kühlschrankmagneten. So kann man hier bald nicht mehr leben.",
    "Meine Familie vermietet seit drei Generationen Zimmer. Ohne Gäste hätten wir kein Einkommen, und den Köchen, Busfahrern und Verkäuferinnen geht es genauso. Eine Grenze würde viele von uns arbeitslos machen.",
    "Eine begrenzte Zahl von Eintrittskarten würde bedeuten, dass am Ende nur noch Reiche reisen. Als Krankenpfleger spare ich zwei Jahre für eine große Reise. Schöne Orte müssen für alle da sein.",
    "Statt etwas zu verbieten, sollte man die Leute besser verteilen. Im November ist es in Venedig wunderbar leer. Mit günstigeren Preisen könnte man viele überzeugen, außerhalb der Ferien zu kommen.",
    "In dem Nationalpark, in dem ich arbeite, wachsen Pflanzen, die es sonst nirgends gibt. Wenn täglich Tausende darüberlaufen, sind sie in zehn Jahren verschwunden. Die Natur braucht Ruhe, das ist keine Frage des Geldes.",
    "Ich habe letztes Jahr drei Stunden vor einem berühmten Turm gestanden. Oben war es so voll, dass ich nur Rücken gesehen habe. Mit weniger Besuchern hätte jeder Einzelne mehr davon.",
    "Beim Kofferpacken lege ich immer alles auf das Bett und nehme dann die Hälfte wieder heraus. Vermisst habe ich noch nie etwas. Mein Rücken dankt es mir.",
    "Früher haben wir Ansichtskarten geschrieben. Heute schickt mein Enkel Fotos vom Frühstück aus Thailand. Eine richtige Karte im Briefkasten ist mir aber lieber."
   ],
   "H": [
    "Die Einwohner leiden",
    "Viele Menschen leben davon",
    "Reisen darf kein Luxus werden",
    "Lieber zu anderen Zeiten kommen",
    "Zum Schutz der Umwelt",
    "Auch die Besucher hätten Vorteile"
   ]
  },
  "L5": {
   "h": "Beförderungsbedingungen der Regionalbahn Nordwest",
   "i": "Sie möchten mit der Regionalbahn fahren und lesen die Beförderungsbedingungen.",
   "H": [
    "Verspätung und Entschädigung",
    "Mitnahme von Fahrrädern",
    "Fahren ohne gültige Fahrkarte",
    "Fundsachen",
    "Gruppenreisen",
    "Mitnahme von Tieren",
    "Verkauf von Fahrkarten",
    "Sitzplatzreservierung"
   ],
   "P": [
    "Erreicht ein Zug den Zielbahnhof mehr als 60 Minuten nach der planmäßigen Zeit, werden 25 Prozent des Fahrpreises erstattet. Der Antrag ist innerhalb eines Jahres schriftlich zu stellen. Kein Anspruch besteht, wenn die Ursache außerhalb des Bahnbetriebs liegt.",
    "Räder dürfen nur in den dafür gekennzeichneten Wagen abgestellt werden. Hierfür ist eine zusätzliche Karte zu lösen. Zwischen 6 und 9 Uhr ist der Transport montags bis freitags ausgeschlossen. Rollstühle und Kinderwagen haben stets Vorrang.",
    "Wer bei einer Kontrolle kein Ticket vorzeigen kann, hat einen erhöhten Betrag von 60 Euro zu zahlen. Er ermäßigt sich auf 7 Euro, wenn innerhalb einer Woche nachgewiesen wird, dass man zum Zeitpunkt der Fahrt eine persönliche Monatskarte besaß."
   ]
  },
  "H1": [
   {
    "D": [
     [
      "E",
      "Reisebüro Sonnenschein, Petersen am Apparat."
     ],
     [
      "A",
      "Guten Tag, hier ist Walther. Wir hatten bei Ihnen eine Woche Kreta gebucht. Jetzt hat sich meine Frau den Fuß gebrochen."
     ],
     [
      "E",
      "Oh, das tut mir leid! Haben Sie eine Reiseversicherung abgeschlossen?"
     ],
     [
      "A",
      "Ja, zum Glück. Eigentlich möchten wir aber gar nicht absagen, sondern im Herbst fahren."
     ],
     [
      "E",
      "Das lässt sich machen. Das Hotel hat im Oktober noch Zimmer, der Flug wird nur etwas teurer. Schicken Sie mir bitte das Attest vom Arzt, dann kümmere ich mich darum."
     ]
    ],
    "rf": [
     "Herr Walther möchte die Reise absagen.",
     0
    ],
    "q": [
     "Was braucht Frau Petersen?",
     [
      "Eine Bescheinigung vom Arzt",
      "Die Nummer der Versicherung",
      "Eine neue Zahlung für das Hotel"
     ]
    ]
   },
   {
    "D": [
     [
      "K",
      "Na, wie war die Fahrradtour an der Donau?"
     ],
     [
      "T",
      "Herrlich, bis auf den dritten Tag. Da hatte ich zwei Reifenpannen, und mein Handy war leer. Ich musste acht Kilometer schieben."
     ],
     [
      "K",
      "Du Armer! Hat dir denn niemand geholfen?"
     ],
     [
      "T",
      "Doch, eine Bäuerin. Sie hat mich mit dem Traktor ins nächste Dorf mitgenommen und mir noch einen Apfelkuchen eingepackt. Ich habe ihr gestern eine Karte geschrieben."
     ],
     [
      "K",
      "Siehst du, die besten Geschichten passieren, wenn etwas schiefgeht."
     ]
    ],
    "rf": [
     "Dem Mann hat die Reise insgesamt gefallen.",
     1
    ],
    "q": [
     "Wie kam der Mann ins nächste Dorf?",
     [
      "Mit einem Traktor",
      "Zu Fuß",
      "Mit dem reparierten Fahrrad"
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Verehrte Fahrgäste, wir begrüßen Sie im Schnellzug nach München. Wegen einer Störung an einem Signal haben wir den Bahnhof mit fünfundzwanzig Minuten Verspätung verlassen. Reisende nach Salzburg erreichen ihren Anschluss in Augsburg trotzdem, der Zug wartet dort auf Sie. Der Anschluss nach Lindau wird leider nicht erreicht. Bitte wenden Sie sich an das Personal am Bahnsteig. Unser Restaurant finden Sie heute in Wagen elf. Wir bitten um Ihr Verständnis und wünschen eine angenehme Fahrt."
     ]
    ],
    "rf": [
     "Fahrgäste nach Salzburg müssen einen späteren Zug nehmen.",
     0
    ],
    "q": [
     "Warum ist der Zug verspätet?",
     [
      "Wegen eines technischen Problems",
      "Wegen eines anderen Zuges",
      "Wegen schlechten Wetters"
     ]
    ]
   },
   {
    "D": [
     [
      "A",
      "Frau Hagen, ich habe gehört, Sie fahren nächste Woche zur Messe nach Mailand?"
     ],
     [
      "K",
      "Ja, am Montag, mit dem Zug. Ich muss allerdings noch ein Hotel finden, alles in der Nähe ist ausgebucht."
     ],
     [
      "A",
      "Fragen Sie doch meinen Cousin. Er vermietet ein kleines Apartment, zwanzig Minuten mit der U-Bahn vom Messegelände."
     ],
     [
      "K",
      "Das wäre ja ein Traum! Meinen Sie, es ist noch frei?"
     ],
     [
      "A",
      "Ich rufe ihn in der Mittagspause an und sage Ihnen dann Bescheid."
     ]
    ],
    "rf": [
     "Frau Hagen fliegt am Montag nach Mailand.",
     0
    ],
    "q": [
     "Was will der Kollege tun?",
     [
      "Wegen einer Unterkunft nachfragen",
      "Frau Hagen seine Wohnung geben",
      "Ein Hotel an der Messe reservieren"
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Hier ist die Autovermietung Blitz, guten Abend, Herr Sommerfeld. Sie haben gestern Ihren Wagen bei uns am Flughafen zurückgegeben. Beim Putzen haben wir unter dem Beifahrersitz eine Sonnenbrille und ein Buch gefunden. Wir heben beides vier Wochen für Sie auf. Sie können die Sachen im Büro abholen, oder wir schicken sie Ihnen zu. In diesem Fall bräuchten wir Ihre Adresse und berechnen sechs Euro für das Porto. Rufen Sie uns einfach zurück. Danke!"
     ]
    ],
    "rf": [
     "Herr Sommerfeld hat etwas im Auto vergessen.",
     1
    ],
    "q": [
     "Was kostet sechs Euro?",
     [
      "Der Versand der Sachen",
      "Die Reinigung des Wagens",
      "Das Aufheben für vier Wochen"
     ]
    ]
   }
  ],
  "H2": {
   "i": "Sie hören im Radio ein Interview mit einer Lokführerin.",
   "D": [
    [
     "A",
     "Willkommen bei „Menschen auf Schienen“. Neben mir sitzt Franziska Lohmann. Sie fährt Züge mit bis zu achthundert Menschen durchs Land. Frau Lohmann, war das Ihr Kindheitstraum?"
    ],
    [
     "K",
     "Gar nicht! Ich habe Friseurin gelernt und zehn Jahre in dem Beruf gearbeitet. Dann bekam ich eine Allergie gegen die Färbemittel und musste aufhören. In der Straßenbahn sah ich ein Plakat: Wir suchen Lokführer. Da dachte ich, warum eigentlich nicht Lokführerinnen?"
    ],
    [
     "A",
     "Wie lange dauerte die Ausbildung?"
    ],
    [
     "K",
     "Knapp ein Jahr. Die Technik war für mich kein Problem. Anstrengend waren die Vorschriften, Hunderte Seiten! Ich habe sie meiner Mutter beim Kochen vorgelesen. Sie könnte die Prüfung vermutlich auch bestehen."
    ],
    [
     "A",
     "Wie reagieren die Fahrgäste, wenn eine Frau vorne sitzt?"
    ],
    [
     "K",
     "Heute meistens normal. Am Anfang ist einmal ein älterer Herr wieder ausgestiegen. Zwei Wochen später stand er mit Blumen am Bahnsteig und hat sich entschuldigt. Seitdem winkt er mir immer zu."
    ],
    [
     "A",
     "Was gefällt Ihnen an der Arbeit am besten?"
    ],
    [
     "K",
     "Der frühe Morgen. Wenn ich um fünf Uhr losfahre und die Sonne über den Feldern aufgeht, gehört mir die Welt allein. Viele Kollegen mögen den Schichtdienst nicht, ich schon. Nur Weihnachten tut manchmal weh."
    ],
    [
     "A",
     "Gibt es etwas, das Ihnen Angst macht?"
    ],
    [
     "K",
     "Menschen, die über die Gleise laufen, um eine Minute zu sparen. Ein Zug braucht bei hohem Tempo über einen Kilometer, bis er steht. Ich kann nicht ausweichen. Deshalb gehe ich in Schulen und erkläre das den Kindern."
    ],
    [
     "A",
     "Alle schimpfen über Verspätungen. Trifft Sie das persönlich?"
    ],
    [
     "K",
     "Früher ja. Inzwischen habe ich gelernt, dass Schweigen das Schlimmste ist. Wenn ich durchsage, warum wir stehen, werden die Leute sofort ruhiger. Einmal habe ich in einer langen Pause ein Rätsel über den Lautsprecher gestellt. Der ganze Zug hat mitgeraten."
    ],
    [
     "A",
     "Glauben Sie, dass Züge bald ohne Menschen fahren?"
    ],
    [
     "K",
     "Technisch vielleicht. Aber ein Computer stellt keine Rätsel! Ich mache mir jedenfalls keine Sorgen um meinen Arbeitsplatz. Im Gegenteil, uns fehlen überall Leute."
    ],
    [
     "A",
     "Frau Lohmann, immer freie Fahrt für Sie!"
    ]
   ],
   "Q": [
    [
     "Warum gab Frau Lohmann ihren ersten Beruf auf?",
     [
      "Aus gesundheitlichen Gründen",
      "Aus Langeweile",
      "Aus finanziellen Gründen"
     ]
    ],
    [
     "Was war in der Ausbildung mühsam?",
     [
      "Das Lernen der vielen Regeln",
      "Das Verstehen der Technik",
      "Die lange Dauer der Ausbildung"
     ]
    ],
    [
     "Was erzählt sie über einen älteren Herrn?",
     [
      "Er hat seine Meinung geändert.",
      "Er steigt immer noch aus ihrem Zug aus.",
      "Er hat ihr bei der Prüfung geholfen."
     ]
    ],
    [
     "Was mag sie an ihrem Beruf besonders?",
     [
      "Die Stimmung am frühen Morgen",
      "Die freien Tage an Weihnachten",
      "Die Gespräche mit den Kollegen"
     ]
    ],
    [
     "Warum geht sie in Schulen?",
     [
      "Um vor Gefahren zu warnen",
      "Um neue Lokführer zu finden",
      "Um über Verspätungen zu sprechen"
     ]
    ],
    [
     "Was hilft nach ihrer Erfahrung bei Verspätungen?",
     [
      "Die Fahrgäste zu informieren",
      "Geduldig zu schweigen",
      "Kostenlose Getränke zu verteilen"
     ]
    ]
   ]
  },
  "H3": {
   "i": "Sie hören im Radio ein Gespräch zum Thema „Brauchen wir in der Stadt noch ein eigenes Auto?“.",
   "s": [
    "Moderatorin",
    "Herr Wendland, Handwerker",
    "Frau Tran, Verkehrsforscherin"
   ],
   "D": [
    [
     "K",
     "Im Durchschnitt steht ein Auto dreiundzwanzig Stunden am Tag still. Lohnt sich das noch? Meine Gäste sind heute Herr Wendland, der als Fliesenleger arbeitet, und die Verkehrsforscherin Frau Tran. Herr Wendland, könnten Sie auf Ihr Auto verzichten?"
    ],
    [
     "A",
     "Auf keinen Fall. Ich transportiere jeden Tag zweihundert Kilo Material. Zeigen Sie mir die Straßenbahn, in die ich damit einsteigen kann!"
    ],
    [
     "E",
     "Niemand will Ihnen den Lieferwagen wegnehmen. Es geht um die vielen anderen. Fast die Hälfte aller Autofahrten in der Stadt ist kürzer als fünf Kilometer. Diese Strecken schafft man bequem mit dem Rad."
    ],
    [
     "K",
     "Ich habe mein Auto vor zwei Jahren verkauft, nachdem ich ausgerechnet hatte, was es im Monat kostet. Seitdem miete ich bei Bedarf eines. Im Regen fluche ich manchmal trotzdem."
    ],
    [
     "A",
     "Für Junge mag das gehen. Meine Mutter ist achtundsiebzig, und die nächste Haltestelle ist einen Kilometer entfernt. Ohne mich käme sie nicht einmal zum Friedhof."
    ],
    [
     "E",
     "Da haben Sie völlig recht, und deshalb brauchen wir kleine Busse, die man wie ein Taxi rufen kann. In einem Versuch, den ich begleite, nutzen vor allem ältere Menschen dieses Angebot."
    ],
    [
     "A",
     "Das würde ich meiner Mutter sofort empfehlen. Mich ärgert aber, dass überall Parkplätze gestrichen werden, bevor es solche Busse gibt. Das ist die falsche Reihenfolge."
    ],
    [
     "E",
     "Verständlich. Allerdings zeigt die Erfahrung: Solange Parken billig ist, steigt niemand um. Ein Stellplatz an der Straße kostet hier im Jahr weniger als eine Monatskarte für den Bus."
    ],
    [
     "K",
     "Wirklich? Das wusste ich nicht."
    ],
    [
     "A",
     "Dann sollen meinetwegen die bezahlen, die zwei Wagen vor der Tür haben. Aber wer beruflich fahren muss, braucht eine Ausnahme."
    ],
    [
     "E",
     "Damit könnte ich gut leben."
    ],
    [
     "K",
     "Und ich habe etwas gelernt. Herzlichen Dank an Sie beide!"
    ]
   ],
   "Q": [
    [
     "Ich brauche mein Fahrzeug, um schwere Dinge zu befördern.",
     1
    ],
    [
     "Ein eigenes Auto war mir zu teuer.",
     0
    ],
    [
     "Viele Wege in der Stadt sind eigentlich kurz.",
     2
    ],
    [
     "Man sollte zuerst neue Angebote schaffen und dann Parkplätze abbauen.",
     1
    ],
    [
     "Parken müsste mehr kosten, damit sich etwas ändert.",
     2
    ],
    [
     "Für Berufstätige mit Fahrzeug muss es besondere Regeln geben.",
     1
    ]
   ]
  },
  "H4": {
   "i": "Sie hören einen Vortrag zum Thema „Zu Fuß durch Europa“.",
   "D": [
    [
     "T",
     "Guten Abend zusammen! Schön, dass Sie da sind. Mein Name ist Gregor Anders. Vor drei Jahren bin ich von meiner Haustür in Kiel bis nach Sizilien gelaufen, dreitausendzweihundert Kilometer. Ich war damals zweiundfünfzig und kein Sportler, sondern Steuerberater mit Rückenproblemen."
    ],
    [
     "T",
     "Warum macht man so etwas? Mein bester Freund war plötzlich gestorben. Wir hatten immer gesagt: Wenn wir in Rente sind, wandern wir nach Italien. Da habe ich verstanden, dass man manche Dinge nicht verschieben darf. Meine Chefin gab mir sieben Monate unbezahlten Urlaub."
    ],
    [
     "T",
     "Beim Packen habe ich alles falsch gemacht. Mein Rucksack wog zwanzig Kilo. Nach vier Tagen habe ich in der Lüneburger Heide geweint und danach neun Kilo nach Hause geschickt. Was braucht man wirklich? Zwei Hemden, eine Hose, gute Socken und ein Messer. Und bitte tragen Sie nie neue Schuhe!"
    ],
    [
     "T",
     "Geschlafen habe ich nur selten im Hotel. Ich hatte ein kleines Zelt dabei, aber meistens habe ich einfach an einer Tür geklingelt und gefragt, ob ich im Garten übernachten darf. In drei von vier Fällen hieß es: Kommen Sie herein, es gibt gleich Abendessen. Das hat mein Bild von den Menschen verändert."
    ],
    [
     "T",
     "Natürlich gab es schlechte Tage. In den Alpen kam ich im Juni in einen Schneesturm und musste zwei Nächte in einer leeren Hütte bleiben. Angst hatte ich aber nur einmal, und zwar vor drei Hunden in Umbrien. Seitdem trage ich immer ein paar Kekse in der Tasche."
    ],
    [
     "T",
     "Was mich am meisten überrascht hat, war die Langsamkeit. Nach etwa drei Wochen hörte der Kopf auf, ständig zu planen. Ich sah plötzlich, wie viele verschiedene Vögel es gibt. Heute gehe ich jeden Morgen eine Stunde zu Fuß ins Büro. Rückenschmerzen habe ich keine mehr."
    ],
    [
     "T",
     "Muss es immer eine so lange Strecke sein? Nein! Fahren Sie am Samstag mit dem Bus bis zur Endstation und laufen Sie nach Hause. Sie werden Ihre eigene Stadt nicht wiedererkennen. Ein Abenteuer beginnt dort, wo man den Weg nicht kennt."
    ],
    [
     "T",
     "Gleich zeige ich Ihnen noch Bilder. Mein Buch liegt hinten auf dem Tisch. Der Erlös geht an das Hospiz, in dem mein Freund seine letzten Wochen verbracht hat. Im Mai biete ich außerdem eine Wanderung an der Ostsee an. Wer mitkommen will, trägt sich bitte in die Liste ein. Vielen Dank!"
    ]
   ],
   "Q": [
    [
     "Was war Herr Anders vor seiner Wanderung?",
     [
      "Ein Mann mit Beschwerden im Rücken",
      "Ein erfahrener und bekannter Sportler",
      "Ein Angestellter kurz vor der Rente"
     ]
    ],
    [
     "Warum ist er losgegangen?",
     [
      "Weil ein Freund gestorben war",
      "Weil sein Arzt es empfohlen hatte",
      "Weil seine Firma geschlossen hatte"
     ]
    ],
    [
     "Welchen Fehler hat er am Anfang gemacht?",
     [
      "Er hatte zu viel Gepäck dabei.",
      "Er trug ganz neue Schuhe.",
      "Er hatte zu wenig zu essen."
     ]
    ],
    [
     "Wo hat er oft übernachtet?",
     [
      "Bei Menschen, die er nicht kannte",
      "In günstigen Hotels am Weg",
      "Allein im Zelt in den Bergen"
     ]
    ],
    [
     "Wovor hatte er wirklich Angst?",
     [
      "Vor Tieren",
      "Vor einem Sturm",
      "Vor der Einsamkeit"
     ]
    ],
    [
     "Was hat ihn besonders überrascht?",
     [
      "Dass seine Gedanken ruhiger wurden",
      "Dass Vögel ihn jeden Tag weckten",
      "Dass die Wochen so schnell vergingen"
     ]
    ],
    [
     "Was empfiehlt er den Zuhörern?",
     [
      "Eine kleine Wanderung in der Nähe",
      "Eine Reise von mehreren Monaten",
      "Eine Busfahrt durch ganz Europa"
     ]
    ],
    [
     "Was geschieht mit dem Geld für das Buch?",
     [
      "Es wird gespendet.",
      "Er bezahlt damit die nächste Reise.",
      "Es finanziert die Wanderung im Mai."
     ]
    ]
   ]
  },
  "S1": {
   "t": "Reisen und Umwelt",
   "i": "Sie schreiben einen Forumsbeitrag zum Thema „Fliegen im Urlaub“.",
   "p": [
    "Äußern Sie Ihre Meinung dazu, dass viele Menschen für kurze Reisen das Flugzeug nehmen.",
    "Nennen Sie Gründe, warum so viele Menschen fliegen.",
    "Nennen Sie andere Möglichkeiten zu reisen.",
    "Nennen Sie Vorteile dieser Möglichkeiten."
   ],
   "m": "Für ein Wochenende nach Barcelona oder Rom zu fliegen, ist für viele Menschen inzwischen normal. Ich finde das problematisch, weil jeder Flug der Umwelt schadet.\n\nNatürlich gibt es verständliche Gründe. Fliegen geht schnell und ist oft billiger als eine Fahrt mit der Bahn. Wer nur wenige Urlaubstage hat, möchte sie außerdem nicht im Zug verbringen. Dazu kommt die Werbung, die uns ständig mit günstigen Angeboten lockt.\n\nEs gibt jedoch gute Alternativen. Man kann zum Beispiel mit dem Nachtzug fahren, eine Radtour machen oder den Urlaub in der eigenen Region verbringen. Auch ein gut organisierter Reisebus ist eine Möglichkeit.\n\nDiese Formen des Reisens haben viele Vorteile: Man erlebt die vorbeiziehende Landschaft, lernt unterwegs Leute kennen und kommt entspannter an. Darüber hinaus unterstützt man kleine Betriebe vor Ort.\n\nIch möchte das Fliegen nicht verbieten, denn manche Ziele erreicht man nicht anders. Meiner Meinung nach sollte man aber seltener fliegen und dafür länger bleiben. So hätten sowohl die Natur als auch wir selbst etwas davon."
  },
  "S2": {
   "i": "Sie arbeiten in einer Firma und sollen nächste Woche für drei Tage auf Dienstreise nach Hamburg fahren. Ihr Kind ist aber krank geworden, und Sie müssen es betreuen. Schreiben Sie eine Nachricht an Ihren Vorgesetzten, Herrn Falkenberg.",
   "p": [
    "Zeigen Sie Verständnis dafür, dass die Dienstreise wichtig ist.",
    "Beschreiben Sie Ihre Situation.",
    "Machen Sie einen Vorschlag für eine andere Lösung.",
    "Bitten Sie um eine Antwort."
   ],
   "m": "Sehr geehrter Herr Falkenberg,\n\nam nächsten Montag soll ich für drei Tage nach Hamburg fahren und unseren neuen Kunden besuchen. Ich weiß, wie viel für unsere Abteilung von diesem Gespräch abhängt.\n\nLeider ist mein Sohn gestern krank geworden. Der Kinderarzt meint, dass er mindestens eine Woche zu Hause bleiben muss. Meine Frau arbeitet im Schichtdienst und kann ihn nicht allein betreuen, sodass ich nicht verreisen kann.\n\nIch möchte den Termin aber nicht gefährden. Daher schlage ich vor, dass Frau Heise für mich fährt. Sie kennt den Kunden bereits und hätte in dieser Woche Zeit. Ich würde die Präsentation vorbereiten und könnte während des Gesprächs per Video dabei sein, um Fragen zu beantworten.\n\nWären Sie mit diesem Vorschlag einverstanden? Bitte geben Sie mir möglichst bald Bescheid, damit wir die Fahrkarten ändern können.\n\nMit freundlichen Grüßen\n[Ihr Name]"
  },
  "P1": [
   [
    "Formen des Reisens",
    [
     "Beschreiben Sie mehrere Formen (zum Beispiel Gruppenreise, Rucksackreise, Urlaub zu Hause).",
     "Beschreiben Sie eine Form genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ],
   [
    "Der Weg zur Arbeit oder zur Schule",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel zu Fuß, mit dem Rad, in einer Fahrgemeinschaft).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ]
  ],
  "P2": {
   "q": "Sollten Busse und Bahnen für alle kostenlos sein?",
   "p": [
    "Kosten für den Staat",
    "Umwelt und Verkehr",
    "Qualität und Zahl der Verbindungen",
    "Situation in Ihrem Heimatland"
   ]
  }
 },
 {
  "n": 8,
  "t": "Lebensmittel und Ernährung",
  "G": [
   [
    "Mein Bruder isst keinen Käse. Der Geruch gefällt ___ überhaupt nicht.",
    [
     "ihm",
     "ihn",
     "er",
     "seinem"
    ],
    "gefallen + Dativ: ihm"
   ],
   [
    "Zu viel Zucker schadet ___.",
    [
     "der Gesundheit",
     "die Gesundheit",
     "des Gesundheit",
     "den Gesundheit"
    ],
    "schaden + Dativ; die Gesundheit: der Gesundheit"
   ],
   [
    "Die Ärztin hat ___ geraten, weniger Salz zu essen.",
    [
     "meinem Vater",
     "meinen Vater",
     "mein Vater",
     "meines Vaters"
    ],
    "raten + Dativ der Person: meinem Vater"
   ],
   [
    "„Hast du das Rezept noch?“ – „Ja, ich schicke ___ morgen.“",
    [
     "es dir",
     "dir es",
     "es dich",
     "dich es"
    ],
    "Zwei Pronomen: Der Akkusativ steht vor dem Dativ."
   ],
   [
    "Der Kellner empfiehlt ___ heute den Fisch.",
    [
     "seinen Gästen",
     "seine Gäste",
     "seiner Gäste",
     "seinen Gäste"
    ],
    "empfehlen + Dativ (Person) + Akkusativ (Sache); Dativ Plural: -n"
   ],
   [
    "Lena trinkt Hafermilch, denn Kuhmilch bekommt ___ nicht.",
    [
     "ihr",
     "sie",
     "ihre",
     "ihnen"
    ],
    "etwas bekommt jemandem (nicht) + Dativ: ihr"
   ],
   [
    "Niemand widersprach ___, als er sich über die Rechnung beschwerte.",
    [
     "dem Gast",
     "den Gast",
     "der Gast",
     "des Gastes"
    ],
    "widersprechen + Dativ"
   ],
   [
    "Wir sparen Geld, ___ wir Obst und Gemüse der Saison kaufen.",
    [
     "indem",
     "ohne dass",
     "dadurch",
     "mit"
    ],
    "indem leitet einen Nebensatz ein und antwortet auf die Frage: Wie?"
   ],
   [
    "Er bereitet jedes Gericht zu, ___ ein einziges Mal ins Kochbuch zu schauen.",
    [
     "ohne",
     "indem",
     "dadurch",
     "sodass"
    ],
    "ohne … zu + Infinitiv: Etwas passiert nicht."
   ],
   [
    "___ jeden Tag Fleisch zu essen, kochen wir jetzt öfter mit Linsen.",
    [
     "Statt",
     "Indem",
     "Dadurch",
     "Sodass"
    ],
    "statt … zu + Infinitiv: Man wählt etwas anderes."
   ],
   [
    "___ langes Kochen verliert das Gemüse viele Vitamine.",
    [
     "Durch",
     "Indem",
     "Dadurch",
     "Ohne dass"
    ],
    "durch + Akkusativ nennt die Ursache oder die Art und Weise."
   ],
   [
    "Man kann Beeren ___ haltbar machen, dass man sie einfriert.",
    [
     "dadurch",
     "indem",
     "durch",
     "sodass"
    ],
    "dadurch …, dass: dadurch steht im Hauptsatz."
   ],
   [
    "Der Koch hat das Rezept geändert, ohne dass die Gäste etwas davon ___.",
    [
     "wussten",
     "zu wissen",
     "gewusst",
     "wissen zu"
    ],
    "ohne dass + Nebensatz mit eigenem Subjekt und Verb am Ende"
   ],
   [
    "Statt selbst ___, bestellt sie fast jeden Abend etwas.",
    [
     "zu kochen",
     "kochen",
     "gekocht",
     "kocht"
    ],
    "statt … zu + Infinitiv"
   ],
   [
    "Diese kleine Küche gehört ___.",
    [
     "einer alten Dame",
     "eine alte Dame",
     "einen alten Dame",
     "eines alten Dame"
    ],
    "gehören + Dativ; feminin: einer alten Dame"
   ]
  ],
  "L1": {
   "i": "Sie lesen in einem Forum, wie Menschen sich ernähren.",
   "P": [
    [
     "Beate",
     "Ich arbeite als Köchin in einem Kindergarten. Hundertzwanzig Kinder, und mindestens zwanzig vertragen etwas nicht: Nüsse, Eier, Milch. An jeder Schüssel hängt deshalb ein farbiges Schild. Was mich ärgert, sind Eltern, die ihren Kindern Chips mitgeben und sich dann beschweren, dass sie mittags nichts essen. Zu Hause koche ich übrigens fast nie. Nach Feierabend genügt mir ein Käsebrot, und das ist auch gut so."
    ],
    [
     "Yusuf",
     "Meine Großmutter hat mir beigebracht, wie man Brot backt. Während der langen Winterabende habe ich wieder damit angefangen, zuerst nur für mich. Dann fragten die Nachbarn, ob ich ihnen eines mitbacken könne. Jetzt heize ich jeden Samstag den Ofen für das ganze Haus. Geld nehme ich dafür nicht. Dafür steht montags immer etwas vor meiner Tür: Marmelade, Eier oder einmal sogar ein selbst gestrickter Schal."
    ],
    [
     "Carsten",
     "Mein Arzt hat mir mit fünfzig gesagt, dass ich Diabetes bekomme, wenn ich so weitermache. Damals habe ich fast nur von Fertiggerichten gelebt. Kochen konnte ich nicht, ich wusste nicht einmal, wie lange ein Ei braucht. Also habe ich einen Kurs für Männer besucht. Heute sind meine Werte in Ordnung, und meine Kinder kommen freiwillig zum Essen. Das ist das größte Lob."
    ],
    [
     "Ragna",
     "Fleisch habe ich schon mit zwölf abgelehnt, nachdem ich auf dem Hof meines Onkels ein Kalb großgezogen hatte. Meine Mutter war verzweifelt, denn bei uns gab es sonntags immer Braten. Heute leite ich ein Restaurant ohne tierische Produkte. Etwa die Hälfte meiner Gäste isst sonst ganz normal Fleisch. Sie kommen, weil es ihnen schmeckt, und nicht, weil ich ihnen ein schlechtes Gewissen mache."
    ]
   ],
   "Q": [
    [
     "Wer hat aus gesundheitlichen Gründen die Ernährung umgestellt?",
     2
    ],
    [
     "Wer bekommt für die eigene Arbeit Geschenke?",
     1
    ],
    [
     "Wer hat schon als Kind eine wichtige Entscheidung getroffen?",
     3
    ],
    [
     "Wer isst privat sehr einfach?",
     0
    ],
    [
     "Wer musste das Kochen als Erwachsener erst lernen?",
     2
    ],
    [
     "Wer führt eine Tradition aus der Familie weiter?",
     1
    ],
    [
     "Wer muss bei der Arbeit auf Unverträglichkeiten achten?",
     0
    ],
    [
     "Wer freut sich über Gäste mit anderen Gewohnheiten?",
     3
    ],
    [
     "Wer kritisiert das Verhalten mancher Eltern?",
     0
    ]
   ]
  },
  "L2": {
   "h": "Der Kühlschrank für alle",
   "x": [
    "In der Bahnhofstraße von Göttingen steht ein grüner Kühlschrank auf dem Gehweg. {1} Wer etwas übrig hat, legt es hinein, und wer etwas braucht, nimmt es heraus.",
    "Angefangen hat alles mit einem Urlaub. {2} Statt ihre Lebensmittel wegzuwerfen, stellte sie einen Karton mit Joghurt und Tomaten vor die Haustür. Nach einer Stunde war er leer.",
    "Heute kümmern sich dreißig Freiwillige um das Projekt. {3} Außerdem prüfen sie, ob nichts verdorben ist, denn auf Hygiene wird streng geachtet.",
    "Nicht alles darf in den Kühlschrank gelegt werden. {4} Bei Obst, Brot und verschlossenen Packungen gibt es dagegen keine Probleme.",
    "Die Nutzer kommen aus allen Schichten. {5} Neben der Rentnerin mit kleiner Rente greift auch der Rechtsanwalt zu, der abends keine Lust mehr auf den Supermarkt hat.",
    "Mittlerweile beteiligen sich sogar Bäckereien und ein Hotel. {6} Dass sich das Problem damit allein nicht lösen lässt, wissen die Helfer. Aber irgendwo, sagen sie, müsse man ja anfangen."
   ],
   "S": [
    "Er gehört niemandem und ist Tag und Nacht geöffnet.",
    "Die Lehrerin Tina Harms wollte verreisen und hatte noch viel zu Hause.",
    "Sie putzen ihn jeden Tag und notieren die Temperatur.",
    "Verboten sind zum Beispiel rohes Fleisch und Speisen mit frischen Eiern.",
    "Bedürftigkeit muss hier niemand nachweisen.",
    "Auf diese Weise werden jede Woche rund dreihundert Kilo Lebensmittel gerettet.",
    "Deshalb wurde der Bahnhof im letzten Jahr renoviert.",
    "Seitdem verreist sie nur noch mit dem Flugzeug."
   ]
  },
  "L3": {
   "h": "Wo der Käse schlafen geht",
   "x": [
    "Man riecht ihn, bevor man ihn sieht. Tief im Berg, in einem ehemaligen Tunnel der Armee, liegen achttausend runde Käse auf Holzbrettern. Zwischen ihnen geht Marlies Tobler auf und ab, klopft hier, horcht da, dreht einen Laib um. „Wenn er dumpf klingt, ist er in Ordnung“, sagt sie. „Klingt er hohl, haben wir ein Problem.“",
    "Tobler, 46, war Musiklehrerin, bevor sie die Käserei übernahm. Ihr Vater hatte einen Schlaganfall erlitten, und ihre beiden Brüder lebten längst im Ausland. Eigentlich wollte sie nur helfen, bis ein Käufer gefunden war. Das ist jetzt vierzehn Jahre her. Das geschulte Ohr, meint sie, sei ihr nützlicher als jede Maschine.",
    "Den Tunnel entdeckte sie durch Zufall. Die alten Keller im Dorf waren zu klein geworden, und ein Neubau mit Klimaanlage hätte eine Million gekostet. Beim Wandern stand sie plötzlich vor einer verrosteten Tür im Fels. Drinnen war es das ganze Jahr über elf Grad kühl und feucht. Besser hätte es kein Ingenieur planen können. Bis die Behörden zustimmten, vergingen allerdings zwei Jahre.",
    "Reich wird man mit dieser Arbeit nicht. Ein Laib muss vierzehn Monate reifen, und so lange verdient man nichts. Industriekäse sei nach sechs Wochen im Regal, erzählt Tobler. Mehrere große Händler wollten ihr die ganze Produktion abkaufen, verlangten aber, dass sie die Reifezeit halbiert. Sie lehnte ab und verkauft lieber an kleine Läden und Restaurants.",
    "Sorgen bereitet ihr etwas anderes: die Milch. Immer mehr Bauern in der Umgebung geben auf, weil sie von den Preisen nicht leben können. Tobler bezahlt ihren zwölf Lieferanten deshalb freiwillig ein Drittel mehr. Dafür müssen die Kühe im Sommer auf der Alp stehen und frisches Gras fressen. Das schmecke man, behauptet sie.",
    "Manchmal bringt sie ihre Geige mit in den Berg. Ob der Käse davon besser wird? Tobler lacht. Ein Forscher habe das einmal untersucht, ohne eindeutiges Ergebnis. Aber der Klang im Tunnel sei wunderbar, und der Käse habe sich noch nie beschwert."
   ],
   "Q": [
    [
     "Wie prüft Marlies Tobler den Käse?",
     [
      "Mit dem Gehör",
      "Mit einem Messer",
      "Mit einer Maschine"
     ]
    ],
    [
     "Warum arbeitet sie in der Käserei?",
     [
      "Weil ihr Vater krank wurde",
      "Weil sie keine Lehrerin mehr sein wollte",
      "Weil ihre Brüder sie darum gebeten haben"
     ]
    ],
    [
     "Welchen Vorteil hat der Tunnel?",
     [
      "Die Temperatur ist dort immer passend.",
      "Er war sofort und ohne Erlaubnis nutzbar.",
      "Er liegt mitten im Dorf neben den Kellern."
     ]
    ],
    [
     "Warum hat sie den großen Händlern abgesagt?",
     [
      "Der Käse hätte kürzer reifen sollen.",
      "Die Händler wollten zu wenig bezahlen.",
      "Sie konnte nicht genug Käse liefern."
     ]
    ],
    [
     "Was tut sie für die Bauern der Region?",
     [
      "Sie zahlt ihnen einen höheren Preis.",
      "Sie schenkt ihnen Gras für die Kühe.",
      "Sie kauft ihnen ihre Höfe ab."
     ]
    ],
    [
     "Was sagt der Text über die Musik im Tunnel?",
     [
      "Eine Wirkung auf den Käse ist nicht bewiesen.",
      "Der Käse schmeckt dadurch nachweislich besser.",
      "Die Gäste bezahlen für die Konzerte."
     ]
    ]
   ]
  },
  "L4": {
   "i": "Eine Zeitschrift fragt: Sollte ungesundes Essen teurer werden?",
   "T": [
    "In Großbritannien gibt es eine Abgabe auf gezuckerte Getränke. Danach haben viele Hersteller ihre Rezepte geändert. Es funktioniert also, man muss es nur wollen.",
    "Mir reicht es langsam! Der Staat sagt mir schon, wie schnell ich fahren und wo ich rauchen darf. Was auf meinem Teller liegt, entscheide immer noch ich selbst.",
    "Wer wenig verdient, kauft oft das, was satt macht und billig ist. Eine solche Steuer würde genau diese Familien treffen. Die anderen merken es gar nicht.",
    "Man könnte es doch umgekehrt machen und Obst und Gemüse billiger verkaufen. Wenn ein Apfel nur noch zehn Cent kostet, lässt mancher die Schokolade liegen.",
    "Was ist denn überhaupt ungesund? Vor dreißig Jahren hat man uns vor Eiern gewarnt, heute gelten sie als wertvoll. Solange sich die Fachleute nicht einig sind, sollte man keine Gesetze machen.",
    "Auf den Packungen steht alles so klein, dass ich eine Lupe brauche. Mit einer einfachen Ampel in Rot, Gelb und Grün wüsste jeder sofort Bescheid. Dann bräuchte man keine höheren Preise.",
    "In unserer Kantine gibt es jeden Donnerstag Schnitzel. An diesem Tag ist die Schlange doppelt so lang wie sonst. Der Koch verrät sein Rezept aber niemandem.",
    "Ich habe neulich zwei Stunden auf einen Tisch im Restaurant gewartet, obwohl ich reserviert hatte. Das Essen war gut, aber hingehen werde ich dort nicht mehr."
   ],
   "H": [
    "Andere Länder zeigen, dass es wirkt",
    "Meine Ernährung geht niemanden etwas an",
    "Arme Menschen zahlen am meisten",
    "Gesundes günstiger machen",
    "Die Wissenschaft ändert ihre Meinung",
    "Klare Informationen genügen"
   ]
  },
  "L5": {
   "h": "Vorschriften für den Wochenmarkt Lindenplatz",
   "i": "Sie möchten auf dem Wochenmarkt Lebensmittel verkaufen und lesen die Marktordnung.",
   "H": [
    "Preisangaben",
    "Abfall und Reinigung",
    "Vergabe der Stände",
    "Öffnungszeiten",
    "Parken und Anlieferung",
    "Gebühren",
    "Musik und Werbung",
    "Verkauf von Alkohol"
   ],
   "P": [
    "Alle Waren sind deutlich lesbar auszuzeichnen. Bei loser Ware ist der Betrag pro Kilogramm oder pro Stück zu nennen. Zusätzlich ist anzugeben, aus welchem Land Obst und Gemüse stammen. Sonderangebote sind als solche zu kennzeichnen.",
    "Kisten, Papier und nicht verkaufte Ware sind von den Händlern wieder mitzunehmen. Der Platz ist spätestens eine Stunde nach Marktende sauber zu hinterlassen. Andernfalls lässt die Stadt die Fläche auf Kosten der Verantwortlichen säubern.",
    "Wer Waren anbieten möchte, hat bis zum 1. März einen schriftlichen Antrag einzureichen. Betriebe aus der Region werden bevorzugt. Ein Anspruch auf eine bestimmte Stelle besteht nicht. Eine Weitergabe an Dritte ist untersagt."
   ]
  },
  "H1": [
   {
    "D": [
     [
      "K",
      "Restaurant Alte Mühle, guten Abend."
     ],
     [
      "T",
      "Guten Abend, Krüger hier. Ich habe für Samstag einen Tisch für sechs Personen reserviert. Jetzt kommen noch zwei Gäste dazu."
     ],
     [
      "K",
      "Acht Personen, Moment. Im Saal wird es eng, aber auf der Terrasse hätte ich noch einen großen Tisch."
     ],
     [
      "T",
      "Und wenn es regnet?"
     ],
     [
      "K",
      "Die Terrasse ist überdacht. Haben Sie sonst noch Wünsche?"
     ],
     [
      "T",
      "Ja, einer der Gäste verträgt keine Nüsse."
     ],
     [
      "K",
      "Gut, dass Sie es sagen. Ich gebe es gleich dem Koch weiter."
     ]
    ],
    "rf": [
     "Die Gruppe von Herrn Krüger ist größer geworden.",
     1
    ],
    "q": [
     "Wo wird die Gruppe sitzen?",
     [
      "Auf der Terrasse",
      "Im großen Saal",
      "In der Nähe der Küche"
     ]
    ]
   },
   {
    "D": [
     [
      "A",
      "Das riecht ja gut! Was kochst du?"
     ],
     [
      "E",
      "Linsensuppe, nach dem Rezept meiner Tante. Probier mal, fehlt noch etwas?"
     ],
     [
      "A",
      "Vielleicht etwas Zitrone? Salz ist genug drin."
     ],
     [
      "E",
      "Zitronen habe ich keine mehr, aber mit Essig müsste es auch gehen. Sag mal, hast du an das Brot gedacht?"
     ],
     [
      "A",
      "Oh nein, das liegt noch auf meinem Schreibtisch im Büro!"
     ],
     [
      "E",
      "Dann backe ich eben schnell ein paar Fladen. Mehl ist da."
     ]
    ],
    "rf": [
     "Der Mann findet, dass die Suppe mehr Salz braucht.",
     0
    ],
    "q": [
     "Was hat der Mann vergessen?",
     [
      "Das Brot aus dem Büro mitzubringen",
      "Zitronen im Supermarkt zu kaufen",
      "Mehl für die Fladen zu besorgen"
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Und hier noch unser Tipp für das Wochenende. Auf dem Gutshof Birkenau findet am Sonntag das große Apfelfest statt. Sie können über fünfzig alte Sorten probieren und frisch gepressten Saft trinken. Wer eigene Äpfel im Garten hat, darf fünf Früchte mitbringen, und eine Fachfrau bestimmt die Sorte. Für Kinder gibt es einen Backkurs, für den Sie sich an der Kasse anmelden müssen. Parkplätze sind knapp, vom Bahnhof fährt aber alle zwanzig Minuten ein kostenloser Bus."
     ]
    ],
    "rf": [
     "Man kann auf dem Fest den Namen seiner Apfelsorte erfahren.",
     1
    ],
    "q": [
     "Wie kommt man am besten zum Fest?",
     [
      "Mit dem Bus vom Bahnhof",
      "Mit dem eigenen Auto",
      "Mit dem Zug bis zum Gutshof"
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Frau Becker, Ihr Kuchen gestern in der Pause war fantastisch. Verraten Sie mir das Rezept?"
     ],
     [
      "E",
      "Gern, aber es ist gar nicht von mir. Mein Sohn hat ihn gebacken, er ist vierzehn und steht neuerdings ständig in der Küche."
     ],
     [
      "T",
      "Respekt! Meiner isst nur, was andere kochen."
     ],
     [
      "E",
      "Er möchte Konditor werden. Im Sommer macht er ein Praktikum, falls wir einen Betrieb finden."
     ],
     [
      "T",
      "Meine Schwester hat eine Konditorei in der Weststadt. Soll ich sie einmal fragen?"
     ],
     [
      "E",
      "Das wäre wirklich sehr nett von Ihnen."
     ]
    ],
    "rf": [
     "Frau Becker hat den Kuchen selbst gebacken.",
     0
    ],
    "q": [
     "Womit will der Mann helfen?",
     [
      "Bei der Suche nach einem Praktikum",
      "Mit einem Rezept seiner Schwester",
      "Beim Backen in der Konditorei"
     ]
    ]
   },
   {
    "D": [
     [
      "A",
      "Hallo Frau Neubert, hier ist der Biohof Drexler. Sie bekommen ja jeden Donnerstag Ihre Gemüsekiste von uns. Diese Woche liefern wir wegen des Feiertags schon am Mittwoch, und zwar zwischen siebzehn und neunzehn Uhr. Außerdem hat das schlechte Wetter unsere Erdbeeren beschädigt. Statt der bestellten Schale legen wir Ihnen deshalb Kirschen dazu, natürlich zum gleichen Preis. Wenn Sie das nicht möchten, rufen Sie uns bitte bis morgen Mittag an. Vielen Dank und bis Mittwoch!"
     ]
    ],
    "rf": [
     "Die Lieferung kommt einen Tag früher als sonst.",
     1
    ],
    "q": [
     "Warum bekommt Frau Neubert Kirschen?",
     [
      "Weil es keine guten Erdbeeren gibt",
      "Weil Kirschen in dieser Woche billiger sind",
      "Weil sie es so bestellt hat"
     ]
    ]
   }
  ],
  "H2": {
   "i": "Sie hören im Radio ein Interview mit einem Mann, der Lebensmittel testet.",
   "D": [
    [
     "E",
     "Hallo und herzlich willkommen bei „Guten Appetit“. Mein Gast isst beruflich, und zwar bis zu achtzig verschiedene Joghurts am Tag. Bernd Lauterbach arbeitet als Prüfer für Lebensmittel. Herr Lauterbach, das klingt nach einem Traumberuf!"
    ],
    [
     "T",
     "Das denken alle, bis sie den zwanzigsten Joghurt probiert haben. Hallo! Man schluckt übrigens nicht alles herunter. Und zwischendurch isst man ein Stück trockenes Weißbrot, damit die Zunge wieder neutral wird."
    ],
    [
     "E",
     "Wie wird man so etwas?"
    ],
    [
     "T",
     "Ich bin gelernter Molkereifachmann. In meinem Betrieb gab es einen Test, bei dem man Zucker in sehr dünnen Lösungen erkennen musste. Ich war der Einzige, der alles richtig hatte. Danach hat mich die Firma zu einer Schulung geschickt."
    ],
    [
     "E",
     "Müssen Sie im Alltag auf etwas verzichten?"
    ],
    [
     "T",
     "Ja, vor einer Prüfung darf ich nicht scharf essen und keinen Kaffee trinken. Der Kaffee fehlt mir am meisten. Parfüm ist auch verboten, denn der Geruch würde die Kollegen stören."
    ],
    [
     "E",
     "Was prüfen Sie außer dem Geschmack?"
    ],
    [
     "T",
     "Aussehen, Geruch und auch das Geräusch. Bei Chips oder Knäckebrot erwarten wir, dass es kracht. Ist es zu leise, halten wir das Produkt für alt, selbst wenn es ganz frisch ist. Die Hersteller geben viel Geld aus, um das richtige Geräusch zu finden."
    ],
    [
     "E",
     "Schmeckt teures Essen wirklich besser?"
    ],
    [
     "T",
     "Nicht unbedingt. Wir testen ja, ohne die Marke zu kennen, und da gewinnt oft das günstige Produkt. Sobald man den Leuten aber die Verpackung zeigt, schmeckt ihnen plötzlich das teure. Wir essen eben auch mit den Augen und mit dem Geldbeutel."
    ],
    [
     "E",
     "Kritisieren Sie zu Hause auch das Essen Ihrer Frau?"
    ],
    [
     "T",
     "Das habe ich genau einmal getan. Seitdem koche ich selbst! Meine Frau findet, das sei die beste Folge meines Berufs."
    ],
    [
     "E",
     "Haben Sie einen Rat für unsere Hörer?"
    ],
    [
     "T",
     "Essen Sie den ersten Bissen mit geschlossenen Augen. Die meisten wissen gar nicht, wie eine Tomate wirklich schmeckt, weil sie nebenbei auf einen Bildschirm schauen. Und werfen Sie nichts weg, nur weil das Datum abgelaufen ist. Riechen und probieren Sie zuerst, zum Beispiel beim Joghurt!"
    ],
    [
     "E",
     "Das machen wir. Vielen Dank, Herr Lauterbach!"
    ]
   ],
   "Q": [
    [
     "Wozu isst Herr Lauterbach zwischendurch Brot?",
     [
      "Um den Geschmack zu neutralisieren",
      "Um satt zu werden",
      "Um es mit Joghurt zu vergleichen"
     ]
    ],
    [
     "Wie wurde er zum Prüfer?",
     [
      "Durch ein gutes Ergebnis bei einem Test",
      "Durch eine Bewerbung bei einer Schule",
      "Durch einen Kollegen aus der Molkerei"
     ]
    ],
    [
     "Worauf verzichtet er besonders ungern?",
     [
      "Auf Kaffee",
      "Auf scharfes Essen",
      "Auf Parfüm"
     ]
    ],
    [
     "Was sagt er über Chips?",
     [
      "Das Geräusch beeinflusst unser Urteil.",
      "Laute Chips sind immer frischer.",
      "Die Herstellung ist sehr billig."
     ]
    ],
    [
     "Was erfährt man über teure Produkte?",
     [
      "Die Verpackung macht sie attraktiver.",
      "Sie gewinnen fast jeden Test.",
      "Sie sind meistens gesünder."
     ]
    ],
    [
     "Was empfiehlt er den Hörern?",
     [
      "Sich ganz auf das Essen zu konzentrieren",
      "Abgelaufene Produkte immer wegzuwerfen",
      "Tomaten nur im Sommer zu kaufen"
     ]
    ]
   ]
  },
  "H3": {
   "i": "Sie hören im Radio ein Gespräch zum Thema „Kochunterricht als Schulfach?“.",
   "s": [
    "Moderator",
    "Frau Lindgren, Kinderärztin",
    "Herr Sauer, Lehrer"
   ],
   "D": [
    [
     "T",
     "Viele Jugendliche können ein Handy programmieren, aber kein Ei kochen. Sollte Kochen ein Schulfach werden? Ich begrüße Frau Lindgren, Kinderärztin, und Herrn Sauer, der Biologie und Sport unterrichtet. Frau Lindgren, was erleben Sie in Ihrer Praxis?"
    ],
    [
     "K",
     "Ich sehe Zehnjährige mit Krankheiten, die früher nur Erwachsene hatten. Neulich fragte ich ein Kind nach seinem Lieblingsgemüse. Die Antwort war: Pommes. Es hat das ernst gemeint."
    ],
    [
     "A",
     "Das wundert mich leider nicht. Trotzdem frage ich mich, was die Schule noch alles leisten soll. Verkehr, Medien, Geld, jetzt auch noch Kochen. Der Tag hat nur eine bestimmte Zahl von Stunden."
    ],
    [
     "T",
     "Bei uns zu Hause hat immer mein Vater gekocht, und ich durfte die Zwiebeln schneiden. Ich habe es also in der Familie gelernt. Ist das nicht der richtige Ort dafür?"
    ],
    [
     "K",
     "Im Idealfall schon. Aber wenn beide Eltern bis abends arbeiten, fehlt schlicht die Zeit. Wir dürfen die Kinder nicht dafür bestrafen."
    ],
    [
     "A",
     "Da stimme ich Ihnen zu. An meiner Schule haben wir einen Garten angelegt. Kinder, die eine Karotte selbst aus der Erde gezogen haben, essen sie auch. Das ging ganz ohne neues Fach."
    ],
    [
     "K",
     "Das ist ein schönes Projekt, nur erreichen Sie damit bloß die Freiwilligen. Diejenigen, die es am nötigsten hätten, kommen nicht."
    ],
    [
     "T",
     "Und wer würde das Ganze bezahlen? Eine Schulküche kostet leicht hunderttausend Euro."
    ],
    [
     "A",
     "Genau. Bei uns ist nicht einmal das Dach der Turnhalle dicht. Zuerst müsste man die Gebäude in Ordnung bringen."
    ],
    [
     "K",
     "Die Behandlung von Übergewicht kostet uns ein Vielfaches davon. Vorbeugen ist immer billiger als heilen."
    ],
    [
     "A",
     "Vielleicht könnte man mit einer Projektwoche pro Jahr beginnen und dafür Küchen in Restaurants nutzen. Die stehen vormittags doch leer."
    ],
    [
     "T",
     "Eine originelle Idee zum Schluss! Vielen Dank, Frau Lindgren und Herr Sauer."
    ]
   ],
   "Q": [
    [
     "Manche Kinder kennen sich mit Gemüse nicht aus.",
     1
    ],
    [
     "Ich habe das Kochen von einem Elternteil gelernt.",
     0
    ],
    [
     "Die Schule hat schon genug Aufgaben.",
     2
    ],
    [
     "Freiwillige Angebote erreichen nicht alle.",
     1
    ],
    [
     "Auf lange Sicht würde man Geld sparen.",
     1
    ],
    [
     "Man könnte Räume außerhalb der Schule benutzen.",
     2
    ]
   ]
  },
  "H4": {
   "i": "Sie hören einen Vortrag zum Thema „Die Reise unserer Lebensmittel“.",
   "D": [
    [
     "K",
     "Sehr geehrte Damen und Herren, willkommen im Museum für Landwirtschaft. Mein Name ist Rosa Hellwig. Ich bin auf einem Bauernhof aufgewachsen, habe Geografie studiert und bereite hier die neue Ausstellung vor. Ich möchte Ihnen zeigen, wie weit Ihr Frühstück heute Morgen gereist ist."
    ],
    [
     "K",
     "Nehmen wir einen einfachen Becher Erdbeerjoghurt. Milch, Erdbeeren, Zucker, Glas, Etikett, Deckel: Wenn man alle Wege zusammenzählt, kommt man auf mehrere tausend Kilometer. Und das bei einem Produkt, auf dem eine Kuh vor einem Bauernhaus abgebildet ist."
    ],
    [
     "K",
     "Heißt das, dass wir nur noch Produkte aus der Region kaufen sollten? So einfach ist es nicht. Ein Apfel aus unserer Gegend liegt im Mai schon seit sieben Monaten in einem gekühlten Lager. Dafür braucht man viel Energie. Ein frischer Apfel, der mit dem Schiff aus Neuseeland kommt, kann dann eine ähnliche Bilanz haben. Entscheidend ist die Jahreszeit."
    ],
    [
     "K",
     "Am schlechtesten schneidet alles ab, was mit dem Flugzeug transportiert wird, zum Beispiel frische Erdbeeren im Winter oder Spargel an Weihnachten. Leider steht das auf keiner Verpackung. Ich fordere seit Jahren einen Hinweis darauf, bisher ohne Erfolg."
    ],
    [
     "K",
     "Überrascht hat mich bei meiner Arbeit, welche Rolle wir selbst spielen. Wer mit dem Auto fünf Kilometer zum Bauernhof fährt, um zehn Eier zu kaufen, verbraucht mehr als das Schiff für dieselbe Menge Lebensmittel. Verbinden Sie den Einkauf also mit anderen Wegen."
    ],
    [
     "K",
     "Wichtiger als der Transport ist übrigens, was auf dem Teller liegt. Für ein Kilo Rindfleisch werden viel mehr Wasser und Boden benötigt als für ein Kilo Bohnen. Ich esse selbst noch Fleisch, aber nur sonntags, so wie meine Großeltern. Seitdem schmeckt es mir viel besser."
    ],
    [
     "K",
     "Und noch etwas: Früher kannte man zwanzig Kartoffelsorten im Dorf, heute findet man im Laden vielleicht vier. Hinter dem Museum haben wir einen Acker, auf dem Freiwillige alte Sorten anbauen. Eine davon ist blau, die lieben die Schulklassen besonders."
    ],
    [
     "K",
     "Die Ausstellung wird am zwölften April eröffnet. Bis dahin suchen wir noch alte Fotos und Rezepte. Schauen Sie doch einmal in den Schubladen Ihrer Großeltern nach! Wir kopieren alles, und Sie bekommen die Originale zurück. Zum Dank erhalten Sie zwei Eintrittskarten. Ich danke Ihnen für Ihr Interesse."
    ]
   ],
   "Q": [
    [
     "Woran arbeitet Frau Hellwig zurzeit?",
     [
      "An einer Ausstellung",
      "An einem Buch über Geografie",
      "An einem Film über Bauern"
     ]
    ],
    [
     "Was will sie mit dem Joghurt zeigen?",
     [
      "Dass viele Transportwege dahinterstehen",
      "Dass er zu viel Zucker enthält",
      "Dass er vom Bauernhof kommt"
     ]
    ],
    [
     "Was sagt sie über Äpfel aus der Region?",
     [
      "Sie sind nicht zu jeder Zeit die beste Wahl.",
      "Sie schmecken besser als alle anderen Äpfel.",
      "Sie werden im Herbst zu teuer verkauft."
     ]
    ],
    [
     "Was fordert sie?",
     [
      "Einen Hinweis auf Transporte mit dem Flugzeug",
      "Ein Verbot von Erdbeeren im Winter",
      "Billigere Preise für Spargel an Weihnachten"
     ]
    ],
    [
     "Was kritisiert sie am Einkauf auf dem Bauernhof?",
     [
      "Die Fahrt mit dem eigenen Auto",
      "Die hohen Preise für Eier",
      "Die langen Wartezeiten"
     ]
    ],
    [
     "Wie isst sie selbst?",
     [
      "Einmal in der Woche Fleisch",
      "Schon lange kein Fleisch mehr",
      "Jeden Tag Bohnen und Kartoffeln"
     ]
    ],
    [
     "Was befindet sich hinter dem Museum?",
     [
      "Ein Feld mit alten Sorten",
      "Ein Laden mit Gemüse",
      "Ein Spielplatz für Schulklassen"
     ]
    ],
    [
     "Worum bittet sie die Zuhörer?",
     [
      "Um alte Bilder und Kochanleitungen",
      "Um eine Spende für das Museum",
      "Um Hilfe bei der Eröffnung"
     ]
    ]
   ]
  },
  "S1": {
   "t": "Fertiggerichte oder selbst kochen",
   "i": "Sie schreiben einen Forumsbeitrag zum Thema „Keine Zeit zum Kochen“.",
   "p": [
    "Äußern Sie Ihre Meinung dazu, dass viele Menschen Fertiggerichte essen.",
    "Nennen Sie Gründe für dieses Verhalten.",
    "Nennen Sie andere Möglichkeiten, sich im Alltag zu ernähren.",
    "Nennen Sie Vorteile dieser Möglichkeiten."
   ],
   "m": "In vielen Haushalten kommt abends nur noch eine Tiefkühlpizza auf den Tisch. Ich kann das verstehen, finde es auf Dauer aber nicht gut, denn Fertiggerichte enthalten oft zu viel Salz und Zucker.\n\nDer wichtigste Grund ist sicherlich der Zeitmangel. Wer bis sieben Uhr arbeitet, möchte nicht noch eine Stunde in der Küche stehen. Hinzu kommt, dass viele junge Leute nie gelernt haben, wie man kocht. Fertigprodukte sind außerdem bequem und nicht teuer.\n\nEs gibt aber andere Möglichkeiten. Man kann am Wochenende größere Mengen vorkochen und einen Teil einfrieren. Freunde oder Nachbarn könnten sich abwechseln, indem jeder an einem Tag für alle kocht. Auch eine gute Kantine ist eine Lösung.\n\nAuf diese Weise ernährt man sich gesünder, ohne viel Zeit zu verlieren. Man spart Geld und weiß genau, was man isst. Gemeinsames Essen tut zudem der Seele gut.\n\nIch bin deshalb der Meinung, dass man öfter selbst kochen sollte, statt nur Packungen zu öffnen. Es muss ja nicht jeden Tag sein."
  },
  "S2": {
   "i": "Sie arbeiten in einem Café. Am Sonntag sollen Sie bei einer großen Geburtstagsfeier bedienen, aber an diesem Tag haben Sie schon lange eine Reise geplant. Schreiben Sie eine Nachricht an Ihre Chefin, Frau Holtmann.",
   "p": [
    "Zeigen Sie Verständnis dafür, dass am Sonntag viele Mitarbeiter gebraucht werden.",
    "Beschreiben Sie Ihre Situation.",
    "Machen Sie einen Vorschlag für eine andere Lösung.",
    "Bitten Sie um eine Antwort."
   ],
   "m": "Sehr geehrte Frau Holtmann,\n\nim neuen Dienstplan habe ich gesehen, dass ich am Sonntag bei der Geburtstagsfeier bedienen soll. Achtzig Gäste sind sehr viel, und ich verstehe, dass Sie an diesem Tag jede Hand brauchen.\n\nIch habe jedoch schon vor drei Monaten eine Reise nach Prag gebucht und mir den Tag damals auch von Herrn Baum bestätigen lassen. Die Fahrkarten kann ich leider nicht zurückgeben.\n\nIch möchte Sie aber nicht allein lassen. Meine Kollegin Nadine hat mir gesagt, dass sie am Sonntag gern arbeiten würde. Dafür übernehme ich ihre Schicht am nächsten Mittwoch. Außerdem könnte ich am Freitagabend nach meinem Dienst länger bleiben, um die Tische zu decken und die Getränke vorzubereiten.\n\nWären Sie mit diesem Tausch einverstanden? Über eine kurze Antwort bis Donnerstag würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\n[Ihr Name]"
  },
  "P1": [
   [
    "Formen der Ernährung",
    [
     "Beschreiben Sie mehrere Formen (zum Beispiel vegetarisch, regional, mit Fertiggerichten).",
     "Beschreiben Sie eine Form genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ],
   [
    "Essen außer Haus",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Kantine, Restaurant, Lieferdienst).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ]
  ],
  "P2": {
   "q": "Sollte es in Schulen und Kantinen einen fleischfreien Tag pro Woche geben?",
   "p": [
    "Gesundheit",
    "Umwelt und Tierschutz",
    "Freiheit der Entscheidung",
    "Situation in Ihrem Heimatland"
   ]
  }
 },
 {
  "n": 9,
  "t": "Aus der Welt der Wirtschaft",
  "G": [
   [
    "___ der schlechten Auftragslage musste die Firma zwanzig Mitarbeiter entlassen.",
    [
     "Aufgrund",
     "Dank",
     "Weil",
     "Mithilfe"
    ],
    "aufgrund + Genitiv nennt einen Grund; dank benutzt man nur bei etwas Positivem."
   ],
   [
    "___ einer guten Geschäftsidee wurde sie schnell erfolgreich.",
    [
     "Dank",
     "Trotz",
     "Obwohl",
     "Da"
    ],
    "dank + Genitiv (oder Dativ) nennt einen positiven Grund."
   ],
   [
    "___ einer neuen Software werden die Rechnungen jetzt schneller geschrieben.",
    [
     "Mithilfe",
     "Weil",
     "Indem",
     "Infolgedessen"
    ],
    "mithilfe + Genitiv nennt das Mittel."
   ],
   [
    "___ dem Bericht ist der Umsatz im letzten Jahr leicht gestiegen.",
    [
     "Laut",
     "Aufgrund",
     "Mithilfe",
     "Indem"
    ],
    "laut + Dativ (oder Genitiv) nennt die Quelle einer Information."
   ],
   [
    "Die Preise sind so stark gestiegen, ___ viele Kunden weniger kaufen.",
    [
     "dass",
     "sodass",
     "weil",
     "damit"
    ],
    "so + Adverb im Hauptsatz, dann dass im Nebensatz"
   ],
   [
    "Das Unternehmen hat hohe Schulden, ___ bekommt es keinen Kredit mehr.",
    [
     "folglich",
     "sodass",
     "weil",
     "infolge"
    ],
    "folglich steht im Hauptsatz auf Position 1, danach folgt das Verb."
   ],
   [
    "___ der steigenden Energiekosten erhöhen viele Betriebe ihre Preise.",
    [
     "Infolge",
     "Folglich",
     "Sodass",
     "Deswegen"
    ],
    "infolge + Genitiv"
   ],
   [
    "Der Vertrag ist zu kompliziert, ___ ihn ohne Hilfe zu verstehen.",
    [
     "um",
     "dass",
     "ohne",
     "damit"
    ],
    "zu + Adjektiv, um … zu: Etwas ist deshalb nicht möglich."
   ],
   [
    "Der Preis wird ___ Angebot und Nachfrage bestimmt.",
    [
     "durch",
     "mit",
     "aus",
     "bei"
    ],
    "durch + Akkusativ nennt im Passiv die Ursache."
   ],
   [
    "Was machst du ___ hier? Ich dachte, du bist auf Dienstreise!",
    [
     "denn",
     "ja",
     "halt",
     "eben"
    ],
    "denn in Fragen zeigt Interesse oder Überraschung."
   ],
   [
    "Komm ___ mit zur Messe, das wird bestimmt interessant!",
    [
     "doch",
     "denn",
     "eigentlich",
     "etwa"
    ],
    "doch macht eine Aufforderung freundlicher."
   ],
   [
    "Das ist ___ teuer! Damit habe ich nicht gerechnet.",
    [
     "aber",
     "denn",
     "etwa",
     "halt"
    ],
    "aber in Ausrufen zeigt Überraschung."
   ],
   [
    "Du hast die falsche Rechnung doch nicht ___ schon bezahlt?",
    [
     "etwa",
     "denn",
     "eben",
     "halt"
    ],
    "etwa in Fragen: Der Sprecher hofft, dass die Antwort Nein ist."
   ],
   [
    "Ohne Kredit geht es nicht. Da kann man ___ nichts machen.",
    [
     "eben",
     "denn",
     "etwa",
     "mal"
    ],
    "eben (oder halt): Man kann die Situation nicht ändern."
   ],
   [
    "Die Nachfrage war gering. ___ wurde die Produktion eingestellt.",
    [
     "Infolgedessen",
     "Sodass",
     "Infolge",
     "Aufgrund"
    ],
    "infolgedessen verbindet zwei Hauptsätze und steht hier auf Position 1."
   ]
  ],
  "L1": {
   "i": "Sie lesen in einem Forum, wie Menschen mit Geld und Arbeit umgehen.",
   "P": [
    [
     "Mareike",
     "Ich habe mit fünfundzwanzig einen Laden für gebrauchte Kinderkleidung eröffnet. Die Bank wollte mir keinen Kredit geben, also habe ich Freunde und Bekannte gefragt. Jeder hat ein wenig geliehen, und nach drei Jahren hatte ich alles zurückgezahlt. Reich bin ich nicht. Aber wenn ich morgens die Tür aufschließe, weiß ich, dass das hier mir gehört. Dieses Gefühl kann man mit keinem Gehalt vergleichen."
    ],
    [
     "Osman",
     "In unserer Familie wurde über Geld nie gesprochen, das galt als unhöflich. Deshalb hatte ich keine Ahnung, als ich mein erstes Gehalt bekam. Ich habe drei Verträge für Handys und zwei Versicherungen unterschrieben, die ich nicht brauchte. Heute schreibe ich jede Ausgabe in ein kleines Heft. Meinen Kindern gebe ich seit der ersten Klasse Taschengeld, damit sie es früher lernen als ich."
    ],
    [
     "Regine",
     "Als unsere Fabrik verkauft wurde, haben alle mit Entlassungen gerechnet. Ich war damals im Betriebsrat und habe wochenlang mit den neuen Eigentümern verhandelt. Am Ende haben wir auf einen Teil des Weihnachtsgeldes verzichtet, dafür konnten alle bleiben. Einige Kollegen waren wütend auf mich. Heute, sechs Jahre später, schreibt die Firma wieder Gewinne, und das Weihnachtsgeld gibt es auch wieder in voller Höhe."
    ],
    [
     "Thilo",
     "Mit vierzig hatte ich ein großes Haus, zwei Autos und keine Zeit. Dann habe ich ausgerechnet, wie wenig ich eigentlich brauche. Ich habe das Haus verkauft und arbeite jetzt nur noch drei Tage pro Woche. Viele halten mich für verrückt. Mein ehemaliger Chef ruft immer noch manchmal an und bietet mir eine Stelle an. Ich bedanke mich dann höflich und gehe angeln."
    ]
   ],
   "Q": [
    [
     "Wer hat ohne die Bank ein Geschäft gegründet?",
     0
    ],
    [
     "Wer möchte, dass die Kinder früh mit Geld umgehen lernen?",
     1
    ],
    [
     "Wer hat Arbeitsplätze gerettet?",
     2
    ],
    [
     "Wer hat freiwillig auf Wohlstand verzichtet?",
     3
    ],
    [
     "Wer kontrolliert genau, wofür Geld ausgegeben wird?",
     1
    ],
    [
     "Wer wurde von Kollegen kritisiert?",
     2
    ],
    [
     "Wer ist stolz auf etwas Eigenes?",
     0
    ],
    [
     "Wer hat aus Unwissen schlechte Verträge abgeschlossen?",
     1
    ],
    [
     "Wer lehnt immer wieder Angebote ab?",
     3
    ]
   ]
  },
  "L2": {
   "h": "Eine Firma ohne Chef",
   "x": [
    "In der Druckerei Farbklang in Kassel sucht man das Büro des Geschäftsführers vergeblich. {1} Die neunzehn Beschäftigten besitzen den Betrieb gemeinsam, und jede Stimme zählt gleich viel.",
    "Vor zehn Jahren sah die Zukunft düster aus. {2} Seine beiden Töchter wollten die Druckerei nicht übernehmen, und ein Käufer war nicht in Sicht.",
    "Bei einem Grillabend entstand dann die rettende Idee. {3} Jeder brachte fünftausend Euro mit, den Rest lieh eine kleine Bank.",
    "Der Anfang war mühsam. {4} Manchmal diskutierte man bis Mitternacht darüber, welcher Drucker angeschafft werden sollte.",
    "Inzwischen haben sie daraus gelernt. {5} Nur über große Ausgaben und neue Kollegen stimmen noch alle gemeinsam ab.",
    "Der wirtschaftliche Erfolg gibt ihnen recht. {6} Ein Teil davon wird jedes Jahr verteilt, und zwar an alle in gleicher Höhe, vom Auszubildenden bis zur Buchhalterin."
   ],
   "S": [
    "Es gibt nämlich keinen.",
    "Der damalige Besitzer war zweiundsiebzig und schwer krank.",
    "Warum kaufen wir die Firma nicht einfach selbst, fragte eine Setzerin.",
    "Weil alle bei allem mitreden wollten, dauerte jede Entscheidung ewig.",
    "Für die täglichen Fragen sind jetzt kleine Gruppen zuständig.",
    "Seit vier Jahren macht die Druckerei einen ordentlichen Gewinn.",
    "Aus diesem Grund werden dort nur noch Bücher verkauft.",
    "Seine Töchter leiten das Unternehmen seither sehr streng."
   ]
  },
  "L3": {
   "h": "Das Dorf mit dem eigenen Geld",
   "x": [
    "Wer in Oberau beim Friseur bezahlt, holt oft einen grünen Schein aus der Tasche. Er sieht aus wie echtes Geld, zeigt aber statt einer Brücke die Dorfkirche und heißt Taler. Tausend Einwohner, zwei Dutzend Geschäfte und sogar der Zahnarzt nehmen ihn an. In der Nachbarstadt dagegen ist er wertlos, und genau das ist der Sinn der Sache.",
    "Erfunden hat den Taler Hanna Lechner, die frühere Leiterin der Dorfbank. Als vor neun Jahren die Metzgerei schloss, begann sie nachzurechnen. Von zehn Euro, die im Ort verdient wurden, flossen acht sofort wieder hinaus, in Einkaufszentren und ins Internet. „Unser Geld machte Urlaub und kam nicht zurück“, sagt sie. Also brauchte man ein Geld, das zu Hause bleibt.",
    "Die Regeln sind schnell erklärt. Einen Taler bekommt man für einen Euro. Tauscht ein Händler die Scheine wieder zurück, behält der Verein fünf Prozent. Deshalb geben die meisten Geschäftsleute ihre Taler lieber weiter: Der Bäcker bezahlt damit den Maler, der Maler isst im Gasthof, der Wirt kauft Eier beim Bauern. Mit den Gebühren unterstützt der Verein die Feuerwehr und den Kindergarten.",
    "Am Anfang wurde das Projekt belächelt. Eine Zeitung schrieb von Spielgeld, und die Behörden schickten einen Prüfer. Er blieb zwei Tage und fand nichts zu beanstanden. Später, so erzählt man sich, habe er selbst einen Taler mitgenommen, als Andenken für seinen Schreibtisch.",
    "Die Wirtschaftsprofessorin Dagmar Rühl hat das Dorf untersucht. Ob der Taler wirklich neue Arbeitsplätze geschaffen habe, lasse sich kaum beweisen, meint sie. Messbar sei jedoch, dass die Menschen häufiger im Ort einkaufen. Noch wichtiger findet sie, dass wieder über Wirtschaft geredet werde, am Stammtisch ebenso wie in der Schule.",
    "Eine neue Metzgerei gibt es inzwischen auch. Der junge Besitzer stammt aus Hamburg und hatte in einem Film vom Taler gehört. Nur eines bedauert Lechner: Eine Karte zum Bezahlen, wie sie die Jugendlichen gern hätten, können sie sich nicht leisten. Das System wäre teurer als alles, was der Verein in zehn Jahren einnimmt."
   ],
   "Q": [
    [
     "Was ist das Besondere am Taler?",
     [
      "Man kann ihn nur im Ort benutzen.",
      "Man kann ihn überall in Euro umtauschen.",
      "Man bekommt ihn nur beim Friseur."
     ]
    ],
    [
     "Welches Problem wollte Hanna Lechner lösen?",
     [
      "Das Geld wurde vor allem anderswo ausgegeben.",
      "Die Dorfbank hatte zu wenige Kunden.",
      "Die Bewohner verdienten zu wenig Geld."
     ]
    ],
    [
     "Warum tauschen Händler die Taler selten zurück?",
     [
      "Weil sie dabei etwas verlieren",
      "Weil der Verein es verboten hat",
      "Weil der Umtausch zu lange dauert"
     ]
    ],
    [
     "Was ergab die Kontrolle durch die Behörden?",
     [
      "Es war alles in Ordnung.",
      "Das Projekt musste geändert werden.",
      "Der Prüfer hielt den Taler für Spielgeld."
     ]
    ],
    [
     "Was hält Dagmar Rühl für besonders positiv?",
     [
      "Dass sich die Leute mit Wirtschaft beschäftigen",
      "Dass viele neue Arbeitsplätze entstanden sind",
      "Dass die Schule mehr Geld bekommt"
     ]
    ],
    [
     "Was ist für den Verein zu teuer?",
     [
      "Eine elektronische Form des Bezahlens",
      "Ein Film über das Dorf",
      "Eine eigene Metzgerei"
     ]
    ]
   ]
  },
  "L4": {
   "i": "Eine Zeitschrift fragt: Sollte jeder ein Grundeinkommen vom Staat bekommen?",
   "T": [
    "Wer morgens weiß, dass die Miete gesichert ist, kann mutiger leben. Viele würden sich endlich trauen, eine Firma zu gründen oder noch einmal eine Ausbildung zu machen. Angst ist ein schlechter Ratgeber.",
    "Achtzig Millionen Menschen, jeden Monat tausend Euro, rechnen Sie das einmal aus! Dafür müsste man die Steuern gewaltig erhöhen. Schöne Träume sind das eine, die Kasse ist das andere.",
    "Warum sollte eine Zahnärztin mit drei Häusern Geld vom Staat bekommen? Man sollte denen helfen, die es brauchen, und denen dafür ordentlich. Gleiches Geld für alle ist gerade nicht gerecht.",
    "Ich pflege seit sechs Jahren meinen Vater. Das ist harte Arbeit, aber niemand bezahlt mich dafür. Mit einem Grundeinkommen würde die Gesellschaft auch solche Leistungen endlich anerkennen.",
    "Wenn man fürs Nichtstun bezahlt wird, bleibt mancher im Bett. Wer räumt dann den Müll weg, und wer putzt nachts die Büros? Ohne Druck funktioniert unsere Wirtschaft leider nicht.",
    "In Finnland hat man es zwei Jahre lang mit Arbeitslosen ausprobiert. So sollten wir es auch machen: erst mit einer kleinen Gruppe beginnen, dann auswerten und danach entscheiden.",
    "Mein Sparbuch bringt fast keine Zinsen mehr. Früher hat man mit hundert Mark angefangen und sich über jedes Jahr gefreut. Jetzt liegt das Geld einfach nur da.",
    "Unsere Tochter verkauft auf dem Flohmarkt selbst gemachten Schmuck. Am letzten Sonntag hat sie vierzig Euro verdient. Davon will sie sich ein Skateboard kaufen."
   ],
   "H": [
    "Sicherheit macht frei",
    "Das kann niemand bezahlen",
    "Hilfe nur für Bedürftige",
    "Anerkennung für unbezahlte Arbeit",
    "Dann will keiner mehr arbeiten",
    "Zuerst im Kleinen testen"
   ]
  },
  "L5": {
   "h": "Bedingungen der Sparbank Nordstern",
   "i": "Sie eröffnen ein Konto und lesen die Bedingungen der Bank.",
   "H": [
    "Verlust der Karte",
    "Kontoauszüge",
    "Kündigung des Kontos",
    "Überziehung des Kontos",
    "Zinsen",
    "Überweisungen ins Ausland",
    "Änderung persönlicher Daten",
    "Schließfächer"
   ],
   "P": [
    "Stellt der Inhaber fest, dass sie gestohlen wurde oder nicht mehr auffindbar ist, hat er dies der Bank sofort telefonisch zu melden. Bis zur Sperrung haftet er für Schäden bis zu 50 Euro. Wurde die Geheimzahl zusammen mit ihr aufbewahrt, trägt er den gesamten Schaden.",
    "Eine Übersicht über alle Buchungen wird monatlich elektronisch zur Verfügung gestellt. Auf Wunsch wird sie gegen eine Gebühr per Post zugesandt. Fehlerhafte Buchungen sind innerhalb von sechs Wochen schriftlich zu beanstanden, andernfalls gelten sie als genehmigt.",
    "Der Vertrag kann von der Kundin oder dem Kunden jederzeit ohne Einhaltung einer Frist beendet werden. Die Bank hat eine Frist von zwei Monaten zu beachten. Ein vorhandenes Guthaben wird auf eine andere, von Ihnen zu nennende Verbindung überwiesen."
   ]
  },
  "H1": [
   {
    "D": [
     [
      "E",
      "Kundendienst der Stadtsparkasse, Lange, guten Tag."
     ],
     [
      "T",
      "Guten Tag, Hoffmann. Ich habe auf meinem Konto eine Abbuchung über neunzig Euro gefunden, die ich nicht verstehe."
     ],
     [
      "E",
      "Wann war das denn?"
     ],
     [
      "T",
      "Am dritten März. Da steht nur eine Nummer, kein Name."
     ],
     [
      "E",
      "Ich sehe es. Das ist der Jahresbeitrag für Ihre Kreditkarte."
     ],
     [
      "T",
      "Ach so! Dabei benutze ich die Karte überhaupt nicht."
     ],
     [
      "E",
      "Dann können Sie sie kündigen. Ich schicke Ihnen das Formular zu, Sie müssen es nur unterschreiben."
     ]
    ],
    "rf": [
     "Die Bank hat einen Fehler gemacht.",
     0
    ],
    "q": [
     "Was bekommt Herr Hoffmann von der Bank?",
     [
      "Ein Formular für die Kündigung",
      "Eine neue Kreditkarte",
      "Neunzig Euro zurück"
     ]
    ]
   },
   {
    "D": [
     [
      "K",
      "Du, Stefan, stimmt es, dass du deine Stelle gekündigt hast?"
     ],
     [
      "A",
      "Ja, zum ersten Juli. Meine Schwester und ich machen eine Fahrradwerkstatt auf."
     ],
     [
      "K",
      "Mutig! Habt ihr denn schon einen Raum?"
     ],
     [
      "A",
      "Eine alte Garage am Kanal. Sie ist zwar klein, aber dafür billig. Das Schwierigste war, die Genehmigung zu bekommen. Jetzt fehlt uns nur noch ein guter Name."
     ],
     [
      "K",
      "Wie wäre es mit Kettenreaktion?"
     ],
     [
      "A",
      "Das ist genial! Darf ich das meiner Schwester vorschlagen?"
     ]
    ],
    "rf": [
     "Stefan will allein ein Geschäft eröffnen.",
     0
    ],
    "q": [
     "Was brauchen sie noch für die Werkstatt?",
     [
      "Eine Bezeichnung",
      "Eine Erlaubnis",
      "Einen Raum"
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Und nun die Wirtschaftsnachrichten. Der Autohersteller Wendt baut sein Werk in Zwickau aus. Bis zum Ende des nächsten Jahres sollen dort sechshundert neue Stellen entstehen. Gesucht werden vor allem Elektroniker. Die Gewerkschaft begrüßte die Entscheidung, fordert aber höhere Löhne. Schlechter sieht es bei der Kaufhauskette Mertens aus: Vier Häuser müssen im Herbst schließen. Die Beschäftigten sollen in anderen Filialen Arbeit bekommen. Und jetzt zum Wetter."
     ]
    ],
    "rf": [
     "Der Autohersteller braucht neue Mitarbeiter.",
     1
    ],
    "q": [
     "Was passiert mit den Angestellten der Kaufhäuser?",
     [
      "Sie sollen in anderen Häusern arbeiten.",
      "Sie bekommen ab Herbst einen höheren Lohn.",
      "Sie werden zu Elektronikern ausgebildet."
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Frau Simon, der Kunde aus Bremen hat die Rechnung immer noch nicht bezahlt."
     ],
     [
      "E",
      "Schon wieder? Wie lange warten wir denn schon?"
     ],
     [
      "T",
      "Seit sieben Wochen. Zwei Mahnungen habe ich bereits geschickt. Soll ich den Anwalt einschalten?"
     ],
     [
      "E",
      "Nein, noch nicht. Herr Paulsen ist seit zwanzig Jahren unser Kunde. Ich rufe ihn lieber persönlich an, vielleicht hat er Schwierigkeiten."
     ],
     [
      "T",
      "Gut. Ich lege Ihnen die Unterlagen auf den Tisch."
     ]
    ],
    "rf": [
     "Der Kunde bestellt zum ersten Mal bei der Firma.",
     0
    ],
    "q": [
     "Was will Frau Simon tun?",
     [
      "Mit dem Kunden sprechen",
      "Eine dritte Mahnung schreiben",
      "Einen Anwalt beauftragen"
     ]
    ]
   },
   {
    "D": [
     [
      "A",
      "Guten Tag, Frau Kowalski, hier ist die Agentur für Arbeit, mein Name ist Lehmann. Sie interessieren sich für unseren Kurs zur Unternehmensgründung. Eine Teilnehmerin hat abgesagt, deshalb ist kurzfristig ein Platz frei geworden. Der Kurs beginnt schon am kommenden Montag um neun Uhr und dauert zwei Wochen. Die Kosten übernehmen wir. Sie bräuchten nur eine kurze Beschreibung Ihrer Geschäftsidee, eine Seite genügt. Bitte sagen Sie mir bis Donnerstag, ob Sie den Platz möchten."
     ]
    ],
    "rf": [
     "Der Kurs ist für Frau Kowalski kostenlos.",
     1
    ],
    "q": [
     "Was muss Frau Kowalski vorbereiten?",
     [
      "Einen kurzen Text über ihre Idee",
      "Eine Liste mit allen Kosten",
      "Einen Vortrag für den ersten Tag"
     ]
    ]
   }
  ],
  "H2": {
   "i": "Sie hören im Radio ein Interview mit einer Unternehmerin.",
   "D": [
    [
     "T",
     "Guten Tag und willkommen bei „Mut zur Idee“. Heute ist Isolde Krämer bei mir. Sie hat mit achtundsechzig Jahren eine Firma gegründet, in der Großmütter Kuchen backen. Frau Krämer, andere genießen in diesem Alter ihren Ruhestand!"
    ],
    [
     "E",
     "Guten Tag! Das habe ich ja versucht, genau vier Monate lang. Ich war vorher Schulsekretärin, um mich herum waren immer sechshundert Kinder. Und plötzlich war es still. Ich habe dreimal am Tag Staub gewischt, wo gar keiner war."
    ],
    [
     "T",
     "Wie kam es zu der Firma?"
    ],
    [
     "E",
     "Mein Enkel studiert und wohnt in einem Wohnheim. Ich habe ihm immer Kuchen geschickt, und irgendwann schrieb er: Oma, alle hier wollen auch einen. Er hat dann eine Internetseite gebaut. In der ersten Woche hatten wir vierzig Bestellungen und nur einen Ofen."
    ],
    [
     "T",
     "Und wer backt heute alles mit?"
    ],
    [
     "E",
     "Wir sind vierzehn Frauen und zwei Männer. Die Jüngste ist einundsechzig, der Älteste sechsundachtzig. Er war Kapitän und kann nur einen einzigen Kuchen, aber der ist göttlich. Alle bekommen einen Lohn, darauf lege ich Wert. Von schönen Worten kann man sich nichts kaufen."
    ],
    [
     "T",
     "Was war am Anfang das größte Hindernis?"
    ],
    [
     "E",
     "Die Vorschriften. Man darf nicht einfach in der eigenen Küche für andere backen. Wir mussten einen Raum mieten, mit speziellen Waschbecken und Lüftung. Die Banken haben mich angelächelt und nach Hause geschickt. Am Ende hat mir mein Bruder das Geld geliehen."
    ],
    [
     "T",
     "Gab es auch Fehler?"
    ],
    [
     "E",
     "Und ob! Im zweiten Jahr wollten wir unbedingt wachsen und haben ein Kaufhaus beliefert. Dreihundert Kuchen am Tag! Niemand hat mehr gelacht. Nach einem halben Jahr habe ich den Vertrag beendet. Seitdem gilt: Um vierzehn Uhr ist Schluss."
    ],
    [
     "T",
     "Was unterscheidet Sie von einer normalen Bäckerei?"
    ],
    [
     "E",
     "In jedem Paket liegt ein handgeschriebener Brief mit einer Geschichte. Manche Kunden schreiben zurück. Eine junge Frau hat ihre Ersatzoma bei uns gefunden, die beiden fahren jetzt zusammen in den Urlaub."
    ],
    [
     "T",
     "Denken Sie manchmal ans Aufhören?"
    ],
    [
     "E",
     "Nächstes Jahr übernimmt meine Nichte die Buchhaltung, Zahlen mochte ich noch nie. Aber backen werde ich, solange ich den Teig rühren kann. Kommen Sie vorbei, heute gibt es Kirschstreusel!"
    ],
    [
     "T",
     "Das lasse ich mir nicht zweimal sagen. Vielen Dank, Frau Krämer!"
    ]
   ],
   "Q": [
    [
     "Wie fühlte sich Frau Krämer am Anfang des Ruhestands?",
     [
      "Sie hatte zu wenig zu tun.",
      "Sie genoss die ungewohnte Ruhe.",
      "Sie wollte wieder in der Schule arbeiten."
     ]
    ],
    [
     "Wer gab den Anstoß zur Firma?",
     [
      "Ihr Enkel",
      "Ihr Bruder",
      "Ihre Nichte"
     ]
    ],
    [
     "Was ist ihr bei den Mitarbeitern wichtig?",
     [
      "Dass sie bezahlt werden",
      "Dass sie viele Kuchen backen können",
      "Dass sie unter siebzig sind"
     ]
    ],
    [
     "Wie hat sie den Start finanziert?",
     [
      "Mit Geld aus der Familie",
      "Mit dem Kredit einer Bank",
      "Mit den ersten Bestellungen"
     ]
    ],
    [
     "Was sagt sie über die Zusammenarbeit mit dem Kaufhaus?",
     [
      "Der Druck war zu groß.",
      "Der Verdienst war zu gering.",
      "Das Kaufhaus hat gekündigt."
     ]
    ],
    [
     "Was ist an den Paketen besonders?",
     [
      "Es liegt ein persönlicher Brief darin.",
      "Es liegt ein Rezept für zu Hause darin.",
      "Sie werden von Großmüttern gebracht."
     ]
    ]
   ]
  },
  "H3": {
   "i": "Sie hören im Radio ein Gespräch zum Thema „Bald nur noch Karte: Verschwindet das Bargeld?“.",
   "s": [
    "Moderatorin",
    "Herr Aydin, Kioskbesitzer",
    "Frau Kerner, Expertin für Finanzen"
   ],
   "D": [
    [
     "K",
     "Immer mehr Menschen zahlen mit Karte oder Handy. Brauchen wir Münzen und Scheine überhaupt noch? Bei mir sind Herr Aydin, der einen Kiosk am Bahnhof betreibt, und Frau Kerner, die Verbraucher in Geldfragen berät. Herr Aydin, wie bezahlen Ihre Kunden?"
    ],
    [
     "T",
     "Etwa die Hälfte bar, die andere Hälfte mit Karte. Bei einem Kaugummi für einen Euro zahle ich allerdings eine Gebühr für jede Buchung. Da bleibt mir vom Gewinn kaum etwas."
    ],
    [
     "E",
     "Das ist ein echtes Problem für kleine Geschäfte. Man darf aber auch die Kosten des Bargelds nicht vergessen. Es muss gezählt, transportiert und versichert werden, nur spricht darüber niemand."
    ],
    [
     "K",
     "Ich ertappe mich dabei, dass ich mit der Karte viel mehr ausgebe. Am Monatsende wundere ich mich dann jedes Mal."
    ],
    [
     "E",
     "Das geht den meisten so. Studien zeigen, dass der Abschied von einem Schein ein bisschen wehtut, das Hinhalten einer Karte dagegen nicht. Wer sparen will, sollte deshalb Bargeld benutzen."
    ],
    [
     "T",
     "Zu mir kommen auch Kinder, die ihr Taschengeld ausgeben. Sie zählen die Münzen auf den Tisch und rechnen. So lernt man, was Geld wert ist. Mit einer App lernt man das nie."
    ],
    [
     "K",
     "Und wie steht es mit der Sicherheit?"
    ],
    [
     "T",
     "Ich bin zweimal überfallen worden. Seitdem wünsche ich mir manchmal, die Kasse wäre leer. Das ist das Einzige, was für die Karte spricht."
    ],
    [
     "E",
     "Dafür gibt es heute andere Diebe, sie sitzen nur am Computer. Mir macht außerdem Sorgen, dass jede Zahlung gespeichert wird. Irgendwo weiß jemand, wann ich welches Medikament gekauft habe."
    ],
    [
     "K",
     "Was ist denn, wenn einmal der Strom ausfällt?"
    ],
    [
     "T",
     "Das hatten wir letzten Winter. Alle großen Läden mussten schließen, nur bei mir gab es noch Batterien und Kerzen, gegen Scheine natürlich."
    ],
    [
     "E",
     "Ein gutes Beispiel. Deshalb rate ich jedem, immer etwas Bargeld zu Hause zu haben. Es geht nicht um das eine oder das andere. Wichtig ist, dass wir die Wahl behalten."
    ],
    [
     "K",
     "Ein schönes Schlusswort. Ich danke Ihnen herzlich!"
    ]
   ],
   "Q": [
    [
     "Kleine Beträge mit Karte lohnen sich für mich nicht.",
     1
    ],
    [
     "Auch Bargeld verursacht Kosten.",
     2
    ],
    [
     "Ich verliere leicht den Überblick über meine Ausgaben.",
     0
    ],
    [
     "Mit Münzen verstehen Kinder den Wert des Geldes.",
     1
    ],
    [
     "Beim Zahlen mit Karte werden zu viele Daten gesammelt.",
     2
    ],
    [
     "Ich habe schlechte Erfahrungen mit Kriminalität gemacht.",
     1
    ]
   ]
  },
  "H4": {
   "i": "Sie hören einen Vortrag zum Thema „Warum gute Ideen scheitern“.",
   "D": [
    [
     "A",
     "Meine Damen und Herren, herzlich willkommen im Gründerzentrum. Mein Name ist Albert Neuhaus. Ich habe in meinem Leben fünf Firmen gegründet. Drei davon sind gescheitert, und genau deshalb hat man mich heute eingeladen. Über Erfolge reden ja schon alle anderen."
    ],
    [
     "A",
     "Meine erste Firma verkaufte Regenschirme mit eingebauter Lampe. Ich war überzeugt, dass jeder Mensch so etwas braucht. Leider hatte ich nur meine Mutter gefragt, und die fand die Idee natürlich wunderbar. Der häufigste Grund für das Scheitern ist also ganz einfach: Niemand will das Produkt haben. Fragen Sie deshalb fremde Menschen, bevor Sie Geld ausgeben."
    ],
    [
     "A",
     "Der zweite Grund ist der falsche Zeitpunkt. Ein Bekannter von mir bot schon vor fünfundzwanzig Jahren Filme über das Internet an. Heute wäre er reich. Damals brauchte man für einen Film elf Stunden. Zu früh zu sein, ist genauso schlimm wie zu spät."
    ],
    [
     "A",
     "Drittens: die Partner. Meine zweite Firma habe ich mit meinem besten Freund gegründet. Wir waren beide kreativ, und keiner wollte sich um die Rechnungen kümmern. Suchen Sie sich jemanden, der kann, was Sie nicht können. Und schreiben Sie alles auf, auch unter Freunden. Wir haben danach vier Jahre nicht miteinander gesprochen."
    ],
    [
     "A",
     "Viele denken, dass vor allem das Geld fehlt. Das stimmt seltener, als man glaubt. Zu viel Geld kann sogar gefährlich sein. Bei meiner vierten Firma hatten wir so viel davon, dass wir zuerst teure Möbel gekauft haben. Als die Kunden ausblieben, waren die Sessel noch wie neu."
    ],
    [
     "A",
     "Was mache ich heute anders? Ich setze mir vorher eine Grenze. Zum Beispiel: Wenn wir nach zwölf Monaten keine hundert Kunden haben, hören wir auf. Das klingt hart, aber es schützt vor dem größten Fehler, nämlich weiterzumachen, nur weil man schon so viel investiert hat."
    ],
    [
     "A",
     "Schade finde ich, wie wir in unserem Land mit dem Scheitern umgehen. Nach meiner ersten Pleite haben mich Nachbarn nicht mehr gegrüßt. Dabei habe ich in dieser Zeit mehr gelernt als im ganzen Studium. Wer hinfällt, weiß wenigstens, wo das Loch ist."
    ],
    [
     "A",
     "Im Anschluss haben Sie die Möglichkeit, mir Ihre eigene Idee in drei Minuten vorzustellen. Ich verspreche Ihnen eine ehrliche Antwort, auch wenn sie wehtut. Dafür tragen Sie sich bitte am Eingang in die Liste ein. Es gibt zwölf Plätze. Und wer lieber zuhört, bekommt an der Bar ein Glas Saft. Vielen Dank!"
    ]
   ],
   "Q": [
    [
     "Warum wurde Herr Neuhaus eingeladen?",
     [
      "Weil er mehrmals gescheitert ist",
      "Weil er das Gründerzentrum leitet",
      "Weil er sehr erfolgreich ist"
     ]
    ],
    [
     "Was war das Problem mit den Regenschirmen?",
     [
      "Es gab keine Käufer dafür.",
      "Die Lampe war zu teuer.",
      "Seine Mutter fand sie schlecht."
     ]
    ],
    [
     "Warum hatte sein Bekannter keinen Erfolg?",
     [
      "Die Technik war noch nicht so weit.",
      "Die Leute mochten seine Filme nicht.",
      "Er hatte zu viele Konkurrenten."
     ]
    ],
    [
     "Was rät er bei der Wahl der Partner?",
     [
      "Jemanden mit anderen Fähigkeiten zu suchen",
      "Nur mit guten Freunden zu arbeiten",
      "Auf jeden Fall allein zu bleiben"
     ]
    ],
    [
     "Was sagt er über Geld?",
     [
      "Zu viel davon kann schaden.",
      "Es ist der wichtigste Grund für Erfolg.",
      "Man sollte es in Möbel investieren."
     ]
    ],
    [
     "Was macht er heute vor jeder Gründung?",
     [
      "Er legt fest, wann er aufhört.",
      "Er sucht hundert Kunden.",
      "Er spart zwölf Monate lang."
     ]
    ],
    [
     "Was kritisiert er?",
     [
      "Wie man Menschen nach einem Misserfolg behandelt",
      "Dass man im Studium zu wenig arbeiten muss",
      "Dass Nachbarn keine Firmen unterstützen"
     ]
    ],
    [
     "Was können die Zuhörer nach dem Vortrag tun?",
     [
      "Ihm kurz eine Idee vorstellen",
      "Einen Kredit beantragen",
      "An der Bar seine Produkte kaufen"
     ]
    ]
   ]
  },
  "S1": {
   "t": "Kleine Geschäfte in Gefahr",
   "i": "Sie schreiben einen Forumsbeitrag zum Thema „Immer mehr kleine Läden schließen“.",
   "p": [
    "Äußern Sie Ihre Meinung dazu, dass viele kleine Geschäfte schließen müssen.",
    "Nennen Sie Gründe für diese Entwicklung.",
    "Nennen Sie Möglichkeiten, kleine Geschäfte zu unterstützen.",
    "Nennen Sie Vorteile dieser Möglichkeiten."
   ],
   "m": "In vielen Städten verschwinden Buchhandlungen, Bäckereien und kleine Schuhgeschäfte. Ich finde das sehr schade, weil mit jedem Laden auch ein Stück Leben aus der Straße verschwindet.\n\nFür diese Entwicklung gibt es mehrere Gründe. Aufgrund der hohen Mieten können sich viele Besitzer ihr Geschäft nicht mehr leisten. Außerdem kaufen immer mehr Menschen im Internet ein, weil es dort bequemer und oft auch billiger ist. Infolgedessen fehlen den Händlern die Kunden.\n\nEs gibt aber Möglichkeiten, etwas dagegen zu tun. Die Stadt könnte Räume günstiger vermieten. Mehrere Händler könnten sich zusammenschließen und mithilfe einer gemeinsamen Internetseite ihre Waren anbieten. Und wir Kunden sollten bewusst öfter vor Ort einkaufen.\n\nDavon hätten alle etwas: Die Innenstadt bleibt lebendig, Arbeitsplätze werden gesichert, und man wird persönlich beraten. Dank kurzer Wege wird außerdem die Umwelt geschont.\n\nZusammenfassend bin ich der Ansicht, dass jeder Verantwortung trägt. Wer nur auf den Preis schaut, darf sich später nicht über leere Straßen wundern."
  },
  "S2": {
   "i": "Sie arbeiten in einer kleinen Firma. Ihre Vorgesetzte möchte, dass Sie ab nächstem Monat jeden Samstag arbeiten, weil es viele Aufträge gibt. Samstags besuchen Sie aber eine Weiterbildung. Schreiben Sie eine Nachricht an Ihre Vorgesetzte, Frau Wegener.",
   "p": [
    "Zeigen Sie Verständnis für die Situation der Firma.",
    "Beschreiben Sie Ihr Problem.",
    "Machen Sie einen Vorschlag für eine andere Lösung.",
    "Bitten Sie um eine Antwort."
   ],
   "m": "Sehr geehrte Frau Wegener,\n\nin der Besprechung am Montag haben Sie uns gebeten, ab dem nächsten Monat auch samstags zu arbeiten. Ich freue mich, dass die Firma so viele Aufträge hat, und verstehe, dass wir sie rechtzeitig erledigen müssen.\n\nLeider besuche ich noch bis Ende Juni jeden Samstag eine Weiterbildung in Buchhaltung. Die Gebühren habe ich bereits bezahlt, und wer mehr als zweimal fehlt, wird nicht zur Prüfung zugelassen.\n\nIch möchte das Team aber gern unterstützen. Deshalb schlage ich vor, dass ich von Montag bis Donnerstag jeweils eine Stunde länger bleibe. Außerdem könnte ich dringende Angebote am Sonntag von zu Hause aus schreiben. Ab Juli stehe ich dann auch samstags zur Verfügung.\n\nWäre das für Sie eine gute Lösung? Bitte geben Sie mir bis Freitag eine kurze Antwort, damit ich besser planen kann.\n\nMit freundlichen Grüßen\n[Ihr Name]"
  },
  "P1": [
   [
    "Mit Geld umgehen",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel sparen, einen Haushaltsplan führen, einen Kredit aufnehmen).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ],
   [
    "Formen der Arbeit",
    [
     "Beschreiben Sie mehrere Formen (zum Beispiel Vollzeit, Teilzeit, Selbstständigkeit).",
     "Beschreiben Sie eine Form genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ]
  ],
  "P2": {
   "q": "Sollten Kinder schon in der Grundschule lernen, mit Geld umzugehen?",
   "p": [
    "Aufgabe der Eltern oder der Schule",
    "Schulden bei Jugendlichen",
    "Einfluss der Werbung",
    "Situation in Ihrem Heimatland"
   ]
  }
 },
 {
  "n": 10,
  "t": "Wünsche, Träume, Wirklichkeit",
  "G": [
   [
    "Wenn ich doch nur mehr Zeit ___!",
    [
     "hätte",
     "habe",
     "wäre",
     "würde"
    ],
    "Irrealer Wunsch in der Gegenwart: Konjunktiv II von haben"
   ],
   [
    "Er tut so, ___ er alles wüsste.",
    [
     "als ob",
     "als",
     "ob",
     "dass"
    ],
    "Irrealer Vergleich: als ob + Nebensatz mit Konjunktiv II"
   ],
   [
    "Sie sieht aus, als ___ sie die ganze Nacht nicht geschlafen.",
    [
     "hätte",
     "wäre",
     "ob",
     "würde"
    ],
    "Irrealer Vergleich mit als: Das Verb steht direkt nach als."
   ],
   [
    "Wenn ich früher aufgestanden ___, hätte ich den Bus noch bekommen.",
    [
     "wäre",
     "hätte",
     "würde",
     "war"
    ],
    "Konjunktiv II der Vergangenheit: aufstehen bildet das Perfekt mit sein."
   ],
   [
    "___ ich das gewusst, wäre ich nicht gekommen.",
    [
     "Hätte",
     "Wäre",
     "Wenn",
     "Würde"
    ],
    "Bedingungssatz ohne wenn: Das Verb steht auf Position 1."
   ],
   [
    "Das Mädchen ist stolz ___ seinen ersten Preis.",
    [
     "auf",
     "über",
     "an",
     "für"
    ],
    "stolz auf + Akkusativ"
   ],
   [
    "Glück ist nicht nur abhängig ___ Geld.",
    [
     "von",
     "an",
     "auf",
     "mit"
    ],
    "abhängig von + Dativ"
   ],
   [
    "Ich bin meinen Eltern für ihre Unterstützung sehr ___.",
    [
     "dankbar",
     "stolz",
     "neugierig",
     "zufrieden"
    ],
    "dankbar + Dativ der Person + für + Akkusativ"
   ],
   [
    "Mein Bruder ist sehr ___ Raumfahrt interessiert.",
    [
     "an",
     "für",
     "auf",
     "mit"
    ],
    "interessiert an + Dativ, aber: sich interessieren für + Akkusativ"
   ],
   [
    "___ ich zehn Jahre alt war, wollte ich Pilotin werden.",
    [
     "Als",
     "Wenn",
     "Wann",
     "Ob"
    ],
    "als: ein einmaliger Zeitraum in der Vergangenheit"
   ],
   [
    "Immer ___ ich an meinen Traum dachte, bekam ich gute Laune.",
    [
     "wenn",
     "als",
     "wann",
     "während"
    ],
    "(immer) wenn: Etwas passierte mehrmals."
   ],
   [
    "___ wir in die neue Wohnung gezogen sind, schlafen die Kinder besser.",
    [
     "Seitdem",
     "Bevor",
     "Bis",
     "Wann"
    ],
    "seitdem: Etwas begann in der Vergangenheit und dauert noch an."
   ],
   [
    "Nachdem er sein Studium beendet ___, gründete er ein eigenes Theater.",
    [
     "hatte",
     "hat",
     "war",
     "wurde"
    ],
    "nachdem + Plusquamperfekt, im Hauptsatz Präteritum"
   ],
   [
    "Warte bitte hier, ___ ich zurückkomme.",
    [
     "bis",
     "seit",
     "als",
     "nachdem"
    ],
    "bis nennt das Ende eines Zeitraums."
   ],
   [
    "___ du eine Entscheidung triffst, solltest du noch einmal darüber schlafen.",
    [
     "Bevor",
     "Nachdem",
     "Als",
     "Seitdem"
    ],
    "bevor: Die Handlung im Hauptsatz passiert zuerst."
   ]
  ],
  "L1": {
   "i": "Sie lesen in einem Forum, was Menschen über ihre Träume erzählen.",
   "P": [
    [
     "Pauline",
     "Seit meiner Kindheit wollte ich auf einer Bühne stehen. Meine Lehrer meinten, ich solle lieber etwas Vernünftiges lernen, also wurde ich Steuerfachfrau. Mit vierundvierzig habe ich in einem Laientheater angefangen. Vor der ersten Vorstellung war mir so schlecht, dass ich weglaufen wollte. Heute stehe ich zweimal im Jahr auf der Bühne, und meinen Beruf mache ich trotzdem gern. Es muss nicht immer alles oder nichts sein."
    ],
    [
     "Magnus",
     "Ich hatte mein Ziel erreicht: Mit dreißig war ich Profifußballer. Nach zwei Jahren kam die Verletzung am Knie, und alles war vorbei. Ein Jahr lang habe ich fast nur geschlafen. Dann bat mich ein Nachbar, die Mannschaft seiner Tochter zu trainieren. Zwölf Mädchen, die ständig kicherten! Sie haben mir gezeigt, warum ich diesen Sport einmal geliebt habe. Dafür bin ich ihnen bis heute dankbar."
    ],
    [
     "Sevda",
     "Mein Mann und ich träumten jahrelang von einem Bauernhof. Wir haben alles verkauft und sind aufs Land gezogen. Niemand hatte uns gesagt, dass Ziegen um halb fünf aufwachen. Nach achtzehn Monaten waren wir erschöpft und pleite. Wir sind in die Stadt zurückgekehrt und wohnen jetzt in drei Zimmern. Ich bereue es nicht. Hätten wir es nicht versucht, würde ich mich ein Leben lang fragen, wie es gewesen wäre."
    ],
    [
     "Jannis",
     "Große Träume sind mir fremd. Wenn mich jemand fragt, wo ich mich in zehn Jahren sehe, zucke ich mit den Schultern. Ich mag meinen Garten, meine Arbeit bei der Post und den Kaffee am Samstagmorgen. Meine Freundin behauptet, ich hätte keinen Ehrgeiz. Vielleicht stimmt das. Aber wenn ich mich umschaue, kenne ich kaum jemanden, der so zufrieden ist wie ich."
    ]
   ],
   "Q": [
    [
     "Wer hat einen Kompromiss zwischen Traum und Beruf gefunden?",
     0
    ],
    [
     "Wer ist nach einem gescheiterten Versuch ins alte Leben zurückgekehrt?",
     2
    ],
    [
     "Wer hat durch andere wieder Freude an einer Sache bekommen?",
     1
    ],
    [
     "Wer braucht keine großen Ziele, um glücklich zu sein?",
     3
    ],
    [
     "Wer war vor einem Auftritt sehr aufgeregt?",
     0
    ],
    [
     "Wer hat die Arbeit unterschätzt?",
     2
    ],
    [
     "Wer musste wegen eines körperlichen Problems aufhören?",
     1
    ],
    [
     "Wer hält den Versuch für wichtiger als das Ergebnis?",
     2
    ],
    [
     "Wer wird vom Partner kritisiert?",
     3
    ]
   ]
  },
  "L2": {
   "h": "Das Institut für unerfüllte Wünsche",
   "x": [
    "Der Raum ist kaum größer als eine Garage, und über der Tür hängt eine alte Lampe. {1} Bei der Künstlerin Merle Hansen kann man seine unerfüllten Wünsche abgeben, wie einen vergessenen Schirm im Fundbüro.",
    "Man setzt sich an einen Holztisch und bekommt eine gelbe Karte. {2} Wer nicht schreiben möchte, darf seinen Wunsch auch erzählen, dann notiert ihn die Künstlerin selbst.",
    "Über siebentausend Karten hat sie inzwischen gesammelt. {3} Ein Junge wünscht sich ein Pferd, eine alte Dame hätte gern noch einmal mit ihrem Bruder gesprochen, bevor er starb.",
    "Manchmal geschieht etwas Unerwartetes. {4} Eine Besucherin las, dass jemand seit Jahren ein bestimmtes Kinderbuch suchte. Sie hatte es zu Hause im Regal stehen und brachte es am nächsten Tag vorbei.",
    "Hansen selbst versteht sich nicht als Therapeutin. {5} Trotzdem erzählen ihr viele Menschen Dinge, die sie nicht einmal ihrer Familie gesagt haben.",
    "Im Herbst zieht das Institut in die nächste Stadt weiter. {6} Er liegt noch in ihrer Schürzentasche, denn sie ist sich nicht sicher, ob er unerfüllt bleiben muss."
   ],
   "S": [
    "Dahinter verbirgt sich ein ungewöhnliches Projekt.",
    "Darauf notiert man ohne Namen, was im Leben nicht geklappt hat.",
    "Einige davon sind lustig, andere machen traurig.",
    "Dann hilft ein Gast einem anderen, den er gar nicht kennt.",
    "Sie höre nur zu und stelle keine Fragen, betont sie.",
    "Ihren eigenen Zettel hat die Künstlerin bisher nicht aufgehängt.",
    "Deshalb kostet eine Karte seit Januar doppelt so viel.",
    "Der Junge reitet seitdem jeden Tag zur Schule."
   ]
  },
  "L3": {
   "h": "Der Mann, der Achterbahnen in den Garten baut",
   "x": [
    "Wer bei Familie Rademacher zum Kaffee eingeladen ist, sollte vorher nicht zu viel essen. Hinter dem Haus, zwischen Apfelbäumen und Gemüsebeet, erhebt sich eine hölzerne Achterbahn, vierundsechzig Meter lang und an der höchsten Stelle fast vier Meter hoch. Gebaut hat sie Wolfram Rademacher, 59, von Beruf Busmechaniker.",
    "Als Zehnjähriger hatte er eine Zeichnung an sein Fenster geklebt: eine Bahn, die vom Kinderzimmer bis zur Schule führte. „Mein Vater sagte, das sei Unsinn, und da hatte er natürlich recht“, erzählt Rademacher. Vergessen hat er die Idee trotzdem nie. Als seine Kinder auszogen und der Garten plötzlich leer wirkte, kaufte er Holz.",
    "Ohne Pannen ging es nicht ab. Der erste Wagen blieb mitten in der Kurve stehen, der zweite war zu schnell und landete samt einem Sandsack im Kompost. Rademacher bestellte Fachbücher, besuchte abends einen Mathematikkurs und rechnete alles neu. „In der Schule fand ich Mathematik schrecklich“, sagt er. „Hätte man mir damals gesagt, wozu man sie braucht, wäre ich vielleicht Ingenieur geworden.“",
    "Nach zwei Jahren stand der Prüfer vor der Tür. Ein Nachbar hatte die Behörde informiert, weil er um die Sicherheit der Kinder fürchtete. Der Beamte maß, klopfte, schüttelte den Kopf und fuhr schließlich selbst eine Runde. Er verlangte einen höheren Zaun und stärkere Schrauben, dann gab er die Bahn frei. Der Nachbar, so heißt es, fahre inzwischen auch gern mit.",
    "Geld verlangt Rademacher nicht, obwohl er es könnte. Ein Freizeitpark wollte ihm die Konstruktion abkaufen und bot eine beachtliche Summe. Er lehnte ab. Einmal im Monat öffnet er den Garten für Kinder aus dem nahen Heim. Dort war er früher selbst zwei Jahre lang, als seine Mutter krank war. Das erzählt er aber nur, wenn man danach fragt.",
    "Und was kommt als Nächstes? Seine Frau Elke hat vorsorglich einen Zettel an die Werkstatt gehängt: „Kein Riesenrad!“ Rademacher grinst. Ein Riesenrad plane er wirklich nicht. An seinem Fenster klebt jedoch wieder eine Zeichnung, und sie hat verdächtig viel mit Wasser zu tun."
   ],
   "Q": [
    [
     "Wann entstand die Idee zu der Bahn?",
     [
      "In seiner Kindheit",
      "Nach der Geburt seiner Kinder",
      "Während seiner Ausbildung"
     ]
    ],
    [
     "Was sagt er heute über Mathematik?",
     [
      "Er hätte ihren Nutzen gern früher verstanden.",
      "Er findet sie noch immer schrecklich.",
      "Er hat sie schon als Schüler geliebt."
     ]
    ],
    [
     "Warum kam ein Beamter zu Rademacher?",
     [
      "Jemand hatte sich Sorgen gemacht.",
      "Rademacher hatte ihn um Hilfe gebeten.",
      "Es war ein Unfall mit Kindern passiert."
     ]
    ],
    [
     "Was entschied der Beamte?",
     [
      "Die Bahn durfte mit Verbesserungen bleiben.",
      "Die Bahn durfte nur von Erwachsenen benutzt werden.",
      "Die Bahn musste langsamer fahren."
     ]
    ],
    [
     "Warum lädt er Kinder aus dem Heim ein?",
     [
      "Weil er selbst einmal dort gelebt hat",
      "Weil ein Freizeitpark ihn dafür bezahlt",
      "Weil seine Mutter dort gearbeitet hat"
     ]
    ],
    [
     "Was erfährt man am Ende des Textes?",
     [
      "Er denkt über ein neues Projekt nach.",
      "Er baut für seine Frau ein Riesenrad.",
      "Er möchte die Werkstatt schließen."
     ]
    ]
   ]
  },
  "L4": {
   "i": "Eine Zeitschrift fragt: Macht Geld glücklich?",
   "T": [
    "Drei Jahre lang wusste ich nie, ob ich die Stromrechnung bezahlen kann. Wer sagt, dass Geld unwichtig ist, hat immer genug davon gehabt. Ohne eine gewisse Sicherheit kann man sich über gar nichts freuen.",
    "Als ich mein Gehalt verdoppelt hatte, war ich vier Wochen lang begeistert. Dann war alles wieder normal, und ich wollte das nächste Auto. Der Mensch gewöhnt sich leider an jeden Luxus.",
    "Ich lag im Krankenhaus neben einem sehr reichen Mann. Er hätte alles gegeben, um mit dem jungen Pfleger zu tauschen. Solange man gesund ist, vergisst man, was wirklich zählt.",
    "Die schönsten Stunden der Woche verbringe ich mit meinen drei besten Freunden beim Kartenspielen. Der Einsatz beträgt zehn Cent. Menschen, auf die man sich verlassen kann, gibt es in keinem Laden.",
    "Es kommt darauf an, wofür man es ausgibt. Über eine teure Uhr freut man sich kurz. Als ich aber meiner Schwester die Reise zu unserer Tante bezahlt habe, war ich wochenlang glücklich.",
    "Unglücklich wird man erst, wenn man über den Zaun schaut. In meinem Dorf waren alle gleich arm und zufrieden. Dann kaufte einer einen Traktor, und plötzlich fehlte jedem etwas.",
    "An den Automaten in unserem Bahnhof kann man nur noch mit Karte zahlen. Letzte Woche habe ich deshalb den Zug verpasst. Eine Beschwerde habe ich schon geschrieben.",
    "Mein Onkel sammelt Münzen aus der ganzen Welt. Die älteste stammt aus dem Jahr 1620. Verkaufen würde er sie niemals, obwohl ihm schon viel geboten wurde."
   ],
   "H": [
    "Wer Sorgen hat, sieht es anders",
    "Die Freude hält nicht lange an",
    "Gesundheit ist unbezahlbar",
    "Freundschaft kann man nicht kaufen",
    "Schenken macht am meisten Spaß",
    "Der Vergleich ist das Problem"
   ]
  },
  "L5": {
   "h": "Teilnahmebedingungen der Stiftung Sternenflug",
   "i": "Sie möchten sich bei einer Stiftung um Geld für ein Projekt bewerben und lesen die Bedingungen.",
   "H": [
    "Wer sich bewerben kann",
    "Verwendung des Geldes",
    "Bericht nach Projektende",
    "Zusammensetzung der Jury",
    "Geschichte der Stiftung",
    "Bewerbungsfrist",
    "Spenden an die Stiftung",
    "Rechte an Fotos"
   ],
   "P": [
    "Gefördert werden Einzelpersonen und Gruppen ab 16 Jahren, die ihren Wohnsitz in Deutschland, Österreich oder der Schweiz haben. Bei Minderjährigen ist die Zustimmung der Eltern erforderlich. Mitarbeiterinnen und Mitarbeiter der Stiftung sowie deren Angehörige sind ausgeschlossen.",
    "Die bewilligte Summe darf ausschließlich für die im Antrag genannten Zwecke ausgegeben werden. Anschaffungen über 500 Euro sind vorher zu genehmigen. Beträge, die nicht benötigt wurden, sind innerhalb von vier Wochen zurückzuzahlen.",
    "Spätestens drei Monate nach dem Abschluss ist schriftlich darzustellen, was erreicht wurde und welche Schwierigkeiten aufgetreten sind. Alle Rechnungen sind in Kopie beizulegen. Wer diese Pflicht nicht erfüllt, kann keine weiteren Mittel beantragen."
   ]
  },
  "H1": [
   {
    "D": [
     [
      "E",
      "Musikschule Allegro, Winkler, guten Tag."
     ],
     [
      "A",
      "Guten Tag, mein Name ist Roth. Ich bin sechzig und möchte Klavier lernen. Ist das zu spät?"
     ],
     [
      "E",
      "Überhaupt nicht! Unser ältester Schüler ist neunundsiebzig. Haben Sie denn ein Instrument zu Hause?"
     ],
     [
      "A",
      "Noch nicht. Ich wollte erst sehen, ob es mir liegt."
     ],
     [
      "E",
      "Das ist vernünftig. Sie können bei uns ein Klavier zum Üben mieten. Kommen Sie doch zu einer Probestunde, die ist kostenlos. Ginge es am Dienstag um elf?"
     ],
     [
      "A",
      "Dienstag passt mir ausgezeichnet."
     ]
    ],
    "rf": [
     "Herr Roth besitzt schon ein Klavier.",
     0
    ],
    "q": [
     "Was macht Herr Roth am Dienstag?",
     [
      "Er nimmt an einer Probestunde teil.",
      "Er mietet ein Klavier für zu Hause.",
      "Er trifft den ältesten Schüler."
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Sag mal, Greta, wenn du im Lotto gewinnen würdest, was tätest du zuerst?"
     ],
     [
      "E",
      "Ich würde ausschlafen! Nein, im Ernst: Ich würde mir ein Jahr freinehmen und ein Boot bauen."
     ],
     [
      "T",
      "Ein Boot? Du wirst doch schon in der Badewanne seekrank!"
     ],
     [
      "E",
      "Man kann es ja auch nur anschauen. Mein Großvater hat Boote gebaut, und ich habe noch seine Werkzeuge. Und du?"
     ],
     [
      "T",
      "Ich würde wahrscheinlich genauso weiterleben. Nur mit besserem Kaffee."
     ]
    ],
    "rf": [
     "Greta fährt gern mit dem Boot.",
     0
    ],
    "q": [
     "Was sagt der Mann über sein Leben?",
     [
      "Er würde kaum etwas ändern.",
      "Er möchte weniger arbeiten.",
      "Er hat schon im Lotto gewonnen."
     ]
    ]
   },
   {
    "D": [
     [
      "K",
      "Haben Sie einen Traum, für den bisher das Geld gefehlt hat? Dann hören Sie jetzt gut zu! Unser Sender verlost zum zehnten Geburtstag dreimal zweitausend Euro. Erzählen Sie uns Ihren Wunsch in höchstens einer Minute, und zwar als Sprachnachricht. Die Nummer finden Sie auf unserer Internetseite. Einsendeschluss ist der dreißigste April. Welche drei Träume erfüllt werden, entscheiden nicht wir, sondern die Hörerinnen und Hörer. Die Abstimmung läuft in der ersten Maiwoche."
     ]
    ],
    "rf": [
     "Man muss seinen Wunsch als Brief schicken.",
     0
    ],
    "q": [
     "Wer wählt die Gewinner aus?",
     [
      "Das Publikum",
      "Die Mitarbeiter des Senders",
      "Der Zufall"
     ]
    ]
   },
   {
    "D": [
     [
      "A",
      "Frau Jansen, ich habe Ihren Antrag auf ein Jahr Auszeit gelesen. Sie wollen wirklich um die Welt segeln?"
     ],
     [
      "K",
      "Ja, mit meinem Mann. Wir sparen seit neun Jahren darauf."
     ],
     [
      "A",
      "Ich gebe zu, ich bin ein bisschen neidisch. Aber wer leitet inzwischen Ihre Abteilung?"
     ],
     [
      "K",
      "Herr Petrov wäre bereit. Ich würde ihn drei Monate lang einarbeiten."
     ],
     [
      "A",
      "Gut, dann stimme ich zu. Unter einer Bedingung: Sie schicken uns aus jedem Hafen eine Karte!"
     ],
     [
      "K",
      "Versprochen!"
     ]
    ],
    "rf": [
     "Der Chef erlaubt die Auszeit.",
     1
    ],
    "q": [
     "Was macht Herr Petrov?",
     [
      "Er übernimmt die Aufgaben von Frau Jansen.",
      "Er segelt ein Jahr lang um die Welt.",
      "Er schreibt Karten an die Abteilung."
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Hallo Paul, hier ist Mama. Ich habe gerade deinen Brief gelesen. Du willst also dein Studium wechseln, von Chemie zu Philosophie. Papa ist noch etwas erschrocken, aber mach dir keine Sorgen, der beruhigt sich wieder. Mir ist nur wichtig, dass du vorher mit jemandem sprichst, der das Fach schon studiert hat. Die Tochter von Frau Reuter hat gerade ihren Abschluss gemacht, ich habe dir ihre Nummer geschickt. Komm am Sonntag zum Essen, dann reden wir in Ruhe."
     ]
    ],
    "rf": [
     "Die Mutter ist gegen den Plan ihres Sohnes.",
     0
    ],
    "q": [
     "Was soll Paul zuerst tun?",
     [
      "Sich bei einer Absolventin informieren",
      "Seinem Vater einen Brief schreiben",
      "Sein Studium in Chemie beenden"
     ]
    ]
   }
  ],
  "H2": {
   "i": "Sie hören im Radio ein Interview mit einer Frau, die beruflich Träume erforscht.",
   "D": [
    [
     "A",
     "Guten Abend bei „Fragen der Nacht“. Jeder von uns träumt, aber warum eigentlich? Doktor Nora Winzer erforscht das seit zwanzig Jahren. Frau Doktor Winzer, was haben Sie letzte Nacht geträumt?"
    ],
    [
     "E",
     "Guten Abend! Ich stand in einer Bäckerei und hatte statt Geld nur Knöpfe dabei. Ich schreibe jeden Morgen alles auf. Mein Mann bringt mir erst danach den Kaffee, sonst ist der Traum weg."
    ],
    [
     "A",
     "Manche Hörer sagen, sie träumen nie."
    ],
    [
     "E",
     "Das stimmt nicht. Sie erinnern sich nur nicht daran. Wenn wir solche Menschen im Labor zur richtigen Zeit wecken, erzählen sie uns ganze Romane. Jeder träumt mehrmals pro Nacht."
    ],
    [
     "A",
     "Und wozu ist das gut?"
    ],
    [
     "E",
     "Ganz sicher wissen wir es nicht, das muss ich ehrlich sagen. Vieles spricht dafür, dass das Gehirn aufräumt und Gefühle verarbeitet. Wer Schwieriges erlebt hat, träumt oft davon, und mit der Zeit werden diese Träume dann harmloser. Das ist wie eine kostenlose Behandlung über Nacht."
    ],
    [
     "A",
     "Was halten Sie von Büchern, die Träume erklären? Ein verlorener Zahn bedeutet zum Beispiel einen Todesfall."
    ],
    [
     "E",
     "Davon halte ich gar nichts. Ein Hund ist für Sie vielleicht ein Freund, für mich bedeutet er Gefahr, weil ich als Kind gebissen wurde. Es gibt kein Wörterbuch für Träume. Fragen Sie sich lieber: Welches Gefühl hatte ich dabei? Das ist die wichtigste Spur."
    ],
    [
     "A",
     "Gibt es Träume, die fast alle kennen?"
    ],
    [
     "E",
     "Ja, erstaunlich viele. Wir fallen, wir werden verfolgt, oder wir sitzen in einer Prüfung und wissen nichts. Diesen Traum haben sogar Siebzigjährige noch. In den letzten Jahren kommt etwas Neues hinzu: Das Handy geht nicht, wenn man dringend Hilfe rufen will."
    ],
    [
     "A",
     "Kann man lernen, seine Träume zu steuern?"
    ],
    [
     "E",
     "Zum Teil. Bei Kindern mit schlimmen Albträumen lassen wir den Traum tagsüber malen und dann ein neues Ende erfinden. Das Monster bekommt zum Beispiel eine rosa Schleife. Sie üben das zwei Wochen lang, und bei den meisten wird es deutlich besser."
    ],
    [
     "A",
     "Haben Sie selbst einen unerfüllten Traum, einen bei Tag?"
    ],
    [
     "E",
     "Ich würde gern einmal ein Kinderbuch schreiben. Den Titel habe ich schon, geträumt natürlich! Mir fehlt nur noch die Geschichte dazu."
    ],
    [
     "A",
     "Dann wünsche ich Ihnen eine gute Nacht mit vielen Ideen. Danke, Frau Doktor Winzer!"
    ]
   ],
   "Q": [
    [
     "Was macht Frau Winzer jeden Morgen zuerst?",
     [
      "Sie notiert ihre Träume.",
      "Sie trinkt mit ihrem Mann Kaffee.",
      "Sie geht in eine Bäckerei."
     ]
    ],
    [
     "Was sagt sie über Menschen, die angeblich nicht träumen?",
     [
      "Sie vergessen ihre Träume.",
      "Sie schlafen nicht tief genug.",
      "Sie sollten ins Labor kommen."
     ]
    ],
    [
     "Welche Aufgabe haben Träume wahrscheinlich?",
     [
      "Sie helfen, Gefühle zu verarbeiten.",
      "Sie zeigen, was in Zukunft passiert.",
      "Sie machen den Körper stärker."
     ]
    ],
    [
     "Was hält sie von Büchern über die Bedeutung von Träumen?",
     [
      "Sie lehnt sie ab.",
      "Sie findet sie nützlich.",
      "Sie schreibt selbst eines."
     ]
    ],
    [
     "Welcher Traum ist erst seit einiger Zeit verbreitet?",
     [
      "Dass ein Gerät nicht funktioniert",
      "Dass man eine Prüfung nicht besteht",
      "Dass man verfolgt wird"
     ]
    ],
    [
     "Wie hilft man Kindern mit Albträumen?",
     [
      "Sie denken sich einen anderen Schluss aus.",
      "Sie werden in der Nacht geweckt.",
      "Sie lesen vor dem Schlafen ein Buch."
     ]
    ]
   ]
  },
  "H3": {
   "i": "Sie hören im Radio ein Gespräch zum Thema „Sollte man den Traumberuf suchen oder den sicheren Beruf?“.",
   "s": [
    "Moderator",
    "Frau Vollmer, Berufsberaterin",
    "Herr Danz, Musiker"
   ],
   "D": [
    [
     "A",
     "Sicherheit oder Leidenschaft? Vor dieser Frage stehen jedes Jahr Tausende Schulabgänger. Ich spreche mit Frau Vollmer, die junge Leute berät, und mit Herrn Danz, der als Musiker lebt. Ich wollte übrigens Astronaut werden und bin beim Radio gelandet. Frau Vollmer, was raten Sie?"
    ],
    [
     "K",
     "Ich rate zuerst, das Wort Traumberuf zu streichen. Es macht nur Druck. Viele junge Menschen glauben, irgendwo warte die eine perfekte Stelle auf sie, und wenn sie die nicht finden, sei das Leben verpfuscht."
    ],
    [
     "T",
     "Bei mir war es aber genau so. Mit sechs habe ich ein Cello gehört und wusste: Das ist es. Hätte ich auf meine Tante gehört, wäre ich heute unglücklich in einer Bank."
    ],
    [
     "K",
     "Das freut mich für Sie. Nur sind Sie die Ausnahme. Die meisten entdecken erst beim Arbeiten, was ihnen liegt. Begeisterung kommt oft mit dem Können und nicht umgekehrt."
    ],
    [
     "A",
     "Kann man denn von der Musik leben, Herr Danz?"
    ],
    [
     "T",
     "Mal besser, mal schlechter. In manchen Monaten spiele ich auf fünf Hochzeiten, in anderen esse ich viel Reis. Ich unterrichte deshalb zusätzlich zwei Tage pro Woche. Das sollte man wissen, bevor man anfängt."
    ],
    [
     "K",
     "Sehen Sie, Sie haben sich ein zweites Standbein aufgebaut. Genau das empfehle ich allen, die einen künstlerischen Beruf wollen."
    ],
    [
     "A",
     "Meine Tochter ist siebzehn und möchte Schauspielerin werden. Ich liege nachts wach, das gebe ich zu."
    ],
    [
     "T",
     "Lassen Sie sie! Verbote machen den Wunsch nur größer. Mein Vater hat damals gesagt: Du hast drei Jahre, dann sehen wir weiter. Dieses Vertrauen hat mir mehr geholfen als jedes Geld."
    ],
    [
     "K",
     "Eine zeitliche Grenze finde ich klug. Und man sollte Praktika machen. Wer eine Woche hinter der Bühne gearbeitet hat, sieht den Beruf mit anderen Augen."
    ],
    [
     "T",
     "Stimmt. Applaus gibt es zehn Minuten am Tag. Den Rest der Zeit schleppt man Kisten."
    ],
    [
     "A",
     "Das werde ich heute Abend zu Hause erzählen. Ich danke Ihnen beiden!"
    ]
   ],
   "Q": [
    [
     "Die Suche nach dem perfekten Beruf setzt Menschen unter Druck.",
     1
    ],
    [
     "Ich wusste schon als Kind, was ich werden will.",
     2
    ],
    [
     "Die Freude an der Arbeit entsteht häufig erst mit der Zeit.",
     1
    ],
    [
     "Mein Einkommen ist nicht regelmäßig.",
     2
    ],
    [
     "Ich mache mir Sorgen um die Zukunft meines Kindes.",
     0
    ],
    [
     "Das Vertrauen der Eltern ist sehr wichtig.",
     2
    ]
   ]
  },
  "H4": {
   "i": "Sie hören einen Vortrag zum Thema „Wie man Vorsätze in die Tat umsetzt“.",
   "D": [
    [
     "E",
     "Einen schönen guten Abend! Ich freue mich, dass Sie im Januar so zahlreich gekommen sind. Im März wäre der Saal vermutlich halb leer. Mein Name ist Gesa Petri. Ich war Lehrerin für Sport und bilde heute Trainerinnen und Trainer aus. Heute Abend geht es darum, warum aus guten Vorsätzen so selten etwas wird."
    ],
    [
     "E",
     "Ein typischer Vorsatz lautet: Ich will gesünder leben. Klingt gut, ist aber nutzlos. Unser Kopf weiß nicht, was er damit anfangen soll. Sagen Sie lieber: Dienstags nach der Arbeit gehe ich zwanzig Minuten schwimmen. Je genauer Zeit und Ort feststehen, desto größer ist die Chance, dass Sie es tun."
    ],
    [
     "E",
     "Mein zweiter Punkt überrascht viele: Erzählen Sie nicht jedem von Ihren Plänen! Wer überall verkündet, dass er einen Roman schreibt, wird schon dafür bewundert. Das fühlt sich an, als hätte man es bereits geschafft. Weihen Sie nur eine einzige Person ein, die regelmäßig nachfragt."
    ],
    [
     "E",
     "Drittens sollten Sie mit Hindernissen rechnen. Stellen Sie sich nicht nur vor, wie schön es am Ziel ist. Überlegen Sie: Was könnte dazwischenkommen? Bei mir ist es der Regen. Also habe ich beschlossen: Wenn es regnet, mache ich Übungen im Wohnzimmer. Dieses Wenn-dann hat mir schon oft geholfen."
    ],
    [
     "E",
     "Viele geben auf, sobald sie einmal gescheitert sind. Sie haben am Freitag geraucht und denken: Jetzt ist alles egal. Das ist, als würden Sie wegen eines platten Reifens auch die anderen drei zerstechen. Ein Ausrutscher ist nur ein Ausrutscher. Machen Sie am nächsten Tag einfach weiter."
    ],
    [
     "E",
     "Wie lange dauert es, bis etwas zur Gewohnheit wird? Oft liest man einundzwanzig Tage. Das ist leider zu optimistisch. Im Durchschnitt sind es ungefähr zwei Monate, bei manchen dauert es noch viel länger. Seien Sie also geduldig mit sich."
    ],
    [
     "E",
     "Und noch ein ungewöhnlicher Rat: Streichen Sie Wünsche, die gar nicht Ihre eigenen sind. Ich habe jahrelang versucht, Geige zu lernen, weil meine Mutter davon träumte. Als ich das Instrument verschenkt hatte, fühlte ich mich zehn Kilo leichter. Seitdem singe ich, falsch, aber mit Begeisterung."
    ],
    [
     "E",
     "Auf Ihren Plätzen liegt eine Postkarte. Schreiben Sie bitte einen einzigen Vorsatz darauf und dazu Ihre Adresse. Ich sammle die Karten am Ende ein und schicke sie Ihnen im Juni zu. Dann können Sie selbst sehen, was daraus geworden ist. Ich wünsche Ihnen viel Erfolg!"
    ]
   ],
   "Q": [
    [
     "Was macht Frau Petri heute beruflich?",
     [
      "Sie bildet andere Trainer aus.",
      "Sie unterrichtet Sport an einer Schule.",
      "Sie trainiert Schwimmer."
     ]
    ],
    [
     "Wie sollte ein Vorsatz formuliert sein?",
     [
      "Mit einer genauen Angabe von Zeit und Ort",
      "So allgemein wie möglich",
      "Mit einem weit entfernten Ziel"
     ]
    ],
    [
     "Wem soll man von seinen Plänen erzählen?",
     [
      "Nur einem Menschen",
      "Möglichst vielen Menschen",
      "Überhaupt niemandem"
     ]
    ],
    [
     "Was tut sie, wenn es regnet?",
     [
      "Sie trainiert zu Hause.",
      "Sie geht trotzdem hinaus.",
      "Sie verschiebt ihr Training."
     ]
    ],
    [
     "Was will sie mit dem Beispiel vom Reifen sagen?",
     [
      "Man soll nach einem Fehler nicht aufgeben.",
      "Man soll sein Auto regelmäßig prüfen.",
      "Man soll lieber zu Fuß gehen."
     ]
    ],
    [
     "Was sagt sie über Gewohnheiten?",
     [
      "Es dauert länger, als viele denken.",
      "Nach drei Wochen ist es geschafft.",
      "Bei allen dauert es gleich lange."
     ]
    ],
    [
     "Warum hat sie die Geige verschenkt?",
     [
      "Es war nicht ihr eigener Wunsch.",
      "Sie wollte lieber Klavier spielen.",
      "Das Instrument war ihr zu schwer."
     ]
    ],
    [
     "Was geschieht mit den Postkarten?",
     [
      "Die Teilnehmer bekommen sie im Sommer zurück.",
      "Sie werden im Saal laut vorgelesen.",
      "Frau Petri behält sie als Erinnerung."
     ]
    ]
   ]
  },
  "S1": {
   "t": "Träume verwirklichen",
   "i": "Sie schreiben einen Forumsbeitrag zum Thema „Den sicheren Beruf für einen Traum aufgeben“.",
   "p": [
    "Äußern Sie Ihre Meinung dazu, für einen Traum die Stelle zu kündigen.",
    "Nennen Sie Gründe, warum manche Menschen diesen Schritt machen.",
    "Nennen Sie andere Möglichkeiten, sich einen Traum zu erfüllen.",
    "Nennen Sie Vorteile dieser Möglichkeiten."
   ],
   "m": "Immer wieder liest man von Menschen, die ihre Stelle kündigen, um ein Café zu eröffnen oder um die Welt zu reisen. Ich bewundere ihren Mut, halte einen so großen Schritt aber für riskant.\n\nFür diese Entscheidung gibt es viele Gründe. Manche sind mit ihrer Arbeit unzufrieden, andere haben eine Krankheit überstanden und wollen keine Zeit mehr verlieren. Wieder andere haben das Gefühl, als hätten sie bisher nur für die Wünsche anderer gelebt.\n\nEs gibt aber auch vorsichtigere Wege. Man könnte zunächst in Teilzeit arbeiten und den Traum nebenbei ausprobieren. Möglich wäre auch eine Auszeit von einigen Monaten oder ein neues Hobby.\n\nSo behält man ein festes Einkommen und merkt schnell, ob die Idee im Alltag funktioniert. Wenn es nicht klappt, hat man nichts verloren, sondern eine Erfahrung gewonnen.\n\nWenn ich selbst vor dieser Frage stünde, würde ich langsam anfangen. Meiner Meinung nach sollte man seine Träume ernst nehmen, dabei aber die Wirklichkeit nicht vergessen."
  },
  "S2": {
   "i": "Sie singen in einem Chor. Nächsten Monat ist das große Jubiläumskonzert, aber an diesem Tag haben Sie eine wichtige Aufnahmeprüfung für Ihre Traumausbildung. Schreiben Sie eine Nachricht an den Leiter des Chors, Herrn Professor Wieland.",
   "p": [
    "Zeigen Sie Verständnis dafür, dass das Konzert für alle wichtig ist.",
    "Beschreiben Sie Ihre Situation.",
    "Machen Sie einen Vorschlag für eine Lösung.",
    "Bitten Sie um eine Antwort."
   ],
   "m": "Sehr geehrter Herr Professor Wieland,\n\nseit fast einem Jahr üben wir für das Jubiläumskonzert am 12. Mai. Ich weiß, wie viel Arbeit Sie und alle anderen hineingesteckt haben und dass jede Stimme gebraucht wird.\n\nUmso schwerer fällt mir diese Nachricht: Gestern habe ich die Einladung zur Aufnahmeprüfung an der Schauspielschule in Leipzig bekommen, und sie findet genau an diesem Tag statt. Hätte ich eine andere Möglichkeit, würde ich den Termin verschieben. Leider gibt es nur diesen einen im Jahr.\n\nMeinen kurzen Soloteil könnte Frau Lindemann übernehmen. Sie kennt das Lied gut, und ich würde in den nächsten Wochen gern mit ihr üben. Außerdem könnte ich am Vorabend beim Aufbau der Bühne helfen.\n\nWäre das für Sie eine akzeptable Lösung? Über eine kurze Rückmeldung wäre ich Ihnen sehr dankbar.\n\nMit freundlichen Grüßen\n[Ihr Name]"
  },
  "P1": [
   [
    "Sich einen Traum erfüllen",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel sparen, eine Auszeit nehmen, den Beruf wechseln).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ],
   [
    "Was Menschen glücklich macht",
    [
     "Beschreiben Sie mehrere Dinge (zum Beispiel Familie, Erfolg im Beruf, Hobbys).",
     "Beschreiben Sie eines davon genauer.",
     "Nennen Sie positive und negative Seiten und bewerten Sie diese."
    ]
   ]
  ],
  "P2": {
   "q": "Sollten junge Menschen nach der Schule ein freies Jahr machen?",
   "p": [
    "Erfahrungen und Selbstständigkeit",
    "Verlust von Zeit",
    "Kosten für die Familie",
    "Situation in Ihrem Heimatland"
   ]
  }
 },
 {
  "n": 11,
  "t": "Mensch und Natur",
  "G": [
   [
    "In den nächsten Jahrzehnten ___ die Temperaturen weiter steigen.",
    [
     "werden",
     "wurden",
     "wird",
     "geworden"
    ],
    "Futur I: werden + Infinitiv; das Subjekt steht im Plural."
   ],
   [
    "Bis zum Jahr 2050 werden viele Gletscher ___.",
    [
     "verschwunden sein",
     "verschwunden haben",
     "verschwinden sein",
     "verschwunden werden"
    ],
    "Futur II: werden + Partizip II + sein; verschwinden bildet das Perfekt mit sein."
   ],
   [
    "In zwei Stunden werden die Helfer den Strand ___.",
    [
     "gereinigt haben",
     "reinigen haben",
     "gereinigt sein",
     "gereinigt worden"
    ],
    "Futur II: Etwas wird in der Zukunft abgeschlossen sein."
   ],
   [
    "Tom ist noch nicht da. Er wird wohl den Bus ___.",
    [
     "verpasst haben",
     "verpasst sein",
     "verpassen haben",
     "verpasst werden"
    ],
    "Futur II drückt hier eine Vermutung über die Vergangenheit aus."
   ],
   [
    "Der Wald wurde 1990 unter Schutz gestellt. Seitdem ___ er für Autos gesperrt.",
    [
     "ist",
     "hat",
     "wäre",
     "worden"
    ],
    "Zustandspassiv: sein + Partizip II beschreibt das Ergebnis."
   ],
   [
    "Als die Feuerwehr eintraf, ___ das Feuer bereits gelöscht.",
    [
     "war",
     "hatte",
     "wird",
     "ist"
    ],
    "Zustandspassiv in der Vergangenheit: war + Partizip II"
   ],
   [
    "Die Straße ist seit gestern ___. Niemand kann hier durchfahren.",
    [
     "überschwemmt",
     "überschwemmen",
     "überschwemmend",
     "überschwemmte"
    ],
    "Zustandspassiv: sein + Partizip II"
   ],
   [
    "Das Interesse ___ Umweltthemen nimmt bei jungen Leuten zu.",
    [
     "an",
     "auf",
     "über",
     "mit"
    ],
    "das Interesse an + Dativ"
   ],
   [
    "Viele Bürger machen sich Sorgen ___ die Zukunft des Waldes.",
    [
     "um",
     "auf",
     "an",
     "von"
    ],
    "die Sorge um + Akkusativ"
   ],
   [
    "Die Angst ___ Überschwemmungen ist in dieser Region groß.",
    [
     "vor",
     "an",
     "auf",
     "zu"
    ],
    "die Angst vor + Dativ"
   ],
   [
    "Die Forscher suchen nach einer Antwort ___ diese Frage.",
    [
     "auf",
     "über",
     "zu",
     "für"
    ],
    "die Antwort auf + Akkusativ"
   ],
   [
    "Der Einfluss des Menschen ___ das Klima ist deutlich zu erkennen.",
    [
     "auf",
     "an",
     "für",
     "über"
    ],
    "der Einfluss auf + Akkusativ"
   ],
   [
    "Die Nachfrage ___ Strom aus Sonne und Wind steigt.",
    [
     "nach",
     "auf",
     "an",
     "für"
    ],
    "die Nachfrage nach + Dativ"
   ],
   [
    "Morgen ___ die neue Solaranlage in Betrieb genommen werden.",
    [
     "wird",
     "wurde",
     "ist",
     "worden"
    ],
    "Futur I im Passiv: werden + Partizip II + werden"
   ],
   [
    "Der Grund ___ das Fischsterben ist noch unbekannt.",
    [
     "für",
     "nach",
     "an",
     "zu"
    ],
    "der Grund für + Akkusativ"
   ]
  ],
  "L1": {
   "i": "Sie lesen in einem Forum, welche Beziehung Menschen zur Natur haben.",
   "P": [
    [
     "Elfriede",
     "Seit dreißig Jahren zähle ich Schmetterlinge, jeden Samstag auf derselben Wiese. Früher kam ich auf vierzig verschiedene Arten, letzten Sommer waren es noch elf. Meine Listen schicke ich an die Universität, dort werden sie ausgewertet. Mein Knie macht nicht mehr richtig mit, deshalb begleitet mich jetzt meine Enkelin. Sie erkennt die Tiere inzwischen schneller als ich. Dass sie weitermachen wird, ist für mich das Schönste."
    ],
    [
     "Dragan",
     "Ehrlich gesagt konnte ich mit Natur nie viel anfangen. Ich bin im neunten Stock aufgewachsen, der einzige Baum stand auf dem Parkplatz. Dann hat meine Frau einen Hund mitgebracht. Seitdem gehe ich bei jedem Wetter zweimal am Tag durch den Stadtwald. Ich weiß jetzt, wo der Fuchs wohnt und wann die Kastanien blühen. Meine alten Freunde glauben mir kein Wort."
    ],
    [
     "Birte",
     "Ich lebe auf einer Hallig in der Nordsee. Wenn im Winter das Wasser kommt, sind wir manchmal tagelang vom Festland abgeschnitten. Früher passierte das ein paarmal im Jahr, heute viel öfter. Mein Haus wurde letztes Jahr um einen Meter erhöht. Viele fragen, warum wir nicht wegziehen. Aber meine Familie wohnt hier seit neun Generationen, und ich möchte nicht die Erste sein, die aufgibt."
    ],
    [
     "Ludwig",
     "Ich bin Bauer in der fünften Generation. Vor sechs Jahren habe ich aufgehört, Gift zu spritzen. Die Ernte war im ersten Jahr katastrophal, und mein Vater hat drei Wochen nicht mit mir gesprochen. Ich musste alles neu lernen. Heute verdiene ich ungefähr so viel wie vorher, denn meine Kunden zahlen mehr. Und die Lerchen sind zurück, ich höre sie jeden Morgen."
    ]
   ],
   "Q": [
    [
     "Wer erlebt die Folgen des Klimawandels am eigenen Haus?",
     2
    ],
    [
     "Wer unterstützt die Wissenschaft?",
     0
    ],
    [
     "Wer hat durch ein Tier die Natur entdeckt?",
     1
    ],
    [
     "Wer hat seine Arbeitsweise völlig geändert?",
     3
    ],
    [
     "Wer gibt sein Wissen an die nächste Generation weiter?",
     0
    ],
    [
     "Wer möchte die Heimat trotz Gefahr nicht verlassen?",
     2
    ],
    [
     "Wer hatte wegen einer Entscheidung Streit in der Familie?",
     3
    ],
    [
     "Wer kommt aus einer Umgebung ohne viel Grün?",
     1
    ],
    [
     "Wer kann sich über die Rückkehr einer Tierart freuen?",
     3
    ]
   ]
  },
  "L2": {
   "h": "Wenn der Wolf wieder da ist",
   "x": [
    "Am Rand der Lausitz steht Schäferin Antje Kirsten vor ihrer Weide und zählt. {1} Vor zwei Jahren fehlten nach einer einzigen Nacht achtzehn Tiere.",
    "Über hundertfünfzig Jahre lang gab es in Deutschland keine frei lebenden Wölfe. {2} Seit der Jahrtausendwende sind sie aus Polen zurückgekehrt und haben sich in vielen Regionen ausgebreitet.",
    "Naturfreunde freuen sich über diese Entwicklung. {3} Er jagt nämlich vor allem kranke und schwache Rehe, was dem Wald guttut.",
    "Kirsten hasst den Wolf nicht, das ist ihr wichtig. {4} Nach dem Angriff schaffte sie zwei große Hunde an, die Tag und Nacht bei den Schafen leben.",
    "Die Hunde haben sich bewährt, sind aber teuer. {5} Den Rest muss sie selbst aufbringen, und Futter und Tierarzt werden jedes Jahr teurer.",
    "Wie es weitergeht, wird vielerorts diskutiert. {6} Dort streitet sie sich mit dem Förster und trinkt danach mit ihm ein Bier. Eine einfache Lösung, sagt sie, gebe es eben nicht."
   ],
   "S": [
    "Dreihundertzwölf Schafe, heute ist also keines verschwunden.",
    "Man hatte sie im neunzehnten Jahrhundert ausgerottet.",
    "Für sie erfüllt das Raubtier eine wichtige Aufgabe.",
    "Sie wünsche sich nur, dass man ihre Sorgen ernst nehme.",
    "Der Staat übernimmt nur einen Teil der Kosten.",
    "Auch Kirsten geht zu fast jeder Versammlung.",
    "Seitdem verkauft sie nur noch Gemüse auf dem Markt.",
    "Aus diesem Grund ist das Jagen von Rehen verboten."
   ]
  },
  "L3": {
   "h": "Der Fluss, der seine Kurven zurückbekam",
   "x": [
    "Auf alten Karten sieht die Schwarze Laab aus wie eine Schlange, die sich durch die Wiesen windet. Auf den Karten der Siebzigerjahre ist sie ein Strich. Damals hatte man den kleinen Fluss begradigt, damit die Bauern größere Felder bekamen und das Wasser schneller abfloss. Niemand dachte an die Fische, und an die Dörfer weiter unten dachte offenbar auch keiner.",
    "Dort kam das Hochwasser nun mit doppelter Geschwindigkeit an. Viermal innerhalb von zehn Jahren standen in Unterlaab die Keller voll. Nach der letzten Überschwemmung machte der Wasserbauer Tilman Reich einen Vorschlag, den viele zuerst für einen Witz hielten: Statt höhere Mauern zu bauen, wollte er dem Fluss seine Kurven zurückgeben.",
    "Der Widerstand war heftig. Elf Landwirte hätten Land abgeben müssen, einer drohte mit dem Anwalt. Reich zog für ein halbes Jahr in ein Gästezimmer im Dorf, half beim Heumachen und saß abends in fremden Küchen. Schließlich fand sich eine Lösung: Die Bauern erhielten andere Flächen, die der Gemeinde gehörten. Unterschrieben haben am Ende alle, der letzte allerdings erst um Mitternacht.",
    "Die Bagger arbeiteten nur sieben Monate. Den Rest erledigte das Wasser selbst. Es schuf kleine Inseln, tiefe Stellen und Sandbänke, die in keinem Plan standen. „Wir haben nur die Tür geöffnet“, sagt Reich. Schon im zweiten Frühling zählten Biologen dreimal so viele Fischarten wie vorher. Auch der Biber kehrte zurück, was nicht jeden freut, denn er fällt mit Vorliebe Obstbäume.",
    "Die eigentliche Prüfung kam im vergangenen Juli. Zwei Tage lang regnete es ohne Pause. In Unterlaab trugen die Menschen schon ihre Möbel nach oben. Doch der Fluss breitete sich auf den Wiesen aus, genau wie berechnet, und die Keller blieben trocken. In der Nachbargemeinde, die sich für Mauern entschieden hatte, entstand dagegen ein Schaden in Millionenhöhe.",
    "Seither führt Reich fast jede Woche Besucher durch das Tal. Er warnt sie allerdings vor falschen Hoffnungen. Gegen extreme Unwetter helfe auf Dauer auch der schönste Fluss nicht, wenn sich das Klima weiter erwärme. Und noch etwas lasse sich nicht mit dem Bagger herstellen: das Vertrauen der Leute."
   ],
   "Q": [
    [
     "Warum wurde der Fluss früher begradigt?",
     [
      "Um mehr Platz für die Landwirtschaft zu haben",
      "Um die Dörfer vor Hochwasser zu schützen",
      "Um mehr Fische fangen zu können"
     ]
    ],
    [
     "Was schlug Tilman Reich vor?",
     [
      "Den alten Verlauf wiederherzustellen",
      "Höhere Mauern am Ufer zu bauen",
      "Die Keller besser abzudichten"
     ]
    ],
    [
     "Wie überzeugte er die Landwirte?",
     [
      "Durch persönlichen Kontakt und einen Tausch",
      "Durch hohe Geldbeträge und Verträge",
      "Durch die Drohung mit einem Anwalt"
     ]
    ],
    [
     "Was sagt der Text über die Bauarbeiten?",
     [
      "Vieles hat die Natur selbst gestaltet.",
      "Alles entstand genau nach dem Plan.",
      "Sie dauerten länger als erwartet."
     ]
    ],
    [
     "Was geschah bei dem starken Regen im Juli?",
     [
      "Unterlaab blieb von Schäden verschont.",
      "Unterlaab musste geräumt werden.",
      "Die Nachbargemeinde hatte mehr Glück."
     ]
    ],
    [
     "Wovor warnt Reich die Besucher?",
     [
      "Davor, das Projekt für die Lösung aller Probleme zu halten",
      "Davor, den Biber in ihre Gemeinde zu lassen",
      "Davor, den Bauern zu viel Vertrauen zu schenken"
     ]
    ]
   ]
  },
  "L4": {
   "i": "Eine Zeitschrift fragt: Sind Zoos heute noch richtig?",
   "T": [
    "Ein Elefant läuft in der Wildnis bis zu fünfzig Kilometer am Tag. Im Gehege dreht er Kreise. Man kann es noch so schön gestalten, es bleibt ein Gefängnis.",
    "Manche Arten gäbe es ohne Zoos gar nicht mehr. Das Przewalski-Pferd war in der Natur ausgestorben und lebt heute wieder in der Mongolei. Solche Erfolge vergisst man leicht.",
    "Meine Kinder haben Dutzende Tierfilme gesehen. Aber als sie zum ersten Mal vor einem Nashorn standen, waren sie ganz still. Nur was man wirklich erlebt hat, will man auch schützen.",
    "Wenn man das Geld für einen neuen Affenpalast nähme und damit ein Stück Regenwald kaufte, wäre viel mehr Tieren geholfen. Man sollte sie dort schützen, wo sie hingehören.",
    "Ich bin nicht gegen Zoos, aber gegen Eisbären in Stuttgart. Man sollte sich auf Tiere beschränken, die mit unserem Klima und mit wenig Platz zurechtkommen. Dann wäre ich einverstanden.",
    "In kleinen privaten Tierparks habe ich schreckliche Zustände gesehen. Es müsste viel öfter und ohne Ankündigung geprüft werden. Wer die Regeln verletzt, muss schließen.",
    "Unser Kater ist sechzehn und schläft fast den ganzen Tag. Nachts läuft er dann über mein Gesicht. Trotzdem würde ich ihn nie hergeben.",
    "Der Eintritt kostet für uns fünf inzwischen achtzig Euro, und ein Eis kommt noch dazu. Letzten Sonntag sind wir deshalb lieber an den See gefahren."
   ],
   "H": [
    "Tiere gehören nicht hinter Gitter",
    "Rettung für bedrohte Arten",
    "Echte Begegnung statt Bildschirm",
    "Lebensräume erhalten statt Gehege bauen",
    "Nicht jedes Tier ist geeignet",
    "Strengere Kontrollen nötig"
   ]
  },
  "L5": {
   "h": "Regeln im Nationalpark Hohe Tannen",
   "i": "Sie möchten im Nationalpark wandern und lesen die Regeln.",
   "H": [
    "Feuer und Rauchen",
    "Wege und Sperrgebiete",
    "Sammeln von Pflanzen und Pilzen",
    "Übernachten im Park",
    "Führungen",
    "Hunde",
    "Müll",
    "Radfahren"
   ],
   "P": [
    "Offene Flammen sind im gesamten Gebiet ganzjährig untersagt. Das gilt auch für Gaskocher und Grills. Zigaretten dürfen zwischen März und Oktober nicht angezündet werden. Wer Rauch bemerkt, hat unverzüglich die Nummer 112 zu wählen.",
    "Die markierten Pfade dürfen nicht verlassen werden. Bereiche mit roten Schildern sind während der Brutzeit der Vögel vollständig geschlossen. Nach einem Sturm können weitere Strecken gesperrt sein; aktuelle Hinweise hängen an den Eingängen aus.",
    "Beeren dürfen in kleinen Mengen für den eigenen Verzehr mitgenommen werden, höchstens ein Kilogramm pro Person und Tag. Blumen auszugraben oder Zweige abzuschneiden, ist verboten. Für wissenschaftliche Zwecke kann eine Ausnahme beantragt werden."
   ]
  },
  "H1": [
   {
    "D": [
     [
      "K",
      "Tierheim Waldesruh, Schrader, guten Tag."
     ],
     [
      "T",
      "Guten Tag, Pohlmann. Wir haben auf unserer Terrasse einen Igel gefunden. Er ist sehr klein und läuft am Tag herum."
     ],
     [
      "K",
      "Das ist kein gutes Zeichen, Igel sind eigentlich nachts unterwegs. Haben Sie ihn gewogen?"
     ],
     [
      "T",
      "Ja, auf der Küchenwaage, zweihundertachtzig Gramm."
     ],
     [
      "K",
      "Das ist für November viel zu wenig. Setzen Sie ihn in einen Karton mit Zeitungspapier und bringen Sie ihn bitte gleich vorbei. Und geben Sie ihm auf keinen Fall Milch, nur Wasser!"
     ]
    ],
    "rf": [
     "Der Igel braucht Hilfe.",
     1
    ],
    "q": [
     "Was soll Herr Pohlmann tun?",
     [
      "Den Igel ins Tierheim bringen",
      "Den Igel auf der Terrasse lassen",
      "Dem Igel etwas Milch geben"
     ]
    ]
   },
   {
    "D": [
     [
      "A",
      "Na, wie läuft dein Garten?"
     ],
     [
      "E",
      "Frag lieber nicht! Die Schnecken haben den ganzen Salat gefressen, und die Tomaten sind braun."
     ],
     [
      "A",
      "Bei mir war es am Anfang genauso. Ich habe dann Laufenten von meinem Cousin geliehen. Die fressen jede Schnecke."
     ],
     [
      "E",
      "Enten? In einem Garten von vierzig Quadratmetern?"
     ],
     [
      "A",
      "Nur für ein Wochenende! Danach hattest du monatelang Ruhe, sagt mein Cousin immer. Soll ich ihn fragen?"
     ],
     [
      "E",
      "Na gut, die Nachbarn halten mich ohnehin für verrückt."
     ]
    ],
    "rf": [
     "Die Frau ist mit ihrer Ernte zufrieden.",
     0
    ],
    "q": [
     "Was schlägt der Mann vor?",
     [
      "Tiere für kurze Zeit auszuleihen",
      "Nur noch Tomaten zu pflanzen",
      "Den Cousin im Garten arbeiten zu lassen"
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Und nun eine Wetterwarnung für den Süden des Landes. Heute Abend ziehen ab etwa neunzehn Uhr schwere Gewitter auf. Es muss mit Sturm und großen Hagelkörnern gerechnet werden. Bitte stellen Sie Ihr Auto möglichst in eine Garage und holen Sie Möbel vom Balkon herein. Meiden Sie Wälder und Parks. Das Konzert am Seeufer wurde bereits abgesagt, die Karten bleiben für den Ersatztermin am nächsten Freitag gültig. Gegen Mitternacht beruhigt sich das Wetter wieder."
     ]
    ],
    "rf": [
     "Das Gewitter dauert bis zum nächsten Morgen.",
     0
    ],
    "q": [
     "Was gilt für das Konzert?",
     [
      "Es findet eine Woche später statt.",
      "Es beginnt schon vor neunzehn Uhr.",
      "Es wird in einen Saal verlegt."
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Frau Albers, ich möchte vorschlagen, dass wir auf dem Dach unserer Firma Bienen halten."
     ],
     [
      "K",
      "Bienen? Herr Schütte, wir sind eine Druckerei! Und was ist mit den Kollegen, die allergisch sind?"
     ],
     [
      "T",
      "Die Kästen würden ganz oben stehen, dort kommt niemand hin. Ein Imker würde sich um alles kümmern."
     ],
     [
      "K",
      "Und was kostet uns der Spaß?"
     ],
     [
      "T",
      "Fast nichts, er bekommt nur die Hälfte des Honigs. Die andere Hälfte könnten wir unseren Kunden schenken."
     ],
     [
      "K",
      "Gut, das gefällt mir. Laden Sie den Imker einmal ein, dann sehen wir weiter."
     ]
    ],
    "rf": [
     "Die Chefin lehnt den Vorschlag ab.",
     0
    ],
    "q": [
     "Was bekommt der Imker für seine Arbeit?",
     [
      "Einen Teil des Honigs",
      "Einen festen Monatslohn",
      "Werbung bei den Kunden"
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Guten Tag, Herr Engel, hier spricht Kathrin vom Verein Saubere Ufer. Vielen Dank, dass Sie sich für unsere Sammelaktion am Samstag angemeldet haben! Wir treffen uns nicht wie geplant an der Brücke, sondern am Bootshaus, denn dort gibt es mehr Parkplätze. Handschuhe und Säcke bekommen Sie von uns. Bitte ziehen Sie feste Schuhe an, es ist noch sehr nass. Nach der Arbeit gibt es für alle Suppe. Fangen wir um zehn an? Ja, das bleibt so. Bis Samstag!"
     ]
    ],
    "rf": [
     "Der Treffpunkt hat sich geändert.",
     1
    ],
    "q": [
     "Was soll Herr Engel selbst mitbringen?",
     [
      "Geeignete Schuhe",
      "Säcke für den Müll",
      "Etwas zu essen"
     ]
    ]
   }
  ],
  "H2": {
   "i": "Sie hören im Radio ein Interview mit einem Förster.",
   "D": [
    [
     "E",
     "Herzlich willkommen bei „Draußen“. Mein Gast hat das größte Büro der Stadt, nämlich elfhundert Hektar Wald. Ruben Ahlers ist Förster. Herr Ahlers, was macht ein Förster eigentlich den ganzen Tag? Bäume umarmen?"
    ],
    [
     "T",
     "Hallo! Schön wäre es. Etwa die Hälfte meiner Zeit sitze ich am Computer, das hat mir vorher niemand gesagt. Ich schreibe Pläne, Rechnungen und Berichte. Aber jeden Morgen um sechs gehe ich hinaus, das lasse ich mir nicht nehmen."
    ],
    [
     "E",
     "Wie geht es dem Wald?"
    ],
    [
     "T",
     "Schlecht, das muss man offen sagen. Die trockenen Sommer haben vor allem den Fichten geschadet. In meinem Revier ist jede dritte tot. Wo früher dunkler Wald war, stehen Sie heute in der Sonne. Beim ersten Mal hatte ich Tränen in den Augen."
    ],
    [
     "E",
     "Was tun Sie dagegen?"
    ],
    [
     "T",
     "Wir pflanzen nicht mehr nur eine Sorte, sondern mischen Eichen, Ahorn und Linden, auch Bäume aus Südeuropa. Früher wollte man schnell Holz verkaufen, und Fichten wachsen eben schnell. Heute wissen wir: Ein gemischter Wald ist wie eine gute Fußballmannschaft. Wenn einer ausfällt, sind die anderen noch da."
    ],
    [
     "E",
     "Ab wann sieht man den Erfolg?"
    ],
    [
     "T",
     "Die Eichen, die ich letzte Woche gepflanzt habe, wird mein Urenkel vielleicht einmal ernten. In zweihundert Jahren! Man arbeitet als Förster immer für Menschen, die man nie kennenlernen wird. Mich macht das nicht traurig, es beruhigt mich."
    ],
    [
     "E",
     "Ärgern Sie sich manchmal über Besucher?"
    ],
    [
     "T",
     "Über Müll natürlich. Neulich habe ich eine komplette Waschmaschine gefunden. Aber die meisten sind freundlich. Schwieriger ist es mit Leuten, die nachts mit starken Lampen durch den Wald fahren. Die Tiere finden dann keine Ruhe."
    ],
    [
     "E",
     "Sie bieten auch Kurse für Manager an, stimmt das?"
    ],
    [
     "T",
     "Ja, seit drei Jahren. Sie müssen zwei Stunden allein an einem Baum sitzen, ohne Telefon. Die ersten zwanzig Minuten sind für viele eine Qual. Am Ende will keiner mehr aufstehen. Mit dem Geld kaufe ich junge Bäume."
    ],
    [
     "E",
     "Was kann jeder von uns für den Wald tun?"
    ],
    [
     "T",
     "Bleiben Sie auf den Wegen, und benutzen Sie Dinge aus Holz möglichst lange. Und nehmen Sie Ihre Kinder mit nach draußen, auch wenn sie danach schmutzig sind. Die Hose kann man waschen."
    ],
    [
     "E",
     "Das merke ich mir. Vielen Dank, Herr Ahlers!"
    ]
   ],
   "Q": [
    [
     "Was hat Herrn Ahlers an seinem Beruf überrascht?",
     [
      "Die viele Arbeit im Büro",
      "Das frühe Aufstehen",
      "Die Größe des Waldes"
     ]
    ],
    [
     "Was sagt er über den Zustand des Waldes?",
     [
      "Viele Bäume sind abgestorben.",
      "Er hat sich zuletzt gut erholt.",
      "Es gibt zu wenig Sonne für die Bäume."
     ]
    ],
    [
     "Was macht man heute anders als früher?",
     [
      "Man pflanzt verschiedene Baumarten.",
      "Man verkauft das Holz viel schneller.",
      "Man setzt vor allem auf Fichten."
     ]
    ],
    [
     "Wie findet er es, dass er den Erfolg nicht erleben wird?",
     [
      "Es gibt ihm Ruhe.",
      "Es macht ihn traurig.",
      "Es ist ihm gleichgültig."
     ]
    ],
    [
     "Was stört die Tiere besonders?",
     [
      "Licht in der Nacht",
      "Alte Geräte im Wald",
      "Freundliche Spaziergänger"
     ]
    ],
    [
     "Wofür verwendet er das Geld aus den Kursen?",
     [
      "Für neue Bäume",
      "Für bessere Wege",
      "Für Ausflüge mit Kindern"
     ]
    ]
   ]
  },
  "H3": {
   "i": "Sie hören im Radio ein Gespräch zum Thema „Windräder: Fortschritt oder Störung?“.",
   "s": [
    "Moderatorin",
    "Herr Friese, Bürgermeister",
    "Frau Ott, Anwohnerin"
   ],
   "D": [
    [
     "K",
     "Strom aus Wind ist sauber, trotzdem wird fast überall darüber gestritten. In Hohenfeld stehen seit einem Jahr acht Windräder. Bei mir sind der Bürgermeister Herr Friese und Frau Ott, die nur neunhundert Meter davon entfernt wohnt. Ich bin heute früh dort vorbeigefahren und fand es ehrlich gesagt beeindruckend. Herr Friese, sind Sie stolz darauf?"
    ],
    [
     "A",
     "Ja, das bin ich. Wir erzeugen mehr Strom, als die Gemeinde verbraucht. Und mit den Einnahmen konnten wir unser Schwimmbad renovieren, das kurz vor der Schließung stand."
    ],
    [
     "E",
     "Ich gehe gern schwimmen. Aber wenn der Wind aus Westen kommt, höre ich nachts ein Geräusch wie von einer Waschmaschine, die niemals fertig wird. Ich schlafe seitdem im Arbeitszimmer."
    ],
    [
     "K",
     "Hat man Sie denn vorher nicht gefragt?"
    ],
    [
     "E",
     "Es gab eine Versammlung. Dort wurden uns schöne Bilder gezeigt, auf denen die Räder winzig aussahen. Ich fühle mich nicht belogen, aber gut informiert hat man uns auch nicht."
    ],
    [
     "A",
     "Diese Kritik nehme ich an. Wir waren zu schnell und haben zu wenig erklärt. Heute würde ich die Leute zuerst zu einem anderen Windpark fahren, damit sie sich selbst ein Bild machen."
    ],
    [
     "K",
     "Man liest auch immer wieder, dass Vögel in die Räder fliegen."
    ],
    [
     "A",
     "Dafür haben wir jetzt Kameras. Sobald sich ein großer Vogel nähert, bleibt das Rad stehen. Seitdem haben wir keinen einzigen Unfall mehr gezählt."
    ],
    [
     "E",
     "Ich bin ja gar nicht gegen erneuerbare Energie, auf meinem Dach liegt eine Solaranlage. Mich stört nur, dass wir auf dem Land alles tragen sollen und die Städter den Strom bekommen."
    ],
    [
     "A",
     "Da spricht sie mir aus dem Herzen. Deshalb fordere ich, dass Anwohner weniger für ihren Strom bezahlen. Das wäre gerecht."
    ],
    [
     "E",
     "Und nachts zwischen zwölf und vier könnten sie langsamer laufen. Dann würde ich wieder in meinem Bett schlafen."
    ],
    [
     "K",
     "Das wäre doch eine Lösung! Ich danke Ihnen für das offene Gespräch."
    ]
   ],
   "Q": [
    [
     "Die Anlage hat der Gemeinde finanziell geholfen.",
     1
    ],
    [
     "Mir hat der Anblick der Windräder gefallen.",
     0
    ],
    [
     "Der Lärm hat meinen Alltag verändert.",
     2
    ],
    [
     "Wir hätten die Bürger besser informieren müssen.",
     1
    ],
    [
     "Dank neuer Technik sind die Tiere besser geschützt.",
     1
    ],
    [
     "Die Lasten zwischen Stadt und Land sind ungerecht verteilt.",
     2
    ]
   ]
  },
  "H4": {
   "i": "Sie hören einen Vortrag zum Thema „Die Stadt als Lebensraum für Tiere“.",
   "D": [
    [
     "E",
     "Guten Abend, liebe Naturfreunde. Mein Name ist Henrike Lotz. Ich bin Biologin und arbeite für das Umweltamt. Bevor Sie fragen: Nein, ich fahre nicht jede Woche in den Urwald. Mein Forschungsgebiet liegt zwischen dem Hauptbahnhof und dem Großmarkt, und dort ist mehr los, als Sie denken."
    ],
    [
     "E",
     "Wussten Sie, dass in unserer Stadt mehr Vogelarten leben als auf den Feldern ringsum? Das liegt nicht daran, dass die Stadt so schön wäre. Auf dem Land findet man oft kilometerweit nur Mais. Hier dagegen gibt es Parks, Friedhöfe, alte Mauern und Balkone. Viele kleine Räume sind besser als ein großer, der überall gleich aussieht."
    ],
    [
     "E",
     "Tiere passen sich erstaunlich schnell an. Amseln in der Stadt singen lauter und beginnen früher am Morgen, damit man sie trotz des Verkehrs hört. Und unsere Füchse schauen tatsächlich nach links und rechts, bevor sie die Straße überqueren. Bei manchen Fußgängern bin ich mir da nicht so sicher."
    ],
    [
     "E",
     "Es gibt aber auch Probleme. Das größte sind nicht die Autos, wie viele glauben, sondern Glasscheiben. An großen Fassaden sterben jedes Jahr sehr viele Vögel, weil sie den Himmel darin sehen. Schwarze Aufkleber in Vogelform helfen leider kaum. Besser sind Streifen, die über die ganze Scheibe gehen."
    ],
    [
     "E",
     "Ein weiteres Thema ist das Füttern. Bitte geben Sie Enten kein Brot! Sie werden davon krank, und das Wasser wird schlecht. Vögel im Garten können Sie dagegen im Winter gern unterstützen, mit Sonnenblumenkernen zum Beispiel. Achten Sie nur darauf, dass der Futterplatz sauber ist."
    ],
    [
     "E",
     "Was können Sie sonst noch tun? Am meisten hilft es, weniger zu tun. Mähen Sie den Rasen nur zweimal im Jahr. Lassen Sie im Herbst einen Haufen Blätter liegen. Der perfekte Garten ist für Tiere eine Wüste. Meine Nachbarin war zuerst entsetzt über meine Wiese, inzwischen hat sie selbst eine."
    ],
    [
     "E",
     "Oft ruft man bei uns an, weil ein Wildschwein im Vorgarten steht. Bleiben Sie dann ruhig, gehen Sie langsam zurück und machen Sie keinen Lärm. Und vor allem: Füttern Sie es nicht, auch wenn die Kleinen niedlich sind. Nur so behalten die Tiere ihre Scheu vor uns."
    ],
    [
     "E",
     "Wenn Sie Lust haben, selbst zu forschen, machen Sie bei unserer Zählung mit. An einem Sonntag im Mai notieren Sie eine Stunde lang alle Vögel, die Sie von Ihrem Fenster aus sehen. Das Blatt dafür finden Sie auf der Seite des Umweltamts. Letztes Jahr waren viertausend Menschen dabei. Herzlichen Dank!"
    ]
   ],
   "Q": [
    [
     "Wo forscht Frau Lotz?",
     [
      "In der Stadt",
      "Im Urwald",
      "Auf den Feldern"
     ]
    ],
    [
     "Warum leben in der Stadt so viele Vogelarten?",
     [
      "Es gibt dort viele verschiedene Plätze.",
      "Es gibt dort weniger Lärm als früher.",
      "Die Menschen füttern sie regelmäßig."
     ]
    ],
    [
     "Was machen Amseln in der Stadt anders?",
     [
      "Sie singen lauter und früher.",
      "Sie fliegen höher als auf dem Land.",
      "Sie leben vor allem auf Friedhöfen."
     ]
    ],
    [
     "Was ist für Vögel in der Stadt besonders gefährlich?",
     [
      "Große Flächen aus Glas",
      "Der starke Autoverkehr",
      "Schwarze Aufkleber"
     ]
    ],
    [
     "Was sagt sie über das Füttern?",
     [
      "Im Winter darf man Gartenvögeln helfen.",
      "Enten sollte man etwas Brot geben.",
      "Man sollte Vögel niemals füttern."
     ]
    ],
    [
     "Wie sollte ein Garten für Tiere sein?",
     [
      "Nicht zu ordentlich",
      "Möglichst groß",
      "Ohne alte Blätter"
     ]
    ],
    [
     "Was soll man tun, wenn man ein Wildschwein trifft?",
     [
      "Sich langsam entfernen",
      "Laut rufen und klatschen",
      "Ihm etwas zu fressen geben"
     ]
    ],
    [
     "Was passiert an einem Sonntag im Mai?",
     [
      "Bürger zählen Vögel.",
      "Das Umweltamt öffnet seine Türen.",
      "Freiwillige putzen Fenster."
     ]
    ]
   ]
  },
  "S1": {
   "t": "Umweltschutz im Alltag",
   "i": "Sie schreiben einen Forumsbeitrag zum Thema „Was kann der Einzelne für die Umwelt tun?“.",
   "p": [
    "Äußern Sie Ihre Meinung dazu, ob jeder Einzelne die Umwelt schützen sollte.",
    "Nennen Sie Gründe, warum viele Menschen zu wenig tun.",
    "Nennen Sie Möglichkeiten, im Alltag die Umwelt zu schützen.",
    "Nennen Sie Vorteile dieser Möglichkeiten."
   ],
   "m": "Fast jeden Tag hören wir Nachrichten über Hitze, Stürme und schmelzende Gletscher. Ich bin davon überzeugt, dass nicht nur die Politik, sondern auch jeder Einzelne Verantwortung trägt.\n\nTrotzdem tun viele Menschen wenig. Manche glauben, dass ihr Verhalten keinen Einfluss auf das Klima hat. Anderen fehlen Zeit und Geld, oder sie möchten auf ihre Gewohnheiten nicht verzichten. Auch die Angst vor Verboten spielt eine Rolle.\n\nDabei gibt es viele einfache Möglichkeiten. Man kann öfter mit dem Fahrrad fahren, weniger Fleisch essen, Strom sparen und Dinge reparieren lassen. Wer einen Balkon hat, könnte dort Blumen für Bienen pflanzen.\n\nDas alles ist nicht nur gut für die Natur. Man spart Geld, bewegt sich mehr und lebt gesünder. Außerdem ist man ein Vorbild für Kinder und Freunde, die vielleicht auch etwas ändern werden.\n\nNatürlich müssen die Industrie und der Staat den größten Teil leisten. Wenn aber niemand anfängt, wird es in fünfzig Jahren zu spät sein. Deshalb sollte jeder tun, was er kann."
  },
  "S2": {
   "i": "Sie arbeiten in einer Gärtnerei. Am Samstag ist der Tag der offenen Tür, und alle sollen Besucher führen. Sie haben aber an diesem Tag schon einer Umweltgruppe zugesagt, bei einer Baumpflanzung zu helfen. Schreiben Sie eine Nachricht an Ihren Vorgesetzten, Herrn Grünwald.",
   "p": [
    "Zeigen Sie Verständnis dafür, dass am Tag der offenen Tür alle gebraucht werden.",
    "Beschreiben Sie Ihre Situation.",
    "Machen Sie einen Vorschlag für eine Lösung.",
    "Bitten Sie um eine Antwort."
   ],
   "m": "Sehr geehrter Herr Grünwald,\n\nam Samstag findet in unserer Gärtnerei der Tag der offenen Tür statt. Letztes Jahr waren über dreihundert Gäste da, deshalb verstehe ich gut, dass Sie alle Mitarbeiter eingeplant haben.\n\nLeider habe ich schon im Februar zugesagt, an diesem Tag mit einer Umweltgruppe zweihundert Bäume zu pflanzen. Ich leite dort eine Gruppe von Schulkindern, und so kurzfristig wird sich kein Ersatz für mich finden.\n\nIch möchte Ihnen daher folgende Lösung vorschlagen: Die Pflanzung ist um dreizehn Uhr beendet, sodass ich ab vierzehn Uhr die Führungen übernehmen könnte. Herr Tesfaye wäre bereit, am Vormittag für mich einzuspringen. Außerdem würde ich am Freitag länger bleiben, um die Gewächshäuser vorzubereiten.\n\nWären Sie damit einverstanden? Bitte geben Sie mir bis Mittwoch kurz Bescheid.\n\nMit freundlichen Grüßen\n[Ihr Name]"
  },
  "P1": [
   [
    "Umweltfreundlich leben",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Energie sparen, Fahrrad fahren, Müll trennen).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ],
   [
    "Zeit in der Natur verbringen",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel wandern, einen Garten pflegen, zelten).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ]
  ],
  "P2": {
   "q": "Sollte man in der Stadt Haustiere halten dürfen?",
   "p": [
    "Platz und Bewegung für die Tiere",
    "Einsamkeit und Gesundheit der Menschen",
    "Lärm und Schmutz",
    "Situation in Ihrem Heimatland"
   ]
  }
 },
 {
  "n": 12,
  "t": "Freizeit und Medien",
  "G": [
   [
    "Der Minister sagte, er ___ nichts von dem Problem.",
    [
     "wisse",
     "wissend",
     "wüssten",
     "wissen"
    ],
    "Konjunktiv I von wissen: er wisse (indirekte Rede)"
   ],
   [
    "Die Sängerin erklärte, sie ___ mit dem neuen Album sehr zufrieden.",
    [
     "sei",
     "seien",
     "wären",
     "sein"
    ],
    "Konjunktiv I von sein, dritte Person Singular: sie sei"
   ],
   [
    "Laut Zeitung sagte der Trainer, die Mannschaft ___ gut gespielt.",
    [
     "habe",
     "haben",
     "sei",
     "hätten"
    ],
    "Indirekte Rede in der Vergangenheit: habe + Partizip II"
   ],
   [
    "Die Journalistin berichtet, die Schauspieler ___ gestern in Berlin angekommen.",
    [
     "seien",
     "haben",
     "sei",
     "hätten"
    ],
    "ankommen bildet das Perfekt mit sein; Plural: sie seien angekommen"
   ],
   [
    "Der Direktor behauptete, er habe von dem Plan nichts ___.",
    [
     "gewusst",
     "wissen",
     "wusste",
     "zu wissen"
    ],
    "Indirekte Rede in der Vergangenheit: habe + Partizip II"
   ],
   [
    "Die Fans erzählten, sie ___ stundenlang auf den Star gewartet.",
    [
     "hätten",
     "seien",
     "habe",
     "wären"
    ],
    "Konjunktiv I (haben) ist gleich wie der Indikativ, deshalb steht Konjunktiv II."
   ],
   [
    "Die Reporterin fragte den Sportler, ___ er sich gut vorbereitet habe.",
    [
     "ob",
     "dass",
     "wenn",
     "als"
    ],
    "Indirekte Frage ohne Fragewort: ob"
   ],
   [
    "Sie rief mir zu: „Komm bitte pünktlich!“ Sie sagte also, ich ___ pünktlich kommen.",
    [
     "solle",
     "wolle",
     "dürfe",
     "könne"
    ],
    "Aufforderung in der indirekten Rede: sollen im Konjunktiv I"
   ],
   [
    "Der Sender sollte mehr Rücksicht ___ junge Zuschauer nehmen.",
    [
     "auf",
     "an",
     "für",
     "über"
    ],
    "Rücksicht nehmen auf + Akkusativ"
   ],
   [
    "Viele Zuschauer haben an der Sendung Kritik ___.",
    [
     "geübt",
     "getan",
     "gebracht",
     "gestellt"
    ],
    "Kritik üben an + Dativ = kritisieren"
   ],
   [
    "Der Verein ___ den Kindern kostenlos Instrumente zur Verfügung.",
    [
     "stellt",
     "gibt",
     "bringt",
     "macht"
    ],
    "zur Verfügung stellen = etwas anbieten, was andere benutzen können"
   ],
   [
    "Über diese Frage müssen wir bald eine Entscheidung ___.",
    [
     "treffen",
     "nehmen",
     "geben",
     "stellen"
    ],
    "eine Entscheidung treffen = entscheiden"
   ],
   [
    "Digitale Medien ___ im Alltag eine wichtige Rolle.",
    [
     "spielen",
     "machen",
     "nehmen",
     "stellen"
    ],
    "eine Rolle spielen = wichtig sein"
   ],
   [
    "Das neue Gesetz zum Datenschutz tritt am ersten Januar in ___.",
    [
     "Kraft",
     "Macht",
     "Stärke",
     "Wirkung"
    ],
    "in Kraft treten = gültig werden"
   ],
   [
    "Das Thema wurde erst am Ende der Diskussion zur ___ gebracht.",
    [
     "Sprache",
     "Rede",
     "Stimme",
     "Frage"
    ],
    "etwas zur Sprache bringen = über etwas zu sprechen beginnen"
   ]
  ],
  "L1": {
   "i": "Sie lesen in einem Forum, wie Menschen ihre Freizeit verbringen.",
   "P": [
    [
     "Nele",
     "Mein Handy hat mir gezeigt, dass ich fünf Stunden am Tag darauf schaue. Ich war schockiert! Seitdem liegt es abends in einer Kiste im Flur. In der ersten Woche wusste ich gar nicht, wohin mit meinen Händen. Dann habe ich angefangen zu zeichnen. Meine Bilder zeige ich niemandem, sie sind nur für mich. Das genieße ich, denn vorher habe ich jeden Teller Nudeln fotografiert."
    ],
    [
     "Horst",
     "Ich spiele leidenschaftlich gern Computerspiele, und zwar mit einundsiebzig. Mein Enkel hat es mir gezeigt, als ich nach der Hüftoperation wochenlang liegen musste. Jeden Mittwoch treffe ich mich online mit einem Bäcker aus Kanada und einer Krankenschwester aus Wien. Wir haben uns noch nie persönlich gesehen und wissen trotzdem alles voneinander. Meine Frau sagt, das sei auch nichts anderes als mein alter Stammtisch."
    ],
    [
     "Amina",
     "Freizeit? Das Wort kannte ich kaum, bis meine Freundin mich zu einem Improvisationstheater mitnahm. Ich arbeite als Juristin und muss immer genau wissen, was ich sage. Dort darf man nichts planen. Beim ersten Mal wäre ich am liebsten im Boden versunken. Heute merke ich, dass ich auch vor Gericht viel ruhiger bin, wenn etwas Unerwartetes passiert."
    ],
    [
     "Florian",
     "Ich war früher in vier Vereinen: Fußball, Feuerwehr, Musik und Schach. Jeden Abend war etwas los, und am Wochenende gab es Turniere. Irgendwann fragte meine kleine Tochter, ob ich bei uns wohne. Das hat gesessen. Ich habe alles bis auf die Feuerwehr aufgegeben. Jetzt bauen wir zusammen ein Baumhaus, und meistens bestimmt sie, was als Nächstes gemacht wird."
    ]
   ],
   "Q": [
    [
     "Wer hat Freunde, die er nur aus dem Internet kennt?",
     1
    ],
    [
     "Wer profitiert im Beruf von einem Hobby?",
     2
    ],
    [
     "Wer hat das Hobby gewählt, um von einer Gewohnheit wegzukommen?",
     0
    ],
    [
     "Wer nimmt sich jetzt mehr Zeit für die Familie?",
     3
    ],
    [
     "Wer hat das Hobby während einer Krankheit entdeckt?",
     1
    ],
    [
     "Wer möchte die eigenen Werke nicht zeigen?",
     0
    ],
    [
     "Wer fühlte sich am Anfang vor anderen sehr unwohl?",
     2
    ],
    [
     "Wer hatte früher zu viele Verpflichtungen in der Freizeit?",
     3
    ],
    [
     "Wer war über das eigene Verhalten erschrocken?",
     0
    ]
   ]
  },
  "L2": {
   "h": "Das kleinste Kino der Stadt",
   "x": [
    "Achtzehn Sitze, ein roter Vorhang und eine Popcornmaschine aus dem Jahr 1968: Mehr braucht Edgar Blum nicht. {1} Es liegt im Hinterhof einer ehemaligen Schreinerei und ist fast jeden Abend ausverkauft.",
    "Dabei hatten ihm alle von der Idee abgeraten. {2} Warum sollte jemand noch das Haus verlassen, wenn er zehntausend Filme auf dem Sofa sehen kann?",
    "Blum kannte dieses Argument und drehte es um. {3} Bei ihm läuft deshalb pro Abend nur ein einziger Film, und welcher es ist, erfahren die Gäste erst, wenn das Licht ausgeht.",
    "Nach der Vorstellung geht niemand sofort nach Hause. {4} Man setzt sich an einen langen Tisch und redet, oft bis weit nach Mitternacht.",
    "Nicht jeder Film kommt gut an. {5} Blum fand das großartig, denn über Langeweile könne man schließlich nicht streiten.",
    "Verdienen kann er mit dem Kino kaum etwas. {6} Aufhören will er trotzdem nicht. Solange achtzehn Menschen gemeinsam lachen oder weinen, sagt er, lohne sich jeder Abend."
   ],
   "S": [
    "Sein Kino heißt „Stern“ und ist das kleinste weit und breit.",
    "Filme schaue man heute zu Hause, hieß es immer wieder.",
    "Gerade die riesige Auswahl mache die Menschen müde, meint er.",
    "Das liegt vor allem an der Suppe, die seine Schwester kocht.",
    "Einmal verließen sieben Leute aus Protest den Saal.",
    "Tagsüber repariert er deshalb Fahrräder.",
    "Aus diesem Grund ist das Kino jeden Abend leer.",
    "Seitdem zeigt er täglich zehn verschiedene Filme."
   ]
  },
  "L3": {
   "h": "Die Zeitung, die nur gute Nachrichten druckt",
   "x": [
    "Montagmorgen, halb neun, Redaktionssitzung in einer früheren Apotheke in Greifswald. Auf dem Tisch liegen Zimtschnecken und elf Vorschläge für die nächste Ausgabe. Ein Lehrer hat einen Bach gereinigt, zwei verfeindete Kleingärtner haben geheiratet, und in Dänemark gibt es ein neues Mittel gegen Einsamkeit. „Zu süß“, sagt Chefredakteurin Lotte Behrendt zum zweiten Vorschlag. „Aber prüft bitte, ob es stimmt.“",
    "Behrendt, 52, berichtete zwanzig Jahre lang für eine große Tageszeitung über Kriege und Katastrophen. Eines Tages bat ihr Sohn sie, beim Frühstück das Radio auszuschalten. Er habe Angst vor der Welt, sagte er. Da war er neun. „In diesem Moment habe ich mich gefragt, welches Bild wir den Menschen eigentlich zeigen“, erzählt sie. Ein Jahr später gründete sie mit ihrer Abfindung den „Lichtblick“.",
    "Mit Märchen habe das nichts zu tun, betont sie. Ihre Regel lautet: Jeder Artikel muss ein Problem benennen und zeigen, wie jemand versucht, es zu lösen. Dazu gehört auch, was nicht geklappt hat. Drei Personen überprüfen jeden Text. Als sich herausstellte, dass ein gefeierter Erfinder seine Zahlen gefälscht hatte, stand das auf der ersten Seite, mit einer Entschuldigung.",
    "Kritiker werfen ihr trotzdem vor, die Wirklichkeit zu beschönigen. Der Medienforscher Arno Pfeil sieht es differenzierter. Wer nur schlechte Nachrichten lese, fühle sich hilflos und schalte irgendwann ganz ab, das sei gut belegt. Eine Zeitung wie der „Lichtblick“ könne deshalb eine sinnvolle Ergänzung sein. Als einzige Quelle tauge sie allerdings nicht.",
    "Finanziell war der Weg steinig. Anzeigen gibt es keine, denn die Redaktion will unabhängig bleiben. Im dritten Jahr war das Konto leer. Behrendt schrieb einen offenen Brief an die Leser, und innerhalb von zwei Wochen schlossen viertausend Menschen ein Abonnement ab. Heute sind es einunddreißigtausend. Reich wird hier niemand, aber alle sechs Angestellten haben feste Verträge.",
    "Am meisten freut sich Behrendt über Post. Nach einem Bericht über ein Dorf, das seinen Laden selbst betreibt, meldeten sich neunzehn Gemeinden, die es nachmachen wollten. Drei haben inzwischen eröffnet. Und ihr Sohn? Er ist siebzehn und liest den „Lichtblick“ nicht. Er finde ihn, sagt seine Mutter und lacht, ein bisschen langweilig."
   ],
   "Q": [
    [
     "Was sagt Lotte Behrendt zu der Geschichte über die Kleingärtner?",
     [
      "Man solle sie zuerst kontrollieren.",
      "Man solle sie sofort drucken.",
      "Man solle sie auf keinen Fall bringen."
     ]
    ],
    [
     "Warum gründete sie eine eigene Zeitung?",
     [
      "Ihr Kind hatte Angst wegen der Nachrichten.",
      "Ihre alte Zeitung wurde geschlossen.",
      "Sie wollte keine weiten Reisen mehr machen."
     ]
    ],
    [
     "Wovon muss jeder Artikel handeln?",
     [
      "Von einer Schwierigkeit und einem Lösungsversuch",
      "Von einem Menschen mit großem Erfolg",
      "Von einem wissenschaftlichen Ergebnis"
     ]
    ],
    [
     "Wie beurteilt Arno Pfeil die Zeitung?",
     [
      "Sie ist gut, wenn man auch andere Medien nutzt.",
      "Sie zeigt ein völlig falsches Bild der Welt.",
      "Sie ist besser als alle anderen Zeitungen."
     ]
    ],
    [
     "Wie wurde die Zeitung gerettet?",
     [
      "Durch neue Abonnenten",
      "Durch bezahlte Anzeigen",
      "Durch einen Kredit der Bank"
     ]
    ],
    [
     "Was ist nach dem Bericht über das Dorf passiert?",
     [
      "Einige Orte haben die Idee übernommen.",
      "Das Dorf hat seinen Laden geschlossen.",
      "Die Redaktion hat einen Laden eröffnet."
     ]
    ]
   ]
  },
  "L4": {
   "i": "Eine Zeitschrift fragt: Sollten soziale Netzwerke erst ab 16 Jahren erlaubt sein?",
   "T": [
    "Meine Tochter hat mit zwölf angefangen, sich mit gefilterten Fotos zu vergleichen. Sie wollte nicht mehr ins Schwimmbad. Kinder können sich gegen diesen Druck nicht wehren, also müssen wir es für sie tun.",
    "Jeder Zwölfjährige weiß, wie man ein falsches Geburtsdatum eingibt. Mein Sohn hat es mir in zehn Sekunden gezeigt. Ein Gesetz, das niemand überprüfen kann, ist sinnlos.",
    "Ich bin in einem kleinen Dorf aufgewachsen und war dort der einzige Junge, der Ballett tanzte. Erst im Netz habe ich andere gefunden, die so waren wie ich. Das hat mir damals sehr geholfen.",
    "Wir lassen Kinder ja auch nicht ohne Unterricht auf die Straße. Warum gibt es keinen Führerschein für das Internet? Wer die Gefahren kennt und den Test besteht, darf hinein.",
    "Es sind doch die Konzerne, die ihre Programme so bauen, dass man nicht aufhören kann. Seiten ohne Ende und Videos, die von allein starten, gehören verboten, und zwar für alle. Man sollte nicht immer die Nutzer bestrafen.",
    "Ich habe meinen Kindern die Netzwerke verboten und saß dabei selbst mit dem Handy am Tisch. Sie haben mich nur angeschaut. Seitdem gelten die Regeln für die ganze Familie.",
    "Mein Drucker funktioniert seit der letzten Aktualisierung nicht mehr. Am Telefon hing ich fünfzig Minuten in der Warteschleife. Die Musik kann ich jetzt mitsingen.",
    "Wir haben zu Hause noch richtige Fotoalben. Wenn meine Enkel kommen, wollen sie immer das Bild sehen, auf dem ihr Vater in den Teich fällt."
   ],
   "H": [
    "Junge Menschen brauchen Schutz",
    "Das Verbot lässt sich leicht umgehen",
    "Hilfe für Außenseiter",
    "Erst lernen, dann nutzen",
    "Die Firmen sind verantwortlich",
    "Mit gutem Beispiel vorangehen"
   ]
  },
  "L5": {
   "h": "Nutzungsbedingungen des Videodienstes Flimmerkiste",
   "i": "Sie möchten einen Videodienst abonnieren und lesen die Nutzungsbedingungen.",
   "H": [
    "Weitergabe des Zugangs",
    "Preisänderungen",
    "Jugendschutz",
    "Kostenloser Probemonat",
    "Technische Voraussetzungen",
    "Herunterladen von Filmen",
    "Datenschutz",
    "Kundenservice"
   ],
   "P": [
    "Das Passwort ist geheim zu halten und darf nur von Personen verwendet werden, die im selben Haushalt leben. Es können höchstens zwei Geräte gleichzeitig benutzt werden. Bei einem Verstoß behält sich der Anbieter vor, das Konto zu sperren.",
    "Eine Erhöhung der monatlichen Gebühr wird Ihnen mindestens sechs Wochen im Voraus per E-Mail mitgeteilt. Wenn Sie damit nicht einverstanden sind, können Sie den Vertrag zum Zeitpunkt der Umstellung beenden. Widersprechen Sie nicht, gilt der neue Betrag als akzeptiert.",
    "Sendungen, die erst ab 16 oder 18 Jahren freigegeben sind, lassen sich nur nach Eingabe einer Geheimzahl öffnen. Eltern sind verpflichtet, diese nicht an ihre Kinder weiterzugeben. Für die Jüngsten steht ein eigener Bereich ohne Werbung bereit."
   ]
  },
  "H1": [
   {
    "D": [
     [
      "E",
      "Stadttheater, Kasse, guten Tag."
     ],
     [
      "A",
      "Guten Tag, Eberle. Ich habe zwei Karten für die Premiere am Freitag, aber ich muss plötzlich verreisen. Kann ich sie zurückgeben?"
     ],
     [
      "E",
      "Das Geld können wir Ihnen leider nicht erstatten. Sie können die Karten aber gegen eine andere Vorstellung tauschen."
     ],
     [
      "A",
      "Ginge es auch im nächsten Monat?"
     ],
     [
      "E",
      "Ja, zum Beispiel am achten oder am fünfzehnten. Am achten sind allerdings nur noch Plätze im Rang frei."
     ],
     [
      "A",
      "Dann nehme ich den fünfzehnten, da sitzen wir sicher besser."
     ]
    ],
    "rf": [
     "Herr Eberle bekommt sein Geld zurück.",
     0
    ],
    "q": [
     "Warum nimmt Herr Eberle den Fünfzehnten?",
     [
      "Er möchte bessere Plätze haben.",
      "Er ist am Achten auf Reisen.",
      "Am Achten gibt es keine Karten mehr."
     ]
    ]
   },
   {
    "D": [
     [
      "K",
      "Schau mal, ich habe mir eine Kamera gekauft. Eine richtige, mit Film!"
     ],
     [
      "T",
      "Mit Film? Jedes Handy macht doch bessere Bilder."
     ],
     [
      "K",
      "Darum geht es nicht. Ich habe nur sechsunddreißig Aufnahmen, also überlege ich mir vorher genau, was ich fotografiere. Und dann muss ich eine Woche auf die Bilder warten."
     ],
     [
      "T",
      "Und das findest du gut?"
     ],
     [
      "K",
      "Ja, es ist wie Weihnachten! Auf meinem Handy sind neuntausend Fotos, und ich schaue mir nie eines an."
     ],
     [
      "T",
      "Da hast du allerdings recht. Bei mir ist es genauso."
     ]
    ],
    "rf": [
     "Die Frau fotografiert jetzt bewusster.",
     1
    ],
    "q": [
     "Was sagt der Mann über seine Handyfotos?",
     [
      "Er sieht sie sich auch nie an.",
      "Er löscht sie jede Woche.",
      "Er lässt sie als Bilder drucken."
     ]
    ]
   },
   {
    "D": [
     [
      "E",
      "Guten Abend, liebe Zuschauerinnen und Zuschauer. Wegen der Verlängerung im Handballspiel verschiebt sich unser Programm. Die Nachrichten beginnen erst um zwanzig Uhr fünfunddreißig. Danach folgt wie geplant der Kriminalfilm „Kalter Hafen“. Die Dokumentation über die Alpen, die für halb elf angekündigt war, zeigen wir morgen zur gleichen Zeit. Wenn Sie nicht so lange warten möchten, können Sie sie schon jetzt in unserer Mediathek sehen. Wir bitten um Ihr Verständnis."
     ]
    ],
    "rf": [
     "Der Kriminalfilm fällt heute aus.",
     0
    ],
    "q": [
     "Wo kann man die Dokumentation heute noch sehen?",
     [
      "Im Internet",
      "Gleich nach den Nachrichten",
      "Nach dem Handballspiel"
     ]
    ]
   },
   {
    "D": [
     [
      "T",
      "Frau Dietz, spielen Sie eigentlich noch in Ihrer Band?"
     ],
     [
      "E",
      "Ja, jeden Donnerstag. Wir treten sogar im Juni auf dem Stadtfest auf."
     ],
     [
      "T",
      "Ich frage nicht ohne Grund. Unsere Firma wird fünfzig, und die Geschäftsleitung sucht Musik für die Feier."
     ],
     [
      "E",
      "Oh, vor den Kollegen? Da wäre ich nervöser als vor tausend Fremden!"
     ],
     [
      "T",
      "Überlegen Sie es sich. Es gibt auch ein ordentliches Honorar."
     ],
     [
      "E",
      "Ich bespreche es am Donnerstag mit den anderen und sage Ihnen am Freitag Bescheid."
     ]
    ],
    "rf": [
     "Frau Dietz sagt sofort zu.",
     0
    ],
    "q": [
     "Wobei wäre Frau Dietz besonders aufgeregt?",
     [
      "Bei einem Auftritt vor den Kollegen",
      "Bei dem Konzert auf dem Stadtfest",
      "Bei der Probe am Donnerstag"
     ]
    ]
   },
   {
    "D": [
     [
      "A",
      "Hallo Vera, hier ist Kilian vom Kletterverein. Ich habe eine gute und eine schlechte Nachricht. Die schlechte: Unsere Halle hat einen Wasserschaden und bleibt den ganzen März geschlossen. Die gute: Wir dürfen solange in der Halle an der Universität trainieren, und zwar dienstags statt mittwochs, ab neunzehn Uhr. Die Seile sind dort vorhanden, aber bring bitte deinen Mitgliedsausweis mit, sonst musst du Eintritt zahlen. Gib die Nachricht bitte auch an Jonas weiter, ich habe seine neue Nummer nicht. Danke!"
     ]
    ],
    "rf": [
     "Das Training findet im März an einem anderen Wochentag statt.",
     1
    ],
    "q": [
     "Was soll Vera tun?",
     [
      "Jonas informieren",
      "Ein eigenes Seil kaufen",
      "Den Eintritt für alle bezahlen"
     ]
    ]
   }
  ],
  "H2": {
   "i": "Sie hören im Radio ein Interview mit einer Synchronsprecherin.",
   "D": [
    [
     "T",
     "Hallo und willkommen bei „Kultur am Nachmittag“. Die Stimme meines heutigen Gastes kennen Sie alle, ihr Gesicht vermutlich nicht. Carola Mertens spricht seit dreißig Jahren die deutschen Fassungen ausländischer Filme. Frau Mertens, werden Sie auf der Straße erkannt?"
    ],
    [
     "K",
     "Hallo! Nein, nie, und das ist wunderbar. Nur am Telefon passiert es. Neulich wollte ich eine Pizza bestellen, und der junge Mann am anderen Ende sagte: Moment, sind Sie nicht die Piratin aus meiner Lieblingsserie? Die Pizza war dann gratis."
    ],
    [
     "T",
     "Wie sind Sie zu diesem Beruf gekommen?"
    ],
    [
     "K",
     "Ich war Schauspielerin an einem kleinen Theater. Eine Kollegin hatte Halsschmerzen und bat mich, sie im Studio zu vertreten. Ich sollte nur schreien, zwanzig Minuten lang, in einem Horrorfilm! Offenbar habe ich überzeugend geschrien, denn man hat mich wieder angerufen."
    ],
    [
     "T",
     "Was ist das Schwierigste daran?"
    ],
    [
     "K",
     "Alles muss gleichzeitig stimmen: der Text, das Gefühl und die Bewegung der Lippen. Und meistens steht man allein vor dem Mikrofon. Ich mache eine Liebeserklärung an eine graue Wand. Mein Partner kommt erst drei Tage später."
    ],
    [
     "T",
     "Sehen Sie den ganzen Film vorher?"
    ],
    [
     "K",
     "Leider nein. Aus Angst, dass etwas verraten wird, zeigt man uns oft nur unsere eigenen Szenen. Manchmal ist sogar das Bild schwarz, und man sieht nur den Mund. Wie die Geschichte ausgeht, erfahre ich dann im Kino wie alle anderen."
    ],
    [
     "T",
     "In vielen Ländern werden Filme mit Untertiteln gezeigt. Wäre das nicht besser?"
    ],
    [
     "K",
     "Wer die Sprache lernen will, sollte unbedingt das Original schauen, das sage ich auch meinen Kindern. Aber wer liest, sieht weniger vom Bild. Und denken Sie an Menschen, die schlecht sehen. Es sollte einfach beides geben."
    ],
    [
     "T",
     "Inzwischen können Computer Stimmen nachmachen. Macht Ihnen das Sorgen?"
    ],
    [
     "K",
     "Ja, das macht mir große Sorgen. Letztes Jahr habe ich meine eigene Stimme in einer Werbung für Matratzen gehört, die ich nie gesprochen habe. Ich bin mit einem Anwalt dagegen vorgegangen und habe gewonnen. Wir brauchen klare Gesetze."
    ],
    [
     "T",
     "Wie pflegen Sie Ihre Stimme?"
    ],
    [
     "K",
     "Alle denken an Tee mit Honig. Das Beste ist aber viel Schlaf und an freien Tagen: schweigen. Meine Familie liebt meine freien Tage!"
    ],
    [
     "T",
     "Dann danke ich Ihnen, dass Sie heute für uns gesprochen haben."
    ]
   ],
   "Q": [
    [
     "Wo wird Frau Mertens manchmal erkannt?",
     [
      "Beim Telefonieren",
      "Auf der Straße",
      "Im Kino"
     ]
    ],
    [
     "Wie kam sie zum ersten Mal ins Studio?",
     [
      "Sie sprang für eine Kollegin ein.",
      "Sie bewarb sich bei einem Theater.",
      "Sie antwortete auf eine Anzeige."
     ]
    ],
    [
     "Was erzählt sie über die Arbeit im Studio?",
     [
      "Man spricht oft ohne die anderen Sprecher.",
      "Man braucht nur auf den Text zu achten.",
      "Man arbeitet drei Tage ohne Pause."
     ]
    ],
    [
     "Warum kennt sie den Film oft nicht ganz?",
     [
      "Der Inhalt soll geheim bleiben.",
      "Der Film ist noch nicht fertig.",
      "Sie hat keine Zeit, ihn zu sehen."
     ]
    ],
    [
     "Was sagt sie über Untertitel?",
     [
      "Sie sind gut für Menschen, die Sprachen lernen.",
      "Sie stören beim Verstehen der Geschichte.",
      "Sie sollten in allen Kinos Pflicht sein."
     ]
    ],
    [
     "Was ist ihr letztes Jahr passiert?",
     [
      "Ihre Stimme wurde ohne Erlaubnis benutzt.",
      "Sie hat für Matratzen geworben.",
      "Sie hat einen Prozess verloren."
     ]
    ]
   ]
  },
  "H3": {
   "i": "Sie hören im Radio ein Gespräch zum Thema „Brauchen Kinder Langeweile?“.",
   "s": [
    "Moderatorin",
    "Herr Wirth, Kinderpsychologe",
    "Frau Haller, Leiterin eines Sportvereins"
   ],
   "D": [
    [
     "E",
     "Montag Geige, Dienstag Fußball, Mittwoch Englisch: Manche Kinder haben mehr Termine als ihre Eltern. Ist das zu viel? Ich diskutiere mit dem Kinderpsychologen Herrn Wirth und mit Frau Haller, die einen großen Sportverein leitet. In meiner Kindheit haben wir stundenlang Steine in den Bach geworfen, und niemand hat uns abgeholt. Herr Wirth, war das besser?"
    ],
    [
     "T",
     "Es war zumindest gesünder für die Fantasie. Wenn ein Kind sagt, ihm sei langweilig, dann ist das kein Notfall, sondern ein Anfang. Nach zwanzig Minuten baut es eine Höhle aus Stühlen."
    ],
    [
     "K",
     "Oder es greift zum Tablet. Das ist doch die Wirklichkeit in vielen Familien! Bei uns im Verein bewegen sich die Kinder, sie gewinnen und verlieren zusammen. Das lernt man nicht allein unter einem Tisch."
    ],
    [
     "T",
     "Dagegen sage ich ja nichts. Ein oder zwei feste Termine pro Woche sind prima. In meine Praxis kommen aber Achtjährige mit Bauchschmerzen, die einen Kalender wie ein Minister haben."
    ],
    [
     "E",
     "Woran liegt das? Haben Eltern Angst, etwas zu versäumen?"
    ],
    [
     "K",
     "Ganz sicher. Mich fragen Eltern von Vierjährigen, ob ihr Kind Talent für die Nationalmannschaft habe. Ich antworte dann: Ihr Kind hat Talent, im Sand zu graben."
    ],
    [
     "T",
     "Eine schöne Antwort! Eltern meinen es gut. Sie sollten aber öfter einfach fragen: Willst du das wirklich, oder wollen wir es?"
    ],
    [
     "E",
     "Ich habe zwei Söhne und muss zugeben, dass ich sie auch schon zum Klavier überredet habe. Nach einem Jahr hat keiner mehr gespielt."
    ],
    [
     "K",
     "Bei uns kann man deshalb jede Sportart einen Monat lang ausprobieren, ohne Vertrag. Danach entscheiden die Kinder selbst. Seitdem melden sich viel weniger wieder ab."
    ],
    [
     "T",
     "Das finde ich ausgezeichnet. Und die Eltern könnten ein gutes Vorbild sein und selbst einmal nichts tun, ohne gleich das Handy in die Hand zu nehmen."
    ],
    [
     "K",
     "Damit haben die Erwachsenen vermutlich größere Schwierigkeiten als die Kinder. Mich eingeschlossen!"
    ],
    [
     "E",
     "Dann üben wir das alle am Wochenende. Vielen Dank für Ihren Besuch!"
    ]
   ],
   "Q": [
    [
     "Früher waren Kinder mehr sich selbst überlassen.",
     0
    ],
    [
     "Wer sich langweilt, wird kreativ.",
     1
    ],
    [
     "Ohne Angebote sitzen viele Kinder vor dem Bildschirm.",
     2
    ],
    [
     "Zu viele Termine können Kinder krank machen.",
     1
    ],
    [
     "Manche Eltern haben unrealistische Erwartungen.",
     2
    ],
    [
     "Kinder sollen ein Angebot erst einmal testen können.",
     2
    ]
   ]
  },
  "H4": {
   "i": "Sie hören einen Vortrag zum Thema „Wie erkenne ich falsche Nachrichten?“.",
   "D": [
    [
     "T",
     "Guten Abend, meine Damen und Herren, willkommen in der Stadtbücherei. Mein Name ist Leonhard Zeller. Ich war Redakteur bei einer Nachrichtenagentur und gebe heute Kurse an Schulen und in Seniorenheimen. Ich beginne mit einem Geständnis: Auch ich bin schon auf eine falsche Meldung hereingefallen, und zwar im letzten Monat."
    ],
    [
     "T",
     "Es ging um ein Foto. Ein Bär saß angeblich in einem Supermarkt in unserer Region. Ich fand es lustig und schickte es sofort meiner Schwester. Das Bild war echt, es stammte aber aus Kanada und war acht Jahre alt. Das ist typisch: Die meisten Fälschungen sind gar nicht völlig erfunden. Man nimmt etwas Wahres und stellt es in einen falschen Zusammenhang."
    ],
    [
     "T",
     "Warum fallen wir darauf herein? Nicht weil wir dumm sind, sondern weil wir schnell sind. Falsche Nachrichten zielen auf starke Gefühle, vor allem auf Wut und Angst. Wer wütend ist, prüft nicht. Mein wichtigster Rat lautet deshalb: Wenn eine Nachricht Sie besonders aufregt, warten Sie zehn Minuten, bevor Sie sie weiterleiten."
    ],
    [
     "T",
     "Danach stellen Sie sich drei Fragen. Wer hat das geschrieben? Wann war das? Und berichten auch andere darüber? Wenn nur eine einzige Seite von einem großen Ereignis weiß, stimmt meistens etwas nicht. Schauen Sie auch ins Impressum. Fehlt es, dann ist Vorsicht angebracht."
    ],
    [
     "T",
     "Viele glauben, vor allem ältere Menschen hätten damit Probleme. In meinen Kursen erlebe ich etwas anderes. Die Älteren sind mit der Technik langsamer, dafür aber misstrauischer. Die Jugendlichen können alles bedienen, verlassen sich jedoch oft darauf, dass der erste Treffer schon richtig sein wird. Am besten lernen beide Gruppen zusammen."
    ],
    [
     "T",
     "Schwieriger wird es seit Kurzem durch künstlich erzeugte Bilder und Videos. Früher sagte ich: Zählen Sie die Finger! Heute reicht das nicht mehr, die Programme werden jeden Monat besser. Umso wichtiger ist die Frage, aus welcher Quelle ein Bild kommt."
    ],
    [
     "T",
     "Und was macht man, wenn der eigene Onkel beim Geburtstag Unsinn erzählt? Lachen Sie ihn nicht aus, und halten Sie ihm keinen Vortrag. Fragen Sie freundlich: Wo hast du das gelesen? Zeig es mir doch einmal. Oft merken die Leute dann selbst, dass etwas nicht passt. Meine Schwester hat es bei mir übrigens genauso gemacht."
    ],
    [
     "T",
     "Zum Schluss lade ich Sie zu einem kleinen Spiel ein. An der Wand hängen zehn Schlagzeilen, vier davon sind frei erfunden. Finden Sie heraus, welche! Die Lösung verrate ich in einer Viertelstunde. Wer alle vier findet, bekommt ein Buch aus unserer Bücherei geschenkt. Viel Vergnügen!"
    ]
   ],
   "Q": [
    [
     "Was macht Herr Zeller heute?",
     [
      "Er unterrichtet Jung und Alt.",
      "Er leitet die Stadtbücherei.",
      "Er schreibt für eine Zeitung."
     ]
    ],
    [
     "Was war das Problem mit dem Foto?",
     [
      "Es stammte von einem anderen Ort.",
      "Es war am Computer hergestellt.",
      "Es war viel zu unscharf."
     ]
    ],
    [
     "Was soll man bei aufregenden Nachrichten tun?",
     [
      "Sich etwas Zeit lassen",
      "Sie sofort an Freunde schicken",
      "Sie gar nicht erst lesen"
     ]
    ],
    [
     "Wann sollte man misstrauisch werden?",
     [
      "Wenn nur eine Quelle darüber berichtet",
      "Wenn sehr viele Seiten darüber berichten",
      "Wenn die Nachricht sehr lang ist"
     ]
    ],
    [
     "Was sagt er über Jugendliche?",
     [
      "Sie vertrauen dem ersten Ergebnis zu sehr.",
      "Sie sind vorsichtiger als ältere Menschen.",
      "Sie kommen mit der Technik nicht zurecht."
     ]
    ],
    [
     "Was sagt er über künstliche Bilder?",
     [
      "Man erkennt sie kaum noch an Fehlern.",
      "Man sieht es immer an den Fingern.",
      "Sie werden immer seltener benutzt."
     ]
    ],
    [
     "Wie soll man mit Verwandten umgehen, die Falsches erzählen?",
     [
      "Freundlich nach der Quelle fragen",
      "Einen Witz darüber machen",
      "Ihnen alles genau erklären"
     ]
    ],
    [
     "Was sollen die Zuhörer am Ende tun?",
     [
      "Falsche Schlagzeilen finden",
      "Ein Buch ausleihen",
      "Eine eigene Schlagzeile erfinden"
     ]
    ]
   ]
  },
  "S1": {
   "t": "Freizeit am Bildschirm",
   "i": "Sie schreiben einen Forumsbeitrag zum Thema „Freizeit nur noch vor dem Bildschirm“.",
   "p": [
    "Äußern Sie Ihre Meinung dazu, dass viele Menschen ihre Freizeit am Bildschirm verbringen.",
    "Nennen Sie Gründe für dieses Verhalten.",
    "Nennen Sie andere Möglichkeiten, die Freizeit zu gestalten.",
    "Nennen Sie Vorteile dieser Möglichkeiten."
   ],
   "m": "Serien, Spiele, soziale Netzwerke: Für viele Menschen findet die Freizeit fast nur noch vor dem Bildschirm statt. Ich sehe das kritisch, auch wenn ich selbst gern Filme schaue.\n\nDie Gründe liegen auf der Hand. Nach einem anstrengenden Tag ist es bequem, sich einfach auf das Sofa zu legen. Digitale Medien stehen uns außerdem jederzeit zur Verfügung und kosten wenig. Viele sagen auch, sie hätten Angst, etwas zu verpassen.\n\nDabei gibt es zahlreiche andere Möglichkeiten. Man kann in einen Verein eintreten, ein Instrument lernen, wandern gehen oder mit Freunden kochen. Wer gern liest, findet in jeder Bibliothek genug Bücher.\n\nSolche Aktivitäten spielen für unsere Gesundheit eine wichtige Rolle. Man bewegt sich, trifft echte Menschen und bekommt den Kopf frei. Vor allem hat man am Ende des Tages das Gefühl, wirklich etwas erlebt zu haben.\n\nIch bin nicht der Meinung, dass man auf digitale Medien verzichten muss. Es kommt auf das richtige Maß an. Ein Abend pro Woche ohne Bildschirm wäre schon ein guter Anfang."
  },
  "S2": {
   "i": "Sie arbeiten in der Redaktion einer kleinen Zeitschrift. Bis Freitag sollen Sie einen langen Artikel abgeben, aber ein wichtiger Gesprächspartner hat das Interview kurzfristig verschoben. Schreiben Sie eine Nachricht an Ihre Chefin, Frau Sievers.",
   "p": [
    "Zeigen Sie Verständnis dafür, dass der Termin für die Zeitschrift wichtig ist.",
    "Beschreiben Sie Ihre Situation.",
    "Machen Sie einen Vorschlag für eine Lösung.",
    "Bitten Sie um eine Antwort."
   ],
   "m": "Sehr geehrte Frau Sievers,\n\nbis Freitag soll ich den Artikel über das neue Kulturzentrum abgeben. Mir ist klar, dass die Zeitschrift pünktlich in den Druck gehen muss und dass die ganze Redaktion von diesem Termin abhängt.\n\nLeider ist etwas dazwischengekommen: Der Leiter des Zentrums, Herr Marquard, hat unser Interview heute Morgen abgesagt. Er sagte, er sei erkrankt und könne erst am nächsten Montag mit mir sprechen. Ohne seine Aussagen wäre der Text aber nicht vollständig.\n\nIch schlage deshalb vor, dass wir zwei Artikel tauschen. Mein Beitrag über das Filmfestival ist bereits fertig und könnte in dieser Ausgabe erscheinen. Den Text über das Kulturzentrum würde ich dann für die nächste Ausgabe liefern, zusammen mit neuen Fotos.\n\nWären Sie damit einverstanden? Bitte geben Sie mir möglichst bis morgen Bescheid.\n\nMit freundlichen Grüßen\n[Ihr Name]"
  },
  "P1": [
   [
    "Sich über Nachrichten informieren",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Zeitung, Fernsehen, soziale Netzwerke).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ],
   [
    "Freizeit gestalten",
    [
     "Beschreiben Sie mehrere Möglichkeiten (zum Beispiel Sportverein, Musik machen, Computerspiele).",
     "Beschreiben Sie eine Möglichkeit genauer.",
     "Nennen Sie Vor- und Nachteile und bewerten Sie diese."
    ]
   ]
  ],
  "P2": {
   "q": "Sollten Handys in der Schule verboten werden?",
   "p": [
    "Konzentration im Unterricht",
    "Lernen mit digitalen Medien",
    "Kontakt mit den Eltern",
    "Situation in Ihrem Heimatland"
   ]
  }
 }
];
const AU={"k1-h11":"audio/k1-h11.mp3","k1-h12":"audio/k1-h12.mp3","k1-h13":"audio/k1-h13.mp3","k1-h14":"audio/k1-h14.mp3","k1-h15":"audio/k1-h15.mp3","k1-h2":"audio/k1-h2.mp3","k1-h3":"audio/k1-h3.mp3","k1-h4":"audio/k1-h4.mp3","k2-h11":"audio/k2-h11.mp3","k2-h12":"audio/k2-h12.mp3","k2-h13":"audio/k2-h13.mp3","k2-h14":"audio/k2-h14.mp3","k2-h15":"audio/k2-h15.mp3","k2-h2":"audio/k2-h2.mp3","k2-h3":"audio/k2-h3.mp3","k2-h4":"audio/k2-h4.mp3","k3-h11":"audio/k3-h11.mp3","k3-h12":"audio/k3-h12.mp3","k3-h13":"audio/k3-h13.mp3","k3-h14":"audio/k3-h14.mp3","k3-h15":"audio/k3-h15.mp3","k3-h2":"audio/k3-h2.mp3","k3-h3":"audio/k3-h3.mp3","k3-h4":"audio/k3-h4.mp3","k4-h11":"audio/k4-h11.mp3","k4-h12":"audio/k4-h12.mp3","k4-h13":"audio/k4-h13.mp3","k4-h14":"audio/k4-h14.mp3","k4-h15":"audio/k4-h15.mp3","k4-h2":"audio/k4-h2.mp3","k4-h3":"audio/k4-h3.mp3","k4-h4":"audio/k4-h4.mp3","k5-h11":"audio/k5-h11.mp3","k5-h12":"audio/k5-h12.mp3","k5-h13":"audio/k5-h13.mp3","k5-h14":"audio/k5-h14.mp3","k5-h15":"audio/k5-h15.mp3","k5-h2":"audio/k5-h2.mp3","k5-h3":"audio/k5-h3.mp3","k5-h4":"audio/k5-h4.mp3","k6-h11":"audio/k6-h11.mp3","k6-h12":"audio/k6-h12.mp3","k6-h13":"audio/k6-h13.mp3","k6-h14":"audio/k6-h14.mp3","k6-h15":"audio/k6-h15.mp3","k6-h2":"audio/k6-h2.mp3","k6-h3":"audio/k6-h3.mp3","k6-h4":"audio/k6-h4.mp3","k7-h11":"audio/k7-h11.mp3","k7-h12":"audio/k7-h12.mp3","k7-h13":"audio/k7-h13.mp3","k7-h14":"audio/k7-h14.mp3","k7-h15":"audio/k7-h15.mp3","k7-h2":"audio/k7-h2.mp3","k7-h3":"audio/k7-h3.mp3","k7-h4":"audio/k7-h4.mp3","k8-h11":"audio/k8-h11.mp3","k8-h12":"audio/k8-h12.mp3","k8-h13":"audio/k8-h13.mp3","k8-h14":"audio/k8-h14.mp3","k8-h15":"audio/k8-h15.mp3","k8-h2":"audio/k8-h2.mp3","k8-h3":"audio/k8-h3.mp3","k8-h4":"audio/k8-h4.mp3","k9-h11":"audio/k9-h11.mp3","k9-h12":"audio/k9-h12.mp3","k9-h13":"audio/k9-h13.mp3","k9-h14":"audio/k9-h14.mp3","k9-h15":"audio/k9-h15.mp3","k9-h2":"audio/k9-h2.mp3","k9-h3":"audio/k9-h3.mp3","k9-h4":"audio/k9-h4.mp3","k10-h11":"audio/k10-h11.mp3","k10-h12":"audio/k10-h12.mp3","k10-h13":"audio/k10-h13.mp3","k10-h14":"audio/k10-h14.mp3","k10-h15":"audio/k10-h15.mp3","k10-h2":"audio/k10-h2.mp3","k10-h3":"audio/k10-h3.mp3","k10-h4":"audio/k10-h4.mp3","k11-h11":"audio/k11-h11.mp3","k11-h12":"audio/k11-h12.mp3","k11-h13":"audio/k11-h13.mp3","k11-h14":"audio/k11-h14.mp3","k11-h15":"audio/k11-h15.mp3","k11-h2":"audio/k11-h2.mp3","k11-h3":"audio/k11-h3.mp3","k11-h4":"audio/k11-h4.mp3","k12-h11":"audio/k12-h11.mp3","k12-h12":"audio/k12-h12.mp3","k12-h13":"audio/k12-h13.mp3","k12-h14":"audio/k12-h14.mp3","k12-h15":"audio/k12-h15.mp3","k12-h2":"audio/k12-h2.mp3","k12-h3":"audio/k12-h3.mp3","k12-h4":"audio/k12-h4.mp3"};
