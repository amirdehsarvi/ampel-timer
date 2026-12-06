// Lese-Detektiv: Geschichten. Each story: n number, l level 1-3, e emoji, t title, g guided (step-by-step help), s text,
// q questions [type, evidence in text, question, right answer, wrong, wrong, steps?] (question texts as [Deutsch, Español, فارسی]), w written question [question, model answer, evidence].
window.STORIES = [];
function S(o) { window.STORIES.push(o); }
S({n:1, l:1, e:'🐉', t:'Der Drache mit Schluckauf', g:1,
s:`Im Dorf Kleinberg wohnt ein kleiner Drache. Er heißt Fridolin und ist grün wie eine Gurke. Fridolin hat ein großes Problem: Er hat Schluckauf.
Jedes Mal, wenn er „Hicks!“ macht, kommt eine Flamme aus seiner Nase. Am Montag verbrennt er so die Wäsche von Frau Huber. Am Dienstag wird der Kuchen vom Bäcker schwarz.
Da hat das Mädchen Mia eine Idee. Sie schleicht sich von hinten an und ruft ganz laut: „Buh!“ Fridolin erschrickt so sehr, dass er hochspringt. Und dann? Kein Hicks mehr!
Seitdem ist Mia Fridolins beste Freundin. Und der Bäcker schenkt ihr jeden Freitag eine Brezel.`,
q:[
 ['steht','Er heißt Fridolin',['Wie heißt der kleine Drache?','¿Cómo se llama el pequeño dragón?','اسم اژدهای کوچک چیست؟'],['Fridolin','Fridolin','فریدولین'],['Kleinberg','Kleinberg','کلاین‌برگ'],['Mia','Mia','میا'],
  [['Schritt 1: Das Fragewort ist „Wie heißt“. Ich suche also einen Namen.','Paso 1: La palabra interrogativa es «cómo se llama». Busco un nombre.','قدم ۱: کلمهٔ پرسشی «اسمش چیست» است. پس دنبال یک اسم می‌گردم.'],['Schritt 2: Das Schlüsselwort ist „Drache“. Ich suche „Drache“ im Text.','Paso 2: La palabra clave es «dragón». Busco «Drache» en el texto.','قدم ۲: کلمهٔ کلیدی «اژدها» است. «Drache» را در متن پیدا می‌کنم.'],['Schritt 3: Im ersten Satz steht „kleiner Drache“. Direkt danach steht: „Er heißt Fridolin.“ (gelb)','Paso 3: En la primera frase pone «pequeño dragón». Justo después: «Se llama Fridolin.» (amarillo)','قدم ۳: در جملهٔ اول نوشته «اژدهای کوچک». درست بعدش: «اسمش فریدولین است.» (زرد)'],['Schritt 4: Kleinberg ist ein Dorf, Mia ist ein Mädchen. Also: Fridolin!','Paso 4: Kleinberg es un pueblo y Mia una niña. Entonces: ¡Fridolin!','قدم ۴: کلاین‌برگ یک روستاست و میا یک دختر. پس: فریدولین!']]],
 ['steht','kommt eine Flamme aus seiner Nase',['Was passiert, wenn Fridolin „Hicks!“ macht?','¿Qué pasa cuando Fridolin hace «¡hip!»?','وقتی فریدولین «هیک!» می‌کند چه اتفاقی می‌افتد؟'],['Eine Flamme kommt aus seiner Nase.','Le sale una llama por la nariz.','از دماغش شعله بیرون می‌آید.'],['Er muss niesen.','Tiene que estornudar.','عطسه می‌کند.'],['Er wird ganz grün.','Se pone todo verde.','کاملاً سبز می‌شود.'],
  [['Schritt 1: Schlüsselwort: „Hicks“. Ich suche „Hicks“ im Text.','Paso 1: Palabra clave: «Hicks». La busco en el texto.','قدم ۱: کلمهٔ کلیدی: «هیک». آن را در متن پیدا می‌کنم.'],['Schritt 2: Ich finde: „Jedes Mal, wenn er „Hicks!“ macht, kommt eine Flamme aus seiner Nase.“','Paso 2: Encuentro: «Cada vez que hace ¡hip!, le sale una llama por la nariz.»','قدم ۲: پیدا می‌کنم: «هر بار که هیک می‌کند، از دماغش شعله بیرون می‌آید.»'],['Schritt 3: Grün ist er immer, nicht nur beim Hicks. Die Antwort: Eine Flamme!','Paso 3: Verde es siempre, no solo con el hipo. La respuesta: ¡una llama!','قدم ۳: او همیشه سبز است، نه فقط موقع سکسکه. جواب: شعله!']]],
 ['such','Am Dienstag wird der Kuchen vom Bäcker schwarz',['Was geht am Dienstag kaputt?','¿Qué se estropea el martes?','سه‌شنبه چه چیزی خراب می‌شود؟'],['der Kuchen vom Bäcker','el pastel del panadero','کیک نانوا'],['die Wäsche von Frau Huber','la ropa de la señora Huber','لباس‌های خانم هوبر'],['die Brezel','el pretzel','نان پرتزل'],
  [['Schritt 1: Schlüsselwort: „Dienstag“. Achtung: Im Text stehen zwei Tage – Montag und Dienstag!','Paso 1: Palabra clave: «martes». Ojo: en el texto hay dos días, lunes y martes.','قدم ۱: کلمهٔ کلیدی: «سه‌شنبه». دقت کن: در متن دو روز هست – دوشنبه و سه‌شنبه!'],['Schritt 2: Die Wäsche brennt am Montag. Das ist die Falle!','Paso 2: La ropa se quema el lunes. ¡Esa es la trampa!','قدم ۲: لباس‌ها دوشنبه می‌سوزند. این تله است!'],['Schritt 3: „Am Dienstag wird der Kuchen vom Bäcker schwarz.“ Also: der Kuchen!','Paso 3: «El martes el pastel del panadero se pone negro.» Entonces: ¡el pastel!','قدم ۳: «سه‌شنبه کیک نانوا سیاه می‌شود.» پس: کیک!']]],
 ['kopf','Fridolin erschrickt so sehr',['Warum hört der Schluckauf auf?','¿Por qué se le quita el hipo?','چرا سکسکه تمام می‌شود؟'],['Weil Fridolin sich ganz doll erschreckt.','Porque Fridolin se asusta muchísimo.','چون فریدولین خیلی می‌ترسد.'],['Weil er Wasser trinkt.','Porque bebe agua.','چون آب می‌نوشد.'],['Weil er eine Brezel isst.','Porque se come un pretzel.','چون نان پرتزل می‌خورد.'],
  [['Schritt 1: „Warum“ – ich suche einen Grund.','Paso 1: «Por qué»: busco una razón.','قدم ۱: «چرا» – دنبال دلیل می‌گردم.'],['Schritt 2: Im Text steht nicht „weil“. Aber da steht: Mia ruft „Buh!“, Fridolin erschrickt – und dann kein Hicks mehr.','Paso 2: El texto no dice «porque». Pero pone: Mia grita «¡Bu!», Fridolin se asusta y ya no hay hipo.','قدم ۲: در متن «چون» نیامده. اما نوشته: میا «پخ!» می‌گوید، فریدولین می‌ترسد – و دیگر هیک نمی‌کند.'],['Schritt 3: Ich verbinde: Der Schreck hat den Schluckauf vertrieben!','Paso 3: Lo uno: ¡el susto le quitó el hipo!','قدم ۳: وصل می‌کنم: ترسیدن سکسکه را برد!']]],
],
w:[['Welche Idee hatte Mia?','¿Qué idea tuvo Mia?','میا چه فکری کرد؟'],['Mia schlich sich von hinten an und rief ganz laut „Buh!“.','Mia se acercó por detrás y gritó muy fuerte «¡Bu!».','میا از پشت آرام نزدیک شد و خیلی بلند گفت «پخ!».'],'Sie schleicht sich von hinten an']});

S({n:2, l:1, e:'🤖', t:'Robo will Pizza', g:1,
s:`Robo ist ein Roboter. Er wohnt bei Familie Klein und hilft im Haushalt. Er saugt Staub, gießt die Blumen und faltet Socken.
Eines Abends riecht es in der Küche nach Pizza. Robo rollt schnell hin. „Ich will auch Pizza!“, piept er. Papa lacht: „Roboter essen doch keine Pizza!“
Robo ist traurig. Seine Lampen leuchten blau und er rollt langsam in die Ecke.
Da hat Lukas eine Idee. Er schneidet aus Pappe eine Pizza aus und malt Tomaten und Käse darauf. Dann klebt er eine Batterie in die Mitte. „Das ist eine Batterie-Pizza, nur für dich!“, sagt er.
Robo piept vor Freude. Seine Lampen leuchten jetzt ganz gelb.`,
q:[
 ['steht','Er saugt Staub',['Was macht Robo im Haushalt?','¿Qué hace Robo en casa?','روبو در کارهای خانه چه می‌کند؟'],['Er saugt Staub und gießt die Blumen.','Pasa la aspiradora y riega las flores.','جارو برقی می‌کشد و به گل‌ها آب می‌دهد.'],['Er kocht Pizza.','Cocina pizza.','پیتزا می‌پزد.'],['Er macht Hausaufgaben.','Hace los deberes.','تکلیف مدرسه انجام می‌دهد.'],
  [['Schritt 1: Schlüsselwort: „Haushalt“. Ich suche das Wort im Text.','Paso 1: Palabra clave: «Haushalt» (tareas de casa). La busco en el texto.','قدم ۱: کلمهٔ کلیدی: «کار خانه». آن را در متن پیدا می‌کنم.'],['Schritt 2: „…hilft im Haushalt.“ Die Antwort steht im Satz danach!','Paso 2: «…ayuda en casa.» ¡La respuesta está en la frase siguiente!','قدم ۲: «…در کارهای خانه کمک می‌کند.» جواب در جملهٔ بعدی است!'],['Schritt 3: „Er saugt Staub, gießt die Blumen und faltet Socken.“','Paso 3: «Pasa la aspiradora, riega las flores y dobla calcetines.»','قدم ۳: «جارو می‌کشد، به گل‌ها آب می‌دهد و جوراب تا می‌کند.»']]],
 ['wort','Seine Lampen leuchten blau',['Robo ist traurig. Woran erkennt man das?','Robo está triste. ¿Cómo se nota?','روبو غمگین است. از کجا معلوم است؟'],['Seine Lampen leuchten blau.','Sus luces brillan en azul.','چراغ‌هایش آبی روشن می‌شوند.'],['Er piept ganz laut.','Pita muy fuerte.','خیلی بلند بوق می‌زند.'],['Er tanzt in der Küche.','Baila en la cocina.','در آشپزخانه می‌رقصد.'],
  [['Schritt 1: Schlüsselwort: „traurig“. Ich suche es im Text.','Paso 1: Palabra clave: «triste». La busco.','قدم ۱: کلمهٔ کلیدی: «غمگین». پیدایش می‌کنم.'],['Schritt 2: „Robo ist traurig.“ Direkt danach steht, was mit ihm passiert.','Paso 2: «Robo está triste.» Justo después dice lo que le pasa.','قدم ۲: «روبو غمگین است.» درست بعدش نوشته چه اتفاقی برایش می‌افتد.'],['Schritt 3: Blaue Lampen und langsam in die Ecke rollen – so sieht ein trauriger Roboter aus!','Paso 3: Luces azules y rodar despacio al rincón: ¡así es un robot triste!','قدم ۳: چراغ آبی و آرام رفتن به گوشه – ربات غمگین این شکلی است!']]],
 ['steht','schneidet aus Pappe eine Pizza aus',['Woraus macht Lukas die Pizza?','¿De qué hace Lukas la pizza?','لوکاس پیتزا را از چه درست می‌کند؟'],['aus Pappe','de cartón','از مقوا'],['aus Teig','de masa','از خمیر'],['aus Papier und Wasser','de papel y agua','از کاغذ و آب'],
  [['Schritt 1: „Woraus“ – ich suche ein Material.','Paso 1: «De qué»: busco un material.','قدم ۱: «از چه» – دنبال یک جنس می‌گردم.'],['Schritt 2: Schlüsselwort: „Lukas“. Ich finde: „Er schneidet aus Pappe eine Pizza aus.“','Paso 2: Palabra clave: «Lukas». Encuentro: «Recorta una pizza de cartón.»','قدم ۲: کلمهٔ کلیدی: «لوکاس». پیدا می‌کنم: «از مقوا یک پیتزا می‌بُرد.»'],['Schritt 3: Also: aus Pappe!','Paso 3: Entonces: ¡de cartón!','قدم ۳: پس: از مقوا!']]],
 ['kopf','Seine Lampen leuchten jetzt ganz gelb',['Welche Farbe haben Robos Lampen, wenn er glücklich ist?','¿De qué color brillan las luces de Robo cuando está feliz?','وقتی روبو خوشحال است، چراغ‌هایش چه رنگی است؟'],['gelb','amarillo','زرد'],['blau','azul','آبی'],['rot','rojo','قرمز'],
  [['Schritt 1: „glücklich“ steht nicht im Text! Ich muss Hinweise suchen.','Paso 1: ¡«feliz» no está en el texto! Busco pistas.','قدم ۱: «خوشحال» در متن نیست! باید سرنخ پیدا کنم.'],['Schritt 2: Hinweis: „Robo piept vor Freude.“ Freude heißt glücklich!','Paso 2: Pista: «Robo pita de alegría.» ¡Alegría significa feliz!','قدم ۲: سرنخ: «روبو از شادی بوق می‌زند.» شادی یعنی خوشحالی!'],['Schritt 3: Gleich danach: „Seine Lampen leuchten jetzt ganz gelb.“ Blau war bei traurig – die Falle!','Paso 3: Justo después: «Sus luces brillan ahora en amarillo.» El azul era de triste: ¡la trampa!','قدم ۳: درست بعدش: «چراغ‌هایش حالا زرد روشن می‌شوند.» آبی برای غم بود – تله!']]],
],
w:[['Was sagt Papa, als Robo Pizza möchte?','¿Qué dice papá cuando Robo quiere pizza?','وقتی روبو پیتزا می‌خواهد بابا چه می‌گوید؟'],['Papa sagt, dass Roboter keine Pizza essen.','Papá dice que los robots no comen pizza.','بابا می‌گوید که ربات‌ها پیتزا نمی‌خورند.'],'Roboter essen doch keine Pizza']});

S({n:3, l:1, e:'⚽', t:'Die Ziege im Tor', g:1,
s:`Der FC Kochel hat ein wichtiges Spiel. Aber der Torwart Tim ist krank. Er liegt mit Fieber im Bett.
„Wer soll jetzt ins Tor?“, fragt der Trainer. Niemand meldet sich.
Da kommt Berta über den Zaun gesprungen. Berta ist die Ziege vom Bauern nebenan. Sie stellt sich mitten ins Tor und meckert laut.
Die Kinder lachen. Aber dann passiert etwas Erstaunliches: Jeder Ball, der aufs Tor fliegt, wird von Berta mit dem Kopf weggestoßen!
Am Ende gewinnt der FC Kochel 3 zu 0. Berta bekommt eine Medaille und einen ganzen Eimer Karotten. Tim ruft vom Bett aus an: „Nächste Woche will ich mein Tor zurück!“`,
q:[
 ['steht','Er liegt mit Fieber im Bett',['Warum kann Tim nicht spielen?','¿Por qué no puede jugar Tim?','چرا تیم نمی‌تواند بازی کند؟'],['Weil er krank ist und Fieber hat.','Porque está enfermo y tiene fiebre.','چون بیمار است و تب دارد.'],['Weil er keine Lust hat.','Porque no tiene ganas.','چون حوصله ندارد.'],['Weil die Ziege im Tor steht.','Porque la cabra está en la portería.','چون بز در دروازه ایستاده.'],
  [['Schritt 1: „Warum“ – ich suche einen Grund.','Paso 1: «Por qué»: busco una razón.','قدم ۱: «چرا» – دنبال دلیل می‌گردم.'],['Schritt 2: Schlüsselwort: „Tim“. Ich finde: „Aber der Torwart Tim ist krank.“','Paso 2: Palabra clave: «Tim». Encuentro: «Pero el portero Tim está enfermo.»','قدم ۲: کلمهٔ کلیدی: «تیم». پیدا می‌کنم: «اما دروازه‌بان، تیم، بیمار است.»'],['Schritt 3: Antwortsatz: Tim kann nicht spielen, weil er krank ist.','Paso 3: Respuesta: Tim no puede jugar porque está enfermo.','قدم ۳: جملهٔ جواب: تیم نمی‌تواند بازی کند، چون بیمار است.']]],
 ['steht','Berta ist die Ziege vom Bauern nebenan',['Wem gehört die Ziege Berta?','¿De quién es la cabra Berta?','بز، برتا، مال کیست؟'],['dem Bauern nebenan','del granjero de al lado','کشاورز همسایه'],['dem Trainer','del entrenador','مربی'],['Tim','de Tim','تیم'],
  [['Schritt 1: „Wem gehört“ – ich suche eine Person.','Paso 1: «De quién es»: busco una persona.','قدم ۱: «مال کیست» – دنبال یک آدم می‌گردم.'],['Schritt 2: Schlüsselwort: „Berta“. Ich finde: „Berta ist die Ziege vom Bauern nebenan.“','Paso 2: Palabra clave: «Berta». Encuentro: «Berta es la cabra del granjero de al lado.»','قدم ۲: کلمهٔ کلیدی: «برتا». پیدا می‌کنم: «برتا بز کشاورز همسایه است.»']]],
 ['wort','Jeder Ball, der aufs Tor fliegt',['Im Text steht „etwas Erstaunliches“. Was bedeutet „erstaunlich“?','El texto dice «algo asombroso». ¿Qué significa «erstaunlich»?','در متن نوشته «چیزی شگفت‌انگیز». «erstaunlich» یعنی چه؟'],['sehr überraschend','muy sorprendente','خیلی غافلگیرکننده'],['sehr langweilig','muy aburrido','خیلی خسته‌کننده'],['sehr laut','muy ruidoso','خیلی بلند'],
  [['Schritt 1: Ich kenne das Wort nicht. Also lese ich, was danach passiert.','Paso 1: No conozco la palabra. Leo lo que pasa después.','قدم ۱: این کلمه را نمی‌دانم. پس می‌خوانم بعدش چه می‌شود.'],['Schritt 2: Danach: Eine Ziege hält jeden Ball! Das erwartet niemand.','Paso 2: Después: ¡una cabra para todos los balones! Nadie se lo espera.','قدم ۲: بعدش: یک بز همهٔ توپ‌ها را می‌گیرد! هیچ‌کس انتظارش را ندارد.'],['Schritt 3: Etwas, das niemand erwartet, ist überraschend. Also: sehr überraschend!','Paso 3: Algo que nadie espera es sorprendente. Entonces: ¡muy sorprendente!','قدم ۳: چیزی که کسی انتظارش را ندارد غافلگیرکننده است. پس: خیلی غافلگیرکننده!']]],
 ['such','Berta bekommt eine Medaille',['Was bekommt Berta nach dem Spiel?','¿Qué recibe Berta después del partido?','برتا بعد از بازی چه می‌گیرد؟'],['eine Medaille und Karotten','una medalla y zanahorias','یک مدال و هویج'],['einen Pokal und Gras','una copa y hierba','یک جام و علف'],['einen neuen Ball','un balón nuevo','یک توپ جدید'],
  [['Schritt 1: Schlüsselwörter: „Berta“ und „nach dem Spiel“. Das ist die letzte Frage – also steht die Antwort am Ende!','Paso 1: Palabras clave: «Berta» y «después del partido». Es la última pregunta: ¡la respuesta está al final!','قدم ۱: کلمه‌های کلیدی: «برتا» و «بعد از بازی». این سؤال آخر است – پس جواب در آخر متن است!'],['Schritt 2: „Berta bekommt eine Medaille und einen ganzen Eimer Karotten.“','Paso 2: «Berta recibe una medalla y un cubo entero de zanahorias.»','قدم ۲: «برتا یک مدال و یک سطل پر هویج می‌گیرد.»']]],
],
w:[['Was ruft Tim am Ende vom Bett aus?','¿Qué dice Tim al final desde la cama?','تیم در آخر از روی تخت چه می‌گوید؟'],['Tim ruft, dass er nächste Woche sein Tor zurück will.','Tim dice que la semana que viene quiere recuperar su portería.','تیم می‌گوید که هفتهٔ بعد دروازه‌اش را پس می‌خواهد.'],'Nächste Woche will ich mein Tor zurück']});

S({n:4, l:1, e:'🧦', t:'Das Sockenmonster',
s:`Bei Familie Yilmaz verschwinden immer wieder Socken. Mal fehlt eine rote, mal eine gestreifte. Mama schimpft: „Wer klaut unsere Socken?“
Emre will das Rätsel lösen. In der Nacht versteckt er sich mit einer Taschenlampe hinter der Waschmaschine.
Um Mitternacht hört er ein leises Schmatzen. Er macht die Lampe an. Vor ihm sitzt ein kleines, flauschiges Monster mit sechs Augen. Es hat eine gestreifte Socke im Mund!
„Bitte nicht schimpfen“, flüstert das Monster. „Ich heiße Flusi. Socken sind mein Lieblingsessen.“
Emre hat Mitleid. Er macht mit Flusi einen Deal: Ab jetzt bekommt Flusi nur noch die Socken mit Löchern.`,
q:[
 ['steht','verschwinden immer wieder Socken',['Was verschwindet bei Familie Yilmaz?','¿Qué desaparece en casa de la familia Yilmaz?','در خانهٔ خانوادهٔ ییلماز چه چیزی گم می‌شود؟'],['Socken','calcetines','جوراب'],['Schuhe','zapatos','کفش'],['Taschenlampen','linternas','چراغ‌قوه'],null],
 ['steht','hinter der Waschmaschine',['Wo versteckt sich Emre in der Nacht?','¿Dónde se esconde Emre por la noche?','امره شب کجا قایم می‌شود؟'],['hinter der Waschmaschine','detrás de la lavadora','پشت ماشین لباس‌شویی'],['unter dem Bett','debajo de la cama','زیر تخت'],['im Kleiderschrank','en el armario','در کمد لباس'],null],
 ['such','mit sechs Augen',['Wie sieht das Monster aus?','¿Cómo es el monstruo?','هیولا چه شکلی است؟'],['klein, flauschig, mit sechs Augen','pequeño, peludito, con seis ojos','کوچک، پشمالو، با شش چشم'],['groß und grün mit Zähnen','grande y verde con dientes','بزرگ و سبز با دندان'],['rot und gestreift','rojo y de rayas','قرمز و راه‌راه'],null],
 ['kopf','Emre hat Mitleid',['Warum schimpft Emre das Monster nicht aus?','¿Por qué Emre no regaña al monstruo?','چرا امره هیولا را دعوا نمی‌کند؟'],['Weil ihm das Monster leidtut.','Porque le da pena el monstruo.','چون دلش برای هیولا می‌سوزد.'],['Weil er Angst vor ihm hat.','Porque le tiene miedo.','چون از او می‌ترسد.'],['Weil er schläft.','Porque está dormido.','چون خواب است.'],null],
],
w:[['Welchen Deal macht Emre mit Flusi?','¿Qué trato hace Emre con Flusi?','امره با فلوسی چه قراری می‌گذارد؟'],['Flusi bekommt ab jetzt nur noch die Socken mit Löchern.','Desde ahora Flusi solo recibe los calcetines con agujeros.','از این به بعد فلوسی فقط جوراب‌های سوراخ را می‌گیرد.'],'Socken mit Löchern']});

S({n:5, l:1, e:'🐧', t:'Pinguin Paul in der Wüste',
s:`Pinguin Paul lebt am Südpol. Dort ist es immer kalt und weiß. Paul findet das langweilig. „Ich will einmal die Wüste sehen!“, sagt er.
Also packt er seinen Koffer und fliegt mit einem Flugzeug nach Afrika. In der Wüste ist es furchtbar heiß. Der Sand brennt unter seinen Füßen.
Paul hüpft von einem Fuß auf den anderen. Ein Kamel lacht: „Du tanzt ja!“
„Ich tanze nicht, mir ist heiß!“, ruft Paul. Das Kamel hat Mitleid und gibt ihm Schatten.
Nach drei Tagen hat Paul genug. Er fliegt zurück an den Südpol und legt sich glücklich in den Schnee. „Kalt ist doch am schönsten“, seufzt er.`,
q:[
 ['steht','Pinguin Paul lebt am Südpol',['Wo lebt Paul?','¿Dónde vive Paul?','پاول کجا زندگی می‌کند؟'],['am Südpol','en el Polo Sur','در قطب جنوب'],['in der Wüste','en el desierto','در بیابان'],['in Afrika','en África','در آفریقا'],null],
 ['steht','fliegt mit einem Flugzeug',['Wie kommt Paul nach Afrika?','¿Cómo llega Paul a África?','پاول چطور به آفریقا می‌رود؟'],['mit dem Flugzeug','en avión','با هواپیما'],['mit dem Schiff','en barco','با کشتی'],['er schwimmt','nadando','شنا می‌کند'],null],
 ['kopf','Der Sand brennt unter seinen Füßen',['Warum hüpft Paul von einem Fuß auf den anderen?','¿Por qué salta Paul de un pie al otro?','چرا پاول از این پا به آن پا می‌پرد؟'],['Weil der Sand so heiß ist.','Porque la arena quema mucho.','چون شن خیلی داغ است.'],['Weil er gerne tanzt.','Porque le gusta bailar.','چون رقص دوست دارد.'],['Weil das Kamel lacht.','Porque el camello se ríe.','چون شتر می‌خندد.'],null],
 ['steht','Nach drei Tagen hat Paul genug',['Wie lange bleibt Paul in der Wüste?','¿Cuánto tiempo se queda Paul en el desierto?','پاول چه مدت در بیابان می‌ماند؟'],['drei Tage','tres días','سه روز'],['drei Wochen','tres semanas','سه هفته'],['einen Tag','un día','یک روز'],null],
],
w:[['Was findet Paul am Ende am schönsten?','¿Qué es lo que más le gusta a Paul al final?','پاول در آخر چه چیزی را از همه قشنگ‌تر می‌داند؟'],['Paul findet, dass Kälte am schönsten ist.','A Paul le parece que el frío es lo más bonito.','پاول فکر می‌کند سرما از همه قشنگ‌تر است.'],'Kalt ist doch am schönsten']});

S({n:6, l:1, e:'👻', t:'Das Gespenst, das sich gruselt',
s:`In der alten Burg wohnt das Gespenst Kuno. Alle denken, Kuno ist gefährlich. Aber Kuno hat ein Geheimnis: Er hat Angst im Dunkeln!
Jede Nacht zittert er unter seinem Bettlaken. Jedes Knarren macht ihm Angst. Einmal erschrickt er sogar vor einer kleinen Maus.
Eines Tages besucht eine Schulklasse die Burg. Ein Mädchen namens Lotta findet Kuno im Keller. Er weint leise.
„Warum weinst du?“, fragt Lotta. Kuno erzählt ihr alles. Lotta lacht nicht. Sie holt ein Nachtlicht in Form eines Mondes aus ihrem Rucksack.
Seitdem schläft Kuno jede Nacht ganz ruhig. Nur manchmal macht er noch „Huuuh!“ – aber nur zum Spaß.`,
q:[
 ['steht','Er hat Angst im Dunkeln',['Was ist Kunos Geheimnis?','¿Cuál es el secreto de Kuno?','راز کونو چیست؟'],['Er hat Angst im Dunkeln.','Tiene miedo a la oscuridad.','از تاریکی می‌ترسد.'],['Er ist gefährlich.','Es peligroso.','خطرناک است.'],['Er wohnt im Keller.','Vive en el sótano.','در زیرزمین زندگی می‌کند.'],null],
 ['steht','vor einer kleinen Maus',['Wovor erschrickt Kuno sogar einmal?','¿De qué se asusta Kuno una vez?','کونو یک بار حتی از چه می‌ترسد؟'],['vor einer kleinen Maus','de un ratoncito','از یک موش کوچک'],['vor einem Mädchen','de una niña','از یک دختر'],['vor dem Mond','de la luna','از ماه'],null],
 ['steht','Lotta findet Kuno im Keller',['Wo findet Lotta das Gespenst?','¿Dónde encuentra Lotta al fantasma?','لوتا روح را کجا پیدا می‌کند؟'],['im Keller','en el sótano','در زیرزمین'],['im Turm','en la torre','در برج'],['im Klassenzimmer','en la clase','در کلاس'],null],
 ['such','ein Nachtlicht in Form eines Mondes',['Womit hilft Lotta dem Gespenst?','¿Con qué ayuda Lotta al fantasma?','لوتا با چه چیزی به روح کمک می‌کند؟'],['mit einem Nachtlicht','con una lamparita de noche','با یک چراغ خواب'],['mit einer Decke','con una manta','با یک پتو'],['mit einer Maus','con un ratón','با یک موش'],null],
],
w:[['Wie fühlt sich Kuno seitdem nachts?','¿Cómo se siente Kuno por las noches desde entonces?','کونو از آن به بعد شب‌ها چه حسی دارد؟'],['Kuno schläft seitdem jede Nacht ganz ruhig.','Desde entonces Kuno duerme tranquilo todas las noches.','کونو از آن به بعد هر شب آرام می‌خوابد.'],'schläft Kuno jede Nacht ganz ruhig']});

S({n:7, l:1, e:'🦷', t:'Der Dino beim Zahnarzt',
s:`Rexi ist ein Tyrannosaurus. Er hat riesige Zähne. Aber heute tut ihm ein Zahn weh. „Aua, aua!“, brüllt er so laut, dass die Bäume wackeln.
Seine Mama sagt: „Du musst zum Zahnarzt.“ Rexi hat Angst. Doch der Schmerz ist zu groß.
Der Zahnarzt ist ein kleiner Vogel namens Pieps. Er fliegt in Rexis Maul und schaut sich um. „Aha!“, ruft Pieps. „Da steckt ein Knochen zwischen deinen Zähnen!“
Mit seinem Schnabel zieht Pieps den Knochen heraus. Sofort ist der Schmerz weg.
Rexi ist so dankbar, dass er Pieps nach Hause trägt. Und von jetzt an putzt er seine Zähne jeden Tag zweimal – mit einer Zahnbürste so groß wie ein Besen.`,
q:[
 ['steht','dass die Bäume wackeln',['Was passiert, als Rexi „Aua!“ brüllt?','¿Qué pasa cuando Rexi grita «¡ay!»?','وقتی رکسی «آخ!» نعره می‌زند چه می‌شود؟'],['Die Bäume wackeln.','Los árboles tiemblan.','درخت‌ها تکان می‌خورند.'],['Die Mama weint.','La mamá llora.','مامان گریه می‌کند.'],['Ein Zahn fällt heraus.','Se le cae un diente.','یک دندان می‌افتد.'],null],
 ['steht','ein kleiner Vogel namens Pieps',['Wer ist der Zahnarzt?','¿Quién es el dentista?','دندان‌پزشک کیست؟'],['ein kleiner Vogel','un pajarito','یک پرندهٔ کوچک'],['Rexis Mama','la mamá de Rexi','مامان رکسی'],['ein großer Dino','un dinosaurio grande','یک دایناسور بزرگ'],null],
 ['such','Da steckt ein Knochen zwischen deinen Zähnen',['Warum tut Rexi der Zahn weh?','¿Por qué le duele el diente a Rexi?','چرا دندان رکسی درد می‌کند؟'],['Ein Knochen steckt zwischen den Zähnen.','Tiene un hueso entre los dientes.','یک استخوان لای دندان‌هایش گیر کرده.'],['Er hat zu viel Süßes gegessen.','Ha comido demasiados dulces.','زیادی شیرینی خورده.'],['Er ist hingefallen.','Se ha caído.','زمین خورده.'],null],
 ['wort','dass er Pieps nach Hause trägt',['Rexi ist „dankbar“. Was bedeutet das?','Rexi está «agradecido». ¿Qué significa?','رکسی «سپاسگزار» است. یعنی چه؟'],['Er freut sich über die Hilfe und will Danke sagen.','Se alegra de la ayuda y quiere dar las gracias.','از کمک خوشحال است و می‌خواهد تشکر کند.'],['Er ist wütend.','Está enfadado.','عصبانی است.'],['Er ist müde.','Está cansado.','خسته است.'],null],
],
w:[['Was macht Rexi von jetzt an jeden Tag?','¿Qué hace Rexi desde ahora todos los días?','رکسی از حالا هر روز چه کار می‌کند؟'],['Rexi putzt jeden Tag zweimal seine Zähne.','Rexi se lava los dientes dos veces al día.','رکسی هر روز دو بار دندان‌هایش را مسواک می‌زند.'],'putzt er seine Zähne jeden Tag zweimal']});

S({n:8, l:1, e:'⛄', t:'Der Schneemann will Sommer',
s:`Im Garten steht ein Schneemann. Er heißt Knopf, weil er drei rote Knöpfe hat. Knopf hört die Kinder oft vom Sommer reden: vom Baden im See, von Eis und von Sonne.
„Ich will auch einmal den Sommer erleben!“, sagt Knopf.
Die Kinder haben eine Idee. Sie stellen Knopf in die große Tiefkühltruhe im Keller. Dort schläft er bis Juli.
Im Sommer holen sie ihn heraus, aber nur für fünf Minuten. Knopf sieht die bunten Blumen, die Schmetterlinge und den blauen See. Er bekommt sogar ein Eis.
Dann tropft seine Nase. „Schnell zurück!“, rufen die Kinder. Knopf lächelt in der Truhe. Er war im Sommer!`,
q:[
 ['steht','weil er drei rote Knöpfe hat',['Warum heißt der Schneemann Knopf?','¿Por qué el muñeco de nieve se llama Botón?','چرا آدم‌برفی اسمش «دکمه» است?'],['Weil er drei rote Knöpfe hat.','Porque tiene tres botones rojos.','چون سه دکمهٔ قرمز دارد.'],['Weil er klein ist.','Porque es pequeño.','چون کوچک است.'],['Weil die Kinder ihn so nennen wollen.','Porque los niños quieren llamarlo así.','چون بچه‌ها دوست دارند این اسم را بگذارند.'],null],
 ['steht','Tiefkühltruhe im Keller',['Wo schläft Knopf bis Juli?','¿Dónde duerme Botón hasta julio?','دکمه تا ماه ژوئیه کجا می‌خوابد؟'],['in der Tiefkühltruhe im Keller','en el congelador del sótano','در فریزر زیرزمین'],['im Garten','en el jardín','در باغ'],['im See','en el lago','در دریاچه'],null],
 ['steht','aber nur für fünf Minuten',['Wie lange darf Knopf im Sommer draußen bleiben?','¿Cuánto tiempo puede quedarse Botón fuera en verano?','دکمه در تابستان چه مدت می‌تواند بیرون بماند؟'],['fünf Minuten','cinco minutos','پنج دقیقه'],['einen Tag','un día','یک روز'],['eine Stunde','una hora','یک ساعت'],null],
 ['kopf','Dann tropft seine Nase',['Warum rufen die Kinder „Schnell zurück!“?','¿Por qué gritan los niños «¡rápido, de vuelta!»?','چرا بچه‌ها می‌گویند «زود برگرد!»؟'],['Weil Knopf anfängt zu schmelzen.','Porque Botón empieza a derretirse.','چون دکمه دارد آب می‌شود.'],['Weil es regnet.','Porque llueve.','چون باران می‌آید.'],['Weil Knopf Schnupfen hat.','Porque Botón tiene catarro.','چون دکمه سرما خورده.'],null],
],
w:[['Was sieht Knopf im Sommer?','¿Qué ve Botón en verano?','دکمه در تابستان چه می‌بیند؟'],['Knopf sieht bunte Blumen, Schmetterlinge und den blauen See.','Botón ve flores de colores, mariposas y el lago azul.','دکمه گل‌های رنگی، پروانه‌ها و دریاچهٔ آبی را می‌بیند.'],'Knopf sieht die bunten Blumen']});

S({n:9, l:1, e:'🏴‍☠️', t:'Der seekranke Pirat',
s:`Kapitän Rotbart ist der gefährlichste Pirat auf allen Meeren. Er hat ein Holzbein, einen Papagei und ein großes Schiff.
Aber niemand weiß: Rotbart wird auf dem Schiff immer seekrank! Sobald die Wellen hoch sind, wird ihm schlecht und sein Gesicht wird grün.
Sein Papagei Coco hat eine Idee. „Kapitän, wir bauen eine Schatzkarte für Schätze an Land!“
Von da an segelt Rotbart nur noch bei ruhigem Wetter. Die meiste Zeit sucht er an Stränden nach Gold.
Einmal findet er eine Truhe. Darin ist kein Gold, sondern ein altes Rezept für Pfannkuchen. Rotbart ist trotzdem glücklich – Pfannkuchen machen nicht seekrank.`,
q:[
 ['such','einen Papagei und ein großes Schiff',['Was hat Kapitän Rotbart?','¿Qué tiene el capitán Barbarroja?','کاپیتان ریش‌قرمز چه چیزهایی دارد؟'],['ein Holzbein, einen Papagei und ein Schiff','una pata de palo, un loro y un barco','یک پای چوبی، یک طوطی و یک کشتی'],['eine Katze und ein Boot','un gato y una barca','یک گربه و یک قایق'],['eine Krone und ein Schwert','una corona y una espada','یک تاج و یک شمشیر'],null],
 ['wort','wird ihm schlecht und sein Gesicht wird grün',['Was bedeutet „seekrank“?','¿Qué significa «mareado en el mar»?','«دریازدگی» یعنی چه؟'],['Einem wird auf dem Schiff schlecht.','Uno se marea en el barco.','آدم روی کشتی حالش بد می‌شود.'],['Man ist im Meer krank geworden.','Uno se ha puesto enfermo nadando.','آدم در دریا شنا کرده و بیمار شده.'],['Man hat Angst vor Fischen.','Uno tiene miedo a los peces.','آدم از ماهی می‌ترسد.'],null],
 ['steht','Sein Papagei Coco hat eine Idee',['Wer hat eine Idee?','¿Quién tiene una idea?','چه کسی فکری به ذهنش می‌رسد؟'],['der Papagei Coco','el loro Coco','طوطی، کوکو'],['Rotbart','Barbarroja','ریش‌قرمز'],['ein anderer Pirat','otro pirata','یک دزد دریایی دیگر'],null],
 ['steht','ein altes Rezept für Pfannkuchen',['Was ist in der Truhe?','¿Qué hay en el cofre?','در صندوق چه چیزی هست؟'],['ein Rezept für Pfannkuchen','una receta de tortitas','دستور پخت پنکیک'],['Gold','oro','طلا'],['eine Schatzkarte','un mapa del tesoro','نقشهٔ گنج'],null],
],
w:[['Warum ist Rotbart trotzdem glücklich?','¿Por qué está contento Barbarroja de todas formas?','چرا ریش‌قرمز با این حال خوشحال است؟'],['Rotbart ist glücklich, weil Pfannkuchen nicht seekrank machen.','Barbarroja está contento porque las tortitas no marean.','ریش‌قرمز خوشحال است، چون پنکیک آدم را دریازده نمی‌کند.'],'Pfannkuchen machen nicht seekrank']});

S({n:10, l:1, e:'🐌', t:'Die schnellste Schnecke',
s:`Sina ist eine Schnecke. Sie träumt davon, beim großen Tierrennen mitzumachen. Alle lachen sie aus: „Eine Schnecke ist doch viel zu langsam!“
Sina übt jeden Tag. Aber sie wird nicht schneller.
Am Tag des Rennens regnet es in Strömen. Der Hase rutscht im Matsch aus. Die Maus hat Angst vor den Pfützen. Der Igel rollt sich zusammen und bleibt liegen.
Nur Sina kriecht weiter. Regen macht ihr nichts aus, sie liebt Regen sogar! Langsam, aber immer weiter.
Nach zwei Stunden kommt sie als Einzige ins Ziel. Sie bekommt einen goldenen Pokal. Jetzt lacht niemand mehr.`,
q:[
 ['steht','beim großen Tierrennen mitzumachen',['Wovon träumt Sina?','¿Con qué sueña Sina?','سینا آرزوی چه چیزی را دارد؟'],['beim Tierrennen mitzumachen','participar en la carrera de animales','در مسابقهٔ حیوانات شرکت کند'],['ein Hase zu sein','ser una liebre','خرگوش باشد'],['im Regen zu tanzen','bailar bajo la lluvia','زیر باران برقصد'],null],
 ['such','Der Hase rutscht im Matsch aus',['Was passiert mit dem Hasen?','¿Qué le pasa a la liebre?','برای خرگوش چه اتفاقی می‌افتد؟'],['Er rutscht im Matsch aus.','Se resbala en el barro.','در گِل لیز می‌خورد.'],['Er gewinnt das Rennen.','Gana la carrera.','مسابقه را می‌برد.'],['Er rollt sich zusammen.','Se hace una bola.','خودش را گلوله می‌کند.'],null],
 ['kopf','sie liebt Regen sogar',['Warum stört der Regen Sina nicht?','¿Por qué a Sina no le molesta la lluvia?','چرا باران سینا را اذیت نمی‌کند؟'],['Weil Schnecken Regen mögen.','Porque a los caracoles les gusta la lluvia.','چون حلزون‌ها باران را دوست دارند.'],['Weil sie einen Schirm hat.','Porque tiene un paraguas.','چون چتر دارد.'],['Weil sie schläft.','Porque duerme.','چون خواب است.'],null],
 ['steht','Nach zwei Stunden',['Wie lange braucht Sina bis ins Ziel?','¿Cuánto tarda Sina en llegar a la meta?','سینا چقدر طول می‌کشد تا به خط پایان برسد؟'],['zwei Stunden','dos horas','دو ساعت'],['zwei Minuten','dos minutos','دو دقیقه'],['zwei Tage','dos días','دو روز'],null],
],
w:[['Warum lacht am Ende niemand mehr?','¿Por qué al final ya no se ríe nadie?','چرا در آخر دیگر کسی نمی‌خندد؟'],['Niemand lacht mehr, weil Sina das Rennen gewonnen hat.','Nadie se ríe ya porque Sina ha ganado la carrera.','دیگر کسی نمی‌خندد، چون سینا مسابقه را برده است.'],'kommt sie als Einzige ins Ziel']});

S({n:11, l:1, e:'🫏', t:'Die Bremer Stadtmusikanten', g:1,
s:`Ein alter Esel kann nicht mehr schwer tragen. Sein Bauer will ihn nicht mehr haben. Da beschließt der Esel: „Ich gehe nach Bremen und werde Stadtmusikant!“
Unterwegs trifft er einen müden Hund, eine traurige Katze und einen Hahn, der laut kräht. Allen geht es wie ihm. Also wandern sie gemeinsam los.
Am Abend sehen sie im Wald ein Haus mit Licht. Drinnen sitzen Räuber an einem Tisch voller Essen. Die Tiere haben großen Hunger. Sie stellen sich aufeinander: unten der Esel, dann der Hund, dann die Katze und ganz oben der Hahn. Dann machen sie alle gleichzeitig Musik: Iah! Wau! Miau! Kikeriki!
Die Räuber denken, ein Gespenst kommt. Sie rennen schreiend davon.
Die vier Freunde essen sich satt. Das Haus gefällt ihnen so gut, dass sie für immer dort bleiben.`,
q:[
 ['kopf','Sein Bauer will ihn nicht mehr haben',['Warum geht der Esel weg?','¿Por qué se va el burro?','چرا الاغ می‌رود؟'],['Sein Bauer will ihn nicht mehr, weil er alt ist.','Su granjero ya no lo quiere porque es viejo.','کشاورز دیگر او را نمی‌خواهد، چون پیر است.'],['Er hat sich verlaufen.','Se ha perdido.','گم شده است.'],['Er sucht die Räuber.','Busca a los ladrones.','دنبال دزدها می‌گردد.'],
  [['Schritt 1: „Warum“ – ich suche einen Grund.','Paso 1: «Por qué»: busco una razón.','قدم ۱: «چرا» – دنبال دلیل می‌گردم.'],['Schritt 2: Erste Frage – also schaue ich am Anfang. Da steht: Er kann nicht mehr schwer tragen. Sein Bauer will ihn nicht mehr haben.','Paso 2: Primera pregunta, así que miro al principio. Pone: ya no puede cargar peso. Su granjero ya no lo quiere.','قدم ۲: سؤال اول است – پس اول متن را نگاه می‌کنم. نوشته: دیگر نمی‌تواند بار سنگین ببرد. کشاورز دیگر او را نمی‌خواهد.'],['Schritt 3: Ich verbinde beides: Er ist alt, darum will ihn der Bauer nicht mehr.','Paso 3: Uno las dos cosas: es viejo, por eso el granjero ya no lo quiere.','قدم ۳: هر دو را وصل می‌کنم: پیر است، برای همین کشاورز دیگر او را نمی‌خواهد.']]],
 ['such','Unterwegs trifft er einen müden Hund',['Wen trifft der Esel unterwegs?','¿A quién se encuentra el burro por el camino?','الاغ در راه به چه کسانی برمی‌خورد؟'],['einen Hund, eine Katze und einen Hahn','un perro, un gato y un gallo','یک سگ، یک گربه و یک خروس'],['einen Bauern und einen Räuber','un granjero y un ladrón','یک کشاورز و یک دزد'],['eine Kuh und ein Schwein','una vaca y un cerdo','یک گاو و یک خوک'],
  [['Schritt 1: „Wen“ – ich suche Personen oder Tiere. Schlüsselwort: „unterwegs“.','Paso 1: «A quién»: busco personas o animales. Palabra clave: «por el camino».','قدم ۱: «چه کسی» – دنبال آدم یا حیوان می‌گردم. کلمهٔ کلیدی: «در راه».'],['Schritt 2: „Unterwegs trifft er einen müden Hund, eine traurige Katze und einen Hahn.“ Drei Tiere – alle drei gehören in die Antwort!','Paso 2: «Por el camino se encuentra un perro cansado, un gato triste y un gallo.» Tres animales: ¡los tres van en la respuesta!','قدم ۲: «در راه به یک سگ خسته، یک گربهٔ غمگین و یک خروس برمی‌خورد.» سه حیوان – هر سه در جواب هستند!']]],
 ['steht','ganz oben der Hahn',['Wer steht ganz oben?','¿Quién está arriba del todo?','چه کسی بالاتر از همه می‌ایستد؟'],['der Hahn','el gallo','خروس'],['der Esel','el burro','الاغ'],['die Katze','el gato','گربه'],
  [['Schritt 1: Schlüsselwort: „ganz oben“. Ich suche genau diese Wörter.','Paso 1: Palabra clave: «arriba del todo». Busco esas palabras.','قدم ۱: کلمهٔ کلیدی: «بالاتر از همه». همین کلمه‌ها را پیدا می‌کنم.'],['Schritt 2: „unten der Esel“ – Achtung, das ist unten! Ich lese weiter bis „ganz oben der Hahn“.','Paso 2: «abajo el burro»: ¡ojo, eso es abajo! Sigo leyendo hasta «arriba del todo el gallo».','قدم ۲: «پایین الاغ» – دقت کن، این پایین است! ادامه می‌دهم تا «بالاتر از همه خروس».']]],
 ['kopf','Die Räuber denken, ein Gespenst kommt',['Warum rennen die Räuber weg?','¿Por qué huyen los ladrones?','چرا دزدها فرار می‌کنند؟'],['Sie denken, ein Gespenst kommt.','Creen que viene un fantasma.','فکر می‌کنند روح آمده.'],['Die Polizei kommt.','Viene la policía.','پلیس می‌آید.'],['Das Essen ist schlecht.','La comida está mala.','غذا خراب است.'],
  [['Schritt 1: „Warum“ – ein Grund. Schlüsselwort: „Räuber“ + „rennen davon“.','Paso 1: «Por qué»: una razón. Palabras clave: «ladrones» + «huyen».','قدم ۱: «چرا» – دلیل. کلمهٔ کلیدی: «دزدها» + «فرار می‌کنند».'],['Schritt 2: Direkt davor steht: „Die Räuber denken, ein Gespenst kommt.“ Das ist der Grund!','Paso 2: Justo antes pone: «Los ladrones creen que viene un fantasma.» ¡Esa es la razón!','قدم ۲: درست قبلش نوشته: «دزدها فکر می‌کنند روح می‌آید.» این دلیل است!']]],
],
w:[['Was machen die vier Freunde am Ende?','¿Qué hacen los cuatro amigos al final?','چهار دوست در آخر چه می‌کنند؟'],['Die vier Freunde essen sich satt und bleiben für immer in dem Haus.','Los cuatro amigos comen hasta hartarse y se quedan para siempre en la casa.','چهار دوست سیر می‌خورند و برای همیشه در آن خانه می‌مانند.'],'für immer dort bleiben']});

S({n:12, l:1, e:'🦸‍♀️', t:'Oma ist eine Superheldin',
s:`Lina besucht ihre Oma jeden Mittwoch. Oma strickt, backt Kuchen und hört Radio. Ganz normal, denkt Lina.
Doch an diesem Mittwoch klingelt Omas Telefon. Oma flüstert: „Ich komme sofort!“ Dann zieht sie einen roten Umhang aus dem Schrank.
„Oma, was machst du?“, fragt Lina erstaunt. Oma zwinkert: „Ich bin Super-Oma. Eine Katze sitzt auf dem Kirchturm fest!“
Mit einem Sprung fliegt Oma aus dem Fenster. Lina rennt hinterher. Oben auf dem Kirchturm holt Oma vorsichtig die Katze herunter. Alle Leute klatschen.
Zurück in der Küche nimmt Oma den Umhang ab und schneidet den Kuchen an. „Aber pssst!“, sagt sie. „Das ist unser Geheimnis.“`,
q:[
 ['steht','jeden Mittwoch',['Wann besucht Lina ihre Oma?','¿Cuándo visita Lina a su abuela?','لینا کی به دیدن مادربزرگش می‌رود؟'],['jeden Mittwoch','todos los miércoles','هر چهارشنبه'],['jeden Sonntag','todos los domingos','هر یکشنبه'],['jeden Morgen','todas las mañanas','هر صبح'],null],
 ['steht','einen roten Umhang',['Was holt Oma aus dem Schrank?','¿Qué saca la abuela del armario?','مادربزرگ از کمد چه درمی‌آورد؟'],['einen roten Umhang','una capa roja','یک شنل قرمز'],['einen Kuchen','un pastel','یک کیک'],['ein Radio','una radio','یک رادیو'],null],
 ['steht','Eine Katze sitzt auf dem Kirchturm fest',['Warum muss Super-Oma los?','¿Por qué tiene que salir Superabuela?','چرا سوپرمادربزرگ باید برود؟'],['Eine Katze sitzt auf dem Kirchturm fest.','Un gato está atrapado en la torre de la iglesia.','یک گربه بالای برج کلیسا گیر کرده.'],['Der Kuchen brennt.','El pastel se quema.','کیک می‌سوزد.'],['Lina hat sich verlaufen.','Lina se ha perdido.','لینا گم شده.'],null],
 ['wort','Das ist unser Geheimnis',['Oma sagt „Pssst!“. Was will sie?','La abuela dice «¡chsss!». ¿Qué quiere?','مادربزرگ می‌گوید «هیس!». چه می‌خواهد؟'],['Lina soll es niemandem erzählen.','Que Lina no se lo cuente a nadie.','لینا به کسی نگوید.'],['Lina soll leise essen.','Que Lina coma en silencio.','لینا آرام غذا بخورد.'],['Lina soll schlafen.','Que Lina duerma.','لینا بخوابد.'],null],
],
w:[['Was macht Oma auf dem Kirchturm?','¿Qué hace la abuela en la torre de la iglesia?','مادربزرگ بالای برج کلیسا چه می‌کند؟'],['Oma holt die Katze vorsichtig vom Kirchturm herunter.','La abuela baja con cuidado al gato de la torre.','مادربزرگ با احتیاط گربه را از برج پایین می‌آورد.'],'holt Oma vorsichtig die Katze herunter']});

S({n:13, l:1, e:'🦁', t:'Der Löwe und die Maus',
s:`Ein großer Löwe schläft unter einem Baum. Eine kleine Maus läuft aus Versehen über seine Nase. Der Löwe wacht auf und packt die Maus mit seiner Pfote.
„Bitte friss mich nicht!“, piepst die Maus. „Vielleicht kann ich dir eines Tages auch helfen.“
Der Löwe lacht laut. „Du? So eine kleine Maus will einem König helfen?“ Aber er lässt sie laufen.
Ein paar Tage später gehen Jäger durch den Wald. Sie fangen den Löwen mit einem dicken Netz. Der Löwe brüllt, aber er kommt nicht frei.
Die Maus hört das Brüllen. Sie rennt herbei und nagt mit ihren spitzen Zähnen ein Loch in das Netz. Der Löwe ist frei!
Seitdem weiß der Löwe: Auch die Kleinen können Großes schaffen.`,
q:[
 ['steht','läuft aus Versehen über seine Nase',['Wie weckt die Maus den Löwen?','¿Cómo despierta el ratón al león?','موش چطور شیر را بیدار می‌کند؟'],['Sie läuft über seine Nase.','Pasa corriendo por su nariz.','از روی دماغش رد می‌شود.'],['Sie piepst ganz laut.','Chilla muy fuerte.','خیلی بلند جیغ می‌کشد.'],['Sie beißt ihn.','Le muerde.','گازش می‌گیرد.'],null],
 ['kopf','Der Löwe lacht laut',['Warum lacht der Löwe?','¿Por qué se ríe el león?','چرا شیر می‌خندد؟'],['Er glaubt nicht, dass eine kleine Maus ihm helfen kann.','No cree que un ratoncito pueda ayudarle.','باور نمی‌کند که یک موش کوچک بتواند به او کمک کند.'],['Die Maus erzählt einen Witz.','El ratón cuenta un chiste.','موش جوک تعریف می‌کند.'],['Die Maus kitzelt ihn.','El ratón le hace cosquillas.','موش قلقلکش می‌دهد.'],null],
 ['steht','mit einem dicken Netz',['Womit fangen die Jäger den Löwen?','¿Con qué atrapan los cazadores al león?','شکارچی‌ها شیر را با چه می‌گیرند؟'],['mit einem Netz','con una red','با یک تور'],['mit einem Käfig','con una jaula','با یک قفس'],['mit einem Seil','con una cuerda','با یک طناب'],null],
 ['such','nagt mit ihren spitzen Zähnen ein Loch in das Netz',['Wie hilft die Maus dem Löwen?','¿Cómo ayuda el ratón al león?','موش چطور به شیر کمک می‌کند؟'],['Sie nagt ein Loch in das Netz.','Roe un agujero en la red.','تور را می‌جود و سوراخ می‌کند.'],['Sie holt andere Löwen.','Llama a otros leones.','شیرهای دیگر را خبر می‌کند.'],['Sie beißt die Jäger.','Muerde a los cazadores.','شکارچی‌ها را گاز می‌گیرد.'],null],
],
w:[['Was hat der Löwe am Ende gelernt?','¿Qué ha aprendido el león al final?','شیر در آخر چه یاد گرفته؟'],['Der Löwe hat gelernt, dass auch die Kleinen Großes schaffen können.','El león ha aprendido que también los pequeños pueden hacer cosas grandes.','شیر یاد گرفته که کوچک‌ها هم می‌توانند کارهای بزرگ بکنند.'],'Auch die Kleinen können Großes schaffen']});

S({n:14, l:1, e:'🧊', t:'Der Kühlschrank, der sprechen kann',
s:`Familie Berger hat einen neuen Kühlschrank. Er ist silbern und sehr modern. Aber er hat eine Überraschung: Er kann sprechen!
Als Papa nachts heimlich ein Stück Schokolade holen will, sagt der Kühlschrank laut: „Halt! Es ist zwei Uhr nachts!“ Papa erschrickt so sehr, dass er die Milch fallen lässt.
Am nächsten Morgen will Jonas Gurken aus dem Kühlschrank nehmen. „Sehr gut, Jonas“, lobt der Kühlschrank. „Gemüse macht stark!“
Mama findet den Kühlschrank toll. Papa findet ihn schrecklich.
Am Wochenende ist der Kühlschrank plötzlich still. Jonas sieht nach: Papa hat einen Zettel auf den Lautsprecher geklebt. Darauf steht: „Pause!“`,
q:[
 ['such','Er ist silbern und sehr modern',['Wie sieht der neue Kühlschrank aus?','¿Cómo es la nevera nueva?','یخچال جدید چه شکلی است؟'],['silbern und modern','plateada y moderna','نقره‌ای و مدرن'],['weiß und alt','blanca y vieja','سفید و قدیمی'],['rot und klein','roja y pequeña','قرمز و کوچک'],null],
 ['such','Papa erschrickt so sehr, dass er die Milch fallen lässt',['Was passiert, als Papa nachts Schokolade holen will?','¿Qué pasa cuando papá quiere coger chocolate por la noche?','وقتی بابا شب می‌خواهد شکلات بردارد چه می‌شود؟'],['Der Kühlschrank ruft „Halt!“ und Papa lässt die Milch fallen.','La nevera grita «¡alto!» y papá tira la leche.','یخچال می‌گوید «ایست!» و شیر از دست بابا می‌افتد.'],['Die Schokolade ist alle.','Ya no queda chocolate.','شکلات تمام شده.'],['Mama wacht auf.','Mamá se despierta.','مامان بیدار می‌شود.'],null],
 ['steht','Gemüse macht stark',['Warum lobt der Kühlschrank Jonas?','¿Por qué felicita la nevera a Jonas?','چرا یخچال یوناس را تحسین می‌کند؟'],['Weil Jonas Gurken nimmt.','Porque Jonas coge pepinos.','چون یوناس خیار برمی‌دارد.'],['Weil Jonas leise ist.','Porque Jonas está callado.','چون یوناس ساکت است.'],['Weil Jonas aufräumt.','Porque Jonas recoge.','چون یوناس مرتب می‌کند.'],null],
 ['kopf','Papa hat einen Zettel auf den Lautsprecher geklebt',['Warum ist der Kühlschrank am Wochenende still?','¿Por qué está callada la nevera el fin de semana?','چرا یخچال آخر هفته ساکت است؟'],['Papa hat den Lautsprecher zugeklebt.','Papá ha tapado el altavoz.','بابا روی بلندگو را چسب زده.'],['Der Kühlschrank ist kaputt.','La nevera está rota.','یخچال خراب است.'],['Der Kühlschrank schläft.','La nevera duerme.','یخچال خواب است.'],null],
],
w:[['Wie finden Mama und Papa den Kühlschrank?','¿Qué les parece la nevera a mamá y a papá?','نظر مامان و بابا دربارهٔ یخچال چیست؟'],['Mama findet den Kühlschrank toll, aber Papa findet ihn schrecklich.','A mamá la nevera le parece genial, pero a papá horrible.','مامان یخچال را عالی می‌داند، اما بابا آن را وحشتناک می‌داند.'],['Mama findet den Kühlschrank toll','Papa findet ihn schrecklich']]});

S({n:15, l:1, e:'🍲', t:'Nasreddin und der Kochtopf',
s:`Nasreddin wollte Reis kochen. Aber er hatte keinen großen Topf. Also lieh er sich einen Topf von seinem Nachbarn.
Am nächsten Tag brachte er den Topf zurück. Darin lag ein kleiner Topf. „Was ist das?“, fragte der Nachbar. „Dein Topf hat ein Kind bekommen!“, sagte Nasreddin. Der Nachbar freute sich und behielt beide Töpfe.
Eine Woche später lieh sich Nasreddin wieder den großen Topf. Aber diesmal brachte er ihn nicht zurück.
Nach vielen Tagen klopfte der Nachbar an die Tür. „Wo ist mein Topf?“ Nasreddin machte ein trauriges Gesicht. „Es tut mir leid. Dein Topf ist gestorben.“
„Aber ein Topf kann doch nicht sterben!“, rief der Nachbar. Nasreddin lächelte: „Du hast geglaubt, dass er ein Kind bekommen kann. Warum soll er dann nicht sterben können?“`,
q:[
 ['steht','er hatte keinen großen Topf',['Warum leiht sich Nasreddin einen Topf?','¿Por qué pide Nasreddin una olla prestada?','چرا ملانصرالدین دیگ قرض می‌گیرد؟'],['Weil er keinen großen Topf hat.','Porque no tiene una olla grande.','چون دیگ بزرگ ندارد.'],['Weil sein Topf kaputt ist.','Porque su olla está rota.','چون دیگش شکسته.'],['Weil er dem Nachbarn helfen will.','Porque quiere ayudar al vecino.','چون می‌خواهد به همسایه کمک کند.'],null],
 ['steht','Darin lag ein kleiner Topf',['Was liegt im Topf, als Nasreddin ihn zurückbringt?','¿Qué hay dentro de la olla cuando Nasreddin la devuelve?','وقتی ملانصرالدین دیگ را پس می‌آورد، داخلش چیست؟'],['ein kleiner Topf','una olla pequeña','یک دیگ کوچک'],['Reis','arroz','برنج'],['ein Geschenk','un regalo','یک هدیه'],null],
 ['kopf','Der Nachbar freute sich und behielt beide Töpfe',['Warum glaubt der Nachbar die Geschichte vom Topf-Kind?','¿Por qué el vecino se cree lo de la olla bebé?','چرا همسایه داستان بچهٔ دیگ را باور می‌کند؟'],['Weil er dadurch einen Topf geschenkt bekommt.','Porque así le regalan una olla.','چون این‌طوری یک دیگ مجانی گیرش می‌آید.'],['Weil Töpfe wirklich Kinder bekommen.','Porque las ollas tienen hijos de verdad.','چون دیگ‌ها واقعاً بچه‌دار می‌شوند.'],['Weil er Angst hat.','Porque tiene miedo.','چون می‌ترسد.'],null],
 ['steht','Dein Topf ist gestorben',['Was sagt Nasreddin beim zweiten Mal?','¿Qué dice Nasreddin la segunda vez?','ملانصرالدین بار دوم چه می‌گوید؟'],['Der Topf ist gestorben.','Que la olla se ha muerto.','دیگ مرده است.'],['Der Topf ist verloren.','Que la olla se ha perdido.','دیگ گم شده.'],['Der Topf hat wieder ein Kind.','Que la olla ha tenido otro hijo.','دیگ دوباره بچه آورده.'],null],
],
w:[['Wie erklärt Nasreddin, dass der Topf sterben kann?','¿Cómo explica Nasreddin que la olla puede morir?','ملانصرالدین چطور توضیح می‌دهد که دیگ می‌تواند بمیرد؟'],['Er sagt: Wenn ein Topf ein Kind bekommen kann, dann kann er auch sterben.','Dice: si una olla puede tener un hijo, también puede morir.','می‌گوید: اگر دیگ می‌تواند بچه بیاورد، پس می‌تواند بمیرد هم.'],'Warum soll er dann nicht sterben können']});

S({n:16, l:1, e:'👽', t:'Besuch vom Mars',
s:`Eines Nachts landet ein Ufo auf der Wiese hinter der Schule. Heraus steigt ein kleines Wesen mit drei Beinen und einer Antenne auf dem Kopf. Es heißt Zorg.
Am Morgen sitzt Zorg in der dritten Klasse. Die Lehrerin denkt, er ist ein neues Kind im Kostüm.
In Mathe ist Zorg super. Er rechnet mit allen drei Händen gleichzeitig. Aber im Sportunterricht ist er schrecklich. Beim Laufen stolpert er dauernd über sein drittes Bein.
In der Pause probiert Zorg zum ersten Mal einen Apfel. „Mmmh!“, ruft er. „Auf dem Mars gibt es nur graue Steinsuppe!“
Am Abend fliegt Zorg nach Hause. In seinem Ufo hat er zwanzig Äpfel dabei.`,
q:[
 ['steht','hinter der Schule',['Wo landet das Ufo?','¿Dónde aterriza el ovni?','بشقاب‌پرنده کجا فرود می‌آید؟'],['auf der Wiese hinter der Schule','en el prado detrás del colegio','در چمنزار پشت مدرسه'],['auf dem Dach','en el tejado','روی پشت‌بام'],['im Schulhof','en el patio','در حیاط مدرسه'],null],
 ['kopf','ein neues Kind im Kostüm',['Warum wundert sich die Lehrerin nicht über Zorg?','¿Por qué la profesora no se sorprende de Zorg?','چرا معلم از زورگ تعجب نمی‌کند؟'],['Sie denkt, er ist ein Kind im Kostüm.','Cree que es un niño disfrazado.','فکر می‌کند او یک بچه با لباس مبدل است.'],['Sie kennt ihn schon.','Ya lo conoce.','از قبل او را می‌شناسد.'],['Sie schläft.','Está dormida.','خواب است.'],null],
 ['such','stolpert er dauernd über sein drittes Bein',['Warum ist Zorg im Sport schlecht?','¿Por qué Zorg es malo en deporte?','چرا زورگ در ورزش بد است؟'],['Er stolpert über sein drittes Bein.','Tropieza con su tercera pierna.','روی پای سومش سکندری می‌خورد.'],['Er ist zu müde.','Está muy cansado.','خیلی خسته است.'],['Er hat keine Turnschuhe.','No tiene zapatillas.','کفش ورزشی ندارد.'],null],
 ['steht','graue Steinsuppe',['Was gibt es auf dem Mars zu essen?','¿Qué se come en Marte?','در مریخ چه غذایی هست؟'],['graue Steinsuppe','sopa gris de piedras','سوپ سنگی خاکستری'],['Äpfel','manzanas','سیب'],['Pizza','pizza','پیتزا'],null],
],
w:[['Was nimmt Zorg mit nach Hause?','¿Qué se lleva Zorg a casa?','زورگ با خودش چه چیزی به خانه می‌برد؟'],['Zorg nimmt zwanzig Äpfel mit nach Hause.','Zorg se lleva veinte manzanas a casa.','زورگ بیست سیب با خودش به خانه می‌برد.'],'zwanzig Äpfel']});

S({n:17, l:1, e:'🦊', t:'Der Rabe und der Fuchs',
s:`Ein Rabe hat ein großes Stück Käse gefunden. Stolz sitzt er damit auf einem hohen Ast.
Unten geht ein Fuchs vorbei. Er riecht den Käse und bekommt großen Hunger. Aber er kann nicht auf den Baum klettern. Also denkt er sich eine List aus.
„Guten Tag, schöner Rabe!“, ruft der Fuchs. „Deine Federn glänzen wie Gold! Bestimmt hast du auch die schönste Stimme im ganzen Wald. Sing mir doch etwas vor!“
Der Rabe fühlt sich geschmeichelt. Er öffnet seinen Schnabel und krächzt laut: „Kraaa!“ Dabei fällt der Käse herunter.
Der Fuchs schnappt ihn und lacht: „Danke für den Käse! Und merk dir: Glaube nicht jedem, der dich lobt.“`,
q:[
 ['steht','auf einem hohen Ast',['Wo sitzt der Rabe mit dem Käse?','¿Dónde está el cuervo con el queso?','کلاغ با پنیر کجا نشسته؟'],['auf einem hohen Ast','en una rama alta','روی یک شاخهٔ بلند'],['auf dem Boden','en el suelo','روی زمین'],['auf einem Dach','en un tejado','روی یک پشت‌بام'],null],
 ['steht','Aber er kann nicht auf den Baum klettern',['Warum holt sich der Fuchs den Käse nicht einfach?','¿Por qué el zorro no coge el queso sin más?','چرا روباه پنیر را خودش برنمی‌دارد؟'],['Er kann nicht auf den Baum klettern.','No puede trepar al árbol.','نمی‌تواند از درخت بالا برود.'],['Er mag keinen Käse.','No le gusta el queso.','پنیر دوست ندارد.'],['Er hat keinen Hunger.','No tiene hambre.','گرسنه نیست.'],null],
 ['wort','Er öffnet seinen Schnabel',['Der Rabe fühlt sich „geschmeichelt“. Was bedeutet das?','El cuervo se siente «halagado». ¿Qué significa?','کلاغ احساس می‌کند «از او تعریف شده». یعنی چه؟'],['Er freut sich über das schöne Lob.','Se alegra por los elogios.','از تعریف و تمجید خوشحال است.'],['Er ist beleidigt.','Está ofendido.','دلخور است.'],['Er hat Angst.','Tiene miedo.','می‌ترسد.'],null],
 ['such','Dabei fällt der Käse herunter',['Wie bekommt der Fuchs den Käse?','¿Cómo consigue el zorro el queso?','روباه چطور پنیر را به دست می‌آورد؟'],['Der Rabe singt und der Käse fällt herunter.','El cuervo canta y se le cae el queso.','کلاغ آواز می‌خواند و پنیر می‌افتد.'],['Er klettert hoch.','Trepa.','بالا می‌رود.'],['Der Rabe schenkt ihn ihm.','El cuervo se lo regala.','کلاغ آن را به او هدیه می‌دهد.'],null],
],
w:[['Was soll der Rabe sich merken?','¿Qué debe recordar el cuervo?','کلاغ باید چه چیزی را یادش بماند؟'],['Der Rabe soll nicht jedem glauben, der ihn lobt.','El cuervo no debe creer a todo el que le elogia.','کلاغ نباید حرف هر کسی را که از او تعریف می‌کند باور کند.'],'Glaube nicht jedem, der dich lobt']});

S({n:18, l:1, e:'⚽', t:'Der Ball, der weglief',
s:`Im Sportladen liegt ein neuer Fußball. Er heißt Bolli. Bolli hat keine Lust, immer nur getreten zu werden. „Ich will die Welt sehen!“, denkt er.
Eines Morgens rollt er einfach aus der offenen Tür. Er hüpft die Straße hinunter, an der Bäckerei vorbei, bis zum Fluss.
Dort springt er in ein Boot und fährt flussabwärts. Er sieht Enten, Brücken und eine große Stadt.
Aber am Abend wird Bolli einsam. Niemand spielt mit ihm. Da hört er Kinder lachen. Auf einem Platz spielen sie Fußball – mit einer alten Dose.
Bolli rollt zu ihnen. Die Kinder jubeln. Den ganzen Abend spielen sie mit ihm. Bolli merkt: Getreten werden ist gar nicht so schlimm, wenn man Freunde hat.`,
q:[
 ['steht','keine Lust, immer nur getreten zu werden',['Warum will Bolli weg?','¿Por qué quiere irse Bolli?','چرا بولی می‌خواهد برود؟'],['Er will nicht immer getreten werden und die Welt sehen.','No quiere que le den patadas siempre y quiere ver el mundo.','نمی‌خواهد همیشه به او لگد بزنند و می‌خواهد دنیا را ببیند.'],['Der Laden ist zu klein.','La tienda es muy pequeña.','مغازه خیلی کوچک است.'],['Er hat Hunger.','Tiene hambre.','گرسنه است.'],null],
 ['such','Er hüpft die Straße hinunter',['In welcher Reihenfolge kommt Bolli an den Orten vorbei?','¿En qué orden pasa Bolli por los sitios?','بولی به چه ترتیبی از جاها رد می‌شود؟'],['Straße → Bäckerei → Fluss','calle → panadería → río','خیابان ← نانوایی ← رودخانه'],['Fluss → Bäckerei → Straße','río → panadería → calle','رودخانه ← نانوایی ← خیابان'],['Bäckerei → Stadt → Laden','panadería → ciudad → tienda','نانوایی ← شهر ← مغازه'],null],
 ['steht','mit einer alten Dose',['Womit spielen die Kinder Fußball?','¿Con qué juegan al fútbol los niños?','بچه‌ها با چه فوتبال بازی می‌کنند؟'],['mit einer alten Dose','con una lata vieja','با یک قوطی کهنه'],['mit einem Stein','con una piedra','با یک سنگ'],['mit Bolli','con Bolli','با بولی'],null],
 ['kopf','wird Bolli einsam',['Wie fühlt sich Bolli am Abend am Fluss?','¿Cómo se siente Bolli por la tarde en el río?','بولی عصر کنار رودخانه چه حسی دارد؟'],['einsam','solo','تنها'],['wütend','enfadado','عصبانی'],['müde und satt','cansado y lleno','خسته و سیر'],null],
],
w:[['Was merkt Bolli am Ende?','¿De qué se da cuenta Bolli al final?','بولی در آخر متوجه چه می‌شود؟'],['Bolli merkt, dass Getreten werden nicht schlimm ist, wenn man Freunde hat.','Bolli se da cuenta de que no es tan malo recibir patadas si tienes amigos.','بولی می‌فهمد که لگد خوردن بد نیست وقتی آدم دوست دارد.'],'wenn man Freunde hat']});

S({n:19, l:1, e:'🥣', t:'Der süße Brei',
s:`Es war einmal ein armes Mädchen. Es lebte mit seiner Mutter und sie hatten nichts mehr zu essen.
Im Wald traf das Mädchen eine alte Frau. Sie schenkte ihm ein Töpfchen. „Wenn du sagst: Töpfchen, koche!, dann kocht es süßen Hirsebrei. Und wenn du sagst: Töpfchen, steh!, dann hört es auf.“
Von nun an hatten Mutter und Tochter immer genug zu essen.
Eines Tages war das Mädchen nicht zu Hause. Die Mutter sagte: „Töpfchen, koche!“ Es kochte und kochte. Aber die Mutter hatte die Worte zum Aufhören vergessen! Der Brei lief aus dem Topf, aus dem Haus und durch die ganze Stadt.
Erst als das Mädchen heimkam, rief es: „Töpfchen, steh!“ Und wer in die Stadt wollte, musste sich durch den Brei hindurchessen.`,
q:[
 ['steht','sie hatten nichts mehr zu essen',['Welches Problem haben Mutter und Tochter am Anfang?','¿Qué problema tienen madre e hija al principio?','مادر و دختر در اول داستان چه مشکلی دارند؟'],['Sie haben nichts zu essen.','No tienen nada que comer.','چیزی برای خوردن ندارند.'],['Sie haben kein Haus.','No tienen casa.','خانه ندارند.'],['Sie haben sich verlaufen.','Se han perdido.','گم شده‌اند.'],null],
 ['steht','Töpfchen, steh!',['Was muss man sagen, damit das Töpfchen aufhört?','¿Qué hay que decir para que la olla pare?','چه باید گفت تا دیگ بایستد؟'],['„Töpfchen, steh!“','«¡Ollita, para!»','«دیگچه، بایست!»'],['„Töpfchen, koche!“','«¡Ollita, cuece!»','«دیگچه، بپز!»'],['„Bitte aufhören!“','«¡Por favor, para!»','«لطفاً بس کن!»'],null],
 ['such','die Worte zum Aufhören vergessen',['Warum läuft der Brei durch die ganze Stadt?','¿Por qué se sale la papilla por toda la ciudad?','چرا شیربرنج در کل شهر جاری می‌شود؟'],['Die Mutter hat die Worte zum Aufhören vergessen.','La madre ha olvidado las palabras para parar.','مادر کلمه‌های ایستادن را فراموش کرده.'],['Das Töpfchen ist kaputt.','La olla está rota.','دیگچه خراب است.'],['Das Mädchen will die Stadt füttern.','La niña quiere dar de comer a la ciudad.','دختر می‌خواهد به شهر غذا بدهد.'],null],
 ['steht','Erst als das Mädchen heimkam',['Wer stoppt am Ende das Töpfchen?','¿Quién para la olla al final?','چه کسی در آخر دیگچه را متوقف می‌کند؟'],['das Mädchen','la niña','دختر'],['die Mutter','la madre','مادر'],['die alte Frau','la anciana','پیرزن'],null],
],
w:[['Was mussten die Leute machen, die in die Stadt wollten?','¿Qué tenía que hacer la gente que quería entrar en la ciudad?','مردمی که می‌خواستند وارد شهر شوند باید چه می‌کردند؟'],['Sie mussten sich durch den Brei hindurchessen.','Tenían que abrirse paso comiéndose la papilla.','باید شیربرنج را می‌خوردند تا راه باز شود.'],'durch den Brei hindurchessen']});

S({n:20, l:1, e:'🧚', t:'Die Zahnfee hat sich verlaufen',
s:`Amira hat ihren ersten Wackelzahn verloren. Sie legt ihn unter ihr Kissen und wartet auf die Zahnfee.
Doch die Zahnfee Zilly ist neu im Job. Sie hat ihre Karte vergessen und fliegt in die falsche Straße. Zuerst landet sie bei einem Hund. Er hat einen Knochen unter seiner Decke. Dann landet sie bei Opa Kurt. Unter seinem Kissen liegt sein künstliches Gebiss!
„Oje, oje“, seufzt Zilly. Erst um vier Uhr morgens findet sie Amiras Haus.
Leise legt sie eine goldene Münze unter das Kissen und nimmt den Zahn mit.
Am Morgen findet Amira die Münze – und einen kleinen Zettel: „Entschuldige die Verspätung! Deine Zilly.“`,
q:[
 ['steht','Sie hat ihre Karte vergessen',['Warum verläuft sich die Zahnfee?','¿Por qué se pierde el hada de los dientes?','چرا پری دندان گم می‌شود؟'],['Sie hat ihre Karte vergessen.','Ha olvidado su mapa.','نقشه‌اش را فراموش کرده.'],['Es ist zu dunkel.','Está demasiado oscuro.','هوا خیلی تاریک است.'],['Sie ist müde.','Está cansada.','خسته است.'],null],
 ['such','Zuerst landet sie bei einem Hund',['Bei wem landet Zilly zuerst?','¿Dónde aterriza Zilly primero?','زیلی اول پیش چه کسی فرود می‌آید؟'],['bei einem Hund','en casa de un perro','پیش یک سگ'],['bei Opa Kurt','en casa del abuelo Kurt','پیش پدربزرگ کورت'],['bei Amira','en casa de Amira','پیش امیرا'],null],
 ['steht','sein künstliches Gebiss',['Was liegt unter Opa Kurts Kissen?','¿Qué hay debajo de la almohada del abuelo Kurt?','زیر بالش پدربزرگ کورت چیست؟'],['sein künstliches Gebiss','su dentadura postiza','دندان مصنوعی‌اش'],['ein Knochen','un hueso','یک استخوان'],['eine Münze','una moneda','یک سکه'],null],
 ['wort','Entschuldige die Verspätung',['Was bedeutet „Verspätung“?','¿Qué significa «retraso»?','«دیر کردن» یعنی چه؟'],['Man kommt zu spät.','Llegar tarde.','آدم دیر می‌رسد.'],['Man kommt zu früh.','Llegar pronto.','آدم زود می‌رسد.'],['Man kommt gar nicht.','No llegar nunca.','آدم اصلاً نمی‌آید.'],null],
],
w:[['Was findet Amira am Morgen unter ihrem Kissen?','¿Qué encuentra Amira por la mañana debajo de la almohada?','امیرا صبح زیر بالشش چه پیدا می‌کند؟'],['Amira findet eine goldene Münze und einen kleinen Zettel.','Amira encuentra una moneda dorada y una notita.','امیرا یک سکهٔ طلایی و یک یادداشت کوچک پیدا می‌کند.'],['Am Morgen findet Amira die Münze','eine goldene Münze']]});

S({n:21, l:1, e:'🐺', t:'Rotkäppchen', g:1,
s:`Es war einmal ein Mädchen, das immer eine rote Kappe trug. Darum nannten es alle Rotkäppchen.
Eines Tages sagte die Mutter: „Die Großmutter ist krank. Bring ihr bitte Kuchen und Saft. Aber bleib auf dem Weg!“
Im Wald traf Rotkäppchen den Wolf. „Schau mal die schönen Blumen!“, sagte der Wolf. Rotkäppchen pflückte Blumen und vergaß die Zeit. Der Wolf rannte schnell zum Haus der Großmutter und verschluckte sie. Dann legte er sich in ihr Bett.
Als Rotkäppchen kam, wunderte es sich: „Großmutter, warum hast du so große Ohren?“ – „Damit ich dich besser hören kann!“ – „Und warum hast du so ein großes Maul?“ – „Damit ich dich besser fressen kann!“ Und schwupps, verschluckte er auch Rotkäppchen.
Ein Jäger hörte den Wolf laut schnarchen. Er schnitt ihm den Bauch auf und holte Rotkäppchen und die Großmutter heraus. Beide waren gesund und munter.`,
q:[
 ['steht','das immer eine rote Kappe trug',['Warum heißt das Mädchen Rotkäppchen?','¿Por qué la niña se llama Caperucita Roja?','چرا اسم دختر شنل‌قرمزی است؟'],['Weil es immer eine rote Kappe trägt.','Porque siempre lleva una caperuza roja.','چون همیشه یک کلاه قرمز سرش است.'],['Weil es rote Haare hat.','Porque tiene el pelo rojo.','چون موهایش قرمز است.'],['Weil es rote Blumen mag.','Porque le gustan las flores rojas.','چون گل قرمز دوست دارد.'],
  [['Schritt 1: „Warum“ – ich suche einen Grund. Schlüsselwort: „Rotkäppchen“.','Paso 1: «Por qué»: busco una razón. Palabra clave: «Caperucita».','قدم ۱: «چرا» – دنبال دلیل می‌گردم. کلمهٔ کلیدی: «شنل‌قرمزی».'],['Schritt 2: Erste Frage – erster Satz! „…das immer eine rote Kappe trug. Darum nannten es alle Rotkäppchen.“','Paso 2: Primera pregunta, ¡primera frase! «…que siempre llevaba una caperuza roja. Por eso todos la llamaban Caperucita Roja.»','قدم ۲: سؤال اول – جملهٔ اول! «…که همیشه کلاه قرمز سرش بود. برای همین همه او را شنل‌قرمزی صدا می‌کردند.»'],['Schritt 3: „Darum“ verrät mir den Grund. Antwortsatz: Sie heißt so, weil sie immer eine rote Kappe trägt.','Paso 3: «Por eso» me dice la razón. Respuesta: se llama así porque siempre lleva una caperuza roja.','قدم ۳: «برای همین» دلیل را لو می‌دهد. جواب: اسمش این است چون همیشه کلاه قرمز دارد.']]],
 ['steht','Bring ihr bitte Kuchen und Saft',['Was soll Rotkäppchen der Großmutter bringen?','¿Qué tiene que llevarle Caperucita a la abuela?','شنل‌قرمزی باید برای مادربزرگ چه ببرد؟'],['Kuchen und Saft','pastel y zumo','کیک و آبمیوه'],['Blumen','flores','گل'],['Medizin','medicina','دارو'],
  [['Schritt 1: Schlüsselwörter: „bringen“ und „Großmutter“.','Paso 1: Palabras clave: «llevar» y «abuela».','قدم ۱: کلمه‌های کلیدی: «بردن» و «مادربزرگ».'],['Schritt 2: Die Mutter sagt: „Bring ihr bitte Kuchen und Saft.“','Paso 2: La madre dice: «Llévale pastel y zumo, por favor.»','قدم ۲: مادر می‌گوید: «لطفاً برایش کیک و آبمیوه ببر.»'],['Schritt 3: Falle! Blumen pflückt sie später selbst – die sollte sie nicht bringen.','Paso 3: ¡Trampa! Las flores las coge ella después; no se las mandaron llevar.','قدم ۳: تله! گل‌ها را بعداً خودش می‌چیند – قرار نبود آن‌ها را ببرد.']]],
 ['such','Rotkäppchen pflückte Blumen und vergaß die Zeit',['Wie schafft es der Wolf, vor Rotkäppchen bei der Großmutter zu sein?','¿Cómo consigue el lobo llegar antes que Caperucita a casa de la abuela?','گرگ چطور زودتر از شنل‌قرمزی به خانهٔ مادربزرگ می‌رسد؟'],['Er lenkt sie mit Blumen ab und rennt schnell los.','La distrae con las flores y sale corriendo.','با گل‌ها حواسش را پرت می‌کند و تند می‌دود.'],['Er fährt mit dem Fahrrad.','Va en bicicleta.','با دوچرخه می‌رود.'],['Er kennt eine Abkürzung.','Conoce un atajo.','یک راه میان‌بر بلد است.'],
  [['Schritt 1: Hier muss ich zwei Stellen verbinden: Was macht Rotkäppchen? Was macht der Wolf?','Paso 1: Tengo que unir dos partes: ¿qué hace Caperucita? ¿Qué hace el lobo?','قدم ۱: باید دو جا را وصل کنم: شنل‌قرمزی چه می‌کند؟ گرگ چه می‌کند؟'],['Schritt 2: Rotkäppchen pflückt Blumen und vergisst die Zeit. Der Wolf rennt schnell zum Haus.','Paso 2: Caperucita coge flores y se olvida de la hora. El lobo corre a la casa.','قدم ۲: شنل‌قرمزی گل می‌چیند و زمان را فراموش می‌کند. گرگ تند به خانه می‌دود.'],['Schritt 3: Zusammen: Die Blumen waren ein Trick, damit der Wolf schneller ist!','Paso 3: Juntas: ¡las flores eran un truco para que el lobo llegara antes!','قدم ۳: با هم: گل‌ها یک حقه بود تا گرگ زودتر برسد!']]],
 ['steht','Ein Jäger hörte den Wolf laut schnarchen',['Wer rettet Rotkäppchen und die Großmutter?','¿Quién salva a Caperucita y a la abuela?','چه کسی شنل‌قرمزی و مادربزرگ را نجات می‌دهد؟'],['ein Jäger','un cazador','یک شکارچی'],['die Mutter','la madre','مادر'],['der Wolf','el lobo','گرگ'],
  [['Schritt 1: „Wer“ – ich suche eine Person. Letzte Frage – Ende der Geschichte!','Paso 1: «Quién»: busco una persona. Última pregunta: ¡final de la historia!','قدم ۱: «چه کسی» – دنبال یک آدم. سؤال آخر – آخر داستان!'],['Schritt 2: „Ein Jäger hörte den Wolf laut schnarchen. Er schnitt ihm den Bauch auf und holte Rotkäppchen und die Großmutter heraus.“','Paso 2: «Un cazador oyó roncar al lobo. Le abrió la barriga y sacó a Caperucita y a la abuela.»','قدم ۲: «یک شکارچی صدای خروپف گرگ را شنید. شکمش را باز کرد و شنل‌قرمزی و مادربزرگ را بیرون آورد.»']]],
],
w:[['Worüber wundert sich Rotkäppchen bei der Großmutter?','¿De qué se extraña Caperucita en casa de la abuela?','شنل‌قرمزی در خانهٔ مادربزرگ از چه تعجب می‌کند؟'],['Rotkäppchen wundert sich über die großen Ohren und das große Maul der Großmutter.','Caperucita se extraña de las orejas grandes y la boca grande de la abuela.','شنل‌قرمزی از گوش‌های بزرگ و دهان بزرگ مادربزرگ تعجب می‌کند.'],['warum hast du so große Ohren','so ein großes Maul']]});

S({n:22, l:1, e:'🐹', t:'Hamster Krümel im Weltall',
s:`Krümel ist ein kleiner Hamster. Er rennt jede Nacht in seinem Laufrad. Aber Krümel will mehr: Er will zu den Sternen!
Eines Tages baut er aus einer Klopapierrolle, Klebeband und drei Luftballons eine Rakete. Er setzt einen Helm aus einer Walnussschale auf. Dann zählt er: „Drei, zwei, eins – los!“
Die Rakete fliegt bis zur Zimmerdecke. Dort platzt ein Luftballon. Krümel segelt langsam hinunter und landet weich auf dem Kissen von Leonie.
Leonie wacht auf und staunt. „Krümel, du bist ja ein Astronaut!“ Sie malt ihm einen Mond aus Papier und hängt ihn über seinen Käfig.
Seitdem rennt Krümel jede Nacht in seinem Laufrad – zum Mond.`,
q:[
 ['steht','Er rennt jede Nacht in seinem Laufrad',['Was macht Krümel jede Nacht?','¿Qué hace Krümel todas las noches?','کروملِ هر شب چه می‌کند؟'],['Er rennt im Laufrad.','Corre en su rueda.','در چرخ می‌دود.'],['Er schläft.','Duerme.','می‌خوابد.'],['Er baut Raketen.','Construye cohetes.','موشک می‌سازد.'],null],
 ['such','aus einer Klopapierrolle, Klebeband und drei Luftballons',['Woraus baut Krümel seine Rakete?','¿Con qué construye Krümel su cohete?','کروملِ موشکش را از چه می‌سازد؟'],['aus einer Klopapierrolle, Klebeband und Luftballons','con un rollo de papel higiénico, cinta y globos','از لولهٔ دستمال توالت، چسب و بادکنک'],['aus einer Walnussschale','con una cáscara de nuez','از پوست گردو'],['aus Papier und einem Kissen','con papel y una almohada','از کاغذ و بالش'],null],
 ['steht','Dort platzt ein Luftballon',['Was passiert an der Zimmerdecke?','¿Qué pasa en el techo?','در سقف اتاق چه اتفاقی می‌افتد؟'],['Ein Luftballon platzt.','Explota un globo.','یک بادکنک می‌ترکد.'],['Krümel sieht die Sterne.','Krümel ve las estrellas.','کروملِ ستاره‌ها را می‌بیند.'],['Die Rakete brennt.','El cohete se quema.','موشک آتش می‌گیرد.'],null],
 ['kopf','Seitdem rennt Krümel jede Nacht in seinem Laufrad – zum Mond',['Warum ist Krümel am Ende zufrieden?','¿Por qué al final Krümel está contento?','چرا کروملِ در آخر راضی است؟'],['Er stellt sich vor, dass er zum Mond rennt.','Se imagina que corre hacia la luna.','خیال می‌کند به طرف ماه می‌دود.'],['Er ist wirklich im Weltall.','Está de verdad en el espacio.','واقعاً در فضاست.'],['Er hat einen neuen Käfig.','Tiene una jaula nueva.','قفس جدید دارد.'],null],
],
w:[['Was macht Leonie für Krümel?','¿Qué hace Leonie para Krümel?','لئونی برای کروملِ چه کار می‌کند؟'],['Leonie malt ihm einen Mond aus Papier und hängt ihn über seinen Käfig.','Leonie le pinta una luna de papel y la cuelga encima de su jaula.','لئونی برایش یک ماه کاغذی می‌کشد و بالای قفسش آویزان می‌کند.'],'Sie malt ihm einen Mond aus Papier']});

S({n:23, l:1, e:'🦗', t:'Die Grille und die Ameise',
s:`Es ist Sommer. Die Sonne scheint warm. Die Grille sitzt den ganzen Tag im Gras und spielt auf ihrer Geige.
Die Ameise läuft an ihr vorbei. Sie trägt ein schweres Korn auf dem Rücken. „Warum arbeitest du so viel?“, fragt die Grille. „Komm, sing mit mir!“
„Ich sammle Futter für den Winter“, antwortet die Ameise. Die Grille lacht nur und spielt weiter.
Dann kommt der Winter. Überall liegt Schnee. Die Grille friert und hat großen Hunger. Sie klopft an die Tür der Ameise.
Die Ameise hat genug Vorräte. Sie lässt die Grille herein und gibt ihr Suppe. „Aber im nächsten Sommer hilfst du mir!“, sagt sie. Die Grille nickt. „Und am Abend spiele ich für dich Musik.“`,
q:[
 ['steht','spielt auf ihrer Geige',['Was macht die Grille im Sommer?','¿Qué hace el grillo en verano?','جیرجیرک در تابستان چه می‌کند؟'],['Sie spielt Geige.','Toca el violín.','ویولن می‌زند.'],['Sie sammelt Futter.','Recoge comida.','غذا جمع می‌کند.'],['Sie schläft im Schnee.','Duerme en la nieve.','در برف می‌خوابد.'],null],
 ['steht','Ich sammle Futter für den Winter',['Warum arbeitet die Ameise so viel?','¿Por qué trabaja tanto la hormiga?','چرا مورچه این‌قدر کار می‌کند؟'],['Sie sammelt Futter für den Winter.','Recoge comida para el invierno.','برای زمستان غذا جمع می‌کند.'],['Sie will Geige lernen.','Quiere aprender violín.','می‌خواهد ویولن یاد بگیرد.'],['Sie baut ein Haus.','Construye una casa.','خانه می‌سازد.'],null],
 ['such','Die Grille friert und hat großen Hunger',['Wie geht es der Grille im Winter?','¿Cómo le va al grillo en invierno?','حال جیرجیرک در زمستان چطور است؟'],['Sie friert und hat Hunger.','Tiene frío y hambre.','سردش است و گرسنه است.'],['Sie ist satt und froh.','Está llena y contenta.','سیر و خوشحال است.'],['Sie spielt im Schnee.','Juega en la nieve.','در برف بازی می‌کند.'],null],
 ['wort','Die Ameise hat genug Vorräte',['Was sind „Vorräte“?','¿Qué son las «provisiones»?','«آذوقه» یعنی چه؟'],['Essen, das man für später aufhebt','comida que se guarda para después','غذایی که برای بعد نگه می‌دارند'],['warme Kleider','ropa de abrigo','لباس گرم'],['Musikinstrumente','instrumentos musicales','ساز موسیقی'],null],
],
w:[['Was verspricht die Grille am Ende?','¿Qué promete el grillo al final?','جیرجیرک در آخر چه قولی می‌دهد؟'],['Die Grille verspricht, im Sommer zu helfen und am Abend Musik zu spielen.','El grillo promete ayudar en verano y tocar música por la tarde.','جیرجیرک قول می‌دهد در تابستان کمک کند و عصرها موسیقی بزند.'],['Aber im nächsten Sommer hilfst du mir','spiele ich für dich Musik']]});

S({n:24, l:1, e:'🦎', t:'Das Chamäleon in der Klasse',
s:`Die Klasse 3b hat ein Klassentier: das Chamäleon Kami. Kami kann seine Farbe wechseln. Auf dem grünen Blatt wird es grün, auf dem braunen Ast braun.
Eines Morgens ist Kami verschwunden! Alle suchen: unter den Tischen, im Regal, hinter der Tafel. Nichts.
Da bemerkt Ben etwas Komisches. Auf der Landkarte an der Wand hat Deutschland plötzlich zwei Augen. Und die Augen bewegen sich!
„Da ist Kami!“, ruft Ben. Das Chamäleon sitzt mitten auf der Karte und ist ganz bunt geworden – gelb, grün und blau, genau wie die Karte.
Die Lehrerin lacht: „Kami wollte wohl Erdkunde lernen.“ Seitdem nennen die Kinder Kami nur noch „Weltreisender“.`,
q:[
 ['steht','Kami kann seine Farbe wechseln',['Was kann Kami besonders gut?','¿Qué sabe hacer Kami especialmente bien?','کامی چه کاری را خیلی خوب بلد است؟'],['seine Farbe wechseln','cambiar de color','رنگش را عوض کند'],['schnell rennen','correr rápido','تند بدود'],['sprechen','hablar','حرف بزند'],null],
 ['such','unter den Tischen, im Regal, hinter der Tafel',['Wo suchen die Kinder zuerst?','¿Dónde buscan primero los niños?','بچه‌ها اول کجا را می‌گردند؟'],['unter den Tischen, im Regal und hinter der Tafel','debajo de las mesas, en la estantería y detrás de la pizarra','زیر میزها، در قفسه و پشت تخته'],['auf der Landkarte','en el mapa','روی نقشه'],['im Garten','en el jardín','در باغ'],null],
 ['wort','Und die Augen bewegen sich',['Ben „bemerkt“ etwas. Was bedeutet das?','Ben «se da cuenta» de algo. ¿Qué significa?','بن متوجه چیزی «می‌شود». یعنی چه؟'],['Er sieht etwas und merkt es sich.','Ve algo y se fija.','چیزی را می‌بیند و توجه می‌کند.'],['Er malt etwas.','Pinta algo.','چیزی می‌کشد.'],['Er vergisst etwas.','Olvida algo.','چیزی را فراموش می‌کند.'],null],
 ['kopf','genau wie die Karte',['Warum hat niemand Kami gleich gefunden?','¿Por qué nadie encontró a Kami enseguida?','چرا هیچ‌کس زود کامی را پیدا نکرد؟'],['Er hatte dieselben Farben wie die Karte.','Tenía los mismos colores que el mapa.','همان رنگ‌های نقشه را داشت.'],['Er war unsichtbar.','Era invisible.','نامرئی بود.'],['Er war zu Hause.','Estaba en casa.','در خانه بود.'],null],
],
w:[['Wie nennen die Kinder Kami seitdem?','¿Cómo llaman los niños a Kami desde entonces?','بچه‌ها از آن به بعد کامی را چه صدا می‌کنند؟'],['Die Kinder nennen Kami seitdem „Weltreisender“.','Desde entonces los niños llaman a Kami «viajero del mundo».','بچه‌ها از آن به بعد کامی را «جهانگرد» صدا می‌کنند.'],'Weltreisender']});

S({n:25, l:1, e:'👑', t:'Des Kaisers neue Kleider',
s:`Es war einmal ein Kaiser, der liebte neue Kleider über alles. Eines Tages kamen zwei Betrüger in die Stadt. „Wir weben den schönsten Stoff der Welt“, sagten sie. „Aber nur kluge Menschen können ihn sehen.“
Der Kaiser gab ihnen viel Gold. Die Betrüger taten so, als ob sie arbeiten. Aber auf ihren Webstühlen war gar nichts!
Niemand wollte zugeben, dass er nichts sah. Alle wollten klug sein. Auch der Kaiser sagte: „Wunderschön!“
Dann ging der Kaiser in seinen „neuen Kleidern“ durch die Stadt. Alle Leute riefen: „Wie prächtig!“
Doch ein kleines Kind rief: „Aber der Kaiser hat ja gar nichts an!“ Da fingen alle an zu lachen. Und die Betrüger? Die waren mit dem Gold längst über alle Berge.`,
q:[
 ['steht','der liebte neue Kleider über alles',['Was liebt der Kaiser über alles?','¿Qué es lo que más le gusta al emperador?','امپراتور بیشتر از همه چه چیزی را دوست دارد؟'],['neue Kleider','la ropa nueva','لباس نو'],['Gold','el oro','طلا'],['Kinder','los niños','بچه‌ها'],null],
 ['steht','nur kluge Menschen können ihn sehen',['Wer kann den Stoff angeblich sehen?','¿Quién puede ver la tela, según ellos?','به گفتهٔ آن‌ها چه کسی می‌تواند پارچه را ببیند؟'],['nur kluge Menschen','solo las personas listas','فقط آدم‌های باهوش'],['nur Kinder','solo los niños','فقط بچه‌ها'],['alle Menschen','todo el mundo','همهٔ آدم‌ها'],null],
 ['kopf','Alle wollten klug sein',['Warum sagt niemand, dass er nichts sieht?','¿Por qué nadie dice que no ve nada?','چرا هیچ‌کس نمی‌گوید که چیزی نمی‌بیند؟'],['Niemand will dumm wirken.','Nadie quiere parecer tonto.','هیچ‌کس نمی‌خواهد نادان به نظر برسد.'],['Der Stoff ist wirklich da.','La tela existe de verdad.','پارچه واقعاً وجود دارد.'],['Sie haben keine Brille.','No tienen gafas.','عینک ندارند.'],null],
 ['wort','Die waren mit dem Gold längst über alle Berge',['„Über alle Berge sein“ – was bedeutet das?','«Estar más allá de las montañas»: ¿qué significa?','«از همهٔ کوه‌ها رد شدن» یعنی چه؟'],['weit weg sein, geflohen sein','estar muy lejos, haber huido','خیلی دور شدن، فرار کرده بودن'],['auf einem Berg wohnen','vivir en una montaña','روی کوه زندگی کردن'],['wandern gehen','ir de excursión','کوهنوردی رفتن'],null],
],
w:[['Was ruft das kleine Kind?','¿Qué grita el niño pequeño?','بچهٔ کوچک چه فریاد می‌زند؟'],['Das Kind ruft, dass der Kaiser gar nichts anhat.','El niño grita que el emperador no lleva nada puesto.','بچه فریاد می‌زند که امپراتور اصلاً لباسی تنش نیست.'],'der Kaiser hat ja gar nichts an']});

S({n:26, l:1, e:'🦙', t:'Das Lama am Bahnhof',
s:`Am Bahnhof von Murnau steht plötzlich ein Lama. Es hat ein Halstuch um und schaut auf die große Uhr.
Der Bahnhofsvorsteher kratzt sich am Kopf. „Wohin willst du denn?“, fragt er. Das Lama spuckt ihm vor die Füße. Das heißt wohl: Kein Kommentar!
Als der Zug nach Garmisch kommt, steigt das Lama ein. Es setzt sich ans Fenster, ganz wie ein Fahrgast. Die Leute machen Fotos.
In Garmisch steigt das Lama aus und läuft zielstrebig zu einem Bauernhof. Dort wartet eine Bäuerin. „Da bist du ja, Lotte!“, ruft sie. „Du bist schon wieder ausgebüxt, um Oma Gerda zu besuchen.“
Oma Gerda wohnt nämlich in Murnau. Und sie gibt Lotte immer Äpfel.`,
q:[
 ['such','Es hat ein Halstuch um',['Wie sieht das Lama am Bahnhof aus?','¿Cómo es la llama en la estación?','لاما در ایستگاه چه شکلی است؟'],['Es hat ein Halstuch um.','Lleva un pañuelo al cuello.','یک شال‌گردن دارد.'],['Es trägt einen Hut.','Lleva un sombrero.','کلاه سرش است.'],['Es hat einen Koffer.','Tiene una maleta.','یک چمدان دارد.'],null],
 ['kopf','Das heißt wohl: Kein Kommentar',['Warum spuckt das Lama?','¿Por qué escupe la llama?','چرا لاما تف می‌کند؟'],['Es will die Frage nicht beantworten.','No quiere contestar la pregunta.','نمی‌خواهد به سؤال جواب بدهد.'],['Es ist krank.','Está enferma.','بیمار است.'],['Es hat Durst.','Tiene sed.','تشنه است.'],null],
 ['steht','Es setzt sich ans Fenster',['Wo sitzt das Lama im Zug?','¿Dónde se sienta la llama en el tren?','لاما در قطار کجا می‌نشیند؟'],['am Fenster','junto a la ventana','کنار پنجره'],['auf dem Boden','en el suelo','روی زمین'],['beim Fahrer','con el conductor','پیش راننده'],null],
 ['such','Oma Gerda wohnt nämlich in Murnau',['Warum war Lotte in Murnau?','¿Por qué estaba Lotte en Murnau?','چرا لوته در مورناو بود؟'],['Sie hat Oma Gerda besucht, die ihr Äpfel gibt.','Visitó a la abuela Gerda, que le da manzanas.','به دیدن مادربزرگ گردا رفته بود که به او سیب می‌دهد.'],['Sie wollte Zug fahren lernen.','Quería aprender a ir en tren.','می‌خواست قطارسواری یاد بگیرد.'],['Sie hat sich verlaufen.','Se había perdido.','گم شده بود.'],null],
],
w:[['Wer wartet in Garmisch auf das Lama?','¿Quién espera a la llama en Garmisch?','چه کسی در گارمیش منتظر لاماست؟'],['In Garmisch wartet eine Bäuerin auf das Lama.','En Garmisch una granjera espera a la llama.','در گارمیش یک زن کشاورز منتظر لاماست.'],'Dort wartet eine Bäuerin']});

S({n:27, l:1, e:'🦔', t:'Der Hase und der Igel',
s:`Eines Morgens trifft der Igel den Hasen auf dem Feld. Der Hase lacht über die kurzen, krummen Beine des Igels.
Das ärgert den Igel. „Ich wette, ich bin schneller als du!“, sagt er. Der Hase lacht noch lauter. „Gut, wir laufen um die Wette!“
Der Igel hat einen schlauen Plan. Er holt seine Frau. Sie sieht genauso aus wie er. Er stellt sie ans Ende des Feldes.
Das Rennen beginnt. Der Hase rennt los wie der Blitz. Der Igel macht nur drei Schritte und duckt sich in die Furche. Als der Hase ankommt, ruft die Igelfrau: „Ich bin schon da!“
Der Hase will es nicht glauben. Er rennt zurück. Dort ruft der Igel: „Ich bin schon da!“ Dreiundsiebzig Mal rennt der Hase hin und her. Dann ist er so müde, dass er aufgibt.`,
q:[
 ['steht','über die kurzen, krummen Beine des Igels',['Worüber lacht der Hase?','¿De qué se ríe la liebre?','خرگوش به چه می‌خندد؟'],['über die kurzen, krummen Beine des Igels','de las patas cortas y torcidas del erizo','به پاهای کوتاه و کج جوجه‌تیغی'],['über die Stacheln des Igels','de las púas del erizo','به خارهای جوجه‌تیغی'],['über die Frau des Igels','de la mujer del erizo','به همسر جوجه‌تیغی'],null],
 ['kopf','Sie sieht genauso aus wie er',['Warum funktioniert der Plan des Igels?','¿Por qué funciona el plan del erizo?','چرا نقشهٔ جوجه‌تیغی جواب می‌دهد؟'],['Seine Frau sieht genauso aus wie er.','Su mujer es igualita que él.','همسرش دقیقاً شبیه اوست.'],['Er rennt sehr schnell.','Corre muy rápido.','خیلی تند می‌دود.'],['Der Hase sieht schlecht.','La liebre ve mal.','خرگوش خوب نمی‌بیند.'],null],
 ['steht','duckt sich in die Furche',['Was macht der Igel, als das Rennen beginnt?','¿Qué hace el erizo cuando empieza la carrera?','وقتی مسابقه شروع می‌شود جوجه‌تیغی چه می‌کند؟'],['Er macht drei Schritte und duckt sich.','Da tres pasos y se agacha.','سه قدم برمی‌دارد و قایم می‌شود.'],['Er rennt los wie der Blitz.','Sale corriendo como un rayo.','مثل برق می‌دود.'],['Er geht nach Hause.','Se va a casa.','به خانه می‌رود.'],null],
 ['steht','Dreiundsiebzig Mal',['Wie oft rennt der Hase hin und her?','¿Cuántas veces corre la liebre de un lado a otro?','خرگوش چند بار این طرف و آن طرف می‌دود؟'],['73 Mal','73 veces','۷۳ بار'],['3 Mal','3 veces','۳ بار'],['37 Mal','37 veces','۳۷ بار'],null],
],
w:[['Wie endet das Rennen?','¿Cómo termina la carrera?','مسابقه چطور تمام می‌شود؟'],['Der Hase ist so müde, dass er aufgibt.','La liebre está tan cansada que se rinde.','خرگوش آن‌قدر خسته است که تسلیم می‌شود.'],'Dann ist er so müde, dass er aufgibt']});

S({n:28, l:1, e:'✏️', t:'Der Zauberstift',
s:`Noah findet auf dem Schulweg einen goldenen Stift. Zu Hause malt er damit eine Banane. Plötzlich liegt eine echte Banane auf seinem Tisch!
Noah staunt. Er malt ein Eis – und hat ein Eis in der Hand. Er malt einen Hund – und ein Hund leckt ihm das Gesicht ab.
Dann wird Noah übermütig. Er malt einen riesigen Elefanten. Der Elefant passt nicht ins Zimmer und steckt mit dem Kopf im Fenster fest!
„Hilfe!“, ruft Noah. Schnell nimmt er einen Radiergummi und radiert das Bild aus. Puff! Der Elefant ist weg.
Von da an malt Noah nur noch kleine Dinge. Nur den Hund radiert er nicht aus. Er heißt jetzt Pinsel.`,
q:[
 ['steht','auf dem Schulweg',['Wo findet Noah den Stift?','¿Dónde encuentra Noah el lápiz?','نوح مداد را کجا پیدا می‌کند؟'],['auf dem Schulweg','de camino al colegio','در راه مدرسه'],['in seinem Zimmer','en su habitación','در اتاقش'],['im Schulranzen','en la mochila','در کیف مدرسه'],null],
 ['steht','malt er damit eine Banane',['Was malt Noah zuerst?','¿Qué pinta Noah primero?','نوح اول چه می‌کشد؟'],['eine Banane','un plátano','یک موز'],['ein Eis','un helado','یک بستنی'],['einen Hund','un perro','یک سگ'],null],
 ['wort','Er malt einen riesigen Elefanten',['Noah wird „übermütig“. Was bedeutet das?','Noah se vuelve «demasiado atrevido». ¿Qué significa?','نوح «زیادی جسور» می‌شود. یعنی چه؟'],['Er wird zu frech und denkt nicht nach.','Se pasa de atrevido y no piensa.','زیادی بی‌پروا می‌شود و فکر نمی‌کند.'],['Er wird müde.','Se cansa.','خسته می‌شود.'],['Er wird traurig.','Se pone triste.','غمگین می‌شود.'],null],
 ['steht','nimmt er einen Radiergummi',['Wie wird Noah den Elefanten wieder los?','¿Cómo se libra Noah del elefante?','نوح چطور از شر فیل خلاص می‌شود؟'],['Er radiert das Bild aus.','Borra el dibujo.','نقاشی را پاک می‌کند.'],['Er öffnet die Tür.','Abre la puerta.','در را باز می‌کند.'],['Er ruft Mama.','Llama a mamá.','مامان را صدا می‌کند.'],null],
],
w:[['Was macht Noah mit dem Hund?','¿Qué hace Noah con el perro?','نوح با سگ چه می‌کند؟'],['Noah radiert den Hund nicht aus und nennt ihn Pinsel.','Noah no borra al perro y lo llama Pincel.','نوح سگ را پاک نمی‌کند و اسمش را «قلم‌مو» می‌گذارد.'],'Nur den Hund radiert er nicht aus']});

S({n:29, l:1, e:'🫏', t:'Nasreddin, sein Sohn und der Esel',
s:`Nasreddin und sein Sohn gingen mit ihrem Esel auf den Markt. Nasreddin saß auf dem Esel, der Sohn lief nebenher.
Die Leute sagten: „Schaut euch das an! Der Vater reitet und das arme Kind muss laufen!“ Also stieg Nasreddin ab und setzte seinen Sohn auf den Esel.
Im nächsten Dorf riefen die Leute: „Was für ein frecher Junge! Er reitet und der alte Vater muss laufen!“ Also setzten sich beide auf den Esel.
Im dritten Dorf schimpften die Leute: „Der arme Esel! Zwei Leute auf einem kleinen Tier!“ Also liefen beide neben dem Esel her.
Im vierten Dorf lachten alle: „So dumm! Sie haben einen Esel und keiner reitet!“
Da sagte Nasreddin zu seinem Sohn: „Siehst du? Man kann es nie allen recht machen.“`,
q:[
 ['steht','Nasreddin saß auf dem Esel',['Wer sitzt am Anfang auf dem Esel?','¿Quién va montado en el burro al principio?','در اول چه کسی سوار الاغ است؟'],['Nasreddin','Nasreddin','ملانصرالدین'],['der Sohn','el hijo','پسر'],['beide','los dos','هر دو'],null],
 ['such','Also setzten sich beide auf den Esel',['Was machen die beiden nach dem zweiten Dorf?','¿Qué hacen los dos después del segundo pueblo?','بعد از روستای دوم آن دو چه می‌کنند؟'],['Sie setzen sich beide auf den Esel.','Se montan los dos en el burro.','هر دو سوار الاغ می‌شوند.'],['Sie laufen beide.','Van andando los dos.','هر دو پیاده می‌روند.'],['Sie tragen den Esel.','Llevan al burro en brazos.','الاغ را بغل می‌کنند.'],null],
 ['steht','Der arme Esel',['Worüber schimpfen die Leute im dritten Dorf?','¿De qué se quejan en el tercer pueblo?','مردم روستای سوم دربارهٔ چه غر می‌زنند؟'],['Zwei Leute sitzen auf dem kleinen Esel.','Dos personas van montadas en el burrito.','دو نفر روی الاغ کوچک نشسته‌اند.'],['Der Junge ist frech.','El chico es un maleducado.','پسر بی‌ادب است.'],['Niemand reitet.','Nadie va montado.','کسی سوار نیست.'],null],
 ['kopf','Man kann es nie allen recht machen',['Was lernt der Sohn aus der Geschichte?','¿Qué aprende el hijo de esta historia?','پسر از این داستان چه یاد می‌گیرد؟'],['Egal was man macht, irgendwer meckert immer.','Hagas lo que hagas, siempre hay alguien que se queja.','هر کاری بکنی، همیشه کسی ایراد می‌گیرد.'],['Man soll nie reiten.','No hay que montar nunca.','هیچ‌وقت نباید سوار شد.'],['Esel sind dumm.','Los burros son tontos.','الاغ‌ها نادان‌اند.'],null],
],
w:[['Warum lachen die Leute im vierten Dorf?','¿Por qué se ríen en el cuarto pueblo?','چرا مردم روستای چهارم می‌خندند؟'],['Sie lachen, weil die beiden einen Esel haben, aber keiner reitet.','Se ríen porque tienen un burro pero nadie va montado.','می‌خندند چون آن دو الاغ دارند ولی هیچ‌کدام سوار نمی‌شوند.'],'Sie haben einen Esel und keiner reitet']});

S({n:30, l:1, e:'🐻', t:'Der Bär im Supermarkt',
s:`An einem Samstagmorgen öffnet sich die Tür vom Supermarkt in Kochel. Herein kommt – ein Bär! Er nimmt sich einen Einkaufswagen und schiebt ihn durch die Gänge.
Die Kassiererin versteckt sich hinter der Kasse. Ein Mann lässt vor Schreck seine Eier fallen.
Der Bär ist aber ganz friedlich. Er packt nur Honig ein. Zehn Gläser Honig! Dann stellt er sich brav an der Kasse an.
Als er dran ist, legt er einen großen Tannenzapfen auf das Band. „Das ist kein Geld!“, sagt die Kassiererin mutig. Der Bär schaut traurig.
Da bezahlt ein kleines Mädchen mit ihrem Taschengeld ein Glas Honig für ihn. Der Bär brummt dankbar und tapst zurück in den Wald. Am nächsten Tag liegt vor der Haustür des Mädchens ein Korb voller Himbeeren.`,
q:[
 ['steht','An einem Samstagmorgen',['Wann kommt der Bär in den Supermarkt?','¿Cuándo entra el oso en el supermercado?','خرس کی به سوپرمارکت می‌آید؟'],['an einem Samstagmorgen','un sábado por la mañana','یک شنبه صبح'],['am Sonntagabend','el domingo por la noche','یکشنبه شب'],['in der Nacht','por la noche','شب'],null],
 ['such','Ein Mann lässt vor Schreck seine Eier fallen',['Wie reagieren die Menschen im Laden?','¿Cómo reaccionan las personas en la tienda?','آدم‌های داخل مغازه چه واکنشی نشان می‌دهند؟'],['Sie erschrecken: Die Kassiererin versteckt sich, ein Mann lässt die Eier fallen.','Se asustan: la cajera se esconde y un hombre tira los huevos.','می‌ترسند: صندوق‌دار قایم می‌شود، یک مرد تخم‌مرغ‌ها را می‌اندازد.'],['Sie klatschen.','Aplauden.','دست می‌زنند.'],['Sie füttern den Bären.','Dan de comer al oso.','به خرس غذا می‌دهند.'],null],
 ['steht','Zehn Gläser Honig',['Wie viele Gläser Honig packt der Bär ein?','¿Cuántos tarros de miel coge el oso?','خرس چند شیشه عسل برمی‌دارد؟'],['zehn','diez','ده'],['zwei','dos','دو'],['eins','uno','یک'],null],
 ['kopf','ein Korb voller Himbeeren',['Warum liegt am Ende ein Korb Himbeeren vor der Tür?','¿Por qué hay al final una cesta de frambuesas en la puerta?','چرا در آخر یک سبد تمشک جلوی در است؟'],['Der Bär bedankt sich bei dem Mädchen.','El oso le da las gracias a la niña.','خرس از دختر تشکر می‌کند.'],['Die Kassiererin schenkt sie ihr.','Se la regala la cajera.','صندوق‌دار به او هدیه داده.'],['Die Mama hat eingekauft.','Mamá ha hecho la compra.','مامان خرید کرده.'],null],
],
w:[['Womit will der Bär bezahlen?','¿Con qué quiere pagar el oso?','خرس می‌خواهد با چه پول بدهد؟'],['Der Bär will mit einem großen Tannenzapfen bezahlen.','El oso quiere pagar con una piña grande.','خرس می‌خواهد با یک میوهٔ کاج بزرگ پول بدهد.'],'legt er einen großen Tannenzapfen auf das Band']});

S({n:31, l:2, e:'🍬', t:'Hänsel und Gretel', g:1,
s:`Hänsel und Gretel lebten mit ihrem Vater und der Stiefmutter am Rand eines großen Waldes. Sie waren sehr arm. Eines Nachts hörten die Kinder, wie die Stiefmutter sagte: „Morgen bringen wir die Kinder in den Wald und lassen sie dort allein.“
Hänsel hatte eine Idee. Er sammelte heimlich weiße Kieselsteine. Am nächsten Tag ließ er auf dem Weg einen Stein nach dem anderen fallen. In der Nacht leuchteten die Steine im Mondlicht, und die Kinder fanden nach Hause.
Beim zweiten Mal hatte Hänsel nur Brotkrumen. Doch die Vögel pickten alle auf. Jetzt waren die Kinder wirklich verloren.
Nach drei Tagen fanden sie ein Häuschen aus Lebkuchen, mit einem Dach aus Kuchen und Fenstern aus Zucker. Hungrig knabberten sie daran. Aber darin wohnte eine böse Hexe! Sie sperrte Hänsel in einen Stall, um ihn dick zu füttern.
Doch Gretel war mutig und schlau. Als die Hexe in den Ofen schaute, gab Gretel ihr einen Stoß und schlug die Tür zu. Die Kinder nahmen die Schätze der Hexe und fanden endlich den Weg nach Hause.`,
q:[
 ['steht','Morgen bringen wir die Kinder in den Wald',['Was beschließt die Stiefmutter?','¿Qué decide la madrastra?','نامادری چه تصمیمی می‌گیرد؟'],['Die Kinder sollen im Wald allein gelassen werden.','Dejar a los niños solos en el bosque.','بچه‌ها را در جنگل تنها بگذارند.'],['Die Kinder sollen Steine sammeln.','Que los niños recojan piedras.','بچه‌ها سنگ جمع کنند.'],['Die Kinder sollen zur Hexe gehen.','Que los niños vayan a casa de la bruja.','بچه‌ها پیش جادوگر بروند.'],
  [['Schritt 1: Das Tu-Wort ist „beschließt“ = entscheiden, was man tun will.','Paso 1: El verbo es «decide»: elegir qué se va a hacer.','قدم ۱: فعل «تصمیم می‌گیرد» است = انتخاب کاری که می‌خواهند بکنند.'],['Schritt 2: Schlüsselwort: „Stiefmutter“. Ich finde: „…wie die Stiefmutter sagte: Morgen bringen wir die Kinder in den Wald und lassen sie dort allein.“','Paso 2: Palabra clave: «madrastra». Encuentro: «…la madrastra dijo: mañana llevamos a los niños al bosque y los dejamos solos.»','قدم ۲: کلمهٔ کلیدی: «نامادری». پیدا می‌کنم: «…نامادری گفت: فردا بچه‌ها را به جنگل می‌بریم و آنجا تنها می‌گذاریم.»'],['Schritt 3: Achtung, sie spricht mit „wir“. In meiner Antwort schreibe ich: Sie will die Kinder im Wald allein lassen.','Paso 3: Ojo, habla con «nosotros». En mi respuesta escribo: quiere dejar a los niños solos en el bosque.','قدم ۳: دقت کن، با «ما» حرف می‌زند. در جوابم می‌نویسم: او می‌خواهد بچه‌ها را در جنگل تنها بگذارد.']]],
 ['such','In der Nacht leuchteten die Steine im Mondlicht',['Wie finden die Kinder beim ersten Mal nach Hause?','¿Cómo encuentran los niños el camino a casa la primera vez?','بچه‌ها بار اول چطور راه خانه را پیدا می‌کنند؟'],['Die weißen Steine leuchten im Mondlicht.','Las piedras blancas brillan a la luz de la luna.','سنگ‌های سفید در نور ماه می‌درخشند.'],['Die Vögel zeigen ihnen den Weg.','Los pájaros les enseñan el camino.','پرنده‌ها راه را نشانشان می‌دهند.'],['Der Vater holt sie ab.','El padre va a buscarlos.','پدر دنبالشان می‌آید.'],
  [['Schritt 1: „Wie“ – ich suche die Art und Weise. „beim ersten Mal“ ist wichtig!','Paso 1: «Cómo»: busco la manera. ¡«La primera vez» es importante!','قدم ۱: «چطور» – دنبال روش می‌گردم. «بار اول» مهم است!'],['Schritt 2: Hänsel lässt Steine fallen. Dann: „In der Nacht leuchteten die Steine im Mondlicht.“','Paso 2: Hänsel deja caer piedras. Luego: «Por la noche las piedras brillaban a la luz de la luna.»','قدم ۲: هانسل سنگ‌ها را می‌اندازد. بعد: «شب سنگ‌ها در نور ماه می‌درخشیدند.»'],['Schritt 3: Die Brotkrumen waren beim ZWEITEN Mal – das ist die Falle!','Paso 3: Las migas de pan fueron la SEGUNDA vez: ¡esa es la trampa!','قدم ۳: خرده‌نان‌ها مال بار دوم بود – این تله است!']]],
 ['such','Doch die Vögel pickten alle auf',['Warum klappt es beim zweiten Mal nicht?','¿Por qué no funciona la segunda vez?','چرا بار دوم نتیجه نمی‌دهد؟'],['Die Vögel picken die Brotkrumen auf.','Los pájaros se comen las migas.','پرنده‌ها خرده‌نان‌ها را می‌خورند.'],['Es regnet.','Llueve.','باران می‌آید.'],['Hänsel vergisst die Steine.','Hänsel olvida las piedras.','هانسل سنگ‌ها را فراموش می‌کند.'],
  [['Schritt 1: Zwei Teile verbinden: Was hatte Hänsel beim zweiten Mal? Was passierte damit?','Paso 1: Unir dos partes: ¿qué tenía Hänsel la segunda vez? ¿Qué pasó con eso?','قدم ۱: دو تکه را وصل کن: هانسل بار دوم چه داشت؟ با آن چه شد؟'],['Schritt 2: „…nur Brotkrumen. Doch die Vögel pickten alle auf.“ Ohne Krumen kein Weg!','Paso 2: «…solo migas de pan. Pero los pájaros se las comieron todas.» ¡Sin migas, no hay camino!','قدم ۲: «…فقط خرده‌نان. اما پرنده‌ها همه را خوردند.» بدون خرده‌نان راهی نیست!']]],
 ['kopf','Doch Gretel war mutig und schlau',['Wie ist Gretel am Ende der Geschichte?','¿Cómo es Gretel al final de la historia?','گرتل در آخر داستان چگونه است؟'],['mutig und schlau','valiente y lista','شجاع و باهوش'],['ängstlich und still','miedosa y callada','ترسو و ساکت'],['gemein und frech','mala y maleducada','بدجنس و بی‌ادب'],
  [['Schritt 1: Ich suche, wie Gretel beschrieben wird. Letzte Frage – Ende!','Paso 1: Busco cómo se describe a Gretel. Última pregunta: ¡el final!','قدم ۱: دنبال توصیف گرتل می‌گردم. سؤال آخر – آخر داستان!'],['Schritt 2: Da steht es wörtlich: „Doch Gretel war mutig und schlau.“ Und was sie tut, passt dazu: Sie trickst die Hexe aus.','Paso 2: Lo pone tal cual: «Pero Gretel era valiente y lista.» Y lo que hace encaja: engaña a la bruja.','قدم ۲: دقیقاً نوشته: «اما گرتل شجاع و باهوش بود.» کاری هم که می‌کند همین را نشان می‌دهد: جادوگر را فریب می‌دهد.']]],
],
w:[['Wie sah das Häuschen im Wald aus?','¿Cómo era la casita del bosque?','خانهٔ کوچک جنگل چه شکلی بود؟'],['Das Häuschen war aus Lebkuchen, mit einem Dach aus Kuchen und Fenstern aus Zucker.','La casita era de pan de jengibre, con el tejado de pastel y las ventanas de azúcar.','خانه از نان زنجبیلی بود، با سقفی از کیک و پنجره‌هایی از شکر.'],'ein Häuschen aus Lebkuchen']});

S({n:32, l:2, e:'🐕', t:'Detektiv Wuff und der verschwundene Kuchen',
s:`Auf dem Küchentisch stand Omas Schokoladenkuchen. Doch als Oma aus dem Garten zurückkam, war der Kuchen weg! Nur ein paar Krümel lagen auf dem Boden.
„Das ist ein Fall für Detektiv Wuff!“, rief Mila. Wuff ist ihr Dackel mit der besten Nase der Stadt.
Wuff schnüffelte an den Krümeln. Dann folgte er der Spur: durch den Flur, die Treppe hinauf, bis vor die Zimmertür von Milas großem Bruder Max.
Max öffnete die Tür. Sein Mund war ganz braun. „Ich war das nicht!“, sagte er schnell. Aber Wuff bellte laut und lief unter Max’ Bett. Dort lag der halbe Kuchen auf einem Teller.
Max wurde rot. „Na gut“, murmelte er. „Ich hatte so einen Hunger.“
Zur Strafe musste Max einen neuen Kuchen backen – zusammen mit Oma. Wuff bekommt als Belohnung ein Würstchen. Fall gelöst!`,
q:[
 ['steht','Nur ein paar Krümel lagen auf dem Boden',['Was findet Oma, als sie aus dem Garten kommt?','¿Qué encuentra la abuela al volver del jardín?','مادربزرگ وقتی از باغ برمی‌گردد چه پیدا می‌کند؟'],['nur ein paar Krümel','solo unas migas','فقط چند خرده'],['einen ganzen Kuchen','un pastel entero','یک کیک کامل'],['einen Hund auf dem Tisch','un perro en la mesa','یک سگ روی میز'],null],
 ['such','durch den Flur, die Treppe hinauf',['Wohin führt die Spur?','¿Adónde lleva el rastro?','ردپا به کجا می‌رود؟'],['durch den Flur, die Treppe hinauf bis zu Max’ Zimmer','por el pasillo, escaleras arriba, hasta el cuarto de Max','از راهرو، بالای پله‌ها، تا اتاق ماکس'],['in den Garten','al jardín','به باغ'],['in den Keller','al sótano','به زیرزمین'],null],
 ['kopf','Sein Mund war ganz braun',['Welcher Hinweis verrät Max sofort?','¿Qué pista delata a Max enseguida?','کدام سرنخ ماکس را فوراً لو می‌دهد؟'],['Sein Mund ist braun von der Schokolade.','Tiene la boca marrón de chocolate.','دهانش از شکلات قهوه‌ای است.'],['Er bellt.','Ladra.','پارس می‌کند.'],['Er hat einen Teller in der Hand.','Tiene un plato en la mano.','بشقابی در دست دارد.'],null],
 ['wort','Max wurde rot',['„Max wurde rot.“ Was zeigt das?','«Max se puso rojo.» ¿Qué muestra eso?','«ماکس سرخ شد.» این چه چیزی را نشان می‌دهد؟'],['Er schämt sich.','Le da vergüenza.','خجالت می‌کشد.'],['Er hat Fieber.','Tiene fiebre.','تب دارد.'],['Er ist froh.','Está contento.','خوشحال است.'],null],
],
w:[['Was geschah zur Strafe und zur Belohnung?','¿Qué pasó como castigo y como premio?','به عنوان تنبیه و جایزه چه شد؟'],['Max musste mit Oma einen neuen Kuchen backen, und Wuff bekam ein Würstchen.','Max tuvo que hacer otro pastel con la abuela y Wuff recibió una salchicha.','ماکس باید با مادربزرگ کیک تازه می‌پخت و ووف یک سوسیس گرفت.'],['Zur Strafe musste Max einen neuen Kuchen backen','Wuff bekommt als Belohnung ein Würstchen']]});

S({n:33, l:2, e:'🐭', t:'Die Stadtmaus und die Feldmaus',
s:`Die Feldmaus wohnte in einem kleinen Loch auf dem Acker. Eines Tages bekam sie Besuch von ihrer Cousine, der Stadtmaus. Die Feldmaus servierte, was sie hatte: Körner, ein paar Beeren und eine Wurzel.
Die Stadtmaus rümpfte die Nase. „Wie kannst du nur so leben? Komm mit mir in die Stadt. Dort gibt es Käse, Kuchen und Schinken!“
Neugierig ging die Feldmaus mit. Im Haus der Stadtmaus war die Speisekammer wirklich voll. Die beiden fingen gerade an zu schmausen – da quietschte die Tür. Die Köchin kam herein! Die Mäuse rannten in ein Loch und zitterten.
Kaum hatten sie wieder angefangen zu essen, schlich die Katze herein. Wieder mussten sie flüchten.
Da sagte die Feldmaus: „Danke für alles. Aber ich gehe nach Hause. Lieber esse ich Körner in Ruhe als Kuchen mit Angst.“`,
q:[
 ['steht','Körner, ein paar Beeren und eine Wurzel',['Was gibt es bei der Feldmaus zu essen?','¿Qué hay de comer en casa del ratón de campo?','در خانهٔ موش صحرایی چه غذایی هست؟'],['Körner, Beeren und eine Wurzel','granos, bayas y una raíz','دانه، توت و یک ریشه'],['Käse und Kuchen','queso y pastel','پنیر و کیک'],['Schinken','jamón','ژامبون'],null],
 ['wort','Wie kannst du nur so leben',['Die Stadtmaus „rümpft die Nase“. Was bedeutet das?','El ratón de ciudad «arruga la nariz». ¿Qué significa?','موش شهری «دماغش را چین می‌دهد». یعنی چه؟'],['Sie findet das Essen nicht gut genug.','Le parece que la comida no es lo bastante buena.','غذا به نظرش به اندازهٔ کافی خوب نیست.'],['Sie muss niesen.','Tiene que estornudar.','باید عطسه کند.'],['Sie riecht etwas Leckeres.','Huele algo rico.','بوی چیز خوشمزه‌ای می‌شنود.'],null],
 ['such','Die Köchin kam herein',['Was stört die Mäuse beim Essen?','¿Qué molesta a los ratones mientras comen?','چه چیزی موش‌ها را موقع غذا خوردن اذیت می‌کند؟'],['zuerst die Köchin, dann die Katze','primero la cocinera y luego el gato','اول آشپز، بعد گربه'],['ein Hund','un perro','یک سگ'],['nur die Katze','solo el gato','فقط گربه'],null],
 ['kopf','Lieber esse ich Körner in Ruhe als Kuchen mit Angst',['Warum geht die Feldmaus nach Hause?','¿Por qué se vuelve a casa el ratón de campo?','چرا موش صحرایی به خانه برمی‌گردد؟'],['Sie will lieber einfaches Essen in Ruhe als gutes Essen mit Angst.','Prefiere comida sencilla tranquila que buena comida con miedo.','غذای ساده با آرامش را به غذای خوب با ترس ترجیح می‌دهد.'],['Ihr schmeckt der Käse nicht.','No le gusta el queso.','پنیر را دوست ندارد.'],['Sie ist müde.','Está cansada.','خسته است.'],null],
],
w:[['Was erzählt die Stadtmaus über das Essen in der Stadt?','¿Qué cuenta el ratón de ciudad sobre la comida de la ciudad?','موش شهری دربارهٔ غذای شهر چه می‌گوید؟'],['Die Stadtmaus erzählt, dass es in der Stadt Käse, Kuchen und Schinken gibt.','El ratón de ciudad cuenta que en la ciudad hay queso, pastel y jamón.','موش شهری می‌گوید که در شهر پنیر، کیک و ژامبون هست.'],'Dort gibt es Käse, Kuchen und Schinken']});

S({n:34, l:2, e:'🪐', t:'Ein Tag ohne Schwerkraft',
s:`Als Elif am Dienstag aufwachte, lag sie nicht im Bett. Sie schwebte unter der Zimmerdecke! Ihre Kuscheltiere flogen um sie herum wie kleine Planeten.
Im Radio sagte ein Sprecher: „Achtung! Heute gibt es keine Schwerkraft. Bitte halten Sie sich gut fest!“
Das Frühstück war ein Abenteuer. Die Milch kam als große, wackelnde Kugel aus der Tüte. Papa versuchte, sie mit einem Löffel zu fangen. Die Cornflakes schwebten durch die Küche wie Schneeflocken.
Auf dem Schulweg hielten sich alle Kinder an einem langen Seil fest. In der Pause spielten sie Fußball an der Decke der Turnhalle. Elif schoss ein Tor im Kopfstand!
Am Abend sagte der Sprecher im Radio: „Die Schwerkraft ist zurück.“ Plumps! Elif fiel auf ihr Bett. Sie lachte. „Schade“, dachte sie. „Morgen ist wieder alles normal.“`,
q:[
 ['steht','Sie schwebte unter der Zimmerdecke',['Was bemerkte Elif am Dienstag beim Aufwachen?','¿Qué notó Elif al despertarse el martes?','الیف سه‌شنبه موقع بیدار شدن متوجه چه شد؟'],['Sie schwebte unter der Zimmerdecke.','Flotaba debajo del techo.','زیر سقف معلق بود.'],['Sie war krank.','Estaba enferma.','بیمار بود.'],['Ihr Bett war weg.','Su cama había desaparecido.','تختش گم شده بود.'],null],
 ['steht','Die Milch kam als große, wackelnde Kugel aus der Tüte',['Was geschah beim Frühstück mit der Milch?','¿Qué pasó con la leche en el desayuno?','سر صبحانه برای شیر چه اتفاقی افتاد؟'],['Sie kam als wackelnde Kugel heraus.','Salió como una bola temblorosa.','به شکل یک توپ لرزان بیرون آمد.'],['Sie lief über den Tisch.','Se derramó por la mesa.','روی میز ریخت.'],['Sie war gefroren.','Estaba congelada.','یخ زده بود.'],null],
 ['wort','wie Schneeflocken',['Die Cornflakes schwebten „wie Schneeflocken“. Was will der Text damit sagen?','Los cereales flotaban «como copos de nieve». ¿Qué quiere decir el texto?','کورن‌فلکس‌ها «مثل دانه‌های برف» معلق بودند. منظور متن چیست؟'],['Sie flogen leicht und langsam durch die Luft.','Flotaban suaves y lentos por el aire.','سبک و آرام در هوا پرواز می‌کردند.'],['Sie waren kalt.','Estaban fríos.','سرد بودند.'],['Sie waren weiß.','Eran blancos.','سفید بودند.'],null],
 ['such','an einem langen Seil fest',['Wie kamen die Kinder sicher zur Schule?','¿Cómo llegaron los niños al colegio sin peligro?','بچه‌ها چطور به سلامت به مدرسه رسیدند؟'],['Sie hielten sich an einem langen Seil fest.','Se agarraban a una cuerda larga.','یک طناب بلند را محکم گرفته بودند.'],['Sie flogen mit dem Bus.','Volaron en autobús.','با اتوبوس پرواز کردند.'],['Sie blieben zu Hause.','Se quedaron en casa.','در خانه ماندند.'],null],
],
w:[['Was geschah am Abend?','¿Qué pasó por la noche?','عصر چه اتفاقی افتاد؟'],['Am Abend kam die Schwerkraft zurück und Elif fiel auf ihr Bett.','Por la noche volvió la gravedad y Elif cayó en su cama.','عصر جاذبه برگشت و الیف روی تختش افتاد.'],['Die Schwerkraft ist zurück','Elif fiel auf ihr Bett']]});

S({n:35, l:2, e:'💣', t:'Münchhausen und die Kanonenkugel',
s:`Der Baron von Münchhausen erzählte gern Geschichten. Seine Freunde sagten oft: „Das kann doch nicht wahr sein!“ Aber der Baron schwor, dass alles genau so passiert war.
Einmal war er im Krieg. Seine Armee wollte wissen, was in der feindlichen Stadt los war. Doch die Stadt hatte hohe Mauern. Niemand kam hinein.
Da hatte der Baron eine verrückte Idee. Er stellte sich neben die größte Kanone. Als die Kanonenkugel abgeschossen wurde, sprang er einfach darauf! So ritt er durch die Luft wie auf einem Pferd.
Unterwegs bekam er aber Angst. „Wenn ich in der Stadt lande, nehmen sie mich gefangen!“, dachte er. Zum Glück flog gerade eine Kanonenkugel aus der Stadt in die Gegenrichtung. Der Baron sprang hinüber – und flog zurück zu seinen Soldaten.
Was er in der Stadt gesehen hat? Das hat er leider vergessen zu erzählen.`,
q:[
 ['kopf','Das kann doch nicht wahr sein',['Was denken die Freunde über die Geschichten des Barons?','¿Qué piensan los amigos de las historias del barón?','دوستان دربارهٔ داستان‌های بارون چه فکر می‌کنند؟'],['Sie glauben, dass sie nicht wahr sind.','Creen que no son verdad.','فکر می‌کنند که راست نیستند.'],['Sie finden sie langweilig.','Les parecen aburridas.','آن‌ها را خسته‌کننده می‌دانند.'],['Sie glauben jedes Wort.','Se creen cada palabra.','همهٔ حرف‌ها را باور می‌کنند.'],null],
 ['steht','Doch die Stadt hatte hohe Mauern',['Warum kam niemand in die Stadt hinein?','¿Por qué nadie podía entrar en la ciudad?','چرا هیچ‌کس نمی‌توانست وارد شهر شود؟'],['Die Stadt hatte hohe Mauern.','La ciudad tenía murallas altas.','شهر دیوارهای بلند داشت.'],['Es war Nacht.','Era de noche.','شب بود.'],['Der Weg war zu lang.','El camino era muy largo.','راه خیلی طولانی بود.'],null],
 ['steht','sprang er einfach darauf',['Was machte der Baron, als die Kanonenkugel abgeschossen wurde?','¿Qué hizo el barón cuando dispararon la bala de cañón?','وقتی گلولهٔ توپ شلیک شد، بارون چه کرد؟'],['Er sprang auf die Kugel.','Saltó encima de la bala.','روی گلوله پرید.'],['Er versteckte sich.','Se escondió.','قایم شد.'],['Er fing die Kugel.','Atrapó la bala.','گلوله را گرفت.'],null],
 ['such','Der Baron sprang hinüber',['Wie kam der Baron zurück?','¿Cómo volvió el barón?','بارون چطور برگشت؟'],['Er sprang auf eine Kugel, die in die Gegenrichtung flog.','Saltó a una bala que volaba en dirección contraria.','روی گلوله‌ای پرید که به طرف مخالف پرواز می‌کرد.'],['Er lief zu Fuß zurück.','Volvió andando.','پیاده برگشت.'],['Ein Pferd holte ihn.','Un caballo fue a buscarlo.','یک اسب دنبالش آمد.'],null],
],
w:[['Wovor bekam der Baron unterwegs Angst?','¿De qué tuvo miedo el barón por el camino?','بارون در راه از چه ترسید؟'],['Er bekam Angst, dass sie ihn in der Stadt gefangen nehmen.','Tuvo miedo de que lo capturaran en la ciudad.','ترسید که در شهر او را اسیر کنند.'],'nehmen sie mich gefangen']});

S({n:36, l:2, e:'👩‍🍳', t:'Das Koch-Duell',
s:`In der Schule ist Projektwoche. Die Klasse 3a veranstaltet ein Koch-Duell: Team Tomate gegen Team Banane. Die Jury besteht aus dem Hausmeister, der Direktorin und dem Schulhund Bello.
Team Tomate kocht Spaghetti mit Soße. Aber Jonas kippt aus Versehen den ganzen Salzstreuer in den Topf. „Oh nein!“, ruft das Team. Schnell kochen sie neue Nudeln.
Team Banane macht Pfannkuchen. Der erste Pfannkuchen fliegt beim Wenden bis an die Decke und bleibt dort kleben. Alle lachen. Der zweite gelingt perfekt – mit Bananenscheiben und Schokolade.
Dann probiert die Jury. Der Hausmeister mag die Spaghetti. Die Direktorin mag die Pfannkuchen. Es steht unentschieden!
Jetzt muss Bello entscheiden. Er schnuppert an beiden Tellern. Dann frisst er … den Pfannkuchen von der Decke, der gerade heruntergefallen ist. Die Direktorin lacht: „Dann haben heute beide Teams gewonnen!“`,
q:[
 ['such','dem Hausmeister, der Direktorin und dem Schulhund Bello',['Wer ist in der Jury?','¿Quién forma el jurado?','داورها چه کسانی هستند؟'],['der Hausmeister, die Direktorin und der Schulhund','el conserje, la directora y el perro del cole','سرایدار، مدیر مدرسه و سگ مدرسه'],['die Eltern','los padres','پدر و مادرها'],['zwei Köche aus dem Fernsehen','dos cocineros de la tele','دو آشپز تلویزیونی'],null],
 ['steht','kippt aus Versehen den ganzen Salzstreuer in den Topf',['Was passiert bei Team Tomate?','¿Qué le pasa al equipo Tomate?','برای تیم گوجه چه اتفاقی می‌افتد؟'],['Jonas kippt zu viel Salz in den Topf.','Jonas echa demasiada sal en la olla.','یوناس زیادی نمک در قابلمه می‌ریزد.'],['Die Soße brennt an.','La salsa se quema.','سس می‌سوزد.'],['Der Topf fällt herunter.','Se cae la olla.','قابلمه می‌افتد.'],null],
 ['wort','Es steht unentschieden',['Was bedeutet „unentschieden“?','¿Qué significa «empate»?','«مساوی» یعنی چه؟'],['Beide Teams haben gleich viele Stimmen.','Los dos equipos tienen los mismos votos.','هر دو تیم به یک اندازه رأی دارند.'],['Ein Team hat gewonnen.','Ha ganado un equipo.','یک تیم برده.'],['Niemand hat gekocht.','Nadie ha cocinado.','کسی آشپزی نکرده.'],null],
 ['kopf','den Pfannkuchen von der Decke',['Warum haben am Ende beide Teams gewonnen?','¿Por qué al final ganan los dos equipos?','چرا در آخر هر دو تیم برنده می‌شوند؟'],['Bello frisst keinen der beiden Teller, sondern den Decken-Pfannkuchen.','Bello no come de ningún plato, sino la tortita del techo.','بلو از هیچ‌کدام از بشقاب‌ها نمی‌خورد، بلکه پنکیکِ سقف را می‌خورد.'],['Beide Gerichte waren gleich gut.','Los dos platos estaban igual de buenos.','هر دو غذا به یک اندازه خوب بودند.'],['Die Direktorin hat sich verzählt.','La directora contó mal.','مدیر اشتباه شمرد.'],null],
],
w:[['Was geschah mit dem ersten Pfannkuchen?','¿Qué pasó con la primera tortita?','برای اولین پنکیک چه اتفاقی افتاد؟'],['Der erste Pfannkuchen flog beim Wenden an die Decke und blieb dort kleben.','La primera tortita voló hasta el techo al darle la vuelta y se quedó pegada.','اولین پنکیک موقع برگرداندن تا سقف پرید و همان‌جا چسبید.'],'Der erste Pfannkuchen fliegt beim Wenden bis an die Decke']});

S({n:37, l:2, e:'🐑', t:'Der Junge, der „Wolf!“ rief',
s:`Ein Hirtenjunge passte jeden Tag auf die Schafe seines Dorfes auf. Die Arbeit war langweilig. Den ganzen Tag saß er nur auf der Wiese.
Eines Tages wollte er etwas Spaß haben. Er rief laut: „Hilfe! Ein Wolf! Ein Wolf!“ Alle Bauern ließen ihre Arbeit liegen und rannten mit Stöcken auf die Wiese. Aber da war kein Wolf. Der Junge lachte sich kaputt.
Eine Woche später machte er es noch einmal. Wieder kamen alle angerannt. Und wieder war kein Wolf da. Die Bauern waren sehr wütend.
Dann, an einem Abend, kam wirklich ein Wolf aus dem Wald. Er schlich sich an die Schafe heran. Der Junge schrie, so laut er konnte: „Hilfe! Ein Wolf! Diesmal wirklich!“
Aber niemand kam. Die Bauern dachten, er lügt wieder. Der Wolf jagte die Schafe in alle Richtungen.
Seitdem weiß der Junge: Wer lügt, dem glaubt man nicht – auch wenn er einmal die Wahrheit sagt.`,
q:[
 ['steht','Die Arbeit war langweilig',['Warum ruft der Junge beim ersten Mal „Wolf!“?','¿Por qué grita el chico «¡lobo!» la primera vez?','چرا پسر بار اول فریاد «گرگ!» می‌زند؟'],['Ihm ist langweilig und er will Spaß haben.','Se aburre y quiere divertirse.','حوصله‌اش سر رفته و می‌خواهد تفریح کند.'],['Er sieht einen Wolf.','Ve un lobo.','یک گرگ می‌بیند.'],['Er hat Angst.','Tiene miedo.','می‌ترسد.'],null],
 ['steht','rannten mit Stöcken auf die Wiese',['Was machen die Bauern beim ersten Mal?','¿Qué hacen los campesinos la primera vez?','کشاورزها بار اول چه می‌کنند؟'],['Sie rennen mit Stöcken auf die Wiese.','Corren al prado con palos.','با چوب به چمنزار می‌دوند.'],['Sie lachen.','Se ríen.','می‌خندند.'],['Sie bleiben zu Hause.','Se quedan en casa.','در خانه می‌مانند.'],null],
 ['kopf','Die Bauern waren sehr wütend',['Wie fühlen sich die Bauern nach dem zweiten Mal?','¿Cómo se sienten los campesinos después de la segunda vez?','کشاورزها بعد از بار دوم چه حسی دارند؟'],['wütend','enfadados','عصبانی'],['froh','contentos','خوشحال'],['müde','cansados','خسته'],null],
 ['such','Die Bauern dachten, er lügt wieder',['Warum kommt beim echten Wolf niemand?','¿Por qué nadie viene cuando llega el lobo de verdad?','چرا وقتی گرگ واقعی می‌آید هیچ‌کس نمی‌آید؟'],['Die Bauern denken, er lügt wieder.','Los campesinos creen que miente otra vez.','کشاورزها فکر می‌کنند دوباره دروغ می‌گوید.'],['Sie hören ihn nicht.','No le oyen.','صدایش را نمی‌شنوند.'],['Sie schlafen schon.','Ya están dormidos.','خواب هستند.'],null],
],
w:[['Was hat der Junge gelernt?','¿Qué ha aprendido el chico?','پسر چه یاد گرفته؟'],['Der Junge hat gelernt, dass man einem Lügner nicht glaubt, auch wenn er die Wahrheit sagt.','El chico ha aprendido que a un mentiroso no se le cree, aunque diga la verdad.','پسر یاد گرفته که حرف دروغگو را باور نمی‌کنند، حتی وقتی راست می‌گوید.'],'Wer lügt, dem glaubt man nicht']});

S({n:38, l:2, e:'🌧️', t:'Das Spiel im Schlamm',
s:`Am Samstag hatte die F-Jugend vom FC Seeblick ein wichtiges Spiel. Doch es regnete seit dem Morgen. Der Platz war ein einziges Schlammfeld.
„Wir spielen trotzdem!“, entschied der Schiedsrichter. Die Kinder jubelten.
Schon nach fünf Minuten waren alle von oben bis unten braun. Man konnte die beiden Mannschaften kaum noch unterscheiden! Ilja passte den Ball dreimal zu einem Spieler der anderen Mannschaft – weil alle Trikots gleich aussahen.
Der Ball blieb immer wieder in den Pfützen stecken. Einmal rutschte der Torwart aus und schlitterte auf dem Bauch bis zur Mittellinie.
In der letzten Minute stand es noch 0 zu 0. Da schoss Ilja aus großer Entfernung. Der Ball flog, landete in einer Pfütze kurz vor dem Tor – und rollte ganz langsam über die Linie. Tor!
Nach dem Spiel spritzte der Trainer alle mit dem Gartenschlauch ab. Erst jetzt sahen sie, wer gewonnen hatte.`,
q:[
 ['steht','Der Platz war ein einziges Schlammfeld',['Wie sah der Fußballplatz aus?','¿Cómo estaba el campo de fútbol?','زمین فوتبال چه شکلی بود؟'],['Er war ein Schlammfeld.','Era un barrizal.','پر از گِل بود.'],['Er war voller Schnee.','Estaba lleno de nieve.','پر از برف بود.'],['Er war trocken.','Estaba seco.','خشک بود.'],null],
 ['steht','entschied der Schiedsrichter',['Was entschied der Schiedsrichter?','¿Qué decidió el árbitro?','داور چه تصمیمی گرفت؟'],['Dass trotzdem gespielt wird.','Que se jugaba de todas formas.','که با این حال بازی کنند.'],['Dass das Spiel ausfällt.','Que se suspendía el partido.','که بازی لغو شود.'],['Dass alle nach Hause gehen.','Que todos se fueran a casa.','که همه به خانه بروند.'],null],
 ['such','weil alle Trikots gleich aussahen',['Warum passte Ilja zu einem Spieler der anderen Mannschaft?','¿Por qué Ilja pasó a un jugador del otro equipo?','چرا ایلیا به بازیکن تیم مقابل پاس داد؟'],['Alle Trikots waren braun vom Schlamm und sahen gleich aus.','Todas las camisetas estaban marrones de barro y parecían iguales.','همهٔ پیراهن‌ها از گِل قهوه‌ای بودند و شبیه هم شده بودند.'],['Er wollte nett sein.','Quería ser amable.','می‌خواست مهربان باشد.'],['Er hatte keine Brille.','No llevaba gafas.','عینک نداشت.'],null],
 ['steht','rollte ganz langsam über die Linie',['Wie fiel das Tor in der letzten Minute?','¿Cómo fue el gol en el último minuto?','گل دقیقهٔ آخر چطور زده شد؟'],['Der Ball rollte langsam aus einer Pfütze über die Linie.','El balón salió de un charco y cruzó la línea despacito.','توپ آرام از یک چاله آب از خط رد شد.'],['Der Torwart schoss ein Eigentor.','El portero metió gol en propia puerta.','دروازه‌بان گل به خودی زد.'],['Ilja köpfte den Ball ins Tor.','Ilja metió el balón de cabeza.','ایلیا با سر گل زد.'],null],
],
w:[['Was geschah nach dem Spiel?','¿Qué pasó después del partido?','بعد از بازی چه شد؟'],['Der Trainer spritzte alle mit dem Gartenschlauch ab.','El entrenador los limpió a todos con la manguera.','مربی همه را با شلنگ باغ شست.'],'spritzte der Trainer alle mit dem Gartenschlauch ab']});

S({n:39, l:2, e:'🏛️', t:'Die Schildbürger und das Licht',
s:`In der Stadt Schilda wohnten die Schildbürger. Sie hielten sich für sehr klug, aber sie machten die dümmsten Sachen.
Einmal bauten sie ein neues Rathaus. Es wurde groß und prächtig. Doch als sie hineingingen, war es drinnen stockdunkel. Sie hatten die Fenster vergessen!
Die Schildbürger überlegten lange. Dann hatte der Bürgermeister eine Idee: „Wir tragen das Licht einfach hinein!“
Am nächsten Tag stellten sich alle mit Säcken, Eimern und Körben vor das Rathaus in die Sonne. Sie schaufelten das Sonnenlicht in die Säcke und banden sie fest zu. Dann rannten sie hinein und öffneten die Säcke. Aber es blieb dunkel.
So machten sie es eine ganze Woche lang. Endlich kam ein Wanderer vorbei. „Warum macht ihr nicht einfach ein Loch in die Wand?“, fragte er.
Die Schildbürger staunten. Darauf wären sie nie gekommen!`,
q:[
 ['kopf','aber sie machten die dümmsten Sachen',['Wie waren die Schildbürger wirklich?','¿Cómo eran de verdad los de Schilda?','مردم شیلدا واقعاً چطور بودند؟'],['Sie dachten, sie sind klug, waren aber dumm.','Se creían listos, pero eran tontos.','فکر می‌کردند باهوش‌اند ولی نادان بودند.'],['Sie waren sehr klug.','Eran muy listos.','خیلی باهوش بودند.'],['Sie waren faul.','Eran vagos.','تنبل بودند.'],null],
 ['steht','Sie hatten die Fenster vergessen',['Warum war es im Rathaus dunkel?','¿Por qué estaba oscuro el ayuntamiento?','چرا ساختمان شهرداری تاریک بود؟'],['Sie hatten die Fenster vergessen.','Habían olvidado las ventanas.','پنجره‌ها را فراموش کرده بودند.'],['Es war Nacht.','Era de noche.','شب بود.'],['Die Lampen waren kaputt.','Las lámparas estaban rotas.','لامپ‌ها خراب بودند.'],null],
 ['such','Sie schaufelten das Sonnenlicht in die Säcke',['Wie wollten sie das Licht ins Rathaus bringen?','¿Cómo querían meter la luz en el ayuntamiento?','چطور می‌خواستند نور را به شهرداری ببرند؟'],['Sie schaufelten Sonnenlicht in Säcke und trugen sie hinein.','Metían luz del sol en sacos y los llevaban dentro.','نور خورشید را در کیسه می‌ریختند و به داخل می‌بردند.'],['Sie bauten Fenster.','Construyeron ventanas.','پنجره ساختند.'],['Sie kauften Kerzen.','Compraron velas.','شمع خریدند.'],null],
 ['steht','eine ganze Woche lang',['Wie lange trugen sie Licht in Säcken?','¿Cuánto tiempo llevaron luz en sacos?','چه مدت نور را در کیسه می‌بردند؟'],['eine ganze Woche','una semana entera','یک هفتهٔ تمام'],['einen Tag','un día','یک روز'],['ein Jahr','un año','یک سال'],null],
],
w:[['Welche Idee hatte der Wanderer?','¿Qué idea tuvo el caminante?','رهگذر چه فکری داشت؟'],['Der Wanderer schlug vor, einfach ein Loch in die Wand zu machen.','El caminante propuso hacer simplemente un agujero en la pared.','رهگذر پیشنهاد کرد که ساده یک سوراخ در دیوار درست کنند.'],'Warum macht ihr nicht einfach ein Loch in die Wand']});

S({n:40, l:2, e:'🌳', t:'Das Geheimnis im Baumhaus',
s:`Lea und ihr Freund Kemal hatten ein Baumhaus im Garten. Es war ihr Hauptquartier. Niemand durfte hinein, ohne das Passwort zu sagen: „Krokodil-Pudding“.
Eines Morgens fanden sie dort eine Überraschung. Auf dem Tisch lag ein Zettel. Darauf stand in krakeliger Schrift: „Danke für das Dach. Ich komme heute Nacht wieder.“
„Jemand war in unserem Baumhaus!“, flüsterte Kemal. Die beiden beschlossen, in der Nacht Wache zu halten. Sie versteckten sich mit Taschenlampen im Gebüsch.
Um elf Uhr raschelte es. Etwas kletterte die Leiter hinauf. Lea leuchtete mit der Lampe: Ein Eichhörnchen! Es trug eine Nuss im Mund und verschwand im Baumhaus.
Am nächsten Tag lachten Lea und Kemal. Ihr großer Bruder Tom hatte den Zettel geschrieben, um sie zu ärgern. Aber das Eichhörnchen wohnte wirklich dort. Es hatte in der Ecke ein Nest gebaut.
Ab jetzt hatte das Hauptquartier drei Mitglieder.`,
q:[
 ['steht','Krokodil-Pudding',['Wie heißt das Passwort für das Baumhaus?','¿Cuál es la contraseña de la casa del árbol?','رمز خانهٔ درختی چیست؟'],['Krokodil-Pudding','pudin de cocodrilo','پودینگ تمساح'],['Hauptquartier','cuartel general','ستاد'],['Eichhörnchen','ardilla','سنجاب'],null],
 ['such','Danke für das Dach',['Was stand auf dem Zettel?','¿Qué ponía en la nota?','روی یادداشت چه نوشته بود؟'],['Danke für das Dach, ich komme heute Nacht wieder.','Gracias por el techo, vuelvo esta noche.','ممنون برای سقف، امشب دوباره می‌آیم.'],['Das Passwort ist falsch.','La contraseña es incorrecta.','رمز اشتباه است.'],['Kommt sofort nach Hause.','Venid a casa enseguida.','فوراً به خانه بیایید.'],null],
 ['steht','beschlossen, in der Nacht Wache zu halten',['Was beschlossen Lea und Kemal?','¿Qué decidieron Lea y Kemal?','لئا و کمال چه تصمیمی گرفتند؟'],['in der Nacht Wache zu halten','vigilar por la noche','شب نگهبانی بدهند'],['das Baumhaus abzureißen','derribar la casa del árbol','خانهٔ درختی را خراب کنند'],['die Polizei zu rufen','llamar a la policía','پلیس را خبر کنند'],null],
 ['kopf','Ihr großer Bruder Tom hatte den Zettel geschrieben',['Wer hat den Zettel wirklich geschrieben?','¿Quién escribió de verdad la nota?','چه کسی واقعاً یادداشت را نوشته بود؟'],['ihr großer Bruder Tom','su hermano mayor Tom','برادر بزرگشان، تام'],['das Eichhörnchen','la ardilla','سنجاب'],['Kemal','Kemal','کمال'],null],
],
w:[['Was beobachtete Lea mit der Taschenlampe?','¿Qué observó Lea con la linterna?','لئا با چراغ‌قوه چه چیزی را دید؟'],['Lea beobachtete ein Eichhörnchen mit einer Nuss im Mund, das ins Baumhaus kletterte.','Lea vio una ardilla con una nuez en la boca que trepaba a la casa del árbol.','لئا سنجابی را دید که گردویی در دهان داشت و از خانهٔ درختی بالا می‌رفت.'],'Ein Eichhörnchen!']});

S({n:41, l:2, e:'🦢', t:'Das hässliche Entlein',
s:`Auf einem Bauernhof brütete eine Ente ihre Eier aus. Eines Tages krachte es, und kleine gelbe Küken schlüpften. Nur das größte Ei brauchte länger. Daraus kam ein großes, graues Küken. „Wie hässlich!“, schnatterten die anderen Enten.
Alle ärgerten das graue Entlein. Die Hühner pickten es, die Kinder lachten es aus. Sogar seine Geschwister wollten nicht mit ihm spielen. Da lief es traurig davon.
Den ganzen Winter versteckte es sich allein im Schilf am See. Es fror und hatte oft Hunger.
Als der Frühling kam, sah das Entlein auf dem See wunderschöne weiße Vögel. „Die werden mich bestimmt auch auslachen“, dachte es und senkte den Kopf. Da sah es sein Spiegelbild im Wasser. Es war gar kein graues Entlein mehr. Es war ein prächtiger weißer Schwan!
Die anderen Schwäne begrüßten ihn freundlich. Und der junge Schwan war so glücklich wie noch nie.`,
q:[
 ['steht','Daraus kam ein großes, graues Küken',['Was war an dem letzten Küken anders?','¿Qué tenía de diferente el último polluelo?','جوجهٔ آخر چه فرقی داشت؟'],['Es war groß und grau.','Era grande y gris.','بزرگ و خاکستری بود.'],['Es war klein und gelb.','Era pequeño y amarillo.','کوچک و زرد بود.'],['Es konnte schon fliegen.','Ya sabía volar.','از قبل می‌توانست پرواز کند.'],null],
 ['such','Die Hühner pickten es, die Kinder lachten es aus',['Wer ärgerte das Entlein?','¿Quién molestaba al patito?','چه کسانی جوجه‌اردک را اذیت می‌کردند؟'],['die Hühner, die Kinder und seine Geschwister','las gallinas, los niños y sus hermanos','مرغ‌ها، بچه‌ها و خواهر برادرهایش'],['nur die Schwäne','solo los cisnes','فقط قوها'],['niemand','nadie','هیچ‌کس'],null],
 ['steht','im Schilf am See',['Wo versteckte es sich im Winter?','¿Dónde se escondió en invierno?','در زمستان کجا قایم شد؟'],['im Schilf am See','entre los juncos del lago','در نیزار کنار دریاچه'],['im Stall','en el establo','در طویله'],['bei den Kindern','con los niños','پیش بچه‌ها'],null],
 ['kopf','Da sah es sein Spiegelbild im Wasser',['Wie merkte das Entlein, dass es ein Schwan war?','¿Cómo se dio cuenta el patito de que era un cisne?','جوجه‌اردک چطور فهمید که قوست؟'],['Es sah sein Spiegelbild im Wasser.','Vio su reflejo en el agua.','تصویرش را در آب دید.'],['Die Mutter erzählte es ihm.','Se lo contó su madre.','مادرش به او گفت.'],['Es konnte plötzlich singen.','De repente sabía cantar.','ناگهان توانست آواز بخواند.'],null],
],
w:[['Was dachte das Entlein, als es die weißen Vögel sah?','¿Qué pensó el patito al ver los pájaros blancos?','جوجه‌اردک وقتی پرنده‌های سفید را دید چه فکر کرد؟'],['Es dachte, dass die weißen Vögel es auch auslachen werden.','Pensó que los pájaros blancos también se reirían de él.','فکر کرد که پرنده‌های سفید هم به او می‌خندند.'],'Die werden mich bestimmt auch auslachen']});

S({n:42, l:2, e:'⏰', t:'Die Zeitmaschine im Keller',
s:`Opa Willi ist Erfinder. In seinem Keller stehen hundert seltsame Maschinen. Die seltsamste sieht aus wie eine Telefonzelle mit vielen Knöpfen. „Das ist meine Zeitmaschine“, sagt Opa. „Aber sie funktioniert nicht.“
Als Opa Kaffee kocht, drückt Finn heimlich auf den roten Knopf. Es blitzt und zischt. Plötzlich steht Finn in einem Wald mit riesigen Farnen. Ein Dinosaurier mit langem Hals schaut ihn neugierig an!
Finn rennt zurück in die Maschine und drückt den blauen Knopf. Jetzt steht er auf einer Straße voller Ritter und Pferde. Ein Ritter ruft: „Halt! Wer bist du?“
Schnell drückt Finn den grünen Knopf. Es blitzt – und er ist wieder in Opas Keller.
Opa kommt mit zwei Tassen Kakao herunter. „Na, hast du dich gelangweilt?“, fragt er. Finn schüttelt den Kopf. Aus seiner Hosentasche fällt ein riesiges Farnblatt.`,
q:[
 ['steht','wie eine Telefonzelle mit vielen Knöpfen',['Wie sieht die Zeitmaschine aus?','¿Cómo es la máquina del tiempo?','ماشین زمان چه شکلی است؟'],['wie eine Telefonzelle mit vielen Knöpfen','como una cabina de teléfono con muchos botones','مثل باجهٔ تلفن با دکمه‌های زیاد'],['wie ein Auto','como un coche','مثل ماشین'],['wie eine Uhr','como un reloj','مثل ساعت'],null],
 ['steht','Als Opa Kaffee kocht',['Wann drückt Finn auf den Knopf?','¿Cuándo pulsa Finn el botón?','فین کی دکمه را فشار می‌دهد؟'],['als Opa Kaffee kocht','cuando el abuelo hace café','وقتی پدربزرگ قهوه درست می‌کند'],['als Opa schläft','cuando el abuelo duerme','وقتی پدربزرگ خواب است'],['als Opa es ihm erlaubt','cuando el abuelo le deja','وقتی پدربزرگ اجازه می‌دهد'],null],
 ['such','den blauen Knopf',['In welcher Reihenfolge drückt Finn die Knöpfe?','¿En qué orden pulsa Finn los botones?','فین دکمه‌ها را به چه ترتیبی فشار می‌دهد؟'],['rot → blau → grün','rojo → azul → verde','قرمز ← آبی ← سبز'],['grün → blau → rot','verde → azul → rojo','سبز ← آبی ← قرمز'],['blau → rot → grün','azul → rojo → verde','آبی ← قرمز ← سبز'],null],
 ['kopf','Aus seiner Hosentasche fällt ein riesiges Farnblatt',['Was beweist, dass Finn wirklich in der Zeit gereist ist?','¿Qué demuestra que Finn viajó de verdad en el tiempo?','چه چیزی ثابت می‌کند که فین واقعاً به سفر زمان رفته؟'],['Ein riesiges Farnblatt aus der Dino-Zeit fällt aus seiner Tasche.','Se le cae del bolsillo una hoja de helecho gigante de la época de los dinosaurios.','یک برگ سرخس غول‌پیکر از دوران دایناسورها از جیبش می‌افتد.'],['Er hat ein Ritter-Schwert.','Tiene una espada de caballero.','یک شمشیر شوالیه دارد.'],['Opa erzählt es.','Lo cuenta el abuelo.','پدربزرگ تعریف می‌کند.'],null],
],
w:[['Was beobachtete Finn im Wald mit den riesigen Farnen?','¿Qué vio Finn en el bosque de helechos gigantes?','فین در جنگل سرخس‌های غول‌پیکر چه دید؟'],['Finn sah einen Dinosaurier mit langem Hals, der ihn neugierig anschaute.','Finn vio un dinosaurio de cuello largo que le miraba con curiosidad.','فین یک دایناسور گردن‌دراز دید که با کنجکاوی نگاهش می‌کرد.'],'Ein Dinosaurier mit langem Hals schaut ihn neugierig an']});

S({n:43, l:2, e:'🦉', t:'Till Eulenspiegel und der lesende Esel',
s:`Till Eulenspiegel war ein Spaßmacher. Er zog von Stadt zu Stadt und legte die Leute herein.
Einmal kam er in die Stadt Erfurt. Dort gab es eine berühmte Universität mit vielen klugen Professoren. Till prahlte: „Ich kann jedem etwas beibringen – sogar einem Esel das Lesen!“
Die Professoren lachten. „Gut“, sagten sie. „Du bekommst einen Esel und Geld für das Futter. Aber wenn der Esel nicht lesen lernt, musst du alles zurückzahlen.“
Till nahm den Esel mit in einen Stall. Er legte ein altes Buch in die Futterkrippe. Zwischen die Seiten streute er Hafer. Der Esel blätterte mit dem Maul die Seiten um, um an den Hafer zu kommen.
Nach ein paar Wochen kamen die Professoren. Till legte ein Buch ohne Hafer hin. Der Esel blätterte hungrig die Seiten um und schrie laut: „I-A! I-A!“
„Seht ihr?“, sagte Till. „Er kann schon zwei Buchstaben lesen: I und A!“ Die Professoren schauten sich verblüfft an.`,
q:[
 ['steht','Er zog von Stadt zu Stadt und legte die Leute herein',['Was machte Till Eulenspiegel gern?','¿Qué le gustaba hacer a Till Eulenspiegel?','تیل اویلن‌اشپیگل دوست داشت چه کار کند؟'],['Er legte Leute herein.','Engañaba a la gente.','مردم را سر کار می‌گذاشت.'],['Er unterrichtete an der Universität.','Daba clases en la universidad.','در دانشگاه درس می‌داد.'],['Er züchtete Esel.','Criaba burros.','الاغ پرورش می‌داد.'],null],
 ['wort','sogar einem Esel das Lesen',['Till „prahlte“. Was bedeutet das?','Till «presumía». ¿Qué significa?','تیل «لاف می‌زد». یعنی چه؟'],['Er gab an und tat ganz toll.','Se daba importancia.','خودش را بزرگ جلوه می‌داد.'],['Er flüsterte.','Susurraba.','پچ‌پچ می‌کرد.'],['Er weinte.','Lloraba.','گریه می‌کرد.'],null],
 ['such','Zwischen die Seiten streute er Hafer',['Wie brachte Till dem Esel das Umblättern bei?','¿Cómo enseñó Till al burro a pasar páginas?','تیل چطور ورق زدن را به الاغ یاد داد؟'],['Er streute Hafer zwischen die Seiten.','Echaba avena entre las páginas.','لای صفحه‌ها جو ریخت.'],['Er las ihm jeden Tag vor.','Le leía cada día.','هر روز برایش کتاب می‌خواند.'],['Er schimpfte mit ihm.','Le regañaba.','دعوایش می‌کرد.'],null],
 ['kopf','Er kann schon zwei Buchstaben lesen',['Warum ist der Trick lustig?','¿Por qué es gracioso el truco?','چرا این حقه خنده‌دار است؟'],['Der Esel schreit nur „I-A“ wie immer, aber Till nennt es Lesen.','El burro solo rebuzna «I-A» como siempre, pero Till dice que lee.','الاغ فقط مثل همیشه «عَر عَر» می‌کند، ولی تیل اسمش را خواندن می‌گذارد.'],['Der Esel kann wirklich lesen.','El burro sabe leer de verdad.','الاغ واقعاً خواندن بلد است.'],['Die Professoren lesen dem Esel vor.','Los profesores le leen al burro.','استادها برای الاغ کتاب می‌خوانند.'],null],
],
w:[['Was sagten die Professoren zu Tills Wette?','¿Qué dijeron los profesores sobre la apuesta de Till?','استادها دربارهٔ شرط تیل چه گفتند؟'],['Sie sagten, Till muss alles zurückzahlen, wenn der Esel nicht lesen lernt.','Dijeron que Till tendría que devolverlo todo si el burro no aprendía a leer.','گفتند اگر الاغ خواندن یاد نگیرد، تیل باید همه چیز را پس بدهد.'],'musst du alles zurückzahlen']});

S({n:44, l:2, e:'🍪', t:'Geheimmission Keksdose',
s:`Die Keksdose steht ganz oben auf dem Küchenschrank. Mama hat gesagt: „Die Kekse sind für Sonntag!“ Aber heute ist erst Freitag.
Die Geschwister Sami und Nora planen eine Geheimmission. Codename: „Operation Krümel“. Sami ist der Kletterer, Nora passt auf.
Um drei Uhr ist Mama im Garten. Nora steht am Fenster und flüstert in ihr Walkie-Talkie: „Luft ist rein!“ Sami schiebt einen Stuhl an den Schrank und stellt einen Kochtopf darauf. Er klettert vorsichtig hinauf.
Gerade als er die Dose berührt, ruft Nora: „Achtung, Mama kommt!“ Sami will schnell hinunter – aber der Topf wackelt. Scheppernd fallen Sami, Topf und Keksdose auf den Boden.
Mama steht in der Tür. Die Kinder sitzen in einem Berg aus Keksen. Für einen Moment ist es ganz still. Dann muss Mama lachen. „Na gut“, sagt sie. „Kaputte Kekse muss man sofort essen.“`,
q:[
 ['steht','Die Kekse sind für Sonntag',['Für wann sind die Kekse eigentlich gedacht?','¿Para cuándo son en realidad las galletas?','بیسکویت‌ها در اصل برای کی هستند؟'],['für Sonntag','para el domingo','برای یکشنبه'],['für Freitag','para el viernes','برای جمعه'],['für Omas Geburtstag','para el cumpleaños de la abuela','برای تولد مادربزرگ'],null],
 ['such','Sami ist der Kletterer, Nora passt auf',['Welche Aufgaben haben Sami und Nora?','¿Qué tareas tienen Sami y Nora?','سامی و نورا چه وظیفه‌ای دارند؟'],['Sami klettert, Nora passt auf.','Sami trepa y Nora vigila.','سامی بالا می‌رود، نورا مراقبت می‌کند.'],['Nora klettert, Sami passt auf.','Nora trepa y Sami vigila.','نورا بالا می‌رود، سامی مراقبت می‌کند.'],['Beide klettern.','Trepan los dos.','هر دو بالا می‌روند.'],null],
 ['wort','Luft ist rein',['Nora sagt: „Luft ist rein!“ Was meint sie?','Nora dice: «¡vía libre!». ¿Qué quiere decir?','نورا می‌گوید: «هوا پاک است!» منظورش چیست؟'],['Niemand ist da, der sie erwischen kann.','No hay nadie que los pueda pillar.','کسی نیست که آن‌ها را بگیرد.'],['Das Fenster ist geputzt.','La ventana está limpia.','پنجره تمیز است.'],['Es riecht gut.','Huele bien.','بوی خوبی می‌آید.'],null],
 ['steht','aber der Topf wackelt',['Warum fällt Sami herunter?','¿Por qué se cae Sami?','چرا سامی می‌افتد؟'],['Der Topf wackelt, als er schnell hinunter will.','La olla se tambalea cuando quiere bajar deprisa.','وقتی می‌خواهد زود پایین بیاید، قابلمه تکان می‌خورد.'],['Nora schubst ihn.','Nora le empuja.','نورا هلش می‌دهد.'],['Mama zieht ihn herunter.','Mamá le baja.','مامان او را پایین می‌کشد.'],null],
],
w:[['Was entscheidet Mama am Ende?','¿Qué decide mamá al final?','مامان در آخر چه تصمیمی می‌گیرد؟'],['Mama entscheidet, dass die kaputten Kekse sofort gegessen werden dürfen.','Mamá decide que las galletas rotas se pueden comer enseguida.','مامان تصمیم می‌گیرد که بیسکویت‌های شکسته را همان موقع بخورند.'],'Kaputte Kekse muss man sofort essen']});

S({n:45, l:2, e:'🐐', t:'Der Wolf und die sieben Geißlein',
s:`Eine Ziegenmutter hatte sieben Geißlein. Eines Tages musste sie in den Wald, um Futter zu holen. „Macht niemandem die Tür auf!“, warnte sie. „Der Wolf hat eine raue Stimme und schwarze Pfoten.“
Bald klopfte es. „Macht auf, ich bin eure Mutter!“, rief eine raue Stimme. „Nein, du bist der Wolf!“, riefen die Geißlein.
Der Wolf aß ein Stück Kreide, damit seine Stimme fein wurde. Aber die Geißlein sahen seine schwarzen Pfoten am Fenster. Da ging der Wolf zum Bäcker und zum Müller und ließ sich die Pfoten mit Teig und Mehl weiß machen.
Jetzt öffneten die Geißlein die Tür. Der Wolf stürzte herein und verschluckte sechs von ihnen. Nur das jüngste versteckte sich im Uhrkasten.
Als die Mutter heimkam, fand sie den Wolf schnarchend auf der Wiese. Sie schnitt ihm den Bauch auf, und alle sechs Geißlein sprangen lebendig heraus. Dann füllten sie seinen Bauch mit Steinen. Als der Wolf am Brunnen trinken wollte, zogen ihn die schweren Steine ins Wasser.`,
q:[
 ['such','Der Wolf hat eine raue Stimme und schwarze Pfoten',['Woran sollen die Geißlein den Wolf erkennen?','¿Cómo deben reconocer los cabritillos al lobo?','بزغاله‌ها گرگ را از روی چه باید بشناسند؟'],['an der rauen Stimme und den schwarzen Pfoten','por la voz ronca y las patas negras','از صدای زمخت و پنجه‌های سیاه'],['an den großen Ohren','por las orejas grandes','از گوش‌های بزرگ'],['an seinem Geruch','por su olor','از بویش'],null],
 ['steht','damit seine Stimme fein wurde',['Warum aß der Wolf ein Stück Kreide?','¿Por qué se comió el lobo un trozo de tiza?','چرا گرگ یک تکه گچ خورد؟'],['Damit seine Stimme fein wird.','Para que su voz fuera fina.','تا صدایش نازک شود.'],['Weil er Hunger hatte.','Porque tenía hambre.','چون گرسنه بود.'],['Damit seine Pfoten weiß werden.','Para que sus patas se pusieran blancas.','تا پنجه‌هایش سفید شوند.'],null],
 ['such','mit Teig und Mehl weiß machen',['Wer half dem Wolf, die Pfoten weiß zu machen?','¿Quién ayudó al lobo a blanquear sus patas?','چه کسانی به گرگ کمک کردند پنجه‌هایش را سفید کند؟'],['der Bäcker und der Müller','el panadero y el molinero','نانوا و آسیابان'],['die Ziegenmutter','la mamá cabra','مادر بز'],['das jüngste Geißlein','el cabritillo más pequeño','کوچک‌ترین بزغاله'],null],
 ['steht','im Uhrkasten',['Wo versteckte sich das jüngste Geißlein?','¿Dónde se escondió el cabritillo más pequeño?','کوچک‌ترین بزغاله کجا قایم شد؟'],['im Uhrkasten','en la caja del reloj','در جعبهٔ ساعت'],['unter dem Bett','debajo de la cama','زیر تخت'],['im Brunnen','en el pozo','در چاه'],null],
],
w:[['Was geschah mit dem Wolf am Ende?','¿Qué le pasó al lobo al final?','در آخر چه بر سر گرگ آمد؟'],['Die schweren Steine in seinem Bauch zogen den Wolf in den Brunnen.','Las piedras pesadas de su barriga arrastraron al lobo al pozo.','سنگ‌های سنگین داخل شکمش گرگ را به داخل چاه کشیدند.'],'zogen ihn die schweren Steine ins Wasser']});

S({n:46, l:2, e:'👸', t:'Die Prinzessin auf der Erbse', g:1,
s:`Es war einmal ein Prinz, der wollte eine echte Prinzessin heiraten. Er reiste durch die ganze Welt. Viele Mädchen sagten, sie seien Prinzessinnen. Aber immer war etwas nicht richtig. Traurig kam der Prinz wieder nach Hause.
Eines Abends gab es ein schreckliches Gewitter. Es blitzte und donnerte, und der Regen strömte herunter. Da klopfte es am Schlosstor. Draußen stand ein Mädchen. Das Wasser lief ihr aus den Haaren und aus den Schuhen. „Ich bin eine echte Prinzessin“, sagte sie.
„Das werden wir ja sehen“, dachte die alte Königin. Sie legte heimlich eine einzige kleine Erbse auf den Boden des Bettes. Darauf stapelte sie zwanzig Matratzen und zwanzig Federbetten.
Am Morgen fragte die Königin: „Wie hast du geschlafen?“ – „Ganz schrecklich!“, sagte das Mädchen. „Ich habe kaum ein Auge zugemacht. Ich lag auf etwas Hartem und bin jetzt ganz grün und blau!“
Da wussten alle: Nur eine echte Prinzessin kann so empfindlich sein. Der Prinz heiratete sie. Und die Erbse kam ins Museum.`,
q:[
 ['steht','Aber immer war etwas nicht richtig',['Warum kam der Prinz traurig von seiner Reise zurück?','¿Por qué volvió triste el príncipe de su viaje?','چرا شاهزاده غمگین از سفر برگشت؟'],['Er hatte keine echte Prinzessin gefunden.','No había encontrado una princesa de verdad.','یک شاهزاده‌خانم واقعی پیدا نکرده بود.'],['Er war krank.','Estaba enfermo.','بیمار بود.'],['Es gab ein Gewitter.','Hubo una tormenta.','طوفان شد.'],
  [['Schritt 1: „Warum“ – ich suche einen Grund. Schlüsselwörter: „traurig“ und „nach Hause“.','Paso 1: «Por qué»: busco una razón. Palabras clave: «triste» y «a casa».','قدم ۱: «چرا» – دنبال دلیل. کلمه‌های کلیدی: «غمگین» و «خانه».'],['Schritt 2: „Traurig kam der Prinz wieder nach Hause.“ Der Grund steht im Satz davor!','Paso 2: «El príncipe volvió triste a casa.» ¡La razón está en la frase de antes!','قدم ۲: «شاهزاده غمگین به خانه برگشت.» دلیل در جملهٔ قبلی است!'],['Schritt 3: „Aber immer war etwas nicht richtig.“ Das heißt: Keine war eine echte Prinzessin.','Paso 3: «Pero siempre había algo que no estaba bien.» Es decir: ninguna era una princesa de verdad.','قدم ۳: «اما همیشه چیزی درست نبود.» یعنی: هیچ‌کدام شاهزاده‌خانم واقعی نبود.'],['Schritt 4: Das Gewitter kommt erst SPÄTER – also nicht der Grund.','Paso 4: La tormenta viene DESPUÉS, así que no es la razón.','قدم ۴: طوفان بعداً می‌آید – پس دلیل نیست.']]],
 ['such','Das Wasser lief ihr aus den Haaren',['Wie sah das Mädchen am Schlosstor aus?','¿Cómo estaba la chica en la puerta del castillo?','دختر جلوی دروازهٔ قصر چه شکلی بود؟'],['Sie war klatschnass vom Regen.','Estaba empapada por la lluvia.','از باران خیس آب بود.'],['Sie trug eine Krone.','Llevaba una corona.','تاج سرش بود.'],['Sie war ganz grün und blau.','Estaba llena de moratones.','کبود بود.'],
  [['Schritt 1: „Wie sah … aus?“ – ich suche eine Beschreibung. Schlüsselwort: „Schlosstor“.','Paso 1: «¿Cómo estaba?»: busco una descripción. Palabra clave: «puerta del castillo».','قدم ۱: «چه شکلی بود؟» – دنبال توصیف. کلمهٔ کلیدی: «دروازهٔ قصر».'],['Schritt 2: Nach „Schlosstor“ steht: „Das Wasser lief ihr aus den Haaren und aus den Schuhen.“','Paso 2: Después de «puerta del castillo» pone: «el agua le chorreaba del pelo y de los zapatos».','قدم ۲: بعد از «دروازهٔ قصر» نوشته: «آب از موها و کفش‌هایش می‌ریخت.»'],['Schritt 3: Mit eigenen Worten: Sie war klatschnass. „Grün und blau“ ist erst am Morgen – Falle!','Paso 3: Con mis palabras: estaba empapada. Lo de los moratones es por la mañana: ¡trampa!','قدم ۳: با کلمه‌های خودم: خیس آب بود. «کبودی» مال صبح است – تله!']]],
 ['steht','eine einzige kleine Erbse',['Was legte die Königin heimlich ins Bett?','¿Qué puso la reina en secreto en la cama?','ملکه پنهانی در تخت چه گذاشت؟'],['eine kleine Erbse','un guisante pequeño','یک نخود کوچک'],['einen Stein','una piedra','یک سنگ'],['eine Krone','una corona','یک تاج'],
  [['Schritt 1: Schlüsselwörter: „Königin“ und „heimlich“. Ich suche „heimlich“.','Paso 1: Palabras clave: «reina» y «en secreto». Busco «heimlich».','قدم ۱: کلمه‌های کلیدی: «ملکه» و «پنهانی». «heimlich» را پیدا می‌کنم.'],['Schritt 2: „Sie legte heimlich eine einzige kleine Erbse auf den Boden des Bettes.“ Der Titel hat es schon verraten!','Paso 2: «Puso en secreto un solo guisante en el fondo de la cama.» ¡El título ya lo decía!','قدم ۲: «پنهانی یک نخود کوچک کف تخت گذاشت.» عنوان داستان هم لو داده بود!']]],
 ['kopf','Nur eine echte Prinzessin kann so empfindlich sein',['Warum wussten jetzt alle, dass sie eine echte Prinzessin ist?','¿Por qué supieron todos que era una princesa de verdad?','چرا حالا همه فهمیدند که او شاهزاده‌خانم واقعی است؟'],['Sie spürte die kleine Erbse durch zwanzig Matratzen.','Notó el guisantito a través de veinte colchones.','نخود کوچک را از زیر بیست تشک حس کرد.'],['Sie war sehr nass.','Estaba muy mojada.','خیلی خیس بود.'],['Sie hatte eine Krone dabei.','Llevaba una corona.','یک تاج همراهش بود.'],
  [['Schritt 1: Hier muss ich verbinden: Was hat die Königin gemacht? Was hat das Mädchen gesagt?','Paso 1: Tengo que unir: ¿qué hizo la reina? ¿Qué dijo la chica?','قدم ۱: باید وصل کنم: ملکه چه کرد؟ دختر چه گفت؟'],['Schritt 2: Erbse + 20 Matratzen. Das Mädchen sagt: „Ich lag auf etwas Hartem.“','Paso 2: Guisante + 20 colchones. La chica dice: «estaba tumbada sobre algo duro».','قدم ۲: نخود + ۲۰ تشک. دختر می‌گوید: «روی چیز سفتی خوابیده بودم.»'],['Schritt 3: Sie hat die winzige Erbse trotzdem gespürt! Das ist der Beweis.','Paso 3: ¡Notó el guisante igualmente! Esa es la prueba.','قدم ۳: با این حال آن نخود ریز را حس کرد! این مدرک است.']]],
],
w:[['Was antwortete das Mädchen auf die Frage, wie es geschlafen hat?','¿Qué contestó la chica cuando le preguntaron cómo había dormido?','دختر در جواب اینکه چطور خوابیده چه گفت؟'],['Sie sagte, dass sie ganz schrecklich geschlafen hat, weil sie auf etwas Hartem lag.','Dijo que había dormido fatal porque estaba tumbada sobre algo duro.','گفت خیلی بد خوابیده، چون روی چیز سفتی دراز کشیده بود.'],['Ganz schrecklich','Ich lag auf etwas Hartem']]});

S({n:47, l:2, e:'🚌', t:'Der fliegende Schulbus',
s:`Jeden Morgen fährt der gelbe Schulbus mit Herrn Brummer am Steuer. Doch heute ist etwas anders. Herr Brummer trägt eine Pilotenmütze und grinst.
„Alle anschnallen!“, ruft er. Dann drückt er einen Knopf, den es gestern noch nicht gab. Aus dem Bus wachsen zwei große Flügel! Mit einem Ruck hebt er ab.
Die Kinder drücken die Nasen an die Fenster. Unter ihnen werden die Häuser klein wie Spielzeug. Sie fliegen über den See, wo Segelboote wie weiße Dreiecke aussehen. Ein Adler fliegt neben ihnen her und zwinkert.
Mira hat ein bisschen Angst. Ihr Freund Ole hält ihre Hand. „Schau mal, da unten ist unsere Schule!“, sagt er.
Der Bus landet sanft auf dem Schulhof. Die Lehrerin schaut auf die Uhr. „Pünktlich wie nie!“, staunt sie. Herr Brummer nimmt die Pilotenmütze ab. „Morgen“, flüstert er, „fahren wir unter Wasser.“`,
q:[
 ['steht','Herr Brummer trägt eine Pilotenmütze',['Was ist heute an Herrn Brummer anders?','¿Qué tiene hoy de diferente el señor Brummer?','امروز آقای برومر چه فرقی کرده؟'],['Er trägt eine Pilotenmütze.','Lleva una gorra de piloto.','کلاه خلبانی سرش است.'],['Er ist krank.','Está enfermo.','بیمار است.'],['Er kommt zu spät.','Llega tarde.','دیر می‌آید.'],null],
 ['such','Aus dem Bus wachsen zwei große Flügel',['Was geschieht, als Herr Brummer den Knopf drückt?','¿Qué pasa cuando el señor Brummer pulsa el botón?','وقتی آقای برومر دکمه را فشار می‌دهد چه می‌شود؟'],['Dem Bus wachsen Flügel und er hebt ab.','Al autobús le salen alas y despega.','به اتوبوس بال درمی‌آید و بلند می‌شود.'],['Der Bus wird ganz klein.','El autobús se hace muy pequeño.','اتوبوس خیلی کوچک می‌شود.'],['Musik geht an.','Se pone música.','موسیقی پخش می‌شود.'],null],
 ['wort','wie weiße Dreiecke',['Die Segelboote sehen aus „wie weiße Dreiecke“. Warum?','Los veleros parecen «triángulos blancos». ¿Por qué?','قایق‌های بادبانی «مثل مثلث‌های سفید» هستند. چرا؟'],['Von oben sieht man nur die weißen Segel.','Desde arriba solo se ven las velas blancas.','از بالا فقط بادبان‌های سفید دیده می‌شوند.'],['Sie sind aus Papier.','Son de papel.','از کاغذ هستند.'],['Es sind Haie.','Son tiburones.','کوسه هستند.'],null],
 ['kopf','Ihr Freund Ole hält ihre Hand',['Was macht Ole, um Mira zu helfen?','¿Qué hace Ole para ayudar a Mira?','اوله برای کمک به میرا چه می‌کند؟'],['Er hält ihre Hand und zeigt ihr die Schule.','Le da la mano y le enseña el colegio.','دستش را می‌گیرد و مدرسه را نشانش می‌دهد.'],['Er lacht sie aus.','Se ríe de ella.','به او می‌خندد.'],['Er ruft den Fahrer.','Llama al conductor.','راننده را صدا می‌کند.'],null],
],
w:[['Worüber staunt die Lehrerin?','¿De qué se asombra la profesora?','معلم از چه تعجب می‌کند؟'],['Die Lehrerin staunt, dass der Bus so pünktlich ist wie nie.','La profesora se asombra de que el autobús llegue más puntual que nunca.','معلم تعجب می‌کند که اتوبوس مثل هیچ‌وقت سر وقت رسیده.'],'Pünktlich wie nie']});

S({n:48, l:2, e:'🧥', t:'Nasreddin: Iss, mein Mantel!',
s:`Ein reicher Mann gab ein großes Fest. Nasreddin wollte auch hingehen. Er kam direkt von der Arbeit, in seinen alten, schmutzigen Kleidern.
Der Diener an der Tür sah ihn von oben bis unten an. Dann ließ er ihn ganz hinten an der Tür sitzen. Niemand sprach mit ihm, und niemand brachte ihm etwas zu essen.
Da ging Nasreddin nach Hause. Er zog seinen schönsten Mantel an, mit goldenen Knöpfen und einem Pelzkragen. Dann kam er zurück.
Jetzt verbeugte sich der Diener tief. Der Gastgeber setzte ihn ganz nach vorne an den besten Platz. Man brachte ihm Reis, Hähnchen und süße Datteln.
Nasreddin nahm einen Löffel Suppe und schüttete ihn auf seinen Mantel. Dann steckte er ein Stück Hähnchen in die Manteltasche. „Iss, mein Mantel, iss!“, sagte er.
„Was machst du da?“, rief der Gastgeber erschrocken. Nasreddin antwortete: „Das Essen ist doch für meinen Mantel. Ohne ihn hat mir niemand etwas gegeben.“`,
q:[
 ['steht','in seinen alten, schmutzigen Kleidern',['Wie kam Nasreddin das erste Mal zum Fest?','¿Cómo llegó Nasreddin a la fiesta la primera vez?','ملانصرالدین بار اول چطور به جشن آمد؟'],['in alten, schmutzigen Kleidern','con ropa vieja y sucia','با لباس‌های کهنه و کثیف'],['in einem schönen Mantel','con un abrigo bonito','با یک پالتوی قشنگ'],['mit einem Geschenk','con un regalo','با یک هدیه'],null],
 ['such','Niemand sprach mit ihm',['Wie wurde Nasreddin beim ersten Mal behandelt?','¿Cómo trataron a Nasreddin la primera vez?','بار اول با ملانصرالدین چطور رفتار کردند؟'],['Er saß hinten und bekam nichts zu essen.','Le sentaron atrás y no le dieron de comer.','عقب نشست و چیزی برای خوردن نگرفت.'],['Er bekam den besten Platz.','Le dieron el mejor sitio.','بهترین جا را به او دادند.'],['Alle begrüßten ihn.','Todos le saludaron.','همه به او خوشامد گفتند.'],null],
 ['steht','Jetzt verbeugte sich der Diener tief',['Was änderte sich, als er im schönen Mantel kam?','¿Qué cambió cuando llegó con el abrigo bonito?','وقتی با پالتوی قشنگ آمد چه چیزی عوض شد؟'],['Der Diener verbeugte sich und er bekam den besten Platz.','El criado le hizo una reverencia y le dieron el mejor sitio.','خدمتکار تعظیم کرد و بهترین جا را به او دادند.'],['Nichts.','Nada.','هیچ چیز.'],['Er musste gehen.','Tuvo que irse.','مجبور شد برود.'],null],
 ['kopf','Ohne ihn hat mir niemand etwas gegeben',['Was will Nasreddin den Leuten zeigen?','¿Qué quiere enseñarle Nasreddin a la gente?','ملانصرالدین می‌خواهد به مردم چه نشان بدهد؟'],['Sie achten nur auf die Kleider, nicht auf den Menschen.','Solo se fijan en la ropa, no en la persona.','آن‌ها فقط به لباس توجه می‌کنند، نه به آدم.'],['Mäntel haben Hunger.','Los abrigos tienen hambre.','پالتوها گرسنه‌اند.'],['Er mag keine Suppe.','No le gusta la sopa.','سوپ دوست ندارد.'],null],
],
w:[['Was machte Nasreddin mit der Suppe und dem Hähnchen?','¿Qué hizo Nasreddin con la sopa y el pollo?','ملانصرالدین با سوپ و مرغ چه کرد؟'],['Er schüttete die Suppe auf seinen Mantel und steckte das Hähnchen in die Manteltasche.','Echó la sopa en su abrigo y metió el pollo en el bolsillo del abrigo.','سوپ را روی پالتویش ریخت و مرغ را در جیب پالتو گذاشت.'],['schüttete ihn auf seinen Mantel','steckte er ein Stück Hähnchen in die Manteltasche']]});

S({n:49, l:2, e:'🐳', t:'Ein Wal im Schwimmbad',
s:`Am Montagmorgen schließt Bademeister Kurt das Hallenbad auf. Er traut seinen Augen nicht: Im großen Becken schwimmt ein Wal! Er ist so lang wie ein Bus und spritzt mit seinem Atemloch Wasser bis an die Decke.
„Wie kommst du denn hierher?“, fragt Kurt. Der Wal macht nur „Pfffff“.
Bald steht die ganze Stadt vor dem Schwimmbad. Die Feuerwehr kommt, die Polizei und das Fernsehen. Ein Fachmann vom Zoo erklärt: „Der Wal hat sich verirrt. Er ist durch den Fluss und den Abwasserkanal geschwommen.“
Aber wie bringt man einen Wal zurück ins Meer? Die Feuerwehr hat eine Idee. Sie füllt den größten Lastwagen der Stadt mit Wasser. Zwei Kräne heben den Wal vorsichtig hinein.
Mit Blaulicht fährt der Lastwagen bis an die Küste. Dort springt der Wal mit einem riesigen Platsch ins Meer. Er winkt noch einmal mit der Schwanzflosse. Und im Hallenbad muss Kurt erst einmal drei Tage lang Fischgeruch weglüften.`,
q:[
 ['steht','so lang wie ein Bus',['Wie groß ist der Wal?','¿Cómo de grande es la ballena?','نهنگ چقدر بزرگ است؟'],['so lang wie ein Bus','tan larga como un autobús','به درازی یک اتوبوس'],['so klein wie ein Hund','tan pequeña como un perro','به کوچکی یک سگ'],['so hoch wie ein Haus','tan alta como una casa','به بلندی یک خانه'],null],
 ['wort','Er traut seinen Augen nicht',['„Er traut seinen Augen nicht.“ Was bedeutet das?','«No da crédito a sus ojos.» ¿Qué significa?','«به چشم‌هایش اعتماد نمی‌کند.» یعنی چه؟'],['Er kann kaum glauben, was er sieht.','Casi no puede creer lo que ve.','به سختی می‌تواند باور کند چه می‌بیند.'],['Er sieht schlecht.','Ve mal.','بد می‌بیند.'],['Er hat Schmerzen in den Augen.','Le duelen los ojos.','چشمش درد می‌کند.'],null],
 ['such','durch den Fluss und den Abwasserkanal',['Wie ist der Wal ins Schwimmbad gekommen?','¿Cómo llegó la ballena a la piscina?','نهنگ چطور به استخر آمده؟'],['durch den Fluss und den Abwasserkanal','por el río y la alcantarilla','از راه رودخانه و فاضلاب'],['Jemand hat ihn gebracht.','Alguien la trajo.','کسی او را آورده.'],['Er ist geflogen.','Llegó volando.','پرواز کرده.'],null],
 ['steht','Zwei Kräne heben den Wal vorsichtig hinein',['Wie kommt der Wal in den Lastwagen?','¿Cómo meten a la ballena en el camión?','نهنگ چطور داخل کامیون می‌رود؟'],['Zwei Kräne heben ihn hinein.','Dos grúas la levantan y la meten.','دو جرثقیل او را بلند می‌کنند و داخل می‌گذارند.'],['Er springt selbst hinein.','Salta ella sola.','خودش می‌پرد.'],['Die Feuerwehrleute tragen ihn.','La llevan los bomberos.','آتش‌نشان‌ها او را می‌برند.'],null],
],
w:[['Was muss Kurt am Ende machen?','¿Qué tiene que hacer Kurt al final?','کورت در آخر باید چه کار کند؟'],['Kurt muss drei Tage lang den Fischgeruch aus dem Hallenbad weglüften.','Kurt tiene que ventilar la piscina tres días para quitar el olor a pescado.','کورت باید سه روز استخر را هوا بدهد تا بوی ماهی برود.'],'drei Tage lang Fischgeruch weglüften']});

S({n:50, l:2, e:'❄️', t:'Frau Holle',
s:`Eine Witwe hatte zwei Töchter. Die eine war fleißig und schön, die andere faul. Die Mutter mochte die faule Tochter lieber. Die fleißige musste die ganze Arbeit machen.
Eines Tages fiel der fleißigen Tochter die Spule in den Brunnen. Sie sprang hinterher – und wachte auf einer wunderschönen Wiese auf. Dort riefen verschiedene Dinge um Hilfe: Sie holte das fertige Brot aus dem Ofen und schüttelte den Apfelbaum.
Dann kam sie zum Haus von Frau Holle. Sie half ihr jeden Tag und schüttelte die Betten kräftig aus, so dass die Federn flogen. Dann schneite es auf der Erde. Als sie nach Hause ging, regnete Gold auf sie herab.
Die Mutter wollte, dass auch die faule Tochter Gold bekommt. Also sprang die Faule in den Brunnen. Aber sie holte das Brot nicht aus dem Ofen und schüttelte den Baum nicht. Bei Frau Holle war sie schon am dritten Tag zu faul zum Aufstehen.
Als sie nach Hause ging, fiel kein Gold auf sie, sondern ein großer Kessel voll Pech. Das Pech blieb ihr ganzes Leben lang an ihr kleben.`,
q:[
 ['such','Die Mutter mochte die faule Tochter lieber',['Wie wurden die beiden Töchter zu Hause behandelt?','¿Cómo trataban en casa a las dos hijas?','با دو دختر در خانه چطور رفتار می‌شد؟'],['Die Faule wurde lieber gemocht, die Fleißige musste alles arbeiten.','A la vaga la querían más y la trabajadora lo hacía todo.','دختر تنبل را بیشتر دوست داشتند و دختر زحمتکش باید همهٔ کارها را می‌کرد.'],['Beide gleich.','Igual a las dos.','هر دو یکسان.'],['Die Fleißige wurde lieber gemocht.','A la trabajadora la querían más.','دختر زحمتکش را بیشتر دوست داشتند.'],null],
 ['steht','fiel der fleißigen Tochter die Spule in den Brunnen',['Warum sprang die fleißige Tochter in den Brunnen?','¿Por qué saltó la hija trabajadora al pozo?','چرا دختر زحمتکش در چاه پرید؟'],['Ihre Spule war hineingefallen.','Se le había caído el carrete dentro.','قرقره‌اش داخلش افتاده بود.'],['Sie wollte Gold.','Quería oro.','طلا می‌خواست.'],['Sie hatte Durst.','Tenía sed.','تشنه بود.'],null],
 ['kopf','Dann schneite es auf der Erde',['Was passiert auf der Erde, wenn Frau Holles Betten geschüttelt werden?','¿Qué pasa en la Tierra cuando se sacuden las camas de Frau Holle?','وقتی تشک‌های خانم هوله تکانده می‌شود، روی زمین چه اتفاقی می‌افتد؟'],['Es schneit.','Nieva.','برف می‌بارد.'],['Es regnet Gold.','Llueve oro.','طلا می‌بارد.'],['Es wird Sommer.','Llega el verano.','تابستان می‌شود.'],null],
 ['such','ein großer Kessel voll Pech',['Was bekam die faule Tochter zum Schluss?','¿Qué recibió al final la hija vaga?','دختر تنبل در آخر چه گرفت؟'],['einen Kessel voll Pech','un caldero lleno de brea','یک دیگ پر از قیر'],['Gold','oro','طلا'],['ein neues Bett','una cama nueva','یک تخت نو'],null],
],
w:[['Was machte die faule Tochter anders als ihre Schwester?','¿Qué hizo la hija vaga de forma distinta a su hermana?','دختر تنبل چه کاری را متفاوت از خواهرش انجام داد؟'],['Sie holte das Brot nicht heraus, schüttelte den Baum nicht und war bei Frau Holle zu faul zum Aufstehen.','No sacó el pan, no sacudió el árbol y en casa de Frau Holle le daba pereza levantarse.','نان را بیرون نیاورد، درخت را تکان نداد و پیش خانم هوله از تنبلی بلند نمی‌شد.'],['Aber sie holte das Brot nicht aus dem Ofen','zu faul zum Aufstehen']]});

S({n:51, l:2, e:'🤖', t:'Omas Roboterhund',
s:`Oma Hilde ist 78 Jahre alt und baut in ihrer Garage Erfindungen. Ihre neueste heißt Bello 3000. Er ist ein Roboterhund aus Blech, mit Schrauben als Augen und einer Fahrradklingel als Nase.
„Bello kann alles“, sagt Oma stolz. „Er holt die Zeitung, gießt die Blumen und bellt, wenn der Postbote kommt.“
Doch am ersten Tag geht alles schief. Bello holt nicht die Zeitung, sondern Papas Pantoffeln – aus dem Fenster im ersten Stock. Er gießt nicht die Blumen, sondern Opas Glatze. Und er bellt nicht beim Postboten, sondern bei jeder Fliege.
Opa schimpft: „Bring ihn zurück in die Garage!“ Oma ist enttäuscht und schraubt die ganze Nacht.
Am nächsten Morgen sucht Opa verzweifelt seine Brille. Er findet sie nirgends. Da piept Bello zweimal, rollt unter das Sofa und kommt mit der Brille im Maul zurück.
Opa streichelt den Blechkopf. „Na gut“, brummt er. „Du darfst bleiben.“`,
q:[
 ['such','mit Schrauben als Augen und einer Fahrradklingel als Nase',['Wie sieht Bello 3000 aus?','¿Cómo es Bello 3000?','بلو ۳۰۰۰ چه شکلی است؟'],['Er ist aus Blech, mit Schrauben-Augen und einer Klingel-Nase.','Es de chapa, con ojos de tornillo y nariz de timbre.','از حلبی است، با چشم‌های پیچی و دماغ زنگی.'],['Er ist weich und flauschig.','Es blandito y peludo.','نرم و پشمالو است.'],['Er ist ein echter Dackel.','Es un perro salchicha de verdad.','یک سگ واقعی است.'],null],
 ['steht','sondern Opas Glatze',['Was gießt Bello am ersten Tag?','¿Qué riega Bello el primer día?','بلو روز اول به چه آب می‌دهد؟'],['Opas Glatze','la calva del abuelo','سر طاس پدربزرگ'],['die Blumen','las flores','گل‌ها'],['den Postboten','al cartero','پستچی'],null],
 ['wort','schraubt die ganze Nacht',['Oma ist „enttäuscht“. Was bedeutet das?','La abuela está «decepcionada». ¿Qué significa?','مادربزرگ «ناامید» است. یعنی چه؟'],['Sie ist traurig, weil etwas nicht so geklappt hat wie erhofft.','Está triste porque algo no salió como esperaba.','غمگین است، چون چیزی آن‌طور که امید داشت پیش نرفت.'],['Sie ist sehr müde.','Está muy cansada.','خیلی خسته است.'],['Sie ist überrascht und froh.','Está sorprendida y contenta.','غافلگیر و خوشحال است.'],null],
 ['kopf','Du darfst bleiben',['Warum darf Bello am Ende doch bleiben?','¿Por qué al final Bello sí puede quedarse?','چرا در آخر بلو اجازه دارد بماند؟'],['Er hat Opas Brille gefunden.','Ha encontrado las gafas del abuelo.','عینک پدربزرگ را پیدا کرده.'],['Er hat die Zeitung geholt.','Ha traído el periódico.','روزنامه را آورده.'],['Oma hat geweint.','La abuela ha llorado.','مادربزرگ گریه کرده.'],null],
],
w:[['Was soll Bello laut Oma alles können?','¿Qué debería saber hacer Bello, según la abuela?','به گفتهٔ مادربزرگ بلو باید چه کارهایی بلد باشد؟'],['Bello soll die Zeitung holen, die Blumen gießen und bellen, wenn der Postbote kommt.','Bello debería traer el periódico, regar las flores y ladrar cuando viene el cartero.','بلو باید روزنامه بیاورد، به گل‌ها آب بدهد و وقتی پستچی می‌آید پارس کند.'],'Er holt die Zeitung, gießt die Blumen']});

S({n:52, l:2, e:'🧵', t:'Rumpelstilzchen',
s:`Ein armer Müller wollte wichtig sein. Er erzählte dem König: „Meine Tochter kann Stroh zu Gold spinnen!“ Das war natürlich gelogen.
Der König sperrte die Müllerstochter in eine Kammer voller Stroh. „Wenn das Stroh bis morgen nicht Gold ist, musst du sterben!“
Das Mädchen weinte. Da ging die Tür auf und ein kleines Männchen kam herein. „Was gibst du mir, wenn ich für dich spinne?“ Sie gab ihm ihre Halskette. In der zweiten Nacht gab sie ihm ihren Ring. In der dritten Nacht hatte sie nichts mehr. „Dann versprich mir dein erstes Kind, wenn du Königin bist“, sagte das Männchen. Sie versprach es.
Die Müllerstochter heiratete den König. Ein Jahr später bekam sie ein Baby. Da stand das Männchen vor ihr. „Nur wenn du in drei Tagen meinen Namen weißt, darfst du das Kind behalten.“
Ein Bote fand das Männchen im Wald. Es tanzte um ein Feuer und sang: „Ach, wie gut, dass niemand weiß, dass ich Rumpelstilzchen heiß!“
Als die Königin den Namen sagte, wurde das Männchen so wütend, dass es sich selbst in zwei Teile riss.`,
q:[
 ['kopf','Das war natürlich gelogen',['Warum kommt die Müllerstochter in Schwierigkeiten?','¿Por qué se mete en problemas la hija del molinero?','چرا دختر آسیابان به دردسر می‌افتد؟'],['Ihr Vater hat gelogen, dass sie Stroh zu Gold spinnen kann.','Su padre mintió diciendo que sabía hilar paja en oro.','پدرش دروغ گفته که او می‌تواند کاه را به طلا تبدیل کند.'],['Sie hat Gold gestohlen.','Ha robado oro.','طلا دزدیده.'],['Sie war frech zum König.','Fue maleducada con el rey.','با پادشاه بی‌ادبی کرده.'],null],
 ['such','In der zweiten Nacht gab sie ihm ihren Ring',['Was gab sie dem Männchen in den drei Nächten?','¿Qué le dio al hombrecillo en las tres noches?','در آن سه شب به مرد کوچک چه داد؟'],['Halskette, Ring und das Versprechen ihres ersten Kindes','el collar, el anillo y la promesa de su primer hijo','گردنبند، انگشتر و قول اولین بچه‌اش'],['dreimal Gold','oro tres veces','سه بار طلا'],['Stroh und Brot','paja y pan','کاه و نان'],null],
 ['steht','in drei Tagen meinen Namen',['Was muss die Königin tun, um ihr Kind zu behalten?','¿Qué tiene que hacer la reina para quedarse con su hijo?','ملکه برای نگه داشتن بچه‌اش چه باید بکند؟'],['In drei Tagen seinen Namen herausfinden.','Averiguar su nombre en tres días.','در سه روز اسم او را پیدا کند.'],['Noch mehr Gold spinnen.','Hilar más oro.','طلای بیشتری بریسد.'],['Ihm den König geben.','Darle el rey.','پادشاه را به او بدهد.'],null],
 ['such','Ein Bote fand das Männchen im Wald',['Wie erfuhr die Königin den Namen?','¿Cómo se enteró la reina del nombre?','ملکه چطور اسم را فهمید؟'],['Ein Bote hörte das Männchen im Wald singen.','Un mensajero oyó cantar al hombrecillo en el bosque.','یک قاصد صدای آواز مرد کوچک را در جنگل شنید.'],['Das Männchen sagte es ihr.','Se lo dijo el hombrecillo.','خود مرد کوچک به او گفت.'],['Sie hat ihn geraten.','Lo adivinó.','حدس زد.'],null],
],
w:[['Was drohte der König der Müllerstochter?','¿Con qué amenazó el rey a la hija del molinero?','پادشاه دختر آسیابان را به چه تهدید کرد؟'],['Der König drohte, dass sie sterben muss, wenn das Stroh bis morgen nicht Gold ist.','El rey la amenazó con que moriría si la paja no era oro al día siguiente.','پادشاه تهدید کرد که اگر کاه تا فردا طلا نشود، باید بمیرد.'],'musst du sterben']});

S({n:53, l:2, e:'🔬', t:'Hilfe, der Lehrer ist geschrumpft!',
s:`Herr Kaya ist Lehrer der Klasse 3c. Er liebt Experimente. Heute hat er eine geheimnisvolle grüne Flüssigkeit mitgebracht. „Das ist ein Wachstumstrank für Pflanzen“, erklärt er. Er riecht daran – und muss niesen. Ein Tropfen fliegt auf seine Nase.
Puff! Herr Kaya ist nur noch so groß wie ein Radiergummi!
Die Kinder sind erst geschockt, dann begeistert. Lukas setzt Herrn Kaya vorsichtig auf das Pult. Mit seiner winzigen Stimme ruft der Lehrer: „Ruhe! Wir machen trotzdem Unterricht!“ Aber niemand hört ihn. Also holt Sofia das Mikrofon aus dem Musikraum.
Herr Kaya fährt mit einem Spielzeugauto über das Pult und zeigt die Länder auf der Landkarte. Das ist die spannendste Erdkundestunde aller Zeiten.
In der Pause erinnert sich Sofia: Auf der Flasche stand ganz klein „Gegenmittel: Kakao“. Sie gibt dem Lehrer einen Tropfen Kakao. Puff! Herr Kaya ist wieder groß. „Hausaufgaben für morgen“, sagt er grinsend, „ein Aufsatz: Mein Tag als Riese.“`,
q:[
 ['steht','Ein Tropfen fliegt auf seine Nase',['Warum schrumpft Herr Kaya?','¿Por qué encoge el señor Kaya?','چرا آقای کایا کوچک می‌شود؟'],['Er niest, und ein Tropfen fliegt auf seine Nase.','Estornuda y le cae una gota en la nariz.','عطسه می‌کند و یک قطره روی دماغش می‌افتد.'],['Er trinkt den Trank.','Se bebe la poción.','معجون را می‌نوشد.'],['Ein Kind schüttet ihn über ihn.','Un niño se la echa encima.','یک بچه آن را رویش می‌ریزد.'],null],
 ['steht','so groß wie ein Radiergummi',['Wie groß ist Herr Kaya danach?','¿De qué tamaño es después el señor Kaya?','آقای کایا بعد از آن چقدر است؟'],['so groß wie ein Radiergummi','como una goma de borrar','به اندازهٔ یک پاک‌کن'],['so groß wie ein Hund','como un perro','به اندازهٔ یک سگ'],['so groß wie ein Riese','como un gigante','به اندازهٔ یک غول'],null],
 ['such','Also holt Sofia das Mikrofon',['Warum holt Sofia ein Mikrofon?','¿Por qué trae Sofia un micrófono?','چرا سوفیا میکروفون می‌آورد؟'],['Weil niemand die winzige Stimme hört.','Porque nadie oye su vocecita.','چون کسی صدای ریزش را نمی‌شنود.'],['Weil sie singen will.','Porque quiere cantar.','چون می‌خواهد آواز بخواند.'],['Weil der Lehrer es verlangt.','Porque se lo pide el profesor.','چون معلم خواسته.'],null],
 ['steht','Gegenmittel: Kakao',['Womit wird Herr Kaya wieder groß?','¿Con qué vuelve a ser grande el señor Kaya?','آقای کایا با چه چیزی دوباره بزرگ می‌شود؟'],['mit einem Tropfen Kakao','con una gota de cacao','با یک قطره کاکائو'],['mit Wasser','con agua','با آب'],['mit dem grünen Trank','con la poción verde','با معجون سبز'],null],
],
w:[['Welche Hausaufgabe gibt Herr Kaya?','¿Qué deberes pone el señor Kaya?','آقای کایا چه تکلیفی می‌دهد؟'],['Herr Kaya gibt als Hausaufgabe einen Aufsatz: Mein Tag als Riese.','El señor Kaya pone de deberes una redacción: «Mi día como gigante».','آقای کایا یک انشا تکلیف می‌دهد: «روز من به عنوان غول».'],'Mein Tag als Riese']});

S({n:54, l:2, e:'🐇', t:'Der Löwe und der schlaue Hase',
s:`Diese Geschichte stammt aus einem alten persischen Fabelbuch namens „Kalila und Dimna“.
In einem Wald lebte ein mächtiger Löwe. Jeden Tag jagte er die Tiere, bis alle Angst hatten. Da machten die Tiere einen Vorschlag: „Wir schicken dir jeden Tag ein Tier. Dann musst du nicht mehr jagen.“ Der Löwe war einverstanden.
Eines Tages war der kleine Hase an der Reihe. Er ging absichtlich sehr langsam. Als er endlich ankam, brüllte der Löwe: „Warum kommst du so spät?“
„Es tut mir leid“, sagte der Hase. „Ein anderer Löwe hat mich aufgehalten. Er sagt, er ist der König dieses Waldes!“
Der Löwe wurde rasend vor Wut. „Zeig mir diesen Löwen!“ Der Hase führte ihn zu einem tiefen Brunnen. „Da unten wohnt er.“
Der Löwe schaute hinein und sah im Wasser sein eigenes Spiegelbild. Er dachte, das ist der andere Löwe. Wütend brüllte er hinein – und das Echo brüllte zurück. Da sprang der Löwe in den Brunnen, um zu kämpfen. Er kam nie wieder heraus.
So rettete der kleine Hase mit seinem Verstand alle Tiere des Waldes.`,
q:[
 ['steht','aus einem alten persischen Fabelbuch',['Woher stammt diese Geschichte?','¿De dónde viene esta historia?','این داستان از کجا آمده؟'],['aus dem persischen Buch „Kalila und Dimna“','del libro persa «Kalila y Dimna»','از کتاب فارسی «کلیله و دمنه»'],['aus Deutschland','de Alemania','از آلمان'],['aus der Zeitung','del periódico','از روزنامه'],null],
 ['such','Wir schicken dir jeden Tag ein Tier',['Welchen Vorschlag machten die Tiere?','¿Qué propusieron los animales?','حیوانات چه پیشنهادی دادند؟'],['Jeden Tag ein Tier zum Löwen zu schicken.','Mandar cada día un animal al león.','هر روز یک حیوان پیش شیر بفرستند.'],['Den Löwen zu verjagen.','Echar al león.','شیر را فراری بدهند.'],['Einen neuen König zu wählen.','Elegir un nuevo rey.','یک پادشاه جدید انتخاب کنند.'],null],
 ['kopf','Er ging absichtlich sehr langsam',['Warum ging der Hase absichtlich langsam?','¿Por qué fue la liebre despacio a propósito?','چرا خرگوش عمداً آرام راه رفت؟'],['Er hatte einen Plan und wollte den Löwen wütend machen.','Tenía un plan y quería enfadar al león.','نقشه‌ای داشت و می‌خواست شیر را عصبانی کند.'],['Er war müde.','Estaba cansada.','خسته بود.'],['Er hatte sich verlaufen.','Se había perdido.','گم شده بود.'],null],
 ['such','sah im Wasser sein eigenes Spiegelbild',['Wen sah der Löwe wirklich im Brunnen?','¿A quién vio de verdad el león en el pozo?','شیر واقعاً چه کسی را در چاه دید؟'],['sein eigenes Spiegelbild','su propio reflejo','تصویر خودش'],['einen anderen Löwen','otro león','یک شیر دیگر'],['den Hasen','la liebre','خرگوش'],null],
],
w:[['Wie rettete der Hase die Tiere des Waldes?','¿Cómo salvó la liebre a los animales del bosque?','خرگوش چطور حیوانات جنگل را نجات داد؟'],['Der Hase lockte den Löwen zum Brunnen, und der Löwe sprang hinein, um gegen sein Spiegelbild zu kämpfen.','La liebre llevó al león al pozo y el león saltó dentro para pelear con su reflejo.','خرگوش شیر را به چاه کشاند و شیر برای جنگیدن با تصویر خودش داخل چاه پرید.'],['Der Hase führte ihn zu einem tiefen Brunnen','Da sprang der Löwe in den Brunnen']]});

S({n:55, l:2, e:'☃️', t:'Das große Schneeball-Turnier',
s:`In der Nacht hat es einen halben Meter geschneit. Die Schule fällt aus! Auf dem Dorfplatz findet das große Schneeball-Turnier statt: die Kinder aus der Oberstraße gegen die Kinder aus der Unterstraße.
Jedes Team baut eine Schneeburg. Die Oberstraße baut eine hohe Mauer mit Türmen. Die Unterstraße baut eine niedrige Burg, aber mit einem geheimen Tunnel.
Um zehn Uhr pfeift Bürgermeister Huber das Turnier an. Die Schneebälle fliegen hin und her. Die Oberstraße hat viel mehr Kinder und wirft wie wild. Die Unterstraße muss sich hinter ihrer Mauer ducken.
Da kriecht Aylin durch den geheimen Tunnel. Er führt direkt unter dem Schnee bis hinter die Burg der Oberstraße. Leise schleicht sie sich zu der Fahne auf dem höchsten Turm und zieht sie heraus. „Gewonnen!“, ruft sie.
Die Kinder der Oberstraße sind erst sauer, dann lachen sie. Zusammen trinken alle heißen Kakao, den Aylins Mama gebracht hat. Und für morgen planen sie gemeinsam die größte Schneeburg der Welt.`,
q:[
 ['steht','Die Schule fällt aus',['Warum haben die Kinder heute keine Schule?','¿Por qué no tienen hoy colegio los niños?','چرا بچه‌ها امروز مدرسه ندارند؟'],['Es hat einen halben Meter geschneit.','Han caído cincuenta centímetros de nieve.','نیم متر برف آمده.'],['Es sind Ferien.','Son vacaciones.','تعطیلات است.'],['Die Lehrerin ist krank.','La profe está enferma.','معلم بیمار است.'],null],
 ['such','aber mit einem geheimen Tunnel',['Was ist der Unterschied zwischen den beiden Burgen?','¿Qué diferencia hay entre los dos castillos?','دو قلعه چه فرقی با هم دارند؟'],['Die Oberstraße hat eine hohe Burg, die Unterstraße eine niedrige mit Tunnel.','La de arriba es alta; la de abajo, baja pero con túnel.','قلعهٔ خیابان بالا بلند است، قلعهٔ خیابان پایین کوتاه ولی با تونل.'],['Beide sind gleich.','Son iguales.','هر دو مثل هم هستند.'],['Die Unterstraße hat Türme.','La de abajo tiene torres.','خیابان پایین برج دارد.'],null],
 ['steht','pfeift Bürgermeister Huber das Turnier an',['Wer pfeift das Turnier an?','¿Quién da el pitido de inicio?','چه کسی سوت شروع مسابقه را می‌زند؟'],['Bürgermeister Huber','el alcalde Huber','شهردار هوبر'],['Aylins Mama','la mamá de Aylin','مامان آیلین'],['ein Lehrer','un profesor','یک معلم'],null],
 ['kopf','Da kriecht Aylin durch den geheimen Tunnel',['Warum gewinnt die Unterstraße, obwohl sie weniger Kinder hat?','¿Por qué gana la calle de abajo aunque tiene menos niños?','چرا خیابان پایین با اینکه بچه‌های کمتری دارد برنده می‌شود؟'],['Mit dem geheimen Tunnel holen sie sich die Fahne.','Con el túnel secreto consiguen la bandera.','با تونل مخفی پرچم را به دست می‌آورند.'],['Sie werfen härter.','Tiran más fuerte.','محکم‌تر پرتاب می‌کنند.'],['Der Bürgermeister hilft ihnen.','Les ayuda el alcalde.','شهردار کمکشان می‌کند.'],null],
],
w:[['Was geschah nach dem Turnier?','¿Qué pasó después del torneo?','بعد از مسابقه چه شد؟'],['Alle tranken zusammen heißen Kakao und planten für morgen die größte Schneeburg der Welt.','Todos tomaron juntos cacao caliente y planearon para mañana el castillo de nieve más grande del mundo.','همه با هم کاکائوی داغ نوشیدند و برای فردا بزرگ‌ترین قلعهٔ برفی دنیا را برنامه‌ریزی کردند.'],['Zusammen trinken alle heißen Kakao','planen sie gemeinsam die größte Schneeburg der Welt']]});

S({n:56, l:2, e:'⭐', t:'Die Sterntaler',
s:`Es war einmal ein kleines Mädchen. Seine Eltern waren gestorben und es war so arm, dass es kein Zimmer und kein Bett mehr hatte. Es besaß nur noch die Kleider, die es trug, und ein Stückchen Brot.
Das Mädchen ging allein hinaus aufs Feld. Da traf es einen armen Mann. „Ach, gib mir etwas zu essen, ich bin so hungrig“, sagte er. Das Mädchen gab ihm das ganze Stück Brot.
Dann kam ein Kind, das jammerte: „Mein Kopf ist so kalt.“ Das Mädchen gab ihm seine Mütze. Später gab es einem frierenden Kind seine Jacke und einem anderen seinen Rock.
Schließlich kam es in einen dunklen Wald. Ein letztes Kind bat um sein Hemd. Das Mädchen dachte: „Es ist dunkle Nacht, da sieht mich niemand.“ Und es gab auch das Hemd weg.
Als es nun gar nichts mehr hatte, fielen plötzlich die Sterne vom Himmel. Es waren lauter blanke, glänzende Taler aus Gold! Und das Mädchen hatte auf einmal ein neues Hemd aus feinstem Leinen an. Darin sammelte es die Taler und war reich für sein ganzes Leben.`,
q:[
 ['such','Es besaß nur noch die Kleider, die es trug, und ein Stückchen Brot',['Was besaß das Mädchen am Anfang noch?','¿Qué tenía todavía la niña al principio?','دختر در اول داستان هنوز چه داشت؟'],['nur seine Kleider und ein Stück Brot','solo su ropa y un trozo de pan','فقط لباس‌هایش و یک تکه نان'],['ein Bett und ein Zimmer','una cama y una habitación','یک تخت و یک اتاق'],['viel Gold','mucho oro','طلای زیاد'],null],
 ['steht','Das Mädchen gab ihm das ganze Stück Brot',['Was gab das Mädchen dem armen Mann?','¿Qué le dio la niña al hombre pobre?','دختر به مرد فقیر چه داد؟'],['ihr ganzes Stück Brot','todo su trozo de pan','همهٔ تکه نانش'],['ihre Mütze','su gorro','کلاهش'],['ihr Hemd','su camisa','پیراهنش'],null],
 ['kopf','da sieht mich niemand',['Warum gab sie im Wald sogar ihr Hemd weg?','¿Por qué dio incluso su camisa en el bosque?','چرا در جنگل حتی پیراهنش را هم داد؟'],['Weil es dunkel war und sie niemand sehen konnte.','Porque estaba oscuro y nadie podía verla.','چون تاریک بود و کسی او را نمی‌دید.'],['Weil ihr zu warm war.','Porque tenía calor.','چون گرمش بود.'],['Weil das Hemd kaputt war.','Porque la camisa estaba rota.','چون پیراهن پاره بود.'],null],
 ['wort','lauter blanke, glänzende Taler aus Gold',['Was sind „Taler“?','¿Qué son los «táleros»?','«تالر» چیست؟'],['alte Geldmünzen','monedas antiguas','سکه‌های قدیمی'],['Sterne','estrellas','ستاره‌ها'],['Kleider','ropa','لباس'],null],
],
w:[['Was geschah, als das Mädchen gar nichts mehr hatte?','¿Qué pasó cuando la niña ya no tenía nada?','وقتی دختر دیگر هیچ چیز نداشت چه شد؟'],['Die Sterne fielen als goldene Taler vom Himmel, und sie hatte ein neues Hemd an.','Las estrellas cayeron del cielo como táleros de oro y llevaba una camisa nueva.','ستاره‌ها به شکل سکه‌های طلا از آسمان افتادند و یک پیراهن نو به تن داشت.'],['fielen plötzlich die Sterne vom Himmel','ein neues Hemd aus feinstem Leinen']]});

S({n:57, l:2, e:'🚲', t:'Der Fall des verschwundenen Fahrrads',
s:`Jakob hat ein neues rotes Fahrrad mit einer Hupe in Form einer Ente. Jeden Morgen stellt er es vor der Schule in den Fahrradständer. Doch heute nach der Schule ist es weg!
Jakob ist verzweifelt. Seine Freundin Hanna holt ihr Detektivbuch heraus. „Wir gehen vor wie echte Detektive“, sagt sie. „Zuerst sammeln wir Hinweise.“
Im Schnee neben dem Fahrradständer finden sie eine Reifenspur. Daneben sind kleine Fußabdrücke, viel kleiner als ihre eigenen. Ein paar Meter weiter liegt ein Schnuller.
„Ein Schnuller?“, wundert sich Jakob. Hanna denkt nach. „Der Dieb ist sehr klein. Vielleicht ein Kindergartenkind!“
Sie folgen der Spur bis zum Kindergarten nebenan. Dort hören sie eine bekannte Hupe: „Quak! Quak!“ Auf dem Hof fährt ein kleiner Junge mit Jakobs Fahrrad im Kreis – mit Stützrädern aus Joghurtbechern!
Die Erzieherin entschuldigt sich. Der Kleine hatte gedacht, das Fahrrad sei ein Geschenk für ihn. Jakob bekommt sein Fahrrad zurück. Und am Wochenende bringt er dem Jungen auf seinem alten Laufrad das Fahren bei.`,
q:[
 ['steht','einer Hupe in Form einer Ente',['Was ist das Besondere an Jakobs Fahrrad?','¿Qué tiene de especial la bici de Jakob?','دوچرخهٔ یاکوب چه چیز خاصی دارد؟'],['Es hat eine Hupe in Form einer Ente.','Tiene una bocina con forma de pato.','یک بوق به شکل اردک دارد.'],['Es ist grün.','Es verde.','سبز است.'],['Es hat Stützräder.','Tiene ruedines.','چرخ کمکی دارد.'],null],
 ['such','Im Schnee neben dem Fahrradständer finden sie eine Reifenspur',['Welche Hinweise finden die Detektive?','¿Qué pistas encuentran los detectives?','کارآگاه‌ها چه سرنخ‌هایی پیدا می‌کنند؟'],['eine Reifenspur, kleine Fußabdrücke und einen Schnuller','una huella de rueda, pisadas pequeñas y un chupete','رد چرخ، رد پای کوچک و یک پستانک'],['einen Handschuh und eine Mütze','un guante y un gorro','یک دستکش و یک کلاه'],['einen Zettel vom Dieb','una nota del ladrón','یادداشت دزد'],null],
 ['kopf','Der Dieb ist sehr klein',['Warum glaubt Hanna, dass der Dieb sehr klein ist?','¿Por qué cree Hanna que el ladrón es muy pequeño?','چرا هانا فکر می‌کند دزد خیلی کوچک است؟'],['wegen der kleinen Fußabdrücke und des Schnullers','por las pisadas pequeñas y el chupete','به خاطر رد پاهای کوچک و پستانک'],['weil er schnell ist','porque es rápido','چون سریع است'],['weil er eine Hupe hat','porque tiene una bocina','چون بوق دارد'],null],
 ['steht','Dort hören sie eine bekannte Hupe',['Woran erkennen sie das Fahrrad im Kindergarten?','¿Cómo reconocen la bici en la guardería?','دوچرخه را در مهدکودک از روی چه می‌شناسند؟'],['am Geräusch der Enten-Hupe','por el sonido de la bocina de pato','از صدای بوق اردکی'],['an der Farbe','por el color','از رنگش'],['am Namen','por el nombre','از اسمش'],null],
],
w:[['Was macht Jakob am Wochenende?','¿Qué hace Jakob el fin de semana?','یاکوب آخر هفته چه می‌کند؟'],['Jakob bringt dem kleinen Jungen auf seinem alten Laufrad das Fahren bei.','Jakob le enseña al niño pequeño a montar en su vieja bici sin pedales.','یاکوب با دوچرخهٔ قدیمی‌اش به پسر کوچک دوچرخه‌سواری یاد می‌دهد.'],'bringt er dem Jungen auf seinem alten Laufrad das Fahren bei']});

S({n:58, l:2, e:'🐸', t:'Der Froschkönig',
s:`Eine junge Prinzessin spielte am liebsten mit ihrer goldenen Kugel. Eines Tages warf sie die Kugel hoch, aber sie fiel in einen tiefen Brunnen. Die Prinzessin weinte laut.
Da streckte ein Frosch seinen dicken Kopf aus dem Wasser. „Ich hole dir die Kugel“, quakte er. „Aber dann musst du meine Freundin werden. Ich will von deinem Tellerchen essen und in deinem Bettchen schlafen.“ Die Prinzessin versprach alles. Sie dachte: „Ein Frosch kann ja nicht ins Schloss kommen.“
Der Frosch holte die Kugel. Die Prinzessin nahm sie und rannte davon.
Am nächsten Tag klopfte es an die Schlosstür. Der Frosch! Der König sagte streng: „Was du versprochen hast, musst du auch halten.“ Also musste die Prinzessin mit dem Frosch essen. Aber als er in ihr Bett wollte, wurde sie so wütend, dass sie ihn an die Wand warf.
Da verwandelte sich der Frosch in einen Prinzen mit schönen, freundlichen Augen. Eine böse Hexe hatte ihn verzaubert. Später heirateten die beiden.`,
q:[
 ['steht','sie fiel in einen tiefen Brunnen',['Warum weinte die Prinzessin?','¿Por qué lloraba la princesa?','چرا شاهزاده‌خانم گریه می‌کرد؟'],['Ihre goldene Kugel war in den Brunnen gefallen.','Su pelota de oro se había caído al pozo.','توپ طلایی‌اش در چاه افتاده بود.'],['Ein Frosch hatte sie erschreckt.','Una rana la había asustado.','یک قورباغه او را ترسانده بود.'],['Der König schimpfte.','El rey la regañaba.','پادشاه دعوایش می‌کرد.'],null],
 ['such','Ich will von deinem Tellerchen essen',['Was wollte der Frosch als Belohnung?','¿Qué quería la rana como recompensa?','قورباغه چه پاداشی می‌خواست؟'],['Ihr Freund sein, von ihrem Teller essen und in ihrem Bett schlafen.','Ser su amigo, comer de su plato y dormir en su cama.','دوستش باشد، از بشقابش بخورد و در تختش بخوابد.'],['die goldene Kugel','la pelota de oro','توپ طلایی'],['eine Krone','una corona','یک تاج'],null],
 ['kopf','Ein Frosch kann ja nicht ins Schloss kommen',['Warum versprach die Prinzessin so schnell alles?','¿Por qué lo prometió todo tan rápido la princesa?','چرا شاهزاده‌خانم این‌قدر زود همه چیز را قول داد؟'],['Sie glaubte nicht, dass sie es halten muss.','Creía que no tendría que cumplirlo.','فکر نمی‌کرد مجبور شود به قولش عمل کند.'],['Sie mochte Frösche sehr.','Le encantaban las ranas.','قورباغه را خیلی دوست داشت.'],['Der König hatte es befohlen.','El rey se lo había ordenado.','پادشاه دستور داده بود.'],null],
 ['steht','Was du versprochen hast, musst du auch halten',['Was entschied der König?','¿Qué decidió el rey?','پادشاه چه تصمیمی گرفت؟'],['Sie muss ihr Versprechen halten.','Que tenía que cumplir su promesa.','باید به قولش عمل کند.'],['Der Frosch muss gehen.','Que la rana se tenía que ir.','قورباغه باید برود.'],['Sie bekommt eine neue Kugel.','Que le daría otra pelota.','یک توپ جدید بگیرد.'],null],
],
w:[['Was geschah, als die Prinzessin den Frosch an die Wand warf?','¿Qué pasó cuando la princesa tiró la rana contra la pared?','وقتی شاهزاده‌خانم قورباغه را به دیوار کوبید چه شد؟'],['Der Frosch verwandelte sich in einen Prinzen, den eine Hexe verzaubert hatte.','La rana se convirtió en un príncipe al que había hechizado una bruja.','قورباغه به شاهزاده‌ای تبدیل شد که یک جادوگر طلسمش کرده بود.'],['verwandelte sich der Frosch in einen Prinzen','Eine böse Hexe hatte ihn verzaubert']]});

S({n:59, l:2, e:'🔄', t:'Verkehrte Welt in der 3b',
s:`Am 1. April verkündet Frau Lindner: „Heute ist verkehrte Welt! Ihr seid die Lehrer, und ich bin eure Schülerin.“ Die Kinder jubeln.
Paula wird Mathelehrerin. Sie schreibt eine Aufgabe an die Tafel: „Wie viel ist 1000 mal 1000?“ Frau Lindner meldet sich: „Eine Million!“ Paula schaut auf ihren Zettel. „Äh … richtig!“
Ben wird Sportlehrer. Er lässt alle zehn Runden um den Schulhof rennen. Nach drei Runden ist Ben selbst so außer Atem, dass er sich auf die Bank setzt. „Okay, das reicht“, keucht er.
Mehmet wird Musiklehrer. Er hat sein Schlagzeug von zu Hause mitgebracht. Das ist so laut, dass der Hausmeister kommt und sich die Ohren zuhält.
Am Ende des Tages sitzt Frau Lindner grinsend auf ihrem Platz. Die Kinder sind erschöpft. „Lehrer sein ist ganz schön anstrengend“, sagt Paula. Frau Lindner lacht: „Das habe ich euch doch immer gesagt!“
Am nächsten Tag sind alle Kinder besonders leise. Für genau eine Stunde.`,
q:[
 ['steht','Am 1. April',['An welchem Tag ist „verkehrte Welt“?','¿Qué día es el «mundo al revés»?','«دنیای وارونه» در چه روزی است؟'],['am 1. April','el 1 de abril','اول آوریل'],['am Montag','el lunes','دوشنبه'],['an Weihnachten','en Navidad','کریسمس'],null],
 ['wort','Ihr seid die Lehrer, und ich bin eure Schülerin',['Was bedeutet „verkehrte Welt“ in der Geschichte?','¿Qué significa «mundo al revés» en la historia?','«دنیای وارونه» در داستان یعنی چه؟'],['Kinder und Lehrerin tauschen ihre Rollen.','Los niños y la profe se cambian los papeles.','بچه‌ها و معلم جایشان را عوض می‌کنند.'],['Alle laufen rückwärts.','Todos caminan hacia atrás.','همه عقب‌عقب راه می‌روند.'],['Die Schule steht auf dem Kopf.','El colegio está patas arriba.','مدرسه سر و ته است.'],null],
 ['such','so außer Atem, dass er sich auf die Bank setzt',['Was geschah im Sportunterricht?','¿Qué pasó en la clase de gimnasia?','در کلاس ورزش چه اتفاقی افتاد؟'],['Ben ließ alle rennen, war aber selbst nach drei Runden erschöpft.','Ben hizo correr a todos, pero él mismo se agotó a las tres vueltas.','بن همه را دواند، ولی خودش بعد از سه دور از نفس افتاد.'],['Alle rannten zehn Runden.','Todos corrieron diez vueltas.','همه ده دور دویدند.'],['Frau Lindner fiel hin.','La señora Lindner se cayó.','خانم لیندنر زمین خورد.'],null],
 ['kopf','sich die Ohren zuhält',['Warum kommt der Hausmeister in den Musikunterricht?','¿Por qué viene el conserje a la clase de música?','چرا سرایدار به کلاس موسیقی می‌آید؟'],['Das Schlagzeug ist viel zu laut.','La batería suena demasiado fuerte.','صدای درام خیلی بلند است.'],['Er will mitspielen.','Quiere tocar también.','می‌خواهد ساز بزند.'],['Er bringt Noten.','Trae partituras.','نت موسیقی می‌آورد.'],null],
],
w:[['Was merken die Kinder am Ende des Tages?','¿De qué se dan cuenta los niños al final del día?','بچه‌ها در آخر روز متوجه چه می‌شوند؟'],['Die Kinder merken, dass Lehrer sein ganz schön anstrengend ist.','Los niños se dan cuenta de que ser profesor es muy cansado.','بچه‌ها می‌فهمند که معلم بودن خیلی خسته‌کننده است.'],'Lehrer sein ist ganz schön anstrengend']});

S({n:60, l:2, e:'🐈', t:'Der gestiefelte Kater',
s:`Ein Müller hatte drei Söhne. Als er starb, bekam der älteste die Mühle, der zweite den Esel. Der jüngste bekam nur den Kater. „Was soll ich mit einer Katze?“, jammerte er.
Doch der Kater konnte sprechen. „Gib mir ein Paar Stiefel und einen Sack“, sagte er. „Dann wirst du sehen, was ich kann.“
Mit dem Sack fing der Kater Rebhühner, und die brachte er dem König. „Ein Geschenk von meinem Herrn, dem Grafen“, log er. Der König freute sich sehr, denn er liebte Rebhühner.
Eines Tages fuhr der König mit seiner Tochter an einem See vorbei. Der Kater sagte zu seinem Herrn: „Spring schnell ins Wasser!“ Dann rief er: „Hilfe! Diebe haben dem Grafen die Kleider gestohlen!“ Der König gab dem jungen Mann prächtige Kleider.
Dann lief der Kater zum Schloss eines bösen Zauberers. „Ich habe gehört, du kannst dich in alles verwandeln. Sogar in eine kleine Maus?“ Der Zauberer wurde zur Maus – und der Kater fraß ihn auf.
So bekam der Müllerssohn ein Schloss, und er heiratete die Prinzessin. Der Kater aber jagte nur noch zum Spaß Mäuse.`,
q:[
 ['such','Der jüngste bekam nur den Kater',['Was erbten die drei Söhne?','¿Qué heredaron los tres hijos?','سه پسر چه چیزی به ارث بردند؟'],['Mühle, Esel und Kater','el molino, el burro y el gato','آسیاب، الاغ و گربه'],['drei Schlösser','tres castillos','سه قصر'],['Gold und Stiefel','oro y botas','طلا و چکمه'],null],
 ['steht','Gib mir ein Paar Stiefel und einen Sack',['Was wünschte sich der Kater?','¿Qué pidió el gato?','گربه چه خواست؟'],['Stiefel und einen Sack','unas botas y un saco','یک جفت چکمه و یک کیسه'],['einen Hut','un sombrero','یک کلاه'],['eine Maus','un ratón','یک موش'],null],
 ['kopf','Diebe haben dem Grafen die Kleider gestohlen',['Warum sollte der Müllerssohn ins Wasser springen?','¿Por qué tenía que saltar al agua el hijo del molinero?','چرا پسر آسیابان باید در آب می‌پرید؟'],['Damit der König ihm schöne Kleider gibt.','Para que el rey le diera ropa elegante.','تا پادشاه به او لباس‌های قشنگ بدهد.'],['Weil ihm heiß war.','Porque tenía calor.','چون گرمش بود.'],['Weil er schwimmen lernen wollte.','Porque quería aprender a nadar.','چون می‌خواست شنا یاد بگیرد.'],null],
 ['such','Der Zauberer wurde zur Maus',['Wie besiegte der Kater den Zauberer?','¿Cómo venció el gato al mago?','گربه چطور جادوگر را شکست داد؟'],['Er brachte ihn dazu, sich in eine Maus zu verwandeln, und fraß ihn.','Hizo que se convirtiera en ratón y se lo comió.','کاری کرد که به موش تبدیل شود و او را خورد.'],['Er kämpfte mit einem Schwert.','Luchó con una espada.','با شمشیر جنگید.'],['Er holte den König.','Llamó al rey.','پادشاه را آورد.'],null],
],
w:[['Was log der Kater, als er dem König die Rebhühner brachte?','¿Qué mentira dijo el gato al llevarle las perdices al rey?','گربه وقتی کبک‌ها را برای پادشاه برد چه دروغی گفت؟'],['Der Kater log, dass die Rebhühner ein Geschenk von seinem Herrn, dem Grafen, sind.','El gato mintió diciendo que las perdices eran un regalo de su amo, el conde.','گربه دروغ گفت که کبک‌ها هدیه‌ای از طرف اربابش، کُنت، هستند.'],'Ein Geschenk von meinem Herrn, dem Grafen']});

S({n:61, l:3, e:'🐿️', t:'Emil und der Wintervorrat', g:1,
s:`Im großen Eichenwald lebten viele Eichhörnchen zusammen. Im Herbst sammelten sie Nüsse für den Winter. Jedes Eichhörnchen hatte dabei eine bestimmte Aufgabe.
Der kleine Emil hatte die Aufgabe, die gesammelten Nüsse in die große Vorratshöhle im alten Baum zu tragen. Emil war freundlich und fleißig, aber irgendetwas stimmte nicht. Jeden Abend wunderten sich die anderen Eichhörnchen, dass der Nusshaufen nicht größer, sondern kleiner wurde. Emil dagegen wurde immer runder.
Eines Tages wurde das der Eichhörnchen-Ältesten zu viel. Sie schickte heimlich die Eule Uhu hinter Emil her. Uhu beobachtete von einem Ast aus, wie Emil auf dem Weg zur Höhle anhielt, eine Nuss nach der anderen knackte und sie selbst auffraß.
„So geht das nicht weiter“, sagte die Älteste. „Im Winter werden alle anderen hungern!“ Sie rief den Rat der klugen Eichhörnchen zusammen. Das älteste Eichhörnchen mit dem grauen Bart hatte eine Idee: „Wir legen saure Holzäpfel zwischen die Nüsse. Sie sehen aus wie Nüsse, aber sie schmecken scheußlich.“
Am nächsten Tag biss Emil in eine Nuss – und verzog das Gesicht. Sie war sauer! Er spuckte sie aus und schämte sich. In den folgenden Tagen probierte er es noch ein paarmal, aber immer erwischte er einen sauren Holzapfel. Schließlich hörte er ganz auf zu naschen. Der Nusshaufen wurde jeden Tag größer.
Im Winter saßen alle gemeinsam satt in der Höhle. Und die Älteste gab Emil als Dank die dickste Haselnuss.`,
q:[
 ['steht','Der kleine Emil hatte die Aufgabe',['Welche Aufgabe hatte Emil?','¿Qué tarea tenía Emil?','وظیفهٔ امیل چه بود؟'],['Er musste die Nüsse in die Vorratshöhle tragen.','Tenía que llevar las nueces a la cueva de provisiones.','باید گردوها را به غار آذوقه می‌برد.'],['Er musste Nüsse knacken.','Tenía que cascar nueces.','باید گردو می‌شکست.'],['Er musste auf die Eule aufpassen.','Tenía que vigilar al búho.','باید مراقب جغد می‌بود.'],
  [['Schritt 1: Erste Frage – die Antwort steht am Anfang. Schlüsselwörter: „Aufgabe“ und „Emil“.','Paso 1: Primera pregunta: la respuesta está al principio. Palabras clave: «tarea» y «Emil».','قدم ۱: سؤال اول – جواب در اول متن است. کلمه‌های کلیدی: «وظیفه» و «امیل».'],['Schritt 2: Ich finde: „Der kleine Emil hatte die Aufgabe, die gesammelten Nüsse in die große Vorratshöhle … zu tragen.“','Paso 2: Encuentro: «El pequeño Emil tenía la tarea de llevar las nueces recogidas a la gran cueva…»','قدم ۲: پیدا می‌کنم: «امیل کوچک وظیفه داشت گردوهای جمع‌شده را به غار بزرگ آذوقه ببرد.»'],['Schritt 3: Mein Antwortsatz mit den Wörtern aus der Frage: „Emil hatte die Aufgabe, die Nüsse in die Vorratshöhle zu tragen.“','Paso 3: Mi respuesta con las palabras de la pregunta: «Emil tenía la tarea de llevar las nueces a la cueva.»','قدم ۳: جملهٔ جوابم با کلمه‌های سؤال: «امیل وظیفه داشت گردوها را به غار آذوقه ببرد.»']]],
 ['such','dass der Nusshaufen nicht größer, sondern kleiner wurde',['Worüber wunderten sich die anderen Eichhörnchen?','¿De qué se extrañaban las demás ardillas?','سنجاب‌های دیگر از چه تعجب می‌کردند؟'],['Der Nusshaufen wurde kleiner statt größer.','El montón de nueces se hacía más pequeño en vez de más grande.','کپهٔ گردوها به جای بزرگ شدن کوچک‌تر می‌شد.'],['Emil war so freundlich.','Emil era muy simpático.','امیل خیلی مهربان بود.'],['Die Eule war im Wald.','El búho estaba en el bosque.','جغد در جنگل بود.'],
  [['Schritt 1: „Worüber wunderten sich …?“ – sich wundern heißt: etwas komisch finden. Ich suche, was komisch war.','Paso 1: «¿De qué se extrañaban?»: extrañarse es encontrar algo raro. Busco qué era raro.','قدم ۱: «از چه تعجب می‌کردند؟» – تعجب کردن یعنی چیزی را عجیب دیدن. دنبال چیز عجیب می‌گردم.'],['Schritt 2: Das Wort „wunderten“ steht im Text! Danach kommt „dass …“ – das ist die Antwort.','Paso 2: ¡La palabra «wunderten» está en el texto! Después viene «que…»: esa es la respuesta.','قدم ۲: کلمهٔ «wunderten» در متن هست! بعدش «که…» می‌آید – این جواب است.'],['Schritt 3: „…dass der Nusshaufen nicht größer, sondern kleiner wurde.“ Komisch, denn es wurde ja jeden Tag gesammelt!','Paso 3: «…que el montón no se hacía más grande, sino más pequeño.» ¡Raro, porque recogían cada día!','قدم ۳: «…که کپهٔ گردو بزرگ‌تر نمی‌شد، بلکه کوچک‌تر.» عجیب است، چون هر روز جمع می‌کردند!']]],
 ['steht','Uhu beobachtete von einem Ast aus',['Was beobachtete die Eule Uhu?','¿Qué observó el búho Uhu?','جغد، اوهو، چه چیزی را دید؟'],['Wie Emil die Nüsse auf dem Weg selbst auffraß.','Cómo Emil se comía él mismo las nueces por el camino.','اینکه امیل گردوها را در راه خودش می‌خورد.'],['Dass sie Emil hinterherflog.','Que ella volaba detrás de Emil.','اینکه خودش دنبال امیل پرواز می‌کرد.'],['Wie die Älteste schlief.','Cómo dormía la mayor.','اینکه بزرگ سنجاب‌ها خواب بود.'],
  [['Schritt 1: Achtung Falle! Das Tu-Wort ist „beobachten“ = was hat Uhu GESEHEN? Nicht: was hat Uhu GEMACHT!','Paso 1: ¡Ojo, trampa! El verbo es «observar»: ¿qué VIO Uhu? ¡No qué HIZO Uhu!','قدم ۱: تله! فعل «دیدن/تماشا کردن» است = اوهو چه چیزی دید؟ نه اینکه اوهو چه کرد!'],['Schritt 2: „Sie schickte heimlich die Eule hinter Emil her“ – das hat Uhu gemacht. Das ist NICHT die Antwort.','Paso 2: «Mandó en secreto al búho detrás de Emil»: eso lo hizo Uhu. NO es la respuesta.','قدم ۲: «پنهانی جغد را دنبال امیل فرستاد» – این کار اوهو بود. این جواب نیست.'],['Schritt 3: „Uhu beobachtete …, wie Emil … eine Nuss nach der anderen knackte und sie selbst auffraß.“ DAS hat Uhu gesehen!','Paso 3: «Uhu observó cómo Emil cascaba una nuez tras otra y se las comía.» ¡ESO es lo que vio!','قدم ۳: «اوهو دید که امیل یکی‌یکی گردوها را می‌شکست و خودش می‌خورد.» این را اوهو دید!']]],
 ['steht','Wir legen saure Holzäpfel zwischen die Nüsse',['Welche Idee hatte das Eichhörnchen mit dem grauen Bart?','¿Qué idea tuvo la ardilla de la barba gris?','سنجاب ریش‌خاکستری چه فکری داشت؟'],['Saure Holzäpfel zwischen die Nüsse zu legen.','Poner manzanas silvestres ácidas entre las nueces.','سیب‌های جنگلی ترش لای گردوها بگذارند.'],['Emil wegzuschicken.','Echar a Emil.','امیل را بیرون کنند.'],['Mehr Nüsse zu sammeln.','Recoger más nueces.','گردوی بیشتری جمع کنند.'],
  [['Schritt 1: „Welche Idee“ – ich suche das Wort „Idee“ im Text.','Paso 1: «Qué idea»: busco la palabra «Idee» en el texto.','قدم ۱: «چه فکری» – کلمهٔ «Idee» را در متن پیدا می‌کنم.'],['Schritt 2: „…hatte eine Idee: Wir legen saure Holzäpfel zwischen die Nüsse.“','Paso 2: «…tuvo una idea: ponemos manzanas ácidas entre las nueces.»','قدم ۲: «…فکری داشت: سیب‌های ترش لای گردوها می‌گذاریم.»'],['Schritt 3: Er spricht mit „wir“. In meiner Antwort schreibe ich: „Er wollte saure Holzäpfel zwischen die Nüsse legen.“','Paso 3: Habla con «nosotros». En mi respuesta escribo: «Quería poner manzanas ácidas entre las nueces.»','قدم ۳: با «ما» حرف می‌زند. در جوابم می‌نویسم: «او می‌خواست سیب‌های ترش لای گردوها بگذارد.»']]],
],
w:[['Was geschah in den folgenden Tagen?','¿Qué pasó en los días siguientes?','در روزهای بعد چه اتفاقی افتاد؟'],['Emil erwischte immer saure Holzäpfel, hörte auf zu naschen, und der Nusshaufen wurde jeden Tag größer.','Emil siempre pillaba manzanas ácidas, dejó de picar y el montón de nueces crecía cada día.','امیل همیشه سیب ترش گیرش می‌آمد، دیگر ناخنک نزد و کپهٔ گردو هر روز بزرگ‌تر شد.'],['In den folgenden Tagen probierte er es noch ein paarmal','Der Nusshaufen wurde jeden Tag größer']]});

S({n:62, l:3, e:'💰', t:'Ali Baba und die vierzig Räuber',
s:`Ali Baba war ein armer Holzfäller. Eines Tages sah er im Wald vierzig Räuber auf Pferden. Er versteckte sich schnell auf einem Baum. Die Räuber hielten vor einem großen Felsen. Ihr Anführer rief: „Sesam, öffne dich!“ Da ging im Felsen eine Tür auf. Die Räuber trugen Säcke hinein und kamen mit leeren Händen wieder heraus. „Sesam, schließe dich!“, rief der Anführer, und die Tür ging zu.
Als die Räuber weggeritten waren, kletterte Ali Baba hinunter. Mit zitternder Stimme sagte er: „Sesam, öffne dich!“ Die Tür öffnete sich. Drinnen war eine Höhle voller Gold, Silber und Edelsteine! Ali Baba füllte nur ein paar Säcke und ging nach Hause.
Sein reicher, gieriger Bruder Kassim erfuhr davon. Er ging sofort zur Höhle und sprach das Zauberwort. Drinnen packte er so viele Schätze ein, wie er tragen konnte. Doch vor lauter Aufregung vergaß er das Zauberwort. „Gerste, öffne dich! Weizen, öffne dich!“, rief er. Aber die Tür blieb zu.
Da kamen die Räuber zurück und fanden ihn. Kassim kam nie wieder nach Hause.
Später wollten die Räuber auch Ali Baba fangen. Doch seine kluge Dienerin Mardschana durchschaute ihren Plan und rettete ihn. Ali Baba lebte danach glücklich – und teilte sein Gold mit den Armen.`,
q:[
 ['steht','Er versteckte sich schnell auf einem Baum',['Was machte Ali Baba, als er die Räuber sah?','¿Qué hizo Alí Babá al ver a los ladrones?','علی‌بابا وقتی دزدها را دید چه کرد؟'],['Er versteckte sich auf einem Baum.','Se escondió en un árbol.','بالای درخت قایم شد.'],['Er lief nach Hause.','Corrió a casa.','به خانه دوید.'],['Er sprach mit dem Anführer.','Habló con el jefe.','با رئیس دزدها حرف زد.'],null],
 ['steht','Sesam, öffne dich',['Mit welchen Worten öffnet sich der Felsen?','¿Con qué palabras se abre la roca?','صخره با چه کلماتی باز می‌شود؟'],['„Sesam, öffne dich!“','«¡Ábrete, sésamo!»','«کنجد، باز شو!»'],['„Gerste, öffne dich!“','«¡Ábrete, cebada!»','«جو، باز شو!»'],['„Tür, geh auf!“','«¡Puerta, ábrete!»','«در، باز شو!»'],null],
 ['kopf','Doch vor lauter Aufregung vergaß er das Zauberwort',['Warum kam Kassim nicht mehr aus der Höhle?','¿Por qué no pudo salir Kassim de la cueva?','چرا قاسم نتوانست از غار بیرون بیاید؟'],['Er war so aufgeregt und gierig, dass er das Zauberwort vergaß.','Estaba tan nervioso y codicioso que olvidó la palabra mágica.','آن‌قدر هیجان‌زده و طمع‌کار بود که رمز را فراموش کرد.'],['Die Tür war kaputt.','La puerta estaba rota.','در خراب بود.'],['Ali Baba hatte ihn eingesperrt.','Alí Babá le había encerrado.','علی‌بابا او را زندانی کرده بود.'],null],
 ['wort','durchschaute ihren Plan',['Mardschana „durchschaute“ den Plan. Was heißt das?','Mardschana «descubrió» el plan. ¿Qué significa?','مرجانه نقشه را «فهمید». یعنی چه؟'],['Sie merkte, was die Räuber heimlich vorhatten.','Se dio cuenta de lo que tramaban los ladrones.','فهمید دزدها پنهانی چه نقشه‌ای دارند.'],['Sie schaute durch ein Fenster.','Miró por una ventana.','از پنجره نگاه کرد.'],['Sie half den Räubern.','Ayudó a los ladrones.','به دزدها کمک کرد.'],null],
],
w:[['Wie unterscheiden sich Ali Baba und Kassim?','¿En qué se diferencian Alí Babá y Kassim?','علی‌بابا و قاسم چه فرقی با هم دارند؟'],['Ali Baba nahm nur wenig Gold und teilte es, aber Kassim war gierig und wollte so viel wie möglich.','Alí Babá cogió poco oro y lo compartió, pero Kassim era codicioso y quería todo lo posible.','علی‌بابا فقط کمی طلا برداشت و آن را تقسیم کرد، اما قاسم طمع‌کار بود و تا جایی که می‌شد برمی‌داشت.'],['Ali Baba füllte nur ein paar Säcke','packte er so viele Schätze ein, wie er tragen konnte']]});

S({n:63, l:3, e:'🏰', t:'Klassenfahrt zur Gruselburg',
s:`Die Klasse 3a fährt zwei Tage auf die Burg Falkenstein. Herr Becker, der Lehrer, erzählt im Bus: „Auf der Burg soll nachts der Geist des alten Ritters Kuno umgehen. Man hört ihn mit seiner Rüstung klappern.“ Einige Kinder kichern, andere rutschen tiefer in ihre Sitze.
Am Abend liegen Theo, Malik und Jonas in ihren Schlafsäcken im Turmzimmer. Plötzlich hören sie es: Klapper, klapper, klapper. Es kommt vom Flur. Die Jungen ziehen die Schlafsäcke über den Kopf.
„Wir müssen nachsehen“, flüstert Malik schließlich. „Echte Forscher haben keine Angst.“ Mit zitternden Taschenlampen schleichen die drei auf den Flur. Das Klappern wird lauter. Es kommt aus der Küche.
Malik zählt bis drei und reißt die Tür auf. Im Lichtkegel steht – Herr Becker! Er hat einen riesigen Topf in der Hand und ist dabei, heimlich das Geschirr vom Abendessen abzuwaschen. Die Töpfe klappern bei jeder Bewegung.
„Ihr solltet doch schlafen!“, sagt er streng. Dann muss er selbst lachen. „Na gut. Wer mir beim Abtrocknen hilft, bekommt morgen früh das erste Brötchen.“
Am nächsten Morgen erzählen die drei allen von ihrem Abenteuer. Nur ein Rätsel bleibt: Wer hat in der Nacht die Rüstung im Treppenhaus umgedreht?`,
q:[
 ['steht','Man hört ihn mit seiner Rüstung klappern',['Was erzählt Herr Becker über den Geist?','¿Qué cuenta el señor Becker sobre el fantasma?','آقای بکر دربارهٔ روح چه تعریف می‌کند؟'],['Man hört ihn nachts mit seiner Rüstung klappern.','Por la noche se le oye hacer ruido con su armadura.','شب‌ها صدای تلق‌تلق زره‌اش شنیده می‌شود.'],['Er wohnt in der Küche.','Vive en la cocina.','در آشپزخانه زندگی می‌کند.'],['Er ist ganz freundlich.','Es muy simpático.','خیلی مهربان است.'],null],
 ['such','Einige Kinder kichern, andere rutschen tiefer in ihre Sitze',['Wie reagieren die Kinder im Bus auf die Geschichte?','¿Cómo reaccionan los niños en el autobús?','بچه‌ها در اتوبوس به داستان چه واکنشی نشان می‌دهند؟'],['Manche kichern, andere bekommen Angst.','Unos se ríen y otros se asustan.','بعضی ریز می‌خندند، بعضی می‌ترسند.'],['Alle schlafen ein.','Todos se duermen.','همه خوابشان می‌برد.'],['Alle wollen nach Hause.','Todos quieren volver a casa.','همه می‌خواهند به خانه برگردند.'],null],
 ['kopf','Echte Forscher haben keine Angst',['Warum gehen die Jungen trotz Angst auf den Flur?','¿Por qué salen al pasillo los chicos a pesar del miedo?','چرا پسرها با وجود ترس به راهرو می‌روند؟'],['Sie wollen mutig sein und das Rätsel lösen.','Quieren ser valientes y resolver el misterio.','می‌خواهند شجاع باشند و معما را حل کنند.'],['Sie haben Hunger.','Tienen hambre.','گرسنه‌اند.'],['Herr Becker ruft sie.','Les llama el señor Becker.','آقای بکر صدایشان می‌کند.'],null],
 ['such','heimlich das Geschirr vom Abendessen abzuwaschen',['Was war das Klappern wirklich?','¿Qué era de verdad el ruido?','صدای تلق‌تلق واقعاً چه بود؟'],['Herr Becker spülte heimlich Töpfe ab.','El señor Becker fregaba ollas a escondidas.','آقای بکر پنهانی قابلمه‌ها را می‌شست.'],['ein echter Geist','un fantasma de verdad','یک روح واقعی'],['ein Ritter in Rüstung','un caballero con armadura','یک شوالیه با زره'],null],
],
w:[['Welches Rätsel bleibt am Ende?','¿Qué misterio queda al final?','در آخر چه معمایی باقی می‌ماند؟'],['Es bleibt das Rätsel, wer in der Nacht die Rüstung im Treppenhaus umgedreht hat.','Queda el misterio de quién dio la vuelta a la armadura de la escalera por la noche.','این معما می‌ماند که چه کسی شب زرهِ راه‌پله را برگردانده بود.'],'Wer hat in der Nacht die Rüstung im Treppenhaus umgedreht']});

S({n:64, l:3, e:'🧍', t:'Gulliver bei den Liliputanern',
s:`Gulliver war Schiffsarzt. Auf einer langen Reise geriet sein Schiff in einen schrecklichen Sturm und zerbrach. Gulliver schwamm stundenlang, bis er erschöpft an einen Strand gespült wurde. Dort schlief er sofort ein.
Als er aufwachte, konnte er sich nicht bewegen. Hunderte dünne Fäden hielten seine Arme, Beine und sogar seine Haare am Boden fest. Auf seiner Brust spazierte ein winziger Mensch, nicht größer als ein Daumen! Er trug einen Bogen und Pfeile.
Gulliver war im Land Liliput gelandet. Hier waren alle Menschen, Häuser und Tiere zwölfmal kleiner als bei uns. Die Liliputaner hatten große Angst vor dem Riesen. Aber Gulliver war freundlich. Er setzte sie vorsichtig auf seine Hand und lernte ihre Sprache.
Die Liliputaner mussten ihn füttern. Zum Frühstück aß er dreißig Brote, so groß wie Erbsen, und trank zwanzig Fässer Wein, jedes so groß wie ein Fingerhut.
Eines Tages griff die Flotte des Nachbarlandes Liliput an. Gulliver watete einfach durchs Meer, band die fünfzig feindlichen Schiffe mit einem Seil zusammen und zog sie hinter sich her. Die Liliputaner jubelten. Gulliver wurde zum Helden.`,
q:[
 ['such','geriet sein Schiff in einen schrecklichen Sturm und zerbrach',['Wie kam Gulliver an den Strand?','¿Cómo llegó Gulliver a la playa?','گالیور چطور به ساحل رسید؟'],['Sein Schiff zerbrach im Sturm und er schwamm an Land.','Su barco se rompió en una tormenta y nadó hasta la orilla.','کشتی‌اش در طوفان شکست و او تا ساحل شنا کرد.'],['Er flog mit einem Ballon.','Llegó en globo.','با بالن پرواز کرد.'],['Die Liliputaner brachten ihn.','Le llevaron los liliputienses.','لی‌لی‌پوتی‌ها او را آوردند.'],null],
 ['steht','Hunderte dünne Fäden',['Warum konnte Gulliver sich nicht bewegen?','¿Por qué no podía moverse Gulliver?','چرا گالیور نمی‌توانست تکان بخورد؟'],['Hunderte Fäden hielten ihn am Boden fest.','Cientos de hilos le sujetaban al suelo.','صدها نخ او را به زمین بسته بودند.'],['Er war zu müde.','Estaba demasiado cansado.','خیلی خسته بود.'],['Er hatte sich verletzt.','Se había hecho daño.','زخمی شده بود.'],null],
 ['wort','zwölfmal kleiner als bei uns',['Wie klein waren die Liliputaner ungefähr?','¿Más o menos qué tamaño tenían los liliputienses?','لی‌لی‌پوتی‌ها تقریباً چقدر کوچک بودند؟'],['so groß wie ein Daumen','como un pulgar','به اندازهٔ یک انگشت شست'],['so groß wie ein Kind','como un niño','به اندازهٔ یک بچه'],['so groß wie eine Ameise','como una hormiga','به اندازهٔ یک مورچه'],null],
 ['such','band die fünfzig feindlichen Schiffe mit einem Seil zusammen',['Wie wurde Gulliver zum Helden?','¿Cómo se convirtió Gulliver en héroe?','گالیور چطور قهرمان شد؟'],['Er zog die fünfzig feindlichen Schiffe mit einem Seil weg.','Se llevó los cincuenta barcos enemigos atados con una cuerda.','پنجاه کشتی دشمن را با یک طناب کشید و برد.'],['Er besiegte einen Drachen.','Venció a un dragón.','یک اژدها را شکست داد.'],['Er baute eine Stadt.','Construyó una ciudad.','یک شهر ساخت.'],null],
],
w:[['Was aß und trank Gulliver zum Frühstück?','¿Qué comió y bebió Gulliver para desayunar?','گالیور برای صبحانه چه خورد و نوشید؟'],['Gulliver aß dreißig winzige Brote und trank zwanzig kleine Fässer Wein.','Gulliver comió treinta panecillos diminutos y bebió veinte barriles pequeñitos.','گالیور سی نان ریز خورد و بیست بشکهٔ کوچک نوشید.'],'Zum Frühstück aß er dreißig Brote']});

S({n:65, l:3, e:'💻', t:'Der Kobold im Computer',
s:`Seit einer Woche passieren auf Papas Computer seltsame Dinge. Wenn er eine E-Mail an seinen Chef schreibt, steht am Ende plötzlich: „PS: Ich mag Gummibärchen.“ Wenn er Musik hören will, laufen nur Kinderlieder. Und jeden Abend um acht erscheint auf dem Bildschirm ein Smiley, der die Zunge herausstreckt.
„Ein Virus!“, stöhnt Papa. Er ruft den Computerexperten Herrn Wolf an. Der untersucht den Computer zwei Stunden lang, findet aber nichts. „Ihr Computer ist völlig gesund“, sagt er und schüttelt verwirrt den Kopf.
Die zehnjährige Selin hat einen Verdacht. Sie legt sich in der Nacht auf die Lauer. Um Punkt acht Uhr hört sie ein Kichern aus dem Lautsprecher. Ganz klein, unten in der Ecke des Bildschirms, sitzt ein grüner Kobold mit Zipfelmütze!
„Erwischt!“, ruft Selin. Der Kobold erschrickt. „Bitte nicht verraten!“, piepst er. „Ich heiße Bit. Mir ist so langweilig hier drin. Alle schreiben nur langweilige Tabellen.“
Selin hat eine Idee. Sie schließt einen Pakt mit Bit: Er hört auf, Papa zu ärgern. Dafür darf er jeden Nachmittag eine Stunde mit ihr Mathe-Spiele spielen – und manchmal ein bisschen schummeln.
Seitdem ist Papas Computer ganz normal. Nur Selins Mathenoten sind auf einmal auffällig gut geworden.`,
q:[
 ['such','steht am Ende plötzlich',['Welche seltsamen Dinge passierten auf Papas Computer?','¿Qué cosas raras pasaban en el ordenador de papá?','چه اتفاق‌های عجیبی در کامپیوتر بابا می‌افتاد؟'],['Komische Sätze in E-Mails, nur Kinderlieder und ein frecher Smiley.','Frases raras en los correos, solo canciones infantiles y un emoticono descarado.','جمله‌های عجیب در ایمیل‌ها، فقط آهنگ بچه‌گانه و یک شکلک بامزه.'],['Er ging immer aus.','Se apagaba siempre.','همیشه خاموش می‌شد.'],['Er wurde ganz heiß.','Se calentaba mucho.','خیلی داغ می‌شد.'],null],
 ['steht','Ihr Computer ist völlig gesund',['Was findet Herr Wolf heraus?','¿Qué descubre el señor Wolf?','آقای وولف چه چیزی را کشف می‌کند؟'],['Nichts – der Computer sei völlig gesund.','Nada: que el ordenador está perfectamente.','هیچ چیز – کامپیوتر کاملاً سالم است.'],['einen Virus','un virus','یک ویروس'],['den Kobold','el duende','کوتوله'],null],
 ['wort','Sie legt sich in der Nacht auf die Lauer',['Selin „legt sich auf die Lauer“. Was bedeutet das?','Selin «se pone al acecho». ¿Qué significa?','سلین «کمین می‌کند». یعنی چه؟'],['Sie wartet versteckt und beobachtet genau.','Espera escondida y observa con atención.','پنهانی منتظر می‌ماند و دقیق نگاه می‌کند.'],['Sie legt sich schlafen.','Se va a dormir.','می‌خوابد.'],['Sie spielt am Computer.','Juega con el ordenador.','با کامپیوتر بازی می‌کند.'],null],
 ['steht','Mir ist so langweilig hier drin',['Warum ärgert Bit Papa?','¿Por qué fastidia Bit a papá?','چرا بیت بابا را اذیت می‌کند؟'],['Ihm ist langweilig im Computer.','Se aburre dentro del ordenador.','در کامپیوتر حوصله‌اش سر رفته.'],['Er mag Papa nicht.','No le cae bien papá.','بابا را دوست ندارد.'],['Er hat Hunger.','Tiene hambre.','گرسنه است.'],null],
],
w:[['Welchen Pakt schließt Selin mit Bit?','¿Qué pacto hace Selin con Bit?','سلین با بیت چه پیمانی می‌بندد؟'],['Bit hört auf, Papa zu ärgern, und darf dafür jeden Nachmittag mit Selin Mathe-Spiele spielen.','Bit deja de fastidiar a papá y a cambio puede jugar cada tarde con Selin a juegos de mates.','بیت دیگر بابا را اذیت نمی‌کند و در عوض هر بعدازظهر با سلین بازی ریاضی می‌کند.'],['Er hört auf, Papa zu ärgern','eine Stunde mit ihr Mathe-Spiele spielen']]});

S({n:66, l:3, e:'🪡', t:'Das tapfere Schneiderlein',
s:`Ein kleiner Schneider saß an seinem Tisch und nähte. Neben ihm lag ein Brot mit Marmelade. Bald summten viele Fliegen um das Brot. Der Schneider holte mit einem Tuch aus und schlug zu. Als er nachzählte, lagen sieben tote Fliegen vor ihm.
„Sieben auf einen Streich!“, rief er stolz. Er nähte sich einen Gürtel, auf den er die Worte stickte. Dann zog er in die Welt hinaus.
Wer den Gürtel las, dachte, der Schneider hätte sieben Menschen auf einmal besiegt. Bald hörte der König von ihm. „Zwei Riesen machen mein Land unsicher“, sagte der König. „Wenn du sie besiegst, bekommst du meine Tochter und das halbe Königreich.“
Der Schneider ging in den Wald. Die zwei Riesen schliefen unter einem Baum. Er kletterte hinauf und warf einen Stein auf die Brust des ersten Riesen. Der wachte auf und schimpfte den zweiten: „Warum schlägst du mich?“ Dann warf der Schneider einen Stein auf den zweiten. So ging es weiter, bis die Riesen so wütend waren, dass sie miteinander kämpften. Am Ende fielen beide um.
Der Schneider bekam die Prinzessin und wurde König. Und niemand erfuhr je, dass seine sieben nur Fliegen gewesen waren.`,
q:[
 ['steht','lagen sieben tote Fliegen vor ihm',['Was hatte der Schneider mit einem Schlag besiegt?','¿Qué había vencido el sastre de un golpe?','خیاط با یک ضربه چه چیزی را شکست داده بود؟'],['sieben Fliegen','siete moscas','هفت مگس'],['sieben Riesen','siete gigantes','هفت غول'],['sieben Ritter','siete caballeros','هفت شوالیه'],null],
 ['kopf','dachte, der Schneider hätte sieben Menschen auf einmal besiegt',['Warum hielten alle den Schneider für so stark?','¿Por qué todos creían que el sastre era tan fuerte?','چرا همه خیاط را این‌قدر قوی می‌دانستند؟'],['Sie dachten, „sieben“ bedeutet sieben Menschen.','Creían que «siete» eran siete personas.','فکر می‌کردند «هفت» یعنی هفت آدم.'],['Er war sehr groß.','Era muy alto.','خیلی قدبلند بود.'],['Er hatte ein Schwert.','Tenía una espada.','شمشیر داشت.'],null],
 ['steht','bekommst du meine Tochter und das halbe Königreich',['Was versprach der König als Belohnung?','¿Qué prometió el rey como recompensa?','پادشاه چه پاداشی را قول داد؟'],['seine Tochter und das halbe Königreich','su hija y la mitad del reino','دخترش و نصف پادشاهی'],['einen Sack Gold','un saco de oro','یک کیسه طلا'],['einen neuen Gürtel','un cinturón nuevo','یک کمربند نو'],null],
 ['such','dass sie miteinander kämpften',['Wie besiegte der Schneider die Riesen?','¿Cómo venció el sastre a los gigantes?','خیاط چطور غول‌ها را شکست داد؟'],['Er warf Steine, bis die Riesen sich gegenseitig bekämpften.','Les tiró piedras hasta que se pelearon entre ellos.','سنگ انداخت تا غول‌ها با هم جنگیدند.'],['Er kämpfte mit einem Schwert.','Luchó con una espada.','با شمشیر جنگید.'],['Er nähte sie fest.','Los cosió.','آن‌ها را دوخت.'],null],
],
w:[['Was stickte der Schneider auf seinen Gürtel?','¿Qué bordó el sastre en su cinturón?','خیاط روی کمربندش چه دوخت؟'],['Der Schneider stickte „Sieben auf einen Streich“ auf seinen Gürtel.','El sastre bordó «siete de un golpe» en su cinturón.','خیاط روی کمربندش دوخت: «هفت تا با یک ضربه».'],'Sieben auf einen Streich']});

S({n:67, l:3, e:'🎨', t:'Der Tag, an dem die Farben verschwanden',
s:`Als Mara an einem Mittwoch aufwachte, war die Welt grau. Ihr gelber Teddy war grau. Der blaue Himmel war grau. Sogar die Erdbeeren im Kühlschrank waren grau wie Staub. Die ganze Stadt sah aus wie ein altes Foto.
Die Menschen waren schlecht gelaunt. Niemand lachte. Im Radio sagte der Sprecher mit müder Stimme: „Die Farben sind verschwunden. Niemand weiß, warum.“
Mara wollte die Farben zurückholen. Sie nahm ihren alten Malkasten und suchte. Im Park fand sie eine Spur: kleine bunte Kleckse auf dem grauen Weg. Sie folgten ihnen bis zu einem hohlen Baum.
Darin saß ein kleiner Drache. Er hatte alle Farben aufgesaugt und war jetzt so bunt wie ein Regenbogen. „Warum hast du das gemacht?“, fragte Mara. Der Drache schniefte. „Alle Drachen sind grün. Nur ich war grau. Niemand wollte mit mir spielen.“
Mara dachte nach. Dann öffnete sie ihren Malkasten. „Ich male dir deine eigene Farbe“, sagte sie. Sie mischte Gold und Lila und Türkis und malte den Drachen an, Schuppe für Schuppe.
Der Drache betrachtete sich im Teich und strahlte. „So schön war noch kein Drache!“ Er nieste dreimal – und alle Farben flogen zurück in die Welt.`,
q:[
 ['steht','Die ganze Stadt sah aus wie ein altes Foto',['Womit vergleicht der Text die graue Stadt?','¿Con qué compara el texto la ciudad gris?','متن شهر خاکستری را به چه تشبیه می‌کند؟'],['mit einem alten Foto','con una foto antigua','با یک عکس قدیمی'],['mit Staub','con el polvo','با گرد و خاک'],['mit einem Regenbogen','con un arcoíris','با رنگین‌کمان'],null],
 ['kopf','Niemand lachte',['Wie wirkten die fehlenden Farben auf die Menschen?','¿Cómo afectaba a la gente que no hubiera colores?','نبودن رنگ‌ها چه اثری روی مردم داشت؟'],['Sie wurden schlecht gelaunt und traurig.','Se pusieron de mal humor y tristes.','بداخلاق و غمگین شدند.'],['Sie wurden fröhlich.','Se pusieron alegres.','شاد شدند.'],['Es war ihnen egal.','Les daba igual.','برایشان مهم نبود.'],null],
 ['such','kleine bunte Kleckse auf dem grauen Weg',['Wie fand Mara den Drachen?','¿Cómo encontró Mara al dragón?','مارا چطور اژدها را پیدا کرد؟'],['Sie folgte bunten Klecksen bis zu einem hohlen Baum.','Siguió unas manchas de colores hasta un árbol hueco.','لکه‌های رنگی را دنبال کرد تا به یک درخت توخالی رسید.'],['Sie hörte ihn niesen.','Le oyó estornudar.','صدای عطسه‌اش را شنید.'],['Das Radio sagte es.','Lo dijo la radio.','رادیو گفت.'],null],
 ['steht','Nur ich war grau',['Warum hatte der Drache die Farben aufgesaugt?','¿Por qué se había tragado los colores el dragón?','چرا اژدها رنگ‌ها را مکیده بود؟'],['Er war grau und niemand wollte mit ihm spielen.','Era gris y nadie quería jugar con él.','خاکستری بود و هیچ‌کس با او بازی نمی‌کرد.'],['Er wollte die Menschen ärgern.','Quería fastidiar a la gente.','می‌خواست مردم را اذیت کند.'],['Er hatte Hunger auf Farben.','Tenía hambre de colores.','گرسنهٔ رنگ بود.'],null],
],
w:[['Wie half Mara dem Drachen?','¿Cómo ayudó Mara al dragón?','مارا چطور به اژدها کمک کرد؟'],['Mara malte den Drachen mit ihrem Malkasten in seinen eigenen Farben an.','Mara pintó al dragón con su caja de pinturas en sus propios colores.','مارا با جعبه‌رنگش اژدها را با رنگ‌های مخصوص خودش رنگ کرد.'],['Ich male dir deine eigene Farbe','malte den Drachen an']]});

S({n:68, l:3, e:'🤥', t:'Pinocchio',
s:`Der alte Holzschnitzer Geppetto wünschte sich so sehr einen Sohn. Also schnitzte er aus einem Stück Holz eine Puppe und nannte sie Pinocchio. In der Nacht kam eine Fee mit blauen Haaren. Sie berührte die Puppe mit ihrem Zauberstab – und Pinocchio wurde lebendig!
„Wenn du immer brav und ehrlich bist“, sagte die Fee, „wirst du eines Tages ein echter Junge.“
Geppetto verkaufte seine einzige warme Jacke, um Pinocchio ein Schulbuch zu kaufen. Doch auf dem Weg zur Schule hörte Pinocchio Musik vom Puppentheater. Er verkaufte das Schulbuch und ging ins Theater statt in die Schule.
Später traf er einen Fuchs und einen Kater. „Wenn du deine Goldmünzen auf dem Wunderfeld vergräbst, wächst ein Baum voller Gold!“, logen sie. Pinocchio glaubte ihnen, und die beiden stahlen sein Geld.
Als die Fee ihn fragte, wo seine Münzen seien, log Pinocchio. Bei jeder Lüge wuchs seine Nase ein Stück länger, bis sie aus dem Fenster ragte!
Am Ende wurde Geppetto von einem riesigen Wal verschluckt. Pinocchio schwamm mutig hinterher und rettete seinen Vater. Weil er so tapfer und gut war, wurde er endlich ein echter Junge.`,
q:[
 ['steht','Sie berührte die Puppe mit ihrem Zauberstab',['Wie wurde Pinocchio lebendig?','¿Cómo cobró vida Pinocho?','پینوکیو چطور زنده شد؟'],['Eine Fee berührte ihn mit dem Zauberstab.','Un hada le tocó con su varita.','یک پری با چوب جادویش به او دست زد.'],['Geppetto sprach ein Zauberwort.','Geppetto dijo una palabra mágica.','ژپتو یک ورد خواند.'],['Ein Blitz traf ihn.','Le cayó un rayo.','صاعقه به او خورد.'],null],
 ['kopf','verkaufte seine einzige warme Jacke',['Was zeigt, dass Geppetto seinen Sohn sehr liebt?','¿Qué muestra que Geppetto quiere mucho a su hijo?','چه چیزی نشان می‌دهد که ژپتو پسرش را خیلی دوست دارد؟'],['Er verkaufte seine einzige warme Jacke für das Schulbuch.','Vendió su única chaqueta de abrigo para comprarle el libro.','تنها کت گرمش را برای کتاب مدرسه فروخت.'],['Er schickte ihn ins Theater.','Le mandó al teatro.','او را به تئاتر فرستاد.'],['Er gab ihm Goldmünzen.','Le dio monedas de oro.','به او سکهٔ طلا داد.'],null],
 ['steht','Er verkaufte das Schulbuch',['Was machte Pinocchio mit dem Schulbuch?','¿Qué hizo Pinocho con el libro del colegio?','پینوکیو با کتاب مدرسه چه کرد؟'],['Er verkaufte es und ging ins Theater.','Lo vendió y se fue al teatro.','آن را فروخت و به تئاتر رفت.'],['Er las es.','Lo leyó.','آن را خواند.'],['Er verlor es.','Lo perdió.','گمش کرد.'],null],
 ['such','Bei jeder Lüge wuchs seine Nase ein Stück länger',['Was passierte, wenn Pinocchio log?','¿Qué pasaba cuando Pinocho mentía?','وقتی پینوکیو دروغ می‌گفت چه می‌شد؟'],['Seine Nase wurde länger.','Le crecía la nariz.','دماغش درازتر می‌شد.'],['Er wurde kleiner.','Se hacía más pequeño.','کوچک‌تر می‌شد.'],['Er bekam Gold.','Recibía oro.','طلا می‌گرفت.'],null],
],
w:[['Warum wurde Pinocchio am Ende ein echter Junge?','¿Por qué se convirtió Pinocho al final en un niño de verdad?','چرا پینوکیو در آخر یک پسر واقعی شد؟'],['Pinocchio wurde ein echter Junge, weil er seinen Vater mutig aus dem Wal gerettet hat.','Pinocho se convirtió en un niño de verdad porque salvó con valentía a su padre de la ballena.','پینوکیو پسر واقعی شد، چون شجاعانه پدرش را از شکم نهنگ نجات داد.'],['rettete seinen Vater','Weil er so tapfer und gut war']]});

S({n:69, l:3, e:'🎤', t:'Nasreddin hält eine Rede',
s:`Die Leute im Dorf baten Nasreddin, am Freitag in der Moschee eine Rede zu halten. Nasreddin hatte keine Lust, sich etwas auszudenken. Aber er wollte auch nicht Nein sagen.
Am Freitag stellte er sich vor die Leute und fragte: „Wisst ihr, worüber ich heute sprechen werde?“ – „Nein“, riefen alle. „Dann hat es keinen Sinn, mit Leuten zu reden, die keine Ahnung haben!“, sagte Nasreddin und ging nach Hause.
Die Leute waren verwirrt. Am nächsten Freitag baten sie ihn wieder. Wieder fragte er: „Wisst ihr, worüber ich spreche?“ Diesmal hatten sie sich vorbereitet. „Ja!“, riefen alle. „Gut“, sagte Nasreddin. „Wenn ihr es schon wisst, muss ich es euch ja nicht mehr erzählen.“ Und er ging wieder nach Hause.
Jetzt waren die Leute richtig schlau geworden. Am dritten Freitag fragte Nasreddin wieder: „Wisst ihr, worüber ich spreche?“ Die eine Hälfte rief: „Ja!“ Die andere Hälfte rief: „Nein!“
Nasreddin lächelte. „Wunderbar! Dann sollen die, die es wissen, es denen erzählen, die es nicht wissen.“ Und er ging fröhlich nach Hause.`,
q:[
 ['kopf','Nasreddin hatte keine Lust, sich etwas auszudenken',['Warum stellte Nasreddin immer dieselbe Frage?','¿Por qué hacía Nasreddin siempre la misma pregunta?','چرا ملانصرالدین همیشه همان سؤال را می‌پرسید؟'],['Er wollte keine Rede vorbereiten und suchte einen Ausweg.','No quería preparar ningún discurso y buscaba una salida.','نمی‌خواست سخنرانی آماده کند و دنبال راه فرار بود.'],['Er hatte die Rede vergessen.','Había olvidado el discurso.','سخنرانی را فراموش کرده بود.'],['Er war sehr schüchtern.','Era muy tímido.','خیلی خجالتی بود.'],null],
 ['steht','Dann hat es keinen Sinn',['Was sagte Nasreddin, als alle „Nein“ riefen?','¿Qué dijo Nasreddin cuando todos gritaron «no»?','وقتی همه گفتند «نه» ملانصرالدین چه گفت؟'],['Mit Leuten ohne Ahnung zu reden, hat keinen Sinn.','Que no tiene sentido hablar con gente que no tiene ni idea.','حرف زدن با کسانی که هیچ نمی‌دانند فایده ندارد.'],['Dann erkläre ich es euch.','Entonces os lo explico.','پس برایتان توضیح می‌دهم.'],['Dann kommt nächste Woche wieder.','Entonces volved la semana que viene.','پس هفتهٔ بعد بیایید.'],null],
 ['such','Diesmal hatten sie sich vorbereitet',['Was änderten die Leute beim zweiten Mal?','¿Qué cambió la gente la segunda vez?','مردم بار دوم چه چیزی را تغییر دادند؟'],['Sie riefen alle „Ja“.','Todos gritaron «sí».','همه گفتند «بله».'],['Sie riefen alle „Nein“.','Todos gritaron «no».','همه گفتند «نه».'],['Sie blieben zu Hause.','Se quedaron en casa.','در خانه ماندند.'],null],
 ['kopf','die, die es wissen, es denen erzählen, die es nicht wissen',['Wie schaffte es Nasreddin, auch beim dritten Mal keine Rede zu halten?','¿Cómo logró Nasreddin no dar el discurso tampoco la tercera vez?','ملانصرالدین چطور بار سوم هم سخنرانی نکرد؟'],['Er ließ die Leute es sich gegenseitig erzählen.','Hizo que la gente se lo contara entre sí.','گفت مردم خودشان برای هم تعریف کنند.'],['Er wurde krank.','Se puso enfermo.','بیمار شد.'],['Er hielt eine ganz kurze Rede.','Dio un discurso muy corto.','یک سخنرانی خیلی کوتاه کرد.'],null],
],
w:[['Worum baten die Leute Nasreddin?','¿Qué le pidió la gente a Nasreddin?','مردم از ملانصرالدین چه خواستند؟'],['Die Leute baten Nasreddin, am Freitag in der Moschee eine Rede zu halten.','La gente le pidió a Nasreddin que diera un discurso el viernes en la mezquita.','مردم از ملانصرالدین خواستند که جمعه در مسجد سخنرانی کند.'],'eine Rede zu halten']});

S({n:70, l:3, e:'🗼', t:'Das Geheimnis des Leuchtturms',
s:`Jeden Sommer fährt Lukas mit seinen Eltern an die Nordsee. In diesem Jahr wohnen sie in einem kleinen Haus neben einem alten Leuchtturm. Der Leuchtturm ist seit zwanzig Jahren außer Betrieb, erzählt die Vermieterin. „Da oben brennt kein Licht mehr.“
Doch in der ersten Nacht sieht Lukas vom Fenster aus ein Licht oben im Turm. Es blinkt: dreimal kurz, dreimal lang, dreimal kurz. In der zweiten Nacht wieder. Lukas schreibt das Muster in sein Notizbuch.
Am nächsten Tag zeigt er es seinem Opa am Telefon. Opa war früher Seemann. „Das ist SOS!“, ruft er. „Das bedeutet: Hilfe! Jemand braucht Hilfe!“
Lukas rennt mit Papa zum Leuchtturm. Die Tür ist nur angelehnt. Sie steigen die 120 Stufen hinauf. Oben finden sie einen alten Mann mit einer Taschenlampe. Er hat sich den Fuß verletzt und kann die steile Treppe nicht mehr hinuntergehen. Er ist der frühere Leuchtturmwärter. Jedes Jahr besucht er heimlich seinen alten Turm – doch dieses Mal ist er gestolpert.
Papa ruft den Notarzt. Der alte Mann bedankt sich bei Lukas. „Du hast meine Nachricht verstanden. Ohne dich hätte mich niemand gefunden.“ Zum Dank schenkt er Lukas sein altes Fernrohr.`,
q:[
 ['steht','seit zwanzig Jahren außer Betrieb',['Was erzählt die Vermieterin über den Leuchtturm?','¿Qué cuenta la casera sobre el faro?','صاحبخانه دربارهٔ فانوس دریایی چه می‌گوید؟'],['Er ist seit zwanzig Jahren außer Betrieb.','Lleva veinte años sin funcionar.','بیست سال است که کار نمی‌کند.'],['Dort wohnt ein Geist.','Allí vive un fantasma.','آنجا یک روح زندگی می‌کند.'],['Er ist ganz neu.','Es nuevo.','کاملاً نو است.'],null],
 ['steht','dreimal kurz, dreimal lang, dreimal kurz',['Was beobachtet Lukas in der Nacht?','¿Qué observa Lukas por la noche?','لوکاس شب چه چیزی می‌بیند؟'],['Ein Licht im Turm blinkt in einem Muster.','Una luz en la torre parpadea siguiendo un patrón.','یک نور در برج با یک الگو چشمک می‌زند.'],['Er schreibt in sein Notizbuch.','Escribe en su cuaderno.','در دفترچه‌اش می‌نویسد.'],['Er telefoniert mit Opa.','Habla con el abuelo por teléfono.','با پدربزرگ تلفنی حرف می‌زند.'],null],
 ['such','Opa war früher Seemann',['Warum versteht Opa das Muster sofort?','¿Por qué el abuelo entiende el patrón enseguida?','چرا پدربزرگ فوراً الگو را می‌فهمد؟'],['Er war früher Seemann und kennt das SOS-Zeichen.','Fue marinero y conoce la señal SOS.','قبلاً ملوان بوده و علامت SOS را می‌شناسد.'],['Er hat es selbst gemacht.','Lo hizo él mismo.','خودش آن را درست کرده.'],['Er hat es im Fernsehen gesehen.','Lo vio en la tele.','در تلویزیون دیده.'],null],
 ['steht','Er hat sich den Fuß verletzt',['Warum kann der alte Mann nicht hinunter?','¿Por qué no puede bajar el anciano?','چرا پیرمرد نمی‌تواند پایین بیاید؟'],['Er hat sich den Fuß verletzt.','Se ha hecho daño en el pie.','پایش آسیب دیده.'],['Die Tür ist abgeschlossen.','La puerta está cerrada con llave.','در قفل است.'],['Er will nicht.','No quiere.','نمی‌خواهد.'],null],
],
w:[['Was schenkt der alte Mann Lukas zum Dank?','¿Qué le regala el anciano a Lukas para darle las gracias?','پیرمرد برای تشکر به لوکاس چه هدیه می‌دهد؟'],['Der alte Mann schenkt Lukas sein altes Fernrohr.','El anciano le regala a Lukas su viejo catalejo.','پیرمرد دوربین قدیمی‌اش را به لوکاس هدیه می‌دهد.'],'schenkt er Lukas sein altes Fernrohr']});

S({n:71, l:3, e:'🌉', t:'Max und Moritz und der Schneider Böck',
s:`Max und Moritz waren zwei Jungen, die nur Unsinn im Kopf hatten. Statt zu lernen, dachten sie sich jeden Tag neue Streiche aus.
Im Dorf wohnte der Schneider Böck. Er war ein freundlicher Mann, der für alle Leute Jacken, Hosen und Westen nähte. Sein Haus lag direkt an einem Bach, und über den Bach führte eine schmale Holzbrücke.
Eines Tages nahmen Max und Moritz eine Säge. Heimlich sägten sie die Brücke in der Mitte fast ganz durch. Dann riefen sie laut: „He, heraus, du Ziegen-Böck! Schneider, Schneider, meck, meck, meck!“
Das ärgerte den Schneider sehr, denn er mochte es nicht, mit einer Ziege verglichen zu werden. Wütend rannte er mit seinem Maßband aus dem Haus und auf die Brücke. Krach! Die Brücke brach durch, und der Schneider fiel ins kalte Wasser.
Zum Glück schwammen gerade zwei Gänse vorbei. Der Schneider packte sie an den Beinen, und sie zogen ihn ans Ufer.
Zu Hause war er so durchgefroren, dass er Bauchschmerzen bekam. Seine Frau legte ihm ein heißes Bügeleisen auf den Bauch, bis es ihm besser ging. Und bald hieß es im ganzen Dorf: „Der Schneider Böck ist wieder fit.“ Max und Moritz aber planten schon den nächsten Streich.`,
q:[
 ['steht','dachten sie sich jeden Tag neue Streiche aus',['Was machten Max und Moritz statt zu lernen?','¿Qué hacían Max y Moritz en vez de estudiar?','ماکس و موریتس به جای درس خواندن چه می‌کردند؟'],['Sie dachten sich Streiche aus.','Se inventaban travesuras.','شیطنت و شوخی‌های بد درست می‌کردند.'],['Sie halfen dem Schneider.','Ayudaban al sastre.','به خیاط کمک می‌کردند.'],['Sie spielten Fußball.','Jugaban al fútbol.','فوتبال بازی می‌کردند.'],null],
 ['such','sägten sie die Brücke in der Mitte fast ganz durch',['Wie bereiteten die Jungen ihren Streich vor?','¿Cómo prepararon los chicos su travesura?','پسرها چطور شوخی‌شان را آماده کردند؟'],['Sie sägten die Brücke fast durch und riefen den Schneider.','Serraron casi del todo el puente y llamaron al sastre.','پل را تقریباً اره کردند و خیاط را صدا زدند.'],['Sie versteckten sein Maßband.','Escondieron su cinta métrica.','متر خیاطی‌اش را قایم کردند.'],['Sie ließen Gänse frei.','Soltaron unos gansos.','غازها را آزاد کردند.'],null],
 ['kopf','mit einer Ziege verglichen zu werden',['Warum rannte der Schneider wütend hinaus?','¿Por qué salió corriendo enfadado el sastre?','چرا خیاط با عصبانیت بیرون دوید؟'],['Die Jungen verspotteten ihn als Ziege.','Los chicos se burlaban llamándole cabra.','پسرها او را مسخره می‌کردند و بُز صدایش می‌زدند.'],['Sein Haus brannte.','Su casa se quemaba.','خانه‌اش آتش گرفته بود.'],['Er wollte schwimmen.','Quería nadar.','می‌خواست شنا کند.'],null],
 ['steht','zwei Gänse vorbei',['Wer rettete den Schneider aus dem Bach?','¿Quién salvó al sastre del arroyo?','چه کسی خیاط را از جوی نجات داد؟'],['zwei Gänse','dos gansos','دو غاز'],['seine Frau','su mujer','همسرش'],['Max und Moritz','Max y Moritz','ماکس و موریتس'],null],
],
w:[['Wie half die Frau des Schneiders gegen die Bauchschmerzen?','¿Cómo ayudó la mujer del sastre con el dolor de barriga?','همسر خیاط چطور به دل‌دردش کمک کرد؟'],['Sie legte ihm ein heißes Bügeleisen auf den Bauch.','Le puso una plancha caliente en la barriga.','یک اتوی داغ روی شکمش گذاشت.'],'ein heißes Bügeleisen auf den Bauch']});

S({n:72, l:3, e:'🏟️', t:'Die Fußball-WM der Tiere',
s:`Alle vier Jahre findet im Dschungel die Fußball-Weltmeisterschaft der Tiere statt. In diesem Jahr stehen im Finale die Elefanten gegen die Ameisen. Alle lachen: „Die Ameisen haben doch keine Chance!“
Die Elefanten sind riesig. Ihr Torwart muss sich nur ins Tor stellen, und es ist komplett zu. Ihr Stürmer schießt so fest, dass der Ball manchmal platzt.
Doch die Ameisen haben einen Plan. Ihr Trainer, der alte Ameisenbär, hat sie wochenlang trainiert. „Ihr seid klein, aber ihr seid viele“, sagt er. „Und ihr arbeitet zusammen.“
Das Spiel beginnt. Die Elefanten stürmen los, aber sie finden die Ameisen gar nicht! Die winzigen Spieler sind überall und nirgends. Zweitausend Ameisen tragen den Ball gemeinsam übers Feld, wie auf einem Teppich. Die Elefanten stolpern über ihre eigenen Rüssel.
Kurz vor Schluss steht es 0 zu 0. Da krabbeln hundert Ameisen am Bein des Elefanten-Torwarts hinauf. Es kitzelt fürchterlich! Der Torwart muss lachen, hebt das Bein – und der Ball rollt durch die Lücke ins Tor.
Die Ameisen sind Weltmeister! Der Elefanten-Kapitän gratuliert fair. „Ihr habt uns gezeigt: Gemeinsam ist man stark.“ Bei der Siegerfeier dürfen die Ameisen auf den Elefanten reiten.`,
q:[
 ['steht','Die Ameisen haben doch keine Chance',['Was denken alle vor dem Finale?','¿Qué piensan todos antes de la final?','همه قبل از فینال چه فکری می‌کنند؟'],['Dass die Ameisen keine Chance haben.','Que las hormigas no tienen ninguna posibilidad.','که مورچه‌ها هیچ شانسی ندارند.'],['Dass die Elefanten verlieren.','Que los elefantes perderán.','که فیل‌ها می‌بازند.'],['Dass es unentschieden ausgeht.','Que acabará en empate.','که مساوی می‌شود.'],null],
 ['such','Ihr Torwart muss sich nur ins Tor stellen',['Warum sind die Elefanten so stark?','¿Por qué son tan fuertes los elefantes?','چرا فیل‌ها این‌قدر قوی هستند؟'],['Der Torwart füllt das Tor, der Stürmer schießt sehr fest.','El portero tapa la portería y el delantero chuta muy fuerte.','دروازه‌بان دروازه را پر می‌کند و مهاجم خیلی محکم شوت می‌زند.'],['Sie sind sehr schnell.','Son muy rápidos.','خیلی سریع‌اند.'],['Sie haben den besten Trainer.','Tienen el mejor entrenador.','بهترین مربی را دارند.'],null],
 ['steht','Ihr seid klein, aber ihr seid viele',['Was ist der Plan des Ameisenbären?','¿Cuál es el plan del oso hormiguero?','نقشهٔ مورچه‌خوار چیست؟'],['Die vielen kleinen Ameisen sollen zusammenarbeiten.','Que las muchas hormiguitas trabajen juntas.','مورچه‌های زیاد و کوچک با هم کار کنند.'],['Die Ameisen sollen größer werden.','Que las hormigas se hagan más grandes.','مورچه‌ها بزرگ‌تر شوند.'],['Die Elefanten sollen müde werden.','Que los elefantes se cansen.','فیل‌ها خسته شوند.'],null],
 ['kopf','Es kitzelt fürchterlich',['Wie fällt das entscheidende Tor?','¿Cómo se marca el gol decisivo?','گل تعیین‌کننده چطور زده می‌شود؟'],['Ameisen kitzeln den Torwart, er hebt das Bein, der Ball rollt durch.','Las hormigas le hacen cosquillas al portero, levanta la pata y el balón pasa.','مورچه‌ها دروازه‌بان را قلقلک می‌دهند، پایش را بلند می‌کند و توپ رد می‌شود.'],['Ein Elefant schießt ein Eigentor.','Un elefante se mete un gol en propia puerta.','یک فیل گل به خودی می‌زند.'],['Der Ameisenbär schießt.','Chuta el oso hormiguero.','مورچه‌خوار شوت می‌زند.'],null],
],
w:[['Was sagt der Elefanten-Kapitän nach dem Spiel?','¿Qué dice el capitán de los elefantes después del partido?','کاپیتان فیل‌ها بعد از بازی چه می‌گوید؟'],['Er sagt, dass die Ameisen gezeigt haben, dass man gemeinsam stark ist.','Dice que las hormigas han demostrado que juntos se es fuerte.','می‌گوید مورچه‌ها نشان دادند که با هم بودن قدرت است.'],'Gemeinsam ist man stark']});

S({n:73, l:3, e:'🦅', t:'Sindbad und der Riesenvogel',
s:`Sindbad der Seefahrer liebte Abenteuer. Auf seiner zweiten Reise legte sein Schiff an einer grünen Insel an. Sindbad ging spazieren, setzte sich unter einen Baum und schlief ein. Als er aufwachte, war das Schiff weg! Die anderen hatten ihn vergessen.
Sindbad kletterte auf den höchsten Baum, um sich umzusehen. In der Ferne sah er eine riesige weiße Kuppel. Er lief hin, aber er fand keine Tür. Die Kuppel war glatt und rund. Da wurde es plötzlich dunkel, als ob eine Wolke vor die Sonne zöge. Doch es war keine Wolke. Es war ein gewaltiger Vogel – der Vogel Roch! Und die Kuppel war sein Ei.
Sindbad hatte Angst, aber er hatte auch eine Idee. Als der Vogel sich auf sein Ei setzte und einschlief, band Sindbad sich mit seinem Turban an einem Bein des Vogels fest.
Am Morgen flog der Roch los, höher als die Wolken. Er landete in einem tiefen Tal. Sindbad band sich schnell los. Das ganze Tal war voller funkelnder Diamanten! Aber auch voller Schlangen, so dick wie Baumstämme.
Sindbad füllte seine Taschen mit Diamanten. Dann versteckte er sich in einem Stück Fleisch, das Händler von oben ins Tal warfen. Ein Adler packte das Fleisch und trug es samt Sindbad hinauf. So entkam er dem Tal – und war reich.`,
q:[
 ['steht','Die anderen hatten ihn vergessen',['Warum war Sindbad allein auf der Insel?','¿Por qué estaba Simbad solo en la isla?','چرا سندباد در جزیره تنها بود؟'],['Das Schiff war ohne ihn weggefahren.','El barco se había ido sin él.','کشتی بدون او رفته بود.'],['Er wollte dort wohnen.','Quería vivir allí.','می‌خواست آنجا زندگی کند.'],['Er hatte Schiffbruch erlitten.','Había naufragado.','کشتی‌اش غرق شده بود.'],null],
 ['such','Und die Kuppel war sein Ei',['Was war die weiße Kuppel in Wirklichkeit?','¿Qué era en realidad la cúpula blanca?','گنبد سفید در واقع چه بود؟'],['das Ei des Vogels Roch','el huevo del ave Roc','تخم پرندهٔ رخ'],['ein Palast','un palacio','یک قصر'],['eine Wolke','una nube','یک ابر'],null],
 ['steht','band Sindbad sich mit seinem Turban an einem Bein des Vogels fest',['Wie kam Sindbad von der Insel weg?','¿Cómo salió Simbad de la isla?','سندباد چطور از جزیره بیرون رفت؟'],['Er band sich mit dem Turban am Bein des Vogels fest.','Se ató con el turbante a la pata del pájaro.','با عمامه‌اش خودش را به پای پرنده بست.'],['Er baute ein Boot.','Construyó una barca.','یک قایق ساخت.'],['Ein Schiff holte ihn ab.','Un barco fue a buscarle.','یک کشتی دنبالش آمد.'],null],
 ['such','voller Schlangen, so dick wie Baumstämme',['Was war im Tal gut – und was gefährlich?','¿Qué era bueno en el valle y qué era peligroso?','در دره چه چیزی خوب و چه چیزی خطرناک بود؟'],['Gut: Diamanten. Gefährlich: riesige Schlangen.','Bueno: diamantes. Peligroso: serpientes enormes.','خوب: الماس. خطرناک: مارهای غول‌پیکر.'],['Gut: Wasser. Gefährlich: Löwen.','Bueno: agua. Peligroso: leones.','خوب: آب. خطرناک: شیرها.'],['Gut: Obst. Gefährlich: der Roch.','Bueno: fruta. Peligroso: el Roc.','خوب: میوه. خطرناک: رخ.'],null],
],
w:[['Wie entkam Sindbad aus dem Tal?','¿Cómo escapó Simbad del valle?','سندباد چطور از دره فرار کرد؟'],['Sindbad versteckte sich in einem Stück Fleisch, und ein Adler trug ihn hinauf.','Simbad se escondió en un trozo de carne y un águila lo subió.','سندباد در یک تکه گوشت قایم شد و یک عقاب او را بالا برد.'],['versteckte er sich in einem Stück Fleisch','Ein Adler packte das Fleisch']]});

S({n:74, l:3, e:'📝', t:'Die Hausaufgaben-Maschine',
s:`Paul hasste Hausaufgaben. Jeden Nachmittag saß er stöhnend am Schreibtisch, während draußen die anderen Kinder Fußball spielten. „Wenn es doch eine Maschine gäbe, die meine Hausaufgaben macht“, seufzte er.
Also baute er eine. Er nahm einen alten Toaster, eine Fahrradpumpe, zwei Taschenrechner und eine Menge Klebeband. Oben steckte er einen Stift hinein. Er nannte die Maschine „Hausi 1“.
Am Montag legte er sein Matheheft hinein. Die Maschine ratterte und qualmte. Dann spuckte sie das Heft aus. Alle Aufgaben waren gelöst! Paul jubelte und ging Fußball spielen.
Am Dienstag gab Frau Sommer die Hefte zurück. Unter Pauls Mathe stand: „0 Punkte. Paul, warum ist jedes Ergebnis 42?“ Die Maschine hatte überall dieselbe Zahl hingeschrieben.
Am Mittwoch probierte er es mit dem Aufsatz „Mein Haustier“. Die Maschine schrieb: „Mein Haustier ist ein Toaster. Er ist warm und macht Brot braun.“ Die ganze Klasse lachte, als Frau Sommer es vorlas.
Am Donnerstag setzte Paul sich seufzend wieder selbst an den Tisch. Komischerweise ging es diesmal schneller als sonst. Vielleicht, weil er beim Bauen der Maschine so viel gelernt hatte. Und Hausi 1? Die macht jetzt in der Küche Toast – fast immer.`,
q:[
 ['steht','während draußen die anderen Kinder Fußball spielten',['Warum hasste Paul Hausaufgaben besonders?','¿Por qué odiaba Paul los deberes especialmente?','چرا پل مخصوصاً از تکلیف بدش می‌آمد؟'],['Weil die anderen draußen Fußball spielten.','Porque los demás jugaban al fútbol fuera.','چون بچه‌های دیگر بیرون فوتبال بازی می‌کردند.'],['Weil sie zu leicht waren.','Porque eran demasiado fáciles.','چون خیلی آسان بودند.'],['Weil er keinen Stift hatte.','Porque no tenía lápiz.','چون مداد نداشت.'],null],
 ['such','einen alten Toaster, eine Fahrradpumpe, zwei Taschenrechner',['Woraus baute Paul die Maschine?','¿Con qué construyó Paul la máquina?','پل ماشین را از چه ساخت؟'],['aus Toaster, Fahrradpumpe, Taschenrechnern, Klebeband und Stift','con un tostador, una bomba de bici, calculadoras, cinta y un lápiz','از توستر، تلمبهٔ دوچرخه، ماشین‌حساب، چسب و مداد'],['aus einem Computer','con un ordenador','از یک کامپیوتر'],['aus Lego','con Lego','از لگو'],null],
 ['kopf','warum ist jedes Ergebnis 42',['Warum bekam Paul in Mathe 0 Punkte?','¿Por qué sacó Paul 0 puntos en mates?','چرا پل در ریاضی صفر گرفت؟'],['Die Maschine schrieb überall dieselbe falsche Zahl.','La máquina escribió en todas partes el mismo número equivocado.','ماشین همه‌جا همان عدد غلط را نوشته بود.'],['Er hatte das Heft vergessen.','Se había olvidado el cuaderno.','دفترش را فراموش کرده بود.'],['Das Heft war verbrannt.','El cuaderno se había quemado.','دفتر سوخته بود.'],null],
 ['such','Komischerweise ging es diesmal schneller als sonst',['Was geschah am Donnerstag?','¿Qué pasó el jueves?','پنجشنبه چه اتفاقی افتاد؟'],['Paul machte die Hausaufgaben selbst – und schneller als sonst.','Paul hizo los deberes él solo, y más rápido que nunca.','پل خودش تکلیفش را نوشت – و زودتر از همیشه.'],['Die Maschine ging kaputt.','La máquina se rompió.','ماشین خراب شد.'],['Frau Sommer kam zu Besuch.','La señora Sommer vino de visita.','خانم زومر به دیدنشان آمد.'],null],
],
w:[['Was schrieb die Maschine in den Aufsatz „Mein Haustier“?','¿Qué escribió la máquina en la redacción «Mi mascota»?','ماشین در انشای «حیوان خانگی من» چه نوشت؟'],['Die Maschine schrieb, dass ihr Haustier ein Toaster ist, der warm ist und Brot braun macht.','La máquina escribió que su mascota era un tostador que está caliente y tuesta el pan.','ماشین نوشت حیوان خانگی‌اش یک توستر است که گرم است و نان را برشته می‌کند.'],'Mein Haustier ist ein Toaster']});

S({n:75, l:3, e:'🍎', t:'Schneewittchen',
s:`Eine Königin wünschte sich ein Kind, so weiß wie Schnee, so rot wie Blut und so schwarz wie Ebenholz. Bald bekam sie eine Tochter: Schneewittchen. Doch die Königin starb, und der König heiratete eine neue Frau. Sie war schön, aber eitel und böse.
Jeden Tag fragte sie ihren Zauberspiegel: „Spieglein, Spieglein an der Wand, wer ist die Schönste im ganzen Land?“ Eines Tages antwortete der Spiegel: „Schneewittchen ist tausendmal schöner als Ihr.“ Da wurde die Königin gelb und grün vor Neid.
Sie befahl einem Jäger, Schneewittchen im Wald zu töten. Doch der Jäger hatte Mitleid und ließ sie laufen. Schneewittchen rannte durch den Wald, bis sie ein kleines Haus fand. Dort wohnten sieben Zwerge, die in den Bergen nach Gold gruben. Sie durfte bei ihnen bleiben, wenn sie kochte und putzte.
Aber der Spiegel verriet der Königin, dass Schneewittchen noch lebte. Die Königin verkleidete sich als alte Bäuerin und brachte Schneewittchen einen Apfel. Eine Hälfte war vergiftet. Schneewittchen biss hinein und fiel wie tot um.
Die Zwerge legten sie traurig in einen gläsernen Sarg. Eines Tages kam ein Prinz vorbei. Als seine Diener den Sarg trugen, stolperten sie. Dabei rutschte das giftige Apfelstück aus Schneewittchens Hals. Sie wachte auf – und heiratete den Prinzen.`,
q:[
 ['steht','so weiß wie Schnee, so rot wie Blut und so schwarz wie Ebenholz',['Wie wünschte sich die erste Königin ihr Kind?','¿Cómo quería la primera reina que fuera su hija?','ملکهٔ اول آرزو داشت بچه‌اش چطور باشد؟'],['weiß wie Schnee, rot wie Blut, schwarz wie Ebenholz','blanca como la nieve, roja como la sangre y negra como el ébano','سفید مثل برف، سرخ مثل خون، سیاه مثل آبنوس'],['groß und stark','alta y fuerte','قدبلند و قوی'],['klug und lustig','lista y divertida','باهوش و بامزه'],null],
 ['wort','wurde die Königin gelb und grün vor Neid',['Was bedeutet „gelb und grün vor Neid“?','¿Qué significa «amarilla y verde de envidia»?','«از حسادت زرد و سبز شدن» یعنی چه؟'],['Sie war sehr neidisch und wütend.','Tenía muchísima envidia y rabia.','خیلی حسود و عصبانی بود.'],['Sie wurde krank.','Se puso enferma.','بیمار شد.'],['Sie malte sich an.','Se pintó.','خودش را رنگ کرد.'],null],
 ['such','Dort wohnten sieben Zwerge',['Unter welcher Bedingung durfte Schneewittchen bei den Zwergen bleiben?','¿Con qué condición podía quedarse Blancanieves con los enanitos?','سفیدبرفی با چه شرطی می‌توانست پیش کوتوله‌ها بماند؟'],['wenn sie kochte und putzte','si cocinaba y limpiaba','اگر آشپزی و تمیزکاری کند'],['wenn sie Gold grub','si cavaba en busca de oro','اگر طلا بکَند'],['wenn sie den Spiegel brachte','si traía el espejo','اگر آینه را بیاورد'],null],
 ['steht','Dabei rutschte das giftige Apfelstück aus Schneewittchens Hals',['Warum wachte Schneewittchen wieder auf?','¿Por qué se despertó Blancanieves?','چرا سفیدبرفی دوباره بیدار شد؟'],['Das giftige Apfelstück rutschte aus ihrem Hals.','El trozo de manzana envenenada se le salió de la garganta.','تکه سیب سمی از گلویش بیرون آمد.'],['Der Prinz küsste sie.','El príncipe la besó.','شاهزاده او را بوسید.'],['Die Zwerge weckten sie.','La despertaron los enanitos.','کوتوله‌ها بیدارش کردند.'],null],
],
w:[['Was befahl die Königin dem Jäger – und was machte er?','¿Qué le ordenó la reina al cazador y qué hizo él?','ملکه به شکارچی چه دستوری داد و او چه کرد؟'],['Er sollte Schneewittchen töten, aber er hatte Mitleid und ließ sie laufen.','Tenía que matar a Blancanieves, pero le dio pena y la dejó escapar.','قرار بود سفیدبرفی را بکشد، اما دلش سوخت و او را رها کرد.'],['Sie befahl einem Jäger','ließ sie laufen']]});

S({n:76, l:3, e:'🪙', t:'Hans im Glück', g:1,
s:`Hans hatte sieben Jahre lang bei seinem Meister gearbeitet. Als Lohn bekam er einen Goldklumpen, so groß wie sein Kopf. Fröhlich machte er sich auf den Weg nach Hause zu seiner Mutter.
Doch das Gold war schwer, und Hans schwitzte. Da kam ein Reiter vorbei. „Ein Pferd, das wäre schön“, dachte Hans. Der Reiter tauschte gern: sein Pferd gegen das Gold.
Das Pferd lief aber so schnell, dass Hans herunterfiel. Ein Bauer mit einer Kuh half ihm auf. „Eine Kuh gibt jeden Tag Milch“, dachte Hans und tauschte das Pferd gegen die Kuh. Als er die Kuh melken wollte, trat sie ihn. Also tauschte er sie gegen ein Schwein, das Schwein gegen eine Gans und die Gans gegen einen Schleifstein.
Jedes Mal freute sich Hans. „Ich habe so ein Glück!“, rief er.
Am Ende war er durstig und beugte sich über einen Brunnen. Dabei fiel der schwere Stein ins Wasser und versank. Hans hatte nun gar nichts mehr. Doch statt zu weinen, sprang er vor Freude in die Luft. „Endlich muss ich nichts Schweres mehr tragen!“, rief er. „So ein glücklicher Mensch wie ich ist niemand unter der Sonne!“
Mit leichtem Herzen und leeren Händen kam Hans bei seiner Mutter an.`,
q:[
 ['steht','Als Lohn bekam er einen Goldklumpen',['Was bekam Hans als Lohn für sieben Jahre Arbeit?','¿Qué recibió Hans como sueldo por siete años de trabajo?','هانس برای هفت سال کار چه مزدی گرفت؟'],['einen Goldklumpen so groß wie sein Kopf','un trozo de oro tan grande como su cabeza','یک تکه طلا به اندازهٔ سرش'],['ein Pferd','un caballo','یک اسب'],['eine Kuh','una vaca','یک گاو'],
  [['Schritt 1: Schlüsselwort: „Lohn“. Erste Frage – ich schaue am Anfang.','Paso 1: Palabra clave: «sueldo». Primera pregunta: miro al principio.','قدم ۱: کلمهٔ کلیدی: «مزد». سؤال اول – اول متن را نگاه می‌کنم.'],['Schritt 2: „Als Lohn bekam er einen Goldklumpen, so groß wie sein Kopf.“','Paso 2: «Como sueldo recibió un trozo de oro tan grande como su cabeza.»','قدم ۲: «به عنوان مزد یک تکه طلا به اندازهٔ سرش گرفت.»'],['Schritt 3: Pferd und Kuh kommen später durch Tauschen – das ist nicht der Lohn!','Paso 3: El caballo y la vaca llegan después cambiando: ¡no son el sueldo!','قدم ۳: اسب و گاو بعداً با معاوضه به دست می‌آیند – مزد نیستند!']]],
 ['such','Der Reiter tauschte gern',['In welcher Reihenfolge tauschte Hans?','¿En qué orden cambió Hans las cosas?','هانس به چه ترتیبی معاوضه کرد؟'],['Gold → Pferd → Kuh → Schwein → Gans → Stein','oro → caballo → vaca → cerdo → oca → piedra','طلا ← اسب ← گاو ← خوک ← غاز ← سنگ'],['Gold → Kuh → Pferd → Gans → Schwein → Stein','oro → vaca → caballo → oca → cerdo → piedra','طلا ← گاو ← اسب ← غاز ← خوک ← سنگ'],['Pferd → Gold → Stein','caballo → oro → piedra','اسب ← طلا ← سنگ'],
  [['Schritt 1: „Reihenfolge“ – die Fragen und die Geschichte gehen der Reihe nach. Ich lese von oben nach unten und notiere jeden Tausch.','Paso 1: «Orden»: la historia va en orden. Leo de arriba abajo y apunto cada cambio.','قدم ۱: «ترتیب» – داستان به ترتیب پیش می‌رود. از بالا به پایین می‌خوانم و هر معاوضه را یادداشت می‌کنم.'],['Schritt 2: Erst Gold gegen Pferd. Dann Pferd gegen Kuh.','Paso 2: Primero oro por caballo. Luego caballo por vaca.','قدم ۲: اول طلا با اسب. بعد اسب با گاو.'],['Schritt 3: „…gegen ein Schwein, das Schwein gegen eine Gans und die Gans gegen einen Schleifstein.“ Fertig!','Paso 3: «…por un cerdo, el cerdo por una oca y la oca por una piedra de afilar.» ¡Listo!','قدم ۳: «…با یک خوک، خوک با یک غاز و غاز با یک سنگ چاقوتیزکن.» تمام!']]],
 ['kopf','Ich habe so ein Glück',['Wie fühlte sich Hans bei jedem Tausch?','¿Cómo se sentía Hans en cada cambio?','هانس در هر معاوضه چه حسی داشت؟'],['glücklich','feliz','خوشبخت'],['betrogen','engañado','فریب‌خورده'],['wütend','enfadado','عصبانی'],
  [['Schritt 1: Ich suche Hinweise, wie Hans sich fühlt.','Paso 1: Busco pistas de cómo se siente Hans.','قدم ۱: دنبال سرنخ‌هایی می‌گردم که نشان دهد هانس چه حسی دارد.'],['Schritt 2: „Jedes Mal freute sich Hans.“ und „Ich habe so ein Glück!“','Paso 2: «Cada vez Hans se alegraba.» y «¡Qué suerte tengo!»','قدم ۲: «هانس هر بار خوشحال می‌شد.» و «من چقدر خوش‌شانسم!»'],['Schritt 3: Wir Leser denken vielleicht „betrogen“ – aber die Frage ist, wie HANS sich fühlte!','Paso 3: Nosotros quizá pensamos «engañado», pero la pregunta es cómo se sentía HANS.','قدم ۳: ما خواننده‌ها شاید فکر کنیم «فریب‌خورده» – اما سؤال این است که خود هانس چه حسی داشت!']]],
 ['steht','Endlich muss ich nichts Schweres mehr tragen',['Warum freute sich Hans, als der Stein in den Brunnen fiel?','¿Por qué se alegró Hans cuando la piedra cayó al pozo?','چرا هانس وقتی سنگ در چاه افتاد خوشحال شد؟'],['Er musste nichts Schweres mehr tragen.','Ya no tenía que cargar nada pesado.','دیگر مجبور نبود چیز سنگینی ببرد.'],['Er hatte Durst.','Tenía sed.','تشنه بود.'],['Er bekam Gold zurück.','Recuperó el oro.','طلا را پس گرفت.'],
  [['Schritt 1: „Warum“ – Grund. Schlüsselwörter: „Stein“, „Brunnen“, „freute“.','Paso 1: «Por qué»: razón. Palabras clave: «piedra», «pozo», «se alegró».','قدم ۱: «چرا» – دلیل. کلمه‌های کلیدی: «سنگ»، «چاه»، «خوشحال».'],['Schritt 2: Hans ruft: „Endlich muss ich nichts Schweres mehr tragen!“ Das ist sein Grund.','Paso 2: Hans grita: «¡Por fin no tengo que cargar nada pesado!» Esa es su razón.','قدم ۲: هانس فریاد می‌زند: «بالاخره دیگر لازم نیست چیز سنگینی ببرم!» این دلیلش است.'],['Schritt 3: Aus „ich“ wird „er“: Er freute sich, weil er nichts Schweres mehr tragen musste.','Paso 3: «Yo» pasa a «él»: se alegró porque ya no tenía que cargar nada pesado.','قدم ۳: «من» می‌شود «او»: خوشحال شد چون دیگر لازم نبود چیز سنگینی ببرد.']]],
],
w:[['Was geschah, als Hans die Kuh melken wollte?','¿Qué pasó cuando Hans quiso ordeñar la vaca?','وقتی هانس خواست گاو را بدوشد چه شد؟'],['Als Hans die Kuh melken wollte, trat sie ihn.','Cuando Hans quiso ordeñar la vaca, ella le dio una coz.','وقتی هانس خواست گاو را بدوشد، گاو به او لگد زد.'],'Als er die Kuh melken wollte, trat sie ihn']});

S({n:77, l:3, e:'🏺', t:'Die Mumie im Museum',
s:`Die Klasse 3c macht einen Ausflug ins Ägyptische Museum. Der Museumsführer Herr Pharao – so heißt er wirklich – zeigt ihnen Krüge, Schmuck und uralte Schriftzeichen. Am Ende kommen sie in einen dunklen Raum. Dort liegt in einem Glaskasten eine echte Mumie, eingewickelt in tausend Stoffstreifen.
„Diese Mumie ist dreitausend Jahre alt“, flüstert Herr Pharao. „Man sagt, sie bewegt sich manchmal, wenn niemand hinschaut.“ Die Kinder lachen nervös.
Doch Esra glaubt, etwas gesehen zu haben. Hat sich da nicht ein Finger bewegt? Sie bleibt zurück, als die Klasse weitergeht. Ganz leise schleicht sie sich an den Glaskasten heran.
Plötzlich niest die Mumie! „Hatschi!“ Esra springt erschrocken einen Meter zurück. Dann hört sie ein Kichern. Unter dem Glaskasten krabbelt ihr Klassenkamerad Leon hervor. Er hat sich dort versteckt und die Geräusche gemacht, um die anderen zu erschrecken.
„Du bist gemein!“, sagt Esra. Leon grinst. „Aber lustig!“ Esra überlegt kurz. Dann hat sie eine bessere Idee. Sie wickelt Leon mit Klopapier aus ihrem Rucksack ein, bis er aussieht wie eine kleine Mumie.
Als die Klasse zurückkommt, steht da eine wackelnde Mini-Mumie. Herr Pharao lacht so sehr, dass ihm die Brille herunterfällt. „Die erste Mumie, die wieder zur Schule geht!“`,
q:[
 ['steht','eingewickelt in tausend Stoffstreifen',['Wie sieht die Mumie aus?','¿Cómo es la momia?','مومیایی چه شکلی است؟'],['Sie ist in tausend Stoffstreifen eingewickelt.','Está envuelta en mil tiras de tela.','در هزار نوار پارچه پیچیده شده.'],['Sie ist aus Gold.','Es de oro.','از طلاست.'],['Sie trägt Schmuck.','Lleva joyas.','جواهر دارد.'],null],
 ['kopf','Die Kinder lachen nervös',['Wie fühlen sich die Kinder, als Herr Pharao von der Mumie erzählt?','¿Cómo se sienten los niños cuando el guía habla de la momia?','وقتی آقای فرعون از مومیایی تعریف می‌کند بچه‌ها چه حسی دارند؟'],['Ein bisschen unheimlich – sie lachen nervös.','Un poco de miedo: se ríen nerviosos.','کمی ترسیده‌اند – عصبی می‌خندند.'],['Sie langweilen sich.','Se aburren.','حوصله‌شان سر رفته.'],['Sie sind wütend.','Están enfadados.','عصبانی‌اند.'],null],
 ['such','Unter dem Glaskasten krabbelt ihr Klassenkamerad Leon hervor',['Wer steckte hinter dem Niesen?','¿Quién estaba detrás del estornudo?','چه کسی پشت آن عطسه بود؟'],['Leon, der sich unter dem Glaskasten versteckt hatte','Leon, que se había escondido debajo de la vitrina','لئون، که زیر جعبهٔ شیشه‌ای قایم شده بود'],['die echte Mumie','la momia de verdad','مومیایی واقعی'],['Herr Pharao','el señor Pharao','آقای فرعون'],null],
 ['steht','Sie wickelt Leon mit Klopapier',['Welche bessere Idee hat Esra?','¿Qué idea mejor tiene Esra?','اسرا چه فکر بهتری دارد؟'],['Sie wickelt Leon in Klopapier wie eine Mumie.','Envuelve a Leon en papel higiénico como una momia.','لئون را مثل مومیایی در دستمال توالت می‌پیچد.'],['Sie verrät Leon.','Chiva lo de Leon.','لئون را لو می‌دهد.'],['Sie versteckt sich auch.','Ella también se esconde.','خودش هم قایم می‌شود.'],null],
],
w:[['Warum hatte Leon sich versteckt?','¿Por qué se había escondido Leon?','لئون چرا قایم شده بود؟'],['Leon hatte sich versteckt, um die anderen zu erschrecken.','Leon se había escondido para asustar a los demás.','لئون قایم شده بود تا بقیه را بترساند.'],'um die anderen zu erschrecken']});

S({n:78, l:3, e:'🦩', t:'Kalif Storch',
s:`In Bagdad lebte einst der Kalif Chasid. Eines Tages kam ein Händler und verkaufte ihm ein kleines Kästchen mit einem Pulver und einem Zettel. Auf dem Zettel stand: „Wer dieses Pulver schnupft und dazu ‚Mutabor‘ sagt, kann sich in jedes Tier verwandeln und die Sprache der Tiere verstehen. Doch Achtung: Wer als Tier lacht, vergisst das Zauberwort und bleibt für immer ein Tier!“
Der Kalif und sein Großwesir waren neugierig. Sie gingen zu einem Teich, schnupften das Pulver und riefen „Mutabor!“. Sofort wurden sie zu Störchen. Sie hörten zwei andere Störche, die sich unterhielten. Eine Störchin übte für ein Fest einen Tanz auf einem Bein. Dabei wackelte sie so komisch, dass der Kalif und der Wesir laut lachen mussten.
Als sie sich zurückverwandeln wollten, fiel ihnen das Zauberwort nicht mehr ein! „Mu… Mu… Mu…“ Sie waren für immer Störche.
Traurig flogen sie herum. In einer Ruine trafen sie eine Eule. Auch sie war verzaubert, und zwar von demselben bösen Zauberer, der den Händler geschickt hatte. Die Eule wusste, wo sich der Zauberer traf. Sie belauschten ihn, und er erzählte stolz von seinem Trick – und sagte dabei das Wort „Mutabor“!
Sofort verwandelten sich der Kalif und der Wesir zurück. Die Eule wurde wieder zu einer Prinzessin. Und der Kalif heiratete sie.`,
q:[
 ['such','kann sich in jedes Tier verwandeln',['Was konnte man mit dem Pulver machen?','¿Qué se podía hacer con el polvo?','با آن پودر چه می‌شد کرد؟'],['sich in Tiere verwandeln und ihre Sprache verstehen','convertirse en animales y entender su idioma','به حیوان تبدیل شد و زبانشان را فهمید'],['fliegen','volar','پرواز کرد'],['Gold machen','hacer oro','طلا ساخت'],null],
 ['steht','Wer als Tier lacht, vergisst das Zauberwort',['Welche Warnung stand auf dem Zettel?','¿Qué advertencia ponía en la nota?','روی یادداشت چه هشداری نوشته بود؟'],['Wer als Tier lacht, vergisst das Zauberwort.','Quien se ríe siendo animal olvida la palabra mágica.','هر کس در شکل حیوان بخندد، ورد را فراموش می‌کند.'],['Man darf nicht fliegen.','No se puede volar.','نباید پرواز کرد.'],['Man darf nicht sprechen.','No se puede hablar.','نباید حرف زد.'],null],
 ['kopf','Dabei wackelte sie so komisch',['Warum vergaßen die beiden das Zauberwort?','¿Por qué olvidaron los dos la palabra mágica?','چرا آن دو ورد را فراموش کردند؟'],['Sie lachten über die tanzende Störchin.','Se rieron de la cigüeña que bailaba.','به لک‌لک رقصنده خندیدند.'],['Sie waren zu müde.','Estaban muy cansados.','خیلی خسته بودند.'],['Der Zauberer nahm es ihnen weg.','El mago se la quitó.','جادوگر آن را از آن‌ها گرفت.'],null],
 ['such','sagte dabei das Wort',['Wie erfuhren sie das Zauberwort wieder?','¿Cómo recuperaron la palabra mágica?','چطور دوباره ورد را فهمیدند؟'],['Sie belauschten den Zauberer, der es aussprach.','Escucharon a escondidas al mago, que la dijo.','پنهانی به حرف‌های جادوگر گوش دادند و او ورد را گفت.'],['Die Eule wusste es.','El búho la sabía.','جغد آن را می‌دانست.'],['Es stand auf dem Zettel.','Estaba en la nota.','روی یادداشت نوشته بود.'],null],
],
w:[['Wer war die Eule in Wirklichkeit?','¿Quién era en realidad el búho?','جغد در واقع چه کسی بود؟'],['Die Eule war eine verzauberte Prinzessin.','El búho era una princesa hechizada.','جغد یک شاهزاده‌خانم طلسم‌شده بود.'],'Die Eule wurde wieder zu einer Prinzessin']});

S({n:79, l:3, e:'🪣', t:'Der Wunschbrunnen',
s:`Hinter Omas Garten, mitten im Wald, steht ein alter Steinbrunnen. Oma sagt, er erfüllt jedem einen einzigen Wunsch. Man muss nur eine Münze hineinwerfen und den Wunsch laut sagen. Aber man darf ihn sich gut überlegen.
Nele hat lange gespart. Endlich hat sie eine glänzende Zwei-Euro-Münze. Sie denkt eine ganze Woche nach. Ein Pony? Einen eigenen Swimmingpool? Ein Leben lang Eis?
Am Samstag geht sie mit ihrem kleinen Bruder Tim zum Brunnen. Tim ist seit Wochen traurig. Sein bester Freund Jonas ist mit seiner Familie weit weggezogen, nach Hamburg. Seitdem spielt Tim nicht mehr und isst kaum etwas.
Nele hält die Münze über das Wasser. Sie denkt an das Pony. Dann schaut sie Tim an. Er sitzt auf dem Brunnenrand und wirft kleine Steine ins Wasser, ohne zu lächeln.
Nele atmet tief ein. „Ich wünsche mir, dass Tim wieder glücklich ist“, sagt sie laut. Platsch! Die Münze versinkt.
Zuerst passiert nichts. Doch als sie nach Hause kommen, klingelt das Telefon. Es ist Jonas! Seine Familie kommt in den Sommerferien drei Wochen zu Besuch. Tim jubelt so laut, dass die Nachbarn aus dem Fenster schauen.
Hat der Brunnen geholfen? Nele weiß es nicht. Aber sie weiß, dass sie sich richtig entschieden hat.`,
q:[
 ['such','Man muss nur eine Münze hineinwerfen',['Was muss man am Wunschbrunnen tun?','¿Qué hay que hacer en el pozo de los deseos?','در چاه آرزو چه باید کرد؟'],['eine Münze hineinwerfen und den Wunsch laut sagen','echar una moneda y decir el deseo en voz alta','یک سکه انداخت و آرزو را بلند گفت'],['dreimal um den Brunnen laufen','dar tres vueltas al pozo','سه بار دور چاه دوید'],['Wasser trinken','beber agua','آب نوشید'],null],
 ['steht','Sein bester Freund Jonas ist mit seiner Familie weit weggezogen',['Warum ist Tim seit Wochen traurig?','¿Por qué está Tim triste desde hace semanas?','چرا تیم چند هفته است غمگین است؟'],['Sein bester Freund ist weit weggezogen.','Su mejor amigo se ha mudado muy lejos.','بهترین دوستش به جای دوری رفته.'],['Er ist krank.','Está enfermo.','بیمار است.'],['Er hat kein Pony.','No tiene un poni.','اسبچه ندارد.'],null],
 ['kopf','Dann schaut sie Tim an',['Warum wünscht sich Nele kein Pony?','¿Por qué Nele no pide un poni?','چرا نله آرزوی اسبچه نمی‌کند؟'],['Ihr Bruder ist ihr wichtiger als ein Pony.','Su hermano le importa más que un poni.','برادرش برایش مهم‌تر از اسبچه است.'],['Sie mag keine Ponys.','No le gustan los ponis.','اسبچه دوست ندارد.'],['Oma hat es verboten.','La abuela lo ha prohibido.','مادربزرگ ممنوع کرده.'],null],
 ['steht','drei Wochen zu Besuch',['Was erfährt Tim am Telefon?','¿Qué se entera Tim por teléfono?','تیم پشت تلفن چه چیزی می‌فهمد؟'],['Jonas kommt in den Ferien drei Wochen zu Besuch.','Que Jonas viene tres semanas de visita en vacaciones.','یوناس در تعطیلات سه هفته به دیدنشان می‌آید.'],['Er bekommt ein Pony.','Que le van a regalar un poni.','یک اسبچه می‌گیرد.'],['Er zieht nach Hamburg.','Que se muda a Hamburgo.','به هامبورگ اسباب‌کشی می‌کند.'],null],
],
w:[['Was wünscht sich Nele am Brunnen?','¿Qué pide Nele en el pozo?','نله کنار چاه چه آرزویی می‌کند؟'],['Nele wünscht sich, dass ihr Bruder Tim wieder glücklich ist.','Nele pide que su hermano Tim vuelva a ser feliz.','نله آرزو می‌کند که برادرش تیم دوباره خوشحال باشد.'],'Ich wünsche mir, dass Tim wieder glücklich ist']});

S({n:80, l:3, e:'🏹', t:'Robin Hood und der Wettkampf',
s:`Im Sherwood-Wald lebte Robin Hood mit seinen Freunden. Sie nahmen den Reichen ihr Geld weg und gaben es den Armen. Der gemeine Sheriff von Nottingham wollte Robin unbedingt fangen. Aber niemand wusste, wie Robin aussah.
Da hatte der Sheriff eine listige Idee. Er veranstaltete einen großen Bogenschieß-Wettbewerb. Der Preis war ein Pfeil aus purem Gold. „Robin Hood ist der beste Bogenschütze im Land“, dachte der Sheriff. „Er kann bestimmt nicht widerstehen. Wenn er gewinnt, nehmen wir ihn fest.“
Robins Freunde warnten ihn: „Das ist eine Falle!“ Aber Robin lachte nur. Er verkleidete sich als alter Bettler mit Lumpen, einem langen grauen Bart und einer Augenklappe.
Beim Wettbewerb schossen die besten Schützen. Der Pfeil des besten Schützen traf genau die Mitte der Zielscheibe. Alle jubelten. Dann trat der alte Bettler vor. Er spannte den Bogen, zielte ruhig – und spaltete den Pfeil in der Mitte genau in zwei Hälften!
Der Sheriff überreichte dem Bettler den goldenen Pfeil. Er ahnte nichts. Erst am Abend bekam er einen Brief: „Danke für den schönen Pfeil! Dein Freund Robin Hood.“ Der Sheriff tobte vor Wut – und im Wald feierten Robin und seine Freunde ein großes Fest.`,
q:[
 ['steht','Sie nahmen den Reichen ihr Geld weg und gaben es den Armen',['Was machten Robin Hood und seine Freunde?','¿Qué hacían Robin Hood y sus amigos?','رابین هود و دوستانش چه کار می‌کردند؟'],['Sie nahmen den Reichen Geld und gaben es den Armen.','Quitaban dinero a los ricos y se lo daban a los pobres.','از ثروتمندان پول می‌گرفتند و به فقرا می‌دادند.'],['Sie halfen dem Sheriff.','Ayudaban al sheriff.','به کلانتر کمک می‌کردند.'],['Sie bauten Bögen.','Fabricaban arcos.','کمان می‌ساختند.'],null],
 ['kopf','Er kann bestimmt nicht widerstehen',['Warum veranstaltete der Sheriff den Wettbewerb?','¿Por qué organizó el sheriff el concurso?','چرا کلانتر مسابقه برگزار کرد؟'],['Er wollte Robin anlocken und fangen.','Quería atraer a Robin y capturarlo.','می‌خواست رابین را به دام بیندازد و بگیرد.'],['Er wollte selbst gewinnen.','Quería ganar él.','می‌خواست خودش ببرد.'],['Er wollte den Armen helfen.','Quería ayudar a los pobres.','می‌خواست به فقرا کمک کند.'],null],
 ['such','Er verkleidete sich als alter Bettler',['Wie schützte sich Robin vor der Falle?','¿Cómo se protegió Robin de la trampa?','رابین چطور خودش را از تله حفظ کرد؟'],['Er verkleidete sich als alter Bettler.','Se disfrazó de mendigo viejo.','خودش را شکل یک گدای پیر درآورد.'],['Er blieb zu Hause.','Se quedó en casa.','در خانه ماند.'],['Er schickte einen Freund.','Mandó a un amigo.','یک دوستش را فرستاد.'],null],
 ['steht','spaltete den Pfeil in der Mitte genau in zwei Hälften',['Wie gewann der Bettler?','¿Cómo ganó el mendigo?','گدا چطور برنده شد؟'],['Er spaltete den besten Pfeil genau in zwei Hälften.','Partió en dos la mejor flecha.','بهترین تیر را دقیقاً از وسط دو نیم کرد.'],['Er schoss am weitesten.','Disparó más lejos.','از همه دورتر زد.'],['Die anderen gaben auf.','Los demás se rindieron.','بقیه کنار کشیدند.'],null],
],
w:[['Wie erfuhr der Sheriff, wer gewonnen hatte?','¿Cómo se enteró el sheriff de quién había ganado?','کلانتر چطور فهمید چه کسی برنده شده؟'],['Der Sheriff bekam am Abend einen Brief, in dem sich Robin Hood für den Pfeil bedankte.','El sheriff recibió por la noche una carta en la que Robin Hood le daba las gracias por la flecha.','کلانتر عصر نامه‌ای گرفت که در آن رابین هود برای تیر تشکر کرده بود.'],'Erst am Abend bekam er einen Brief']});

S({n:81, l:3, e:'🐕‍🦺', t:'Bello und die Bergrettung',
s:`Bello ist ein Bernhardiner. Er lebt mit Familie Gruber in einer Hütte am Herzogstand. Bello ist groß, zottelig und meistens faul. Am liebsten liegt er vor dem Ofen und schnarcht.
An einem Sonntag im Februar macht der zehnjährige Felix mit seinem Onkel eine Schneeschuhwanderung. Plötzlich zieht Nebel auf. Man sieht kaum noch die eigene Hand. Felix verliert den Onkel aus den Augen und läuft in die falsche Richtung. Er rutscht einen Hang hinunter und bleibt in einer Schneewehe stecken.
Der Onkel ruft und sucht, aber er findet Felix nicht. Schließlich rennt er zur Hütte der Grubers. „Wir brauchen Hilfe!“
Bello hebt den Kopf. Er schnuppert an Felix’ Mütze, die der Onkel in der Hand hält. Dann springt er auf, so schnell, wie ihn noch niemand gesehen hat, und rennt in den Nebel hinaus. Herr Gruber und der Onkel folgen seinem Bellen.
Nach zwanzig Minuten hören sie Bello ganz laut bellen. Er steht an einem Hang und gräbt wie verrückt im Schnee. Darunter liegt Felix – durchgefroren, aber unverletzt. Bello legt sich auf ihn, um ihn mit seinem dicken Fell zu wärmen, bis die Bergwacht kommt.
Am nächsten Tag steht Bello in der Zeitung. Die Überschrift: „Fauler Hund wird zum Helden“. Bello selbst liegt da schon wieder schnarchend vor dem Ofen.`,
q:[
 ['such','groß, zottelig und meistens faul',['Wie wird Bello am Anfang beschrieben?','¿Cómo se describe a Bello al principio?','بلو در اول داستان چطور توصیف می‌شود؟'],['groß, zottelig und meistens faul','grande, peludo y casi siempre vago','بزرگ، پشمالو و بیشتر وقت‌ها تنبل'],['klein und schnell','pequeño y rápido','کوچک و سریع'],['wild und gefährlich','salvaje y peligroso','وحشی و خطرناک'],null],
 ['such','Plötzlich zieht Nebel auf',['Warum verirrt sich Felix?','¿Por qué se pierde Felix?','چرا فلیکس گم می‌شود؟'],['Wegen des dichten Nebels verliert er den Onkel aus den Augen.','Por la niebla espesa pierde de vista a su tío.','به خاطر مه غلیظ عمویش را گم می‌کند.'],['Er will allein wandern.','Quiere ir solo.','می‌خواهد تنها برود.'],['Seine Schneeschuhe sind kaputt.','Se le rompen las raquetas.','کفش برفی‌اش خراب است.'],null],
 ['kopf','Er schnuppert an Felix’ Mütze',['Wozu schnuppert Bello an der Mütze?','¿Para qué huele Bello el gorro?','بلو چرا کلاه را بو می‌کند؟'],['Damit er Felix’ Geruch kennt und ihn finden kann.','Para conocer el olor de Felix y poder encontrarlo.','تا بوی فلیکس را بشناسد و بتواند او را پیدا کند.'],['Weil er Hunger hat.','Porque tiene hambre.','چون گرسنه است.'],['Weil er mit ihr spielen will.','Porque quiere jugar con él.','چون می‌خواهد با آن بازی کند.'],null],
 ['steht','um ihn mit seinem dicken Fell zu wärmen',['Warum legt sich Bello auf Felix?','¿Por qué se tumba Bello encima de Felix?','چرا بلو روی فلیکس دراز می‌کشد؟'],['Um ihn mit seinem Fell zu wärmen.','Para darle calor con su pelo.','تا با پشمش او را گرم کند.'],['Weil er müde ist.','Porque está cansado.','چون خسته است.'],['Damit Felix nicht wegläuft.','Para que Felix no se escape.','تا فلیکس فرار نکند.'],null],
],
w:[['Welche Überschrift steht am nächsten Tag in der Zeitung?','¿Qué titular sale al día siguiente en el periódico?','روز بعد چه تیتری در روزنامه است؟'],['In der Zeitung steht: „Fauler Hund wird zum Helden“.','En el periódico pone: «Perro vago se convierte en héroe».','در روزنامه نوشته: «سگ تنبل قهرمان شد».'],'Fauler Hund wird zum Helden']});

S({n:82, l:3, e:'🪔', t:'Aladin und die Wunderlampe',
s:`Aladin war ein armer Junge in einer Stadt im Orient. Eines Tages kam ein Fremder zu ihm. „Ich bin dein Onkel“, sagte er. Das war gelogen – er war ein böser Zauberer.
Der Zauberer führte Aladin zu einer Höhle in den Bergen. „Geh hinein und hol mir die alte Lampe“, befahl er. „Du darfst nichts anderes anfassen.“ Er gab Aladin einen Zauberring, der ihn beschützen sollte.
In der Höhle glitzerten Bäume mit Früchten aus Edelsteinen. Aladin fand die alte Lampe. Als er zum Ausgang kam, rief der Zauberer: „Gib mir zuerst die Lampe!“ Aladin wollte erst heraus. Da wurde der Zauberer so wütend, dass er die Höhle mit einem Stein verschloss.
Im Dunkeln rieb Aladin verzweifelt seine Hände. Dabei berührte er den Ring. Ein kleiner Geist erschien und brachte ihn nach Hause.
Zu Hause wollte Aladins Mutter die schmutzige Lampe putzen. Sie rieb daran – und ein riesiger Dschinn stieg heraus! „Ich bin der Geist der Lampe. Was befiehlst du?“
Mit der Hilfe des Dschinns wurde Aladin reich und heiratete die Prinzessin. Der Zauberer versuchte noch einmal, die Lampe zu stehlen, indem er sich als Händler verkleidete und „Neue Lampen gegen alte!“ rief. Doch am Ende überlistete Aladin ihn und lebte glücklich mit der Prinzessin.`,
q:[
 ['kopf','Das war gelogen',['Wer war der Fremde wirklich?','¿Quién era de verdad el desconocido?','آن غریبه واقعاً چه کسی بود؟'],['ein böser Zauberer','un mago malvado','یک جادوگر بدجنس'],['Aladins Onkel','el tío de Aladino','عموی علاءالدین'],['ein Händler','un comerciante','یک تاجر'],null],
 ['steht','Du darfst nichts anderes anfassen',['Was sollte Aladin in der Höhle machen?','¿Qué tenía que hacer Aladino en la cueva?','علاءالدین باید در غار چه می‌کرد؟'],['Nur die alte Lampe holen und nichts anderes anfassen.','Solo coger la lámpara vieja y no tocar nada más.','فقط چراغ کهنه را بیاورد و به چیز دیگری دست نزند.'],['Edelsteine sammeln.','Recoger piedras preciosas.','جواهر جمع کند.'],['Den Ring suchen.','Buscar el anillo.','انگشتر را پیدا کند.'],null],
 ['such','Dabei berührte er den Ring',['Wie kam Aladin aus der verschlossenen Höhle?','¿Cómo salió Aladino de la cueva cerrada?','علاءالدین چطور از غار بسته بیرون آمد؟'],['Er berührte den Ring, und ein Geist brachte ihn heim.','Tocó el anillo y un genio lo llevó a casa.','به انگشتر دست زد و یک جن او را به خانه برد.'],['Der Zauberer ließ ihn raus.','El mago le dejó salir.','جادوگر او را بیرون آورد.'],['Er grub einen Tunnel.','Cavó un túnel.','یک تونل کَند.'],null],
 ['steht','Neue Lampen gegen alte',['Wie versuchte der Zauberer später, die Lampe zu bekommen?','¿Cómo intentó el mago después conseguir la lámpara?','جادوگر بعداً چطور سعی کرد چراغ را به دست بیاورد؟'],['Als Händler verkleidet tauschte er neue Lampen gegen alte.','Disfrazado de comerciante, cambiaba lámparas nuevas por viejas.','با لباس تاجر چراغ نو را با چراغ کهنه عوض می‌کرد.'],['Er kaufte sie.','La compró.','آن را خرید.'],['Er bat die Prinzessin darum.','Se la pidió a la princesa.','از شاهزاده‌خانم خواست.'],null],
],
w:[['Was geschah, als Aladins Mutter die Lampe putzte?','¿Qué pasó cuando la madre de Aladino limpió la lámpara?','وقتی مادر علاءالدین چراغ را تمیز کرد چه شد؟'],['Als sie an der Lampe rieb, stieg ein riesiger Dschinn heraus.','Cuando frotó la lámpara, salió un genio enorme.','وقتی چراغ را مالید، یک جن غول‌پیکر بیرون آمد.'],'ein riesiger Dschinn stieg heraus']});

S({n:83, l:3, e:'🎃', t:'Der Riesenkürbis-Wettbewerb',
s:`Jedes Jahr im Oktober gibt es in Benediktbeuern den großen Kürbis-Wettbewerb. Wer den schwersten Kürbis hat, gewinnt eine goldene Gießkanne. Seit zehn Jahren gewinnt immer der Bauer Moosbichler. Seine Kürbisse sind so groß wie kleine Autos.
In diesem Jahr will Ida mitmachen. Sie ist acht Jahre alt und hat nur ein kleines Beet hinter dem Haus. Alle lachen über sie. „Gegen Moosbichler hast du keine Chance“, sagt sogar ihr großer Bruder.
Doch Ida gibt nicht auf. Sie gießt ihren Kürbis jeden Morgen vor der Schule. Sie liest ihm Geschichten vor und singt ihm Lieder. Als es im September nachts kalt wird, deckt sie ihn mit ihrer Bettdecke zu und schläft selbst mit drei Pullis.
Am Tag des Wettbewerbs wiegt der Kürbis von Bauer Moosbichler 412 Kilo. Alle klatschen. Dann wird Idas Kürbis auf einer Schubkarre gebracht. Er ist rund, orange und leuchtend – aber viel kleiner. Er wiegt nur 38 Kilo.
Ida ist enttäuscht. Doch dann steht der Bürgermeister auf. „Wir haben in diesem Jahr einen Sonderpreis“, sagt er. „Für den Kürbis, der mit der meisten Liebe gewachsen ist.“ Die ganze Nachbarschaft hatte nämlich gesehen, wie Ida sich jeden Tag um ihn gekümmert hatte.
Ida bekommt eine kleine silberne Gießkanne. Und Bauer Moosbichler schenkt ihr Samen von seinen Riesenkürbissen. „Für nächstes Jahr“, zwinkert er.`,
q:[
 ['steht','eine goldene Gießkanne',['Was gewinnt man beim Kürbis-Wettbewerb?','¿Qué se gana en el concurso de calabazas?','در مسابقهٔ کدو چه جایزه‌ای می‌دهند؟'],['eine goldene Gießkanne','una regadera dorada','یک آبپاش طلایی'],['einen Pokal','una copa','یک جام'],['ein Auto','un coche','یک ماشین'],null],
 ['such','Sie gießt ihren Kürbis jeden Morgen',['Wie kümmert sich Ida um ihren Kürbis?','¿Cómo cuida Ida su calabaza?','آیدا چطور از کدویش مراقبت می‌کند؟'],['Sie gießt ihn, liest ihm vor, singt und deckt ihn nachts zu.','La riega, le lee, le canta y la tapa por la noche.','به آن آب می‌دهد، برایش قصه می‌خواند، آواز می‌خواند و شب‌ها رویش را می‌پوشاند.'],['Sie gibt ihm Dünger aus dem Laden.','Le echa abono de la tienda.','از مغازه کود می‌خرد.'],['Ihr Bruder hilft ihr.','Le ayuda su hermano.','برادرش کمکش می‌کند.'],null],
 ['steht','Er wiegt nur 38 Kilo',['Wie viel wiegt Idas Kürbis?','¿Cuánto pesa la calabaza de Ida?','کدوی آیدا چقدر وزن دارد؟'],['38 Kilo','38 kilos','۳۸ کیلو'],['412 Kilo','412 kilos','۴۱۲ کیلو'],['83 Kilo','83 kilos','۸۳ کیلو'],null],
 ['kopf','Die ganze Nachbarschaft hatte nämlich gesehen',['Warum bekommt Ida einen Sonderpreis?','¿Por qué recibe Ida un premio especial?','چرا آیدا جایزهٔ ویژه می‌گیرد؟'],['Alle haben gesehen, wie liebevoll sie sich gekümmert hat.','Todos vieron con cuánto cariño la cuidó.','همه دیده بودند که چقدر با محبت از کدو مراقبت کرده.'],['Ihr Kürbis war der schwerste.','Su calabaza era la más pesada.','کدویش از همه سنگین‌تر بود.'],['Sie hat geweint.','Lloró.','گریه کرد.'],null],
],
w:[['Was schenkt Bauer Moosbichler Ida?','¿Qué le regala el granjero Moosbichler a Ida?','کشاورز موس‌بیشلر به آیدا چه هدیه می‌دهد؟'],['Bauer Moosbichler schenkt Ida Samen von seinen Riesenkürbissen für nächstes Jahr.','El granjero Moosbichler le regala a Ida semillas de sus calabazas gigantes para el año que viene.','کشاورز موس‌بیشلر برای سال بعد به آیدا بذر کدوهای غول‌پیکرش را هدیه می‌دهد.'],'schenkt ihr Samen von seinen Riesenkürbissen']});

S({n:84, l:3, e:'🌹', t:'Dornröschen',
s:`Ein König und eine Königin bekamen endlich eine Tochter. Zur Feier luden sie zwölf weise Frauen ein, damit sie dem Kind Glück schenkten. Es gab aber dreizehn weise Frauen im Land. Doch der König hatte nur zwölf goldene Teller, also musste eine zu Hause bleiben.
Die weisen Frauen schenkten der Prinzessin Schönheit, Klugheit und Reichtum. Als elf ihre Geschenke gemacht hatten, stürmte plötzlich die dreizehnte in den Saal. Sie war wütend, weil sie nicht eingeladen war. „Die Prinzessin soll sich mit fünfzehn Jahren an einer Spindel stechen und tot umfallen!“, rief sie und verschwand.
Die zwölfte Fee konnte den Fluch nicht aufheben, nur mildern: „Sie soll nicht sterben, sondern hundert Jahre lang schlafen.“
Der König ließ alle Spindeln im Land verbrennen. Doch am fünfzehnten Geburtstag fand die Prinzessin in einem alten Turm eine Frau, die spann. Neugierig griff sie nach der Spindel und stach sich in den Finger. Sofort fiel sie in tiefen Schlaf – und mit ihr das ganze Schloss. Der König, die Köche, sogar die Fliegen an der Wand schliefen ein.
Um das Schloss wuchs eine dichte Dornenhecke. Viele Prinzen versuchten hindurchzukommen, aber sie blieben in den Dornen hängen.
Nach genau hundert Jahren kam wieder ein Prinz. Diesmal verwandelten sich die Dornen in Blumen und ließen ihn durch. Er fand Dornröschen und küsste sie. Da wachte sie auf, und mit ihr das ganze Schloss.`,
q:[
 ['steht','Doch der König hatte nur zwölf goldene Teller',['Warum wurde die dreizehnte weise Frau nicht eingeladen?','¿Por qué no invitaron a la decimotercera sabia?','چرا زن خردمند سیزدهم دعوت نشد؟'],['Der König hatte nur zwölf goldene Teller.','El rey solo tenía doce platos de oro.','پادشاه فقط دوازده بشقاب طلایی داشت.'],['Sie war krank.','Estaba enferma.','بیمار بود.'],['Sie war böse.','Era mala.','بدجنس بود.'],null],
 ['such','Die zwölfte Fee konnte den Fluch nicht aufheben, nur mildern',['Was machte die zwölfte Fee mit dem Fluch?','¿Qué hizo la duodécima hada con la maldición?','پری دوازدهم با نفرین چه کرد؟'],['Sie machte ihn milder: hundert Jahre Schlaf statt Tod.','Lo suavizó: cien años de sueño en vez de muerte.','آن را ملایم کرد: صد سال خواب به جای مرگ.'],['Sie hob ihn ganz auf.','La deshizo del todo.','آن را کاملاً باطل کرد.'],['Sie machte ihn schlimmer.','La empeoró.','آن را بدتر کرد.'],null],
 ['kopf','Der König ließ alle Spindeln im Land verbrennen',['Warum ließ der König alle Spindeln verbrennen?','¿Por qué mandó el rey quemar todos los husos?','چرا پادشاه دستور داد همهٔ دوک‌ها را بسوزانند؟'],['Er wollte seine Tochter vor dem Fluch schützen.','Quería proteger a su hija de la maldición.','می‌خواست دخترش را از نفرین حفظ کند.'],['Sie waren alt.','Eran viejos.','قدیمی بودند.'],['Er brauchte Feuerholz.','Necesitaba leña.','هیزم لازم داشت.'],null],
 ['steht','sogar die Fliegen an der Wand schliefen ein',['Wer schlief mit Dornröschen ein?','¿Quién se durmió con la Bella Durmiente?','چه کسانی همراه زیبای خفته خوابیدند؟'],['das ganze Schloss, sogar die Fliegen','todo el castillo, hasta las moscas','کل قصر، حتی مگس‌ها'],['nur der König','solo el rey','فقط پادشاه'],['nur die Köche','solo los cocineros','فقط آشپزها'],null],
],
w:[['Was geschah nach genau hundert Jahren?','¿Qué pasó exactamente cien años después?','دقیقاً بعد از صد سال چه اتفاقی افتاد؟'],['Ein Prinz kam, die Dornen wurden zu Blumen, er küsste Dornröschen und alle wachten auf.','Llegó un príncipe, las espinas se convirtieron en flores, la besó y todos despertaron.','یک شاهزاده آمد، خارها گل شدند، او زیبای خفته را بوسید و همه بیدار شدند.'],['Nach genau hundert Jahren kam wieder ein Prinz','Da wachte sie auf']]});

S({n:85, l:3, e:'🌙', t:'Wer hat den Mond geklaut?',
s:`In der Nacht vom 14. auf den 15. März verschwand der Mond. Gerade noch hing er rund und hell über dem Kochelsee. Eine Minute später war der Himmel leer. Nur die Sterne blinkten verwirrt.
Am Morgen war die Aufregung groß. Die Wissenschaftler im Fernsehen kratzten sich am Kopf. Die Fischer sagten, das Wasser im See schwappe ganz komisch. Und die Wölfe im Wildpark wussten nicht, wann sie heulen sollten.
Lotte und ihr Freund Arda beschlossen, den Fall zu lösen. Sie sammelten Hinweise. Hinweis Nummer eins: Ein Bauer hatte um Mitternacht ein riesiges Netz am Himmel gesehen. Hinweis Nummer zwei: Am Ufer lagen silberne Krümel, die nach Käse rochen. Hinweis Nummer drei: Im Wald stand ein Schild: „Zum Riesen Gustav – 3 km“.
Die beiden wanderten drei Kilometer bergauf. Dort saß ein Riese vor seiner Höhle. In seinem Schoß lag der Mond, und er knabberte daran wie an einem Keks!
„Du darfst den Mond nicht essen!“, rief Lotte. Der Riese schaute traurig. „Aber ich hatte solchen Hunger. Und alle sagen doch, der Mond ist aus Käse.“
Arda hatte eine Idee. Er holte aus seinem Rucksack sechs Käsebrote. Der Riese aß sie glücklich auf. Dann warf er den Mond mit einem kräftigen Wurf zurück an den Himmel.
Seitdem bringen Lotte und Arda dem Riesen jeden Monat einen ganzen Laib Käse. Und wenn ihr genau hinschaut, seht ihr: Am Mond fehlt an einer Stelle ein kleines Stück.`,
q:[
 ['such','die Wölfe im Wildpark wussten nicht, wann sie heulen sollten',['Welche Folgen hatte das Verschwinden des Mondes?','¿Qué consecuencias tuvo la desaparición de la luna?','ناپدید شدن ماه چه پیامدهایی داشت؟'],['Verwirrte Forscher, komisches Wasser im See und verwirrte Wölfe.','Científicos confusos, agua rara en el lago y lobos despistados.','دانشمندان گیج، آب عجیب در دریاچه و گرگ‌های سردرگم.'],['Es wurde nie mehr Nacht.','Ya nunca se hizo de noche.','دیگر هیچ‌وقت شب نشد.'],['Es fing an zu schneien.','Empezó a nevar.','برف شروع شد.'],null],
 ['such','Hinweis Nummer zwei',['Welche Hinweise fanden Lotte und Arda?','¿Qué pistas encontraron Lotte y Arda?','لوته و آردا چه سرنخ‌هایی پیدا کردند؟'],['ein Netz am Himmel, silberne Käse-Krümel und ein Schild zum Riesen','una red en el cielo, migas plateadas de queso y un cartel hacia el gigante','یک تور در آسمان، خرده‌های نقره‌ای پنیری و یک تابلو به طرف غول'],['Fußspuren im Schnee','huellas en la nieve','رد پا در برف'],['einen Brief vom Mond','una carta de la luna','نامه‌ای از ماه'],null],
 ['kopf','alle sagen doch, der Mond ist aus Käse',['Warum wollte der Riese den Mond essen?','¿Por qué quería el gigante comerse la luna?','چرا غول می‌خواست ماه را بخورد؟'],['Er hatte Hunger und dachte, der Mond ist aus Käse.','Tenía hambre y creía que la luna era de queso.','گرسنه بود و فکر می‌کرد ماه از پنیر است.'],['Er wollte die Kinder ärgern.','Quería fastidiar a los niños.','می‌خواست بچه‌ها را اذیت کند.'],['Er mochte kein Licht.','No le gustaba la luz.','از نور خوشش نمی‌آمد.'],null],
 ['steht','Er holte aus seinem Rucksack sechs Käsebrote',['Wie lösten die Kinder das Problem?','¿Cómo resolvieron el problema los niños?','بچه‌ها چطور مشکل را حل کردند؟'],['Arda gab dem Riesen Käsebrote statt des Mondes.','Arda le dio al gigante bocadillos de queso en lugar de la luna.','آردا به جای ماه به غول ساندویچ پنیر داد.'],['Sie riefen die Polizei.','Llamaron a la policía.','پلیس را خبر کردند.'],['Sie nahmen ihm den Mond weg.','Le quitaron la luna.','ماه را از او گرفتند.'],null],
],
w:[['Was machen Lotte und Arda seitdem jeden Monat?','¿Qué hacen Lotte y Arda desde entonces cada mes?','لوته و آردا از آن به بعد هر ماه چه می‌کنند؟'],['Lotte und Arda bringen dem Riesen jeden Monat einen ganzen Laib Käse.','Lotte y Arda le llevan al gigante cada mes un queso entero.','لوته و آردا هر ماه یک قالب کامل پنیر برای غول می‌برند.'],'jeden Monat einen ganzen Laib Käse']});

S({n:86, l:3, e:'🥿', t:'Der kleine Muck',
s:`In einer Stadt im Orient lebte einst der kleine Muck. Er war sehr klein und hatte einen großen Kopf. Die Kinder der Stadt liefen ihm nach und lachten ihn aus. Doch er war ein kluger und guter Mensch.
Als Muck jung war, starb sein Vater. Muck war arm und musste sich allein durchschlagen. Er fand Arbeit bei einer alten Frau, die viele Katzen hatte. Eines Tages entdeckte er in einem geheimen Zimmer ein Paar riesige Pantoffeln und einen kleinen Spazierstock. Er nahm beides mit, als er fortging.
Bald merkte Muck, dass die Sachen zauberhaft waren. Mit den Pantoffeln konnte er so schnell laufen wie der Wind. Und der Stock klopfte dreimal auf den Boden, wenn darunter Gold vergraben war.
Muck wurde Schnellläufer beim König. Er brachte Briefe in kürzester Zeit in ferne Länder. Mit dem Stock fand er außerdem einen Schatz. Er teilte das Gold großzügig mit den anderen Dienern, damit sie ihn mögen. Doch die anderen wurden neidisch. Sie erzählten dem König, Muck habe das Gold aus der Schatzkammer gestohlen. Der König glaubte ihnen und warf Muck ins Gefängnis.
Nur weil Muck dem König das Geheimnis der Pantoffeln verriet, durfte er gehen. Später fand er im Wald Feigen, die Eselsohren wachsen ließen – und andere, die sie wieder verschwinden ließen. Damit holte er sich seine Pantoffeln zurück. Von da an lebte er weit weg, reich, aber allein.`,
q:[
 ['such','Er war sehr klein und hatte einen großen Kopf',['Wie sah der kleine Muck aus?','¿Cómo era el pequeño Muck?','موک کوچک چه شکلی بود؟'],['sehr klein, mit einem großen Kopf','muy bajito, con una cabeza grande','خیلی کوتاه، با یک سر بزرگ'],['groß und stark','alto y fuerte','قدبلند و قوی'],['alt mit einem Bart','viejo con barba','پیر با ریش'],null],
 ['such','Mit den Pantoffeln konnte er so schnell laufen wie der Wind',['Welche Zauberkräfte hatten die Pantoffeln und der Stock?','¿Qué poderes mágicos tenían las zapatillas y el bastón?','دمپایی‌ها و عصا چه قدرت جادویی داشتند؟'],['Die Pantoffeln machten schnell, der Stock fand Gold.','Las zapatillas hacían correr rápido y el bastón encontraba oro.','دمپایی‌ها آدم را سریع می‌کردند و عصا طلا پیدا می‌کرد.'],['Sie machten unsichtbar.','Hacían invisible.','آدم را نامرئی می‌کردند.'],['Sie konnten sprechen.','Podían hablar.','می‌توانستند حرف بزنند.'],null],
 ['kopf','Doch die anderen wurden neidisch',['Warum logen die anderen Diener über Muck?','¿Por qué mintieron los otros criados sobre Muck?','چرا خدمتکارهای دیگر دربارهٔ موک دروغ گفتند؟'],['Sie waren neidisch auf ihn.','Le tenían envidia.','به او حسادت می‌کردند.'],['Er hatte sie geärgert.','Les había fastidiado.','اذیتشان کرده بود.'],['Der König hatte es befohlen.','El rey lo había ordenado.','پادشاه دستور داده بود.'],null],
 ['steht','Nur weil Muck dem König das Geheimnis der Pantoffeln verriet',['Wie kam Muck aus dem Gefängnis frei?','¿Cómo salió Muck de la cárcel?','موک چطور از زندان آزاد شد؟'],['Er verriet dem König das Geheimnis der Pantoffeln.','Le contó al rey el secreto de las zapatillas.','راز دمپایی‌ها را به پادشاه گفت.'],['Er lief mit den Pantoffeln weg.','Escapó con las zapatillas.','با دمپایی‌ها فرار کرد.'],['Die Diener halfen ihm.','Le ayudaron los criados.','خدمتکارها کمکش کردند.'],null],
],
w:[['Wozu teilte Muck das Gold mit den anderen Dienern?','¿Para qué compartió Muck el oro con los otros criados?','موک چرا طلا را با خدمتکارهای دیگر تقسیم کرد؟'],['Muck teilte das Gold, damit die anderen Diener ihn mögen.','Muck compartió el oro para que los otros criados le quisieran.','موک طلا را تقسیم کرد تا خدمتکارهای دیگر او را دوست داشته باشند.'],'damit sie ihn mögen']});

S({n:87, l:3, e:'🐘', t:'Ein Elefant zieht ein',
s:`Familie Novak wohnt im dritten Stock eines Hauses in der Stadt. Eines Morgens klingelt es. Vor der Tür steht ein Mann vom Zirkus. Neben ihm steht ein junger Elefant mit einer roten Schleife um den Hals.
„Der Zirkus macht zu“, sagt der Mann traurig. „Und in Ihrem Brief stand doch, dass Sie Tiere lieben.“ Mama schaut Papa an. Papa schaut Mama an. Beide schauen ihre Tochter Klara an. Klara wird rot. Sie hatte dem Zirkus wirklich einen Brief geschrieben. Aber eigentlich nur, um ein Autogramm vom Clown zu bekommen.
Der Elefant heißt Rosa. Er passt gerade so durch die Tür. Im Wohnzimmer stößt Rosa mit dem Hintern den Fernseher um. Im Bad trinkt sie die ganze Badewanne leer. Und nachts schnarcht sie so laut, dass die Nachbarn mit dem Besen gegen die Decke klopfen.
Nach drei Tagen sagt Papa: „So geht das nicht weiter. Rosa braucht Platz, Gras und andere Elefanten.“ Klara weiß, dass er recht hat. Aber sie hat Rosa schon sehr lieb gewonnen.
Klara ruft beim Tierpark an. Der Direktor ist begeistert. Er hat zwei Elefantendamen, die sich eine Freundin wünschen.
Beim Abschied gibt Rosa Klara mit dem Rüssel einen nassen Kuss. Seitdem besucht Klara sie jeden Sonntag. Und der Direktor hat ihr eine Jahreskarte geschenkt – mit einem Foto von Rosa darauf.`,
q:[
 ['steht','mit einer roten Schleife um den Hals',['Was trägt der Elefant vor der Tür?','¿Qué lleva el elefante en la puerta?','فیل جلوی در چه چیزی دارد؟'],['eine rote Schleife','un lazo rojo','یک پاپیون قرمز'],['einen Hut','un sombrero','یک کلاه'],['eine Decke','una manta','یک پتو'],null],
 ['kopf','Klara wird rot',['Warum wird Klara rot?','¿Por qué se pone roja Klara?','چرا کلارا سرخ می‌شود؟'],['Sie hatte dem Zirkus einen Brief geschrieben und schämt sich.','Había escrito una carta al circo y le da vergüenza.','به سیرک نامه نوشته بود و خجالت می‌کشد.'],['Ihr ist heiß.','Tiene calor.','گرمش است.'],['Sie ist wütend auf den Mann.','Está enfadada con el hombre.','از دست مرد عصبانی است.'],null],
 ['such','Im Bad trinkt sie die ganze Badewanne leer',['Welche Probleme macht Rosa in der Wohnung?','¿Qué problemas da Rosa en el piso?','رُزا در آپارتمان چه دردسرهایی درست می‌کند؟'],['Sie wirft den Fernseher um, trinkt die Badewanne leer und schnarcht laut.','Tira la tele, se bebe la bañera y ronca fuerte.','تلویزیون را می‌اندازد، وان را خالی می‌کند و بلند خروپف می‌کند.'],['Sie frisst alle Möbel.','Se come todos los muebles.','همهٔ مبل‌ها را می‌خورد.'],['Sie läuft weg.','Se escapa.','فرار می‌کند.'],null],
 ['steht','Rosa braucht Platz, Gras und andere Elefanten',['Was entscheidet Papa nach drei Tagen?','¿Qué decide papá a los tres días?','بابا بعد از سه روز چه تصمیمی می‌گیرد؟'],['Rosa braucht Platz, Gras und andere Elefanten.','Que Rosa necesita espacio, hierba y otros elefantes.','رُزا جا، علف و فیل‌های دیگر لازم دارد.'],['Rosa darf für immer bleiben.','Que Rosa se puede quedar para siempre.','رُزا برای همیشه می‌ماند.'],['Sie ziehen aufs Land.','Que se mudan al campo.','به روستا اسباب‌کشی می‌کنند.'],null],
],
w:[['Wohin kommt Rosa am Ende, und warum passt das gut?','¿Adónde va Rosa al final y por qué le viene bien?','رُزا در آخر کجا می‌رود و چرا این خوب است؟'],['Rosa kommt in den Tierpark, wo zwei Elefantendamen sich eine Freundin wünschen.','Rosa va al zoo, donde dos elefantas quieren una amiga.','رُزا به باغ وحش می‌رود، جایی که دو فیل ماده دوست تازه می‌خواهند.'],['Klara ruft beim Tierpark an','die sich eine Freundin wünschen']]});

S({n:88, l:3, e:'🌬️', t:'Don Quijote und die Windmühlen',
s:`In Spanien lebte vor langer Zeit ein Mann namens Don Quijote. Er hatte so viele Bücher über Ritter gelesen, dass er selbst glaubte, ein Ritter zu sein. Er setzte sich einen alten Helm auf, nahm eine Lanze und stieg auf sein dünnes Pferd Rocinante. Seinen Nachbarn, den Bauern Sancho Pansa, machte er zu seinem Knappen. Sancho ritt auf einem kleinen Esel hinterher.
Eines Tages kamen sie auf eine weite Ebene. Dort standen dreißig große Windmühlen. Don Quijote rief begeistert: „Schau, Sancho! Dort stehen riesige Riesen mit langen Armen. Ich werde gegen sie kämpfen!“
„Herr, das sind keine Riesen“, sagte Sancho. „Das sind Windmühlen. Und die langen Arme sind die Flügel, die sich im Wind drehen.“
Aber Don Quijote hörte nicht auf ihn. „Du hast nur Angst“, rief er. Er senkte seine Lanze und galoppierte auf die erste Mühle zu. Genau in diesem Moment kam ein starker Wind auf. Die Flügel drehten sich, packten die Lanze und zerbrachen sie in Stücke. Ritter und Pferd flogen durch die Luft und landeten im Staub.
Sancho eilte zu ihm. „Habe ich es nicht gesagt?“ Don Quijote rieb sich den Kopf. „Ein böser Zauberer hat die Riesen im letzten Moment in Windmühlen verwandelt“, murmelte er. „Damit ich nicht gewinne!“ Sancho seufzte nur und half seinem Herrn wieder aufs Pferd.`,
q:[
 ['steht','dass er selbst glaubte, ein Ritter zu sein',['Warum glaubte Don Quijote, ein Ritter zu sein?','¿Por qué creía Don Quijote que era un caballero?','چرا دن کیشوت فکر می‌کرد شوالیه است؟'],['Er hatte zu viele Ritterbücher gelesen.','Había leído demasiados libros de caballeros.','زیادی کتاب شوالیه‌ها خوانده بود.'],['Sein Vater war Ritter.','Su padre era caballero.','پدرش شوالیه بود.'],['Der König hatte es befohlen.','El rey se lo había ordenado.','پادشاه دستور داده بود.'],null],
 ['such','Seinen Nachbarn, den Bauern Sancho Pansa',['Wer begleitete Don Quijote und worauf ritt er?','¿Quién acompañaba a Don Quijote y en qué montaba?','چه کسی همراه دن کیشوت بود و سوار چه بود؟'],['Sancho Pansa auf einem kleinen Esel','Sancho Panza en un burrito','سانچو پانزا سوار یک الاغ کوچک'],['Rocinante auf einem Pferd','Rocinante en un caballo','روسینانته سوار اسب'],['ein Riese','un gigante','یک غول'],null],
 ['kopf','Das sind Windmühlen',['Was sah Don Quijote – und was war es wirklich?','¿Qué vio Don Quijote y qué era en realidad?','دن کیشوت چه دید و واقعاً چه بود؟'],['Er sah Riesen, aber es waren Windmühlen.','Vio gigantes, pero eran molinos de viento.','غول دید، اما آسیاب بادی بودند.'],['Er sah Windmühlen, aber es waren Riesen.','Vio molinos, pero eran gigantes.','آسیاب دید، اما غول بودند.'],['Er sah Zauberer.','Vio magos.','جادوگر دید.'],null],
 ['steht','packten die Lanze und zerbrachen sie in Stücke',['Was geschah, als er die Mühle angriff?','¿Qué pasó cuando atacó el molino?','وقتی به آسیاب حمله کرد چه شد؟'],['Die Flügel zerbrachen seine Lanze und er fiel in den Staub.','Las aspas le rompieron la lanza y cayó al polvo.','پره‌ها نیزه‌اش را شکستند و در خاک افتاد.'],['Er besiegte den Riesen.','Venció al gigante.','غول را شکست داد.'],['Die Mühle fiel um.','El molino se cayó.','آسیاب افتاد.'],null],
],
w:[['Wie erklärte Don Quijote am Ende, was passiert war?','¿Cómo explicó Don Quijote al final lo que había pasado?','دن کیشوت در آخر چطور توضیح داد چه اتفاقی افتاده؟'],['Er behauptete, ein böser Zauberer habe die Riesen im letzten Moment in Windmühlen verwandelt.','Dijo que un mago malvado había convertido a los gigantes en molinos en el último momento.','ادعا کرد که یک جادوگر بدجنس در آخرین لحظه غول‌ها را به آسیاب تبدیل کرده.'],'Ein böser Zauberer hat die Riesen im letzten Moment in Windmühlen verwandelt']});

S({n:89, l:3, e:'🥅', t:'Das letzte Spiel der Saison',
s:`Für die E-Jugend des SV Seeblick ist es das wichtigste Spiel des Jahres. Wenn sie gegen den FC Bergdorf gewinnen, sind sie Meister. Seit Wochen trainieren sie jeden Dienstag und Donnerstag.
Kian spielt im Sturm. Er ist der schnellste Spieler der Mannschaft und hat in dieser Saison schon vierzehn Tore geschossen. Aber Kian hat ein Problem: Er spielt fast nie ab. Er will jedes Tor selbst schießen. „Du musst auch mal passen!“, sagt der Trainer immer wieder. Kian nickt, aber auf dem Platz vergisst er es.
Das Spiel beginnt. Bergdorf ist stark und führt nach der ersten Halbzeit 1 zu 0. Kian hat viermal allein aufs Tor geschossen. Viermal hat der Torwart gehalten.
In der Pause sitzt Kian enttäuscht auf der Bank. Sein Freund Moritz setzt sich neben ihn. „Weißt du, warum der Torwart alles hält?“, fragt er. „Weil er genau weiß, dass du schießt. Er schaut nur auf dich.“ Kian denkt lange nach.
In der zweiten Halbzeit rennt Kian wieder aufs Tor zu. Der Torwart kommt heraus und macht sich ganz breit. Doch diesmal schießt Kian nicht. Er passt quer zu Moritz, der ganz frei steht. Tor! 1 zu 1!
Zwei Minuten vor Schluss passiert es noch einmal – nur andersherum. Moritz läuft, der Torwart rennt auf ihn zu, und Moritz spielt zurück zu Kian. 2 zu 1! Der SV Seeblick ist Meister.
Bei der Siegerehrung sagt der Trainer: „Heute hat Kian nur ein Tor geschossen. Aber es war sein bestes Spiel.“`,
q:[
 ['steht','Wenn sie gegen den FC Bergdorf gewinnen, sind sie Meister',['Warum ist das Spiel so wichtig?','¿Por qué es tan importante el partido?','چرا این بازی این‌قدر مهم است؟'],['Mit einem Sieg werden sie Meister.','Si ganan, son campeones.','اگر ببرند قهرمان می‌شوند.'],['Es ist das erste Spiel.','Es el primer partido.','اولین بازی است.'],['Der Bürgermeister schaut zu.','Lo ve el alcalde.','شهردار تماشا می‌کند.'],null],
 ['such','Er spielt fast nie ab',['Welches Problem hat Kian?','¿Qué problema tiene Kian?','کیان چه مشکلی دارد؟'],['Er passt fast nie und will alle Tore selbst schießen.','Casi nunca pasa y quiere marcar todos los goles él.','تقریباً هیچ‌وقت پاس نمی‌دهد و می‌خواهد همهٔ گل‌ها را خودش بزند.'],['Er ist zu langsam.','Es demasiado lento.','خیلی کُند است.'],['Er kommt zu spät zum Training.','Llega tarde a los entrenamientos.','دیر به تمرین می‌آید.'],null],
 ['kopf','Er schaut nur auf dich',['Was erklärt Moritz in der Pause?','¿Qué explica Moritz en el descanso?','موریتس در وقت استراحت چه توضیح می‌دهد؟'],['Der Torwart erwartet immer Kians Schuss, weil Kian nie passt.','El portero siempre espera el disparo de Kian porque nunca pasa.','دروازه‌بان همیشه منتظر شوت کیان است، چون کیان هیچ‌وقت پاس نمی‌دهد.'],['Kian muss fester schießen.','Que Kian tiene que chutar más fuerte.','کیان باید محکم‌تر شوت بزند.'],['Der Torwart ist müde.','Que el portero está cansado.','دروازه‌بان خسته است.'],null],
 ['such','Er passt quer zu Moritz',['Wie fallen die beiden Tore in der zweiten Halbzeit?','¿Cómo se marcan los dos goles de la segunda parte?','دو گل نیمهٔ دوم چطور زده می‌شوند؟'],['Kian passt zu Moritz, dann Moritz zu Kian.','Kian pasa a Moritz y luego Moritz a Kian.','کیان به موریتس پاس می‌دهد، بعد موریتس به کیان.'],['Kian schießt zweimal allein.','Kian chuta dos veces él solo.','کیان دو بار تنهایی شوت می‌زند.'],['Durch zwei Elfmeter.','Con dos penaltis.','با دو پنالتی.'],null],
],
w:[['Warum sagt der Trainer, es war Kians bestes Spiel?','¿Por qué dice el entrenador que fue el mejor partido de Kian?','چرا مربی می‌گوید این بهترین بازی کیان بود؟'],['Weil Kian endlich abgespielt hat und die Mannschaft dadurch gewonnen hat.','Porque por fin Kian pasó el balón y así ganó el equipo.','چون کیان بالاخره پاس داد و به همین دلیل تیم برد.'],['Er passt quer zu Moritz','Aber es war sein bestes Spiel']]});

S({n:90, l:3, e:'🕊️', t:'Die Vögel und der Simurgh',
s:`Diese Geschichte erzählte vor über 800 Jahren der persische Dichter Attar.
Eines Tages versammelten sich alle Vögel der Welt. „Jedes Land hat einen König“, sagten sie. „Nur wir Vögel haben keinen.“ Da trat der Wiedehopf vor. „Es gibt einen König für uns“, sagte er. „Er heißt Simurgh und wohnt hinter sieben Tälern auf dem Berg Kaf. Aber der Weg ist lang und gefährlich.“
Die Vögel waren begeistert. Doch als sie hörten, wie schwer der Weg war, fanden viele eine Ausrede. Die Nachtigall wollte ihre Rose nicht verlassen. Die Ente sagte, sie könne nicht ohne Wasser leben. Der Pfau war zu stolz auf seine Federn, und der Falke wollte bei seinem menschlichen König bleiben.
Trotzdem flogen Tausende Vögel los. Sie flogen durch das Tal der Suche, das Tal der Liebe, das Tal des Wissens und noch vier weitere. Es gab Stürme, Hitze und Kälte. Viele gaben auf oder verirrten sich.
Am Ende kamen nur dreißig erschöpfte Vögel am Berg Kaf an. Sie hatten graue, zerzauste Federn. Sie warteten auf ihren König. Doch als sich der Vorhang öffnete, sahen sie nur einen großen klaren See. Im Wasser spiegelten sich – dreißig Vögel. Sie selbst!
Da verstanden sie es: Auf Persisch heißt „si murgh“ dreißig Vögel. Den König, den sie gesucht hatten, gab es nicht irgendwo weit weg. Er war in ihnen selbst. Durch die lange Reise waren sie gemeinsam zu dem geworden, was sie gesucht hatten.`,
q:[
 ['steht','der persische Dichter Attar',['Wer erzählte diese Geschichte zuerst?','¿Quién contó esta historia por primera vez?','چه کسی این داستان را اول تعریف کرد؟'],['der persische Dichter Attar','el poeta persa Attar','شاعر ایرانی، عطار'],['der Wiedehopf','la abubilla','هدهد'],['ein deutscher Lehrer','un profesor alemán','یک معلم آلمانی'],null],
 ['such','Die Nachtigall wollte ihre Rose nicht verlassen',['Welche Ausrede hatte die Nachtigall?','¿Qué excusa tenía el ruiseñor?','بلبل چه بهانه‌ای داشت؟'],['Sie wollte ihre Rose nicht verlassen.','No quería dejar su rosa.','نمی‌خواست گل سرخش را ترک کند.'],['Sie konnte nicht ohne Wasser leben.','No podía vivir sin agua.','بدون آب نمی‌توانست زندگی کند.'],['Sie war zu stolz.','Era demasiado orgullosa.','زیادی مغرور بود.'],null],
 ['steht','nur dreißig erschöpfte Vögel',['Wie viele Vögel kamen am Berg Kaf an?','¿Cuántos pájaros llegaron al monte Qaf?','چند پرنده به کوه قاف رسیدند؟'],['dreißig','treinta','سی'],['Tausende','miles','هزاران'],['sieben','siete','هفت'],null],
 ['kopf','Er war in ihnen selbst',['Was verstanden die Vögel am Ende?','¿Qué entendieron los pájaros al final?','پرندگان در آخر چه فهمیدند؟'],['Der König, den sie suchten, waren sie selbst zusammen.','El rey que buscaban eran ellos mismos, juntos.','پادشاهی که دنبالش بودند، خودشان با هم بودند.'],['Der Simurgh war weggeflogen.','Que el Simurg se había ido volando.','سیمرغ پرواز کرده و رفته بود.'],['Sie hatten sich verflogen.','Que se habían equivocado de camino.','راه را اشتباه آمده بودند.'],null],
],
w:[['Was bedeutet „si murgh“ auf Persisch – und warum ist das wichtig?','¿Qué significa «si murgh» en persa y por qué es importante?','«سی مرغ» در فارسی یعنی چه و چرا مهم است؟'],['„Si murgh“ heißt dreißig Vögel – genau so viele, wie angekommen waren. Sie selbst waren der Simurgh.','«Si murgh» significa treinta pájaros, justo los que llegaron. Ellos mismos eran el Simurg.','«سی مرغ» یعنی سی پرنده – دقیقاً همان تعدادی که رسیدند. خودشان سیمرغ بودند.'],'heißt „si murgh“ dreißig Vögel']});

function P(key, de, es, fa) { const [n, i, k] = key.split('.').map(Number); const s = window.STORIES.find(x => x.n === n); if (s && s.q[i]) s.q[i][k] = [de, es, fa]; }
// longer wrong answers, so the right answer is not simply the longest one
P('1.1.4','Er verbrennt die Wäsche von Frau Huber.','Quema la ropa de la señora Huber.','لباس‌های خانم هوبر را می‌سوزاند.');
P('1.3.4','Weil der Bäcker ihm eine Brezel schenkt.','Porque el panadero le regala un pretzel.','چون نانوا به او یک پرتزل هدیه می‌دهد.');
P('2.0.4','Er kocht Pizza für die ganze Familie.','Cocina pizza para toda la familia.','برای همهٔ خانواده پیتزا می‌پزد.');
P('2.1.4','Er rollt ganz schnell in die Küche.','Rueda muy rápido a la cocina.','خیلی تند به آشپزخانه می‌رود.');
P('3.0.4','Weil er lieber im Tor stehen will.','Porque prefiere ponerse de portero.','چون ترجیح می‌دهد دروازه‌بان باشد.');
P('3.1.5','dem Trainer vom FC Kochel','al entrenador del FC Kochel','مربی تیم کوخل');
P('3.3.5','einen Pokal und einen Eimer Gras','una copa y un cubo de hierba','یک جام و یک سطل علف');
P('4.1.4','unter dem Bett mit der Taschenlampe','debajo de la cama con la linterna','زیر تخت با چراغ‌قوه');
P('4.2.5','groß und grün mit spitzen Zähnen','grande y verde con dientes afilados','بزرگ و سبز با دندان‌های تیز');
P('5.2.4','Weil das Kamel mit ihm tanzen will.','Porque el camello quiere bailar con él.','چون شتر می‌خواهد با او برقصد.');
P('6.0.4','Er wohnt heimlich im Keller der Burg.','Vive en secreto en el sótano del castillo.','پنهانی در زیرزمین قلعه زندگی می‌کند.');
P('6.1.5','vor dem Mädchen namens Lotta','de la niña llamada Lotta','از دختری به اسم لوتا');
P('6.3.5','mit einer warmen Decke','con una manta calentita','با یک پتوی گرم');
P('7.2.5','Er hat zu viele Süßigkeiten gegessen.','Ha comido demasiados dulces.','زیادی شیرینی خورده است.');
P('7.3.5','Er ist müde und will nach Hause.','Está cansado y quiere irse a casa.','خسته است و می‌خواهد به خانه برود.');
P('8.1.5','im Garten unter dem Schnee','en el jardín bajo la nieve','در باغ زیر برف');
P('8.3.4','Weil Knopf ein Eis essen möchte.','Porque Botón quiere comerse un helado.','چون دکمه می‌خواهد بستنی بخورد.');
P('9.0.4','einen Papagei, eine Krone und ein Schwert','un loro, una corona y una espada','یک طوطی، یک تاج و یک شمشیر');
P('9.1.5','Man ist im Meer geschwommen und krank geworden.','Has nadado en el mar y te has puesto enfermo.','آدم در دریا شنا کرده و بیمار شده.');
P('9.3.4','eine Karte mit vielen Schätzen','un mapa con muchos tesoros','نقشه‌ای با گنج‌های زیاد');
P('10.0.4','schneller als der Hase zu laufen','correr más rápido que la liebre','تندتر از خرگوش بدود');
P('11.0.5','Er will die Räuber im Wald suchen.','Quiere buscar a los ladrones en el bosque.','می‌خواهد دزدها را در جنگل پیدا کند.');
P('11.1.5','einen Bauern, einen Räuber und eine Kuh','un granjero, un ladrón y una vaca','یک کشاورز، یک دزد و یک گاو');
P('11.3.4','Der Hahn kräht zu laut für ihre Ohren.','El gallo canta demasiado fuerte.','خروس برای گوش‌هایشان خیلی بلند می‌خواند.');
P('12.1.5','einen Kuchen für Lina','un pastel para Lina','یک کیک برای لینا');
P('12.2.4','Lina hat sich auf dem Weg verlaufen.','Lina se ha perdido por el camino.','لینا در راه گم شده.');
P('12.3.5','Lina soll leise ihren Kuchen essen.','Que Lina se coma el pastel en silencio.','لینا آرام کیکش را بخورد.');
P('13.0.5','Sie piepst ganz laut in sein Ohr.','Chilla muy fuerte en su oreja.','خیلی بلند در گوشش جیغ می‌کشد.');
P('13.1.5','Die Maus erzählt ihm einen lustigen Witz über Löwen.','El ratón le cuenta un chiste gracioso de leones.','موش برایش یک جوک بامزه دربارهٔ شیرها تعریف می‌کند.');
P('13.3.5','Sie holt die anderen Löwen zu Hilfe.','Llama a los otros leones para que ayuden.','شیرهای دیگر را به کمک می‌آورد.');
P('14.0.4','weiß, alt und laut','blanca, vieja y ruidosa','سفید، قدیمی و پرسروصدا');
P('14.1.5','Die Schokolade ist alle, und Papa geht wieder ins Bett.','No queda chocolate y papá vuelve a la cama.','شکلات تمام شده و بابا دوباره به رختخواب می‌رود.');
P('14.3.5','Der Kühlschrank ist kaputt und muss repariert werden.','La nevera está rota y hay que arreglarla.','یخچال خراب است و باید تعمیر شود.');
P('15.1.4','ein Geschenk vom Nachbarn','un regalo del vecino','یک هدیه از همسایه');
P('15.2.5','Weil er denkt, dass Töpfe wirklich Kinder bekommen.','Porque cree que las ollas tienen hijos de verdad.','چون فکر می‌کند دیگ‌ها واقعاً بچه‌دار می‌شوند.');
P('16.0.5','auf dem Dach der Turnhalle','en el tejado del gimnasio','روی سقف سالن ورزش');
P('16.1.5','Sie kennt ihn schon aus der zweiten Klasse.','Ya le conoce de segundo.','از کلاس دوم او را می‌شناسد.');
P('16.2.4','Er hat seine Turnschuhe auf dem Mars vergessen.','Se ha olvidado las zapatillas en Marte.','کفش ورزشی‌اش را در مریخ جا گذاشته.');
P('16.3.4','Äpfel und Pizza','manzanas y pizza','سیب و پیتزا');
P('17.0.4','auf dem Dach eines Hauses','en el tejado de una casa','روی پشت‌بام یک خانه');
P('17.1.4','Er hat keinen Hunger und mag keinen Käse.','No tiene hambre y no le gusta el queso.','گرسنه نیست و پنیر دوست ندارد.');
P('17.2.5','Er ist beleidigt und fliegt weg.','Se ofende y se va volando.','دلخور می‌شود و پرواز می‌کند.');
P('17.3.4','Der Fuchs klettert auf den Baum und holt ihn sich.','El zorro trepa al árbol y lo coge.','روباه از درخت بالا می‌رود و آن را برمی‌دارد.');
P('18.0.5','Der Sportladen ist zu klein und zu dunkel für ihn.','La tienda de deportes es muy pequeña y oscura para él.','مغازهٔ ورزشی برایش خیلی کوچک و تاریک است.');
P('18.2.5','mit einem alten Stein vom Fluss','con una piedra vieja del río','با یک سنگ کهنه از رودخانه');
P('19.2.4','Das Mädchen will die ganze Stadt satt machen.','La niña quiere dar de comer a toda la ciudad.','دختر می‌خواهد همهٔ شهر را سیر کند.');
P('20.0.5','Es ist zu dunkel, und sie hat keine Lampe.','Está muy oscuro y no tiene lámpara.','خیلی تاریک است و چراغ ندارد.');
P('20.2.5','ein Knochen vom Hund','un hueso del perro','استخوان سگ');
P('21.0.4','Weil es so gerne rote Blumen pflückt.','Porque le encanta coger flores rojas.','چون خیلی دوست دارد گل قرمز بچیند.');
P('21.1.4','Blumen aus dem Wald','flores del bosque','گل‌هایی از جنگل');
P('21.2.5','Er kennt eine Abkürzung durch den dunklen Wald.','Conoce un atajo por el bosque oscuro.','یک راه میان‌بر از جنگل تاریک بلد است.');
P('22.0.4','Er baut jede Nacht Raketen.','Construye cohetes cada noche.','هر شب موشک می‌سازد.');
P('22.1.4','aus einer Walnussschale und einem Kissen','con una cáscara de nuez y una almohada','از پوست گردو و یک بالش');
P('22.3.5','Er ist jetzt wirklich ein Astronaut im Weltall.','Ahora es de verdad un astronauta en el espacio.','حالا واقعاً یک فضانورد در فضاست.');
P('23.1.5','Sie will der Grille das Geigespielen beibringen.','Quiere enseñarle al grillo a tocar el violín.','می‌خواهد به جیرجیرک ویولن یاد بدهد.');
P('23.2.5','Sie spielt fröhlich Geige im Schnee.','Toca el violín contenta en la nieve.','با شادی در برف ویولن می‌زند.');
P('23.3.4','warme Kleider für den kalten Winter','ropa de abrigo para el invierno frío','لباس گرم برای زمستان سرد');
P('24.0.5','ganz schnell rennen','correr muy rápido','خیلی تند دویدن');
P('24.1.5','auf der Landkarte an der Wand','en el mapa de la pared','روی نقشهٔ روی دیوار');
P('24.2.4','Er malt etwas an die Tafel.','Pinta algo en la pizarra.','چیزی روی تخته می‌کشد.');
P('24.3.5','Er war in den Ferien bei der Lehrerin.','Estaba de vacaciones con la profe.','تعطیلات پیش معلم بود.');
P('25.0.4','sein Gold','su oro','طلایش');
P('25.1.4','alle Menschen','todas las personas','همهٔ آدم‌ها');
P('25.3.5','hoch auf einem Berg wohnen','vivir en lo alto de una montaña','بالای یک کوه زندگی کردن');
P('26.1.4','Es hat Durst und will Wasser.','Tiene sed y quiere agua.','تشنه است و آب می‌خواهد.');
P('26.3.5','Sie wollte mit dem Zug nach Hamburg fahren.','Quería ir en tren a Hamburgo.','می‌خواست با قطار به هامبورگ برود.');
P('27.0.5','über die spitzen Stacheln des Igels','de las púas afiladas del erizo','به خارهای تیز جوجه‌تیغی');
P('27.1.4','Der Hase sieht ohne Brille sehr schlecht.','La liebre ve muy mal sin gafas.','خرگوش بدون عینک خیلی بد می‌بیند.');
P('27.2.5','Er rennt los wie der Blitz.','Sale corriendo como un rayo.','مثل برق می‌دود.');
P('28.2.4','Er wird traurig und malt nichts mehr.','Se pone triste y ya no pinta.','غمگین می‌شود و دیگر نقاشی نمی‌کند.');
P('28.3.5','Er öffnet die Tür und lässt ihn hinaus.','Abre la puerta y lo deja salir.','در را باز می‌کند و او را بیرون می‌فرستد.');
P('29.1.4','Sie tragen den Esel zusammen.','Llevan al burro entre los dos.','الاغ را با هم بغل می‌کنند.');
P('29.2.5','Der Junge ist frech zu seinem Vater.','El chico es maleducado con su padre.','پسر با پدرش بی‌ادبی می‌کند.');
P('29.3.5','Man soll nie wieder auf einem Esel reiten.','Que nunca hay que volver a montar en burro.','آدم دیگر هیچ‌وقت نباید سوار الاغ شود.');
P('30.0.5','am Sonntagabend nach dem Essen','el domingo por la noche después de cenar','یکشنبه شب بعد از شام');
P('30.1.4','Sie klatschen und machen Fotos von dem lustigen Bären.','Aplauden y le hacen fotos al oso tan gracioso.','دست می‌زنند و از خرس بامزه عکس می‌گیرند.');
P('30.3.5','Die Kassiererin hat sie dem Mädchen geschenkt.','La cajera se la ha regalado a la niña.','صندوق‌دار آن را به دختر هدیه داده.');
P('31.0.4','Die Kinder sollen im Wald weiße Steine sammeln.','Que los niños recojan piedras blancas en el bosque.','بچه‌ها در جنگل سنگ سفید جمع کنند.');
P('31.1.5','Sie folgen den Brotkrumen auf dem Weg.','Siguen las migas de pan del camino.','خرده‌نان‌های راه را دنبال می‌کنند.');
P('31.2.4','Hänsel vergisst die weißen Steine zu Hause.','Hänsel se olvida las piedras blancas en casa.','هانسل سنگ‌های سفید را در خانه جا می‌گذارد.');
P('32.1.4','in den Garten, wo Oma die Blumen gießt','al jardín, donde la abuela riega las flores','به باغ، جایی که مادربزرگ به گل‌ها آب می‌دهد');
P('32.2.4','Er hat einen Teller mit Krümeln in der Hand.','Tiene un plato con migas en la mano.','یک بشقاب پر از خرده در دست دارد.');
P('33.0.5','Käse, Kuchen und Schinken','queso, pastel y jamón','پنیر، کیک و ژامبون');
P('33.1.4','Sie riecht etwas Leckeres aus der Küche.','Huele algo rico de la cocina.','بوی چیز خوشمزه‌ای از آشپزخانه می‌شنود.');
P('33.2.4','ein großer Hund und die Stadtmaus','un perro grande y el ratón de ciudad','یک سگ بزرگ و موش شهری');
P('33.3.5','Ihr schmeckt der Käse in der Stadt überhaupt nicht.','No le gusta nada el queso de la ciudad.','پنیر شهر اصلاً به مزه‌اش خوش نمی‌آید.');
P('34.0.4','Ihr Bett war über Nacht verschwunden.','Su cama había desaparecido por la noche.','تختش در طول شب ناپدید شده بود.');
P('34.1.5','Sie lief über den ganzen Küchentisch.','Se derramó por toda la mesa de la cocina.','روی کل میز آشپزخانه ریخت.');
P('34.2.4','Sie waren weiß und kalt wie Schnee.','Eran blancos y fríos como la nieve.','مثل برف سفید و سرد بودند.');
P('34.3.5','Sie flogen mit dem Schulbus durch die Luft.','Volaron por el aire en el autobús escolar.','با اتوبوس مدرسه در هوا پرواز کردند.');
P('35.0.5','Sie finden sie langweilig und schlafen ein.','Les parecen aburridas y se duermen.','آن‌ها را خسته‌کننده می‌دانند و خوابشان می‌برد.');
P('35.1.4','Der Weg dorthin war viel zu lang.','El camino era demasiado largo.','راهش خیلی طولانی بود.');
P('35.2.5','Er versteckte sich hinter der Kanone.','Se escondió detrás del cañón.','پشت توپ قایم شد.');
P('35.3.5','Er lief zu Fuß durch die feindliche Stadt zurück.','Volvió andando por la ciudad enemiga.','پیاده از شهر دشمن برگشت.');
P('36.0.4','zwei Köche aus dem Fernsehen und die Eltern','dos cocineros de la tele y los padres','دو آشپز تلویزیونی و پدر و مادرها');
P('36.1.4','Der Topf mit den Nudeln fällt vom Herd.','La olla de pasta se cae del fuego.','قابلمهٔ ماکارونی از روی اجاق می‌افتد.');
P('36.2.5','Ein Team hat gewonnen und das andere verloren.','Un equipo ha ganado y el otro ha perdido.','یک تیم برده و دیگری باخته.');
P('36.3.4','Die Direktorin hat sich beim Zählen der Stimmen verzählt.','La directora se equivocó al contar los votos.','مدیر در شمردن رأی‌ها اشتباه کرد.');
P('37.0.5','Er sieht einen Wolf aus dem Wald kommen.','Ve un lobo salir del bosque.','می‌بیند گرگی از جنگل بیرون می‌آید.');
P('37.1.4','Sie bleiben zu Hause und arbeiten weiter.','Se quedan en casa y siguen trabajando.','در خانه می‌مانند و به کارشان ادامه می‌دهند.');
P('37.3.5','Sie hören ihn nicht, weil er zu leise ruft.','No le oyen porque grita muy bajito.','صدایش را نمی‌شنوند چون آرام داد می‌زند.');
P('38.2.4','Er wollte nett zur anderen Mannschaft sein.','Quería ser amable con el otro equipo.','می‌خواست با تیم مقابل مهربان باشد.');
P('38.3.5','Der Torwart schoss den Ball ins eigene Tor.','El portero metió el balón en su propia portería.','دروازه‌بان توپ را به دروازهٔ خودش زد.');
P('39.0.5','Sie waren sehr klug und erfanden viele Dinge.','Eran muy listos e inventaban muchas cosas.','خیلی باهوش بودند و چیزهای زیادی اختراع می‌کردند.');
P('39.1.4','Die Lampen im Rathaus waren kaputt.','Las lámparas del ayuntamiento estaban rotas.','لامپ‌های شهرداری خراب بودند.');
P('39.2.4','Sie kauften im Laden viele Kerzen und Laternen.','Compraron muchas velas y faroles en la tienda.','از مغازه شمع و فانوس زیادی خریدند.');
P('39.3.5','nur einen einzigen Tag','solo un día','فقط یک روز');
P('40.1.4','Das Passwort ist falsch, ihr dürft nicht hinein.','La contraseña está mal, no podéis entrar.','رمز اشتباه است، نمی‌توانید وارد شوید.');
P('40.2.5','das Baumhaus ganz abzureißen','derribar del todo la casa del árbol','خانهٔ درختی را کامل خراب کنند');
P('40.3.5','das Eichhörnchen mit der Nuss','la ardilla de la nuez','سنجابِ گردو به دهان');
P('41.1.5','nur die weißen Schwäne auf dem See','solo los cisnes blancos del lago','فقط قوهای سفید روی دریاچه');
P('41.3.4','Es konnte plötzlich schöner singen als alle.','De repente cantaba mejor que todos.','ناگهان بهتر از همه آواز می‌خواند.');
P('42.0.4','wie ein großes Auto mit Flügeln','como un coche grande con alas','مثل یک ماشین بزرگ با بال');
P('42.3.5','Er hat ein Schwert von dem Ritter mitgebracht.','Ha traído una espada del caballero.','یک شمشیر از شوالیه آورده.');
P('43.1.5','Er flüsterte ganz leise.','Susurraba muy bajito.','خیلی آرام پچ‌پچ می‌کرد.');
P('43.2.5','Er las ihm jeden Tag aus dem Buch vor.','Le leía el libro cada día.','هر روز از کتاب برایش می‌خواند.');
P('43.3.4','Die Professoren müssen dem Esel jeden Tag etwas vorlesen.','Los profesores tienen que leerle al burro cada día.','استادها باید هر روز برای الاغ کتاب بخوانند.');
P('44.2.5','Das Fenster ist ganz sauber geputzt.','La ventana está bien limpia.','پنجره کاملاً تمیز شده.');
P('44.3.4','Mama zieht ihn am Bein vom Stuhl herunter.','Mamá le tira de la pierna y le baja de la silla.','مامان پایش را می‌کشد و از صندلی پایینش می‌آورد.');
P('45.0.5','an den großen Ohren und dem langen Schwanz','por las orejas grandes y la cola larga','از گوش‌های بزرگ و دم دراز');
P('45.2.4','die Ziegenmutter und das jüngste Geißlein','la mamá cabra y el cabritillo pequeño','مادر بز و کوچک‌ترین بزغاله');
P('46.0.4','Es gab ein schreckliches Gewitter.','Hubo una tormenta terrible.','یک طوفان وحشتناک آمد.');
P('46.2.5','einen kleinen Stein','una piedrecita','یک سنگ کوچک');
P('46.3.4','Sie kam bei Gewitter und hatte eine Krone dabei.','Llegó con la tormenta y llevaba una corona.','در طوفان آمد و یک تاج همراهش بود.');
P('47.0.4','Er kommt heute viel zu spät.','Hoy llega muy tarde.','امروز خیلی دیر می‌آید.');
P('47.1.5','Der Bus wird ganz klein wie ein Spielzeug.','El autobús se hace pequeño como un juguete.','اتوبوس مثل یک اسباب‌بازی کوچک می‌شود.');
P('47.2.5','Die Boote sind aus weißem Papier gefaltet.','Los barcos están hechos de papel blanco.','قایق‌ها از کاغذ سفید تا شده‌اند.');
P('47.3.4','Er ruft den Fahrer und will aussteigen.','Llama al conductor y quiere bajarse.','راننده را صدا می‌کند و می‌خواهد پیاده شود.');
P('48.0.5','in einem schönen Mantel mit Pelzkragen','con un abrigo bonito con cuello de piel','با یک پالتوی قشنگ با یقهٔ خز');
P('48.1.5','Er bekam den besten Platz ganz vorne.','Le dieron el mejor sitio delante.','بهترین جا را در جلو به او دادند.');
P('48.2.4','Er musste das Fest sofort wieder verlassen.','Tuvo que irse de la fiesta enseguida.','مجبور شد فوراً جشن را ترک کند.');
P('48.3.5','Sein Mantel hat großen Hunger auf Hähnchen.','Su abrigo tiene mucha hambre de pollo.','پالتویش خیلی گرسنهٔ مرغ است.');
P('49.1.4','Er hat Schmerzen in beiden Augen.','Le duelen los dos ojos.','هر دو چشمش درد می‌کند.');
P('49.2.5','Die Feuerwehr hat ihn mit dem Lastwagen gebracht.','Los bomberos la trajeron en camión.','آتش‌نشان‌ها او را با کامیون آوردند.');
P('50.0.4','Die Fleißige wurde lieber gemocht, die Faule musste alles arbeiten.','A la trabajadora la querían más y la vaga lo hacía todo.','دختر زحمتکش را بیشتر دوست داشتند و تنبل باید همهٔ کارها را می‌کرد.');
P('50.1.4','Sie wollte Gold aus dem Brunnen holen.','Quería sacar oro del pozo.','می‌خواست از چاه طلا بیاورد.');
P('50.3.4','einen Regen aus Gold','una lluvia de oro','بارانی از طلا');
P('51.0.5','Er ist weich und flauschig wie ein Teddy.','Es blandito y peludo como un osito.','مثل خرس عروسکی نرم و پشمالو است.');
P('51.2.4','Sie ist überrascht und freut sich sehr darüber.','Está sorprendida y muy contenta.','غافلگیر شده و خیلی خوشحال است.');
P('52.0.4','Sie war frech zum König und lachte ihn aus.','Fue maleducada con el rey y se rió de él.','با پادشاه بی‌ادبی کرد و به او خندید.');
P('52.1.4','dreimal Stroh, Brot und ein bisschen Gold','tres veces paja, pan y un poco de oro','سه بار کاه، نان و کمی طلا');
P('52.2.5','Noch einmal eine ganze Kammer Gold spinnen.','Hilar otra vez una habitación entera de oro.','یک بار دیگر یک اتاق پر طلا بریسد.');
P('52.3.5','Das Männchen hat ihr den Namen selbst verraten.','El hombrecillo le dijo él mismo el nombre.','مرد کوچک خودش اسمش را لو داد.');
P('53.0.4','Ein Kind schüttet ihm den Trank über den Kopf.','Un niño le echa la poción por la cabeza.','یک بچه معجون را روی سرش می‌ریزد.');
P('53.1.4','so groß wie ein Riese','tan grande como un gigante','به اندازهٔ یک غول');
P('53.2.4','Weil sie im Unterricht ein Lied singen will.','Porque quiere cantar una canción en clase.','چون می‌خواهد سر کلاس آواز بخواند.');
P('54.0.4','aus einem deutschen Märchenbuch der Brüder Grimm','de un libro de cuentos alemán de los hermanos Grimm','از یک کتاب قصهٔ آلمانی برادران گریم');
P('54.1.4','Einen neuen König für den Wald zu wählen.','Elegir un nuevo rey para el bosque.','یک پادشاه جدید برای جنگل انتخاب کنند.');
P('54.2.4','Er hatte sich im großen Wald verlaufen.','Se había perdido en el gran bosque.','در جنگل بزرگ گم شده بود.');
P('54.3.5','einen anderen, noch stärkeren Löwen','otro león todavía más fuerte','یک شیر دیگر که قوی‌تر است');
P('55.0.4','Die Lehrerin ist krank und bleibt zu Hause.','La profe está enferma y se queda en casa.','معلم بیمار است و در خانه می‌ماند.');
P('55.1.4','Die Unterstraße hat Türme, die Oberstraße einen geheimen Tunnel.','La de abajo tiene torres y la de arriba un túnel secreto.','خیابان پایین برج دارد و خیابان بالا تونل مخفی.');
P('55.2.5','Aylins Mama mit dem Kakao','la mamá de Aylin con el cacao','مامان آیلین با کاکائو');
P('55.3.4','Der Bürgermeister hilft ihnen beim Werfen.','El alcalde les ayuda a tirar.','شهردار در پرتاب کمکشان می‌کند.');
P('56.0.5','ein kleines Zimmer und ein warmes Bett','una habitación pequeña y una cama caliente','یک اتاق کوچک و یک تخت گرم');
P('56.1.5','ihre warme Mütze','su gorro calentito','کلاه گرمش');
P('56.2.4','Weil ihr Hemd schon ganz alt und kaputt war.','Porque su camisa ya estaba vieja y rota.','چون پیراهنش دیگر کهنه و پاره بود.');
P('56.3.4','Sterne vom Himmel','estrellas del cielo','ستاره‌های آسمان');
P('57.0.4','Es hat Stützräder aus Joghurtbechern.','Tiene ruedines de vasos de yogur.','چرخ کمکی از لیوان ماست دارد.');
P('57.1.5','einen Handschuh, eine Mütze und einen Zettel','un guante, un gorro y una nota','یک دستکش، یک کلاه و یک یادداشت');
P('57.2.4','weil er das Fahrrad so schnell fahren konnte','porque podía ir muy rápido en bici','چون می‌توانست خیلی تند دوچرخه براند');
P('57.3.5','an der roten Farbe','por el color rojo','از رنگ قرمزش');
P('58.0.5','Ein dicker Frosch hatte sie erschreckt.','Una rana gorda la había asustado.','یک قورباغهٔ چاق او را ترسانده بود.');
P('58.1.5','die goldene Kugel und eine Krone','la pelota de oro y una corona','توپ طلایی و یک تاج');
P('58.2.4','Der König hatte ihr befohlen, alles zu versprechen.','El rey le había ordenado prometerlo todo.','پادشاه به او دستور داده بود همه چیز را قول بدهد.');
P('58.3.4','Der Frosch muss sofort gehen.','La rana se tiene que ir enseguida.','قورباغه باید فوراً برود.');
P('59.1.4','Alle laufen den ganzen Tag rückwärts.','Todos caminan hacia atrás todo el día.','همه تمام روز عقب‌عقب راه می‌روند.');
P('59.2.5','Alle Kinder rannten zehn Runden um den Schulhof.','Todos los niños dieron diez vueltas al patio.','همهٔ بچه‌ها ده دور دور حیاط دویدند.');
P('59.3.5','Er will mit Mehmet Schlagzeug spielen.','Quiere tocar la batería con Mehmet.','می‌خواهد با مهمت درام بزند.');
P('60.0.4','Gold, Stiefel und einen Sack','oro, botas y un saco','طلا، چکمه و یک کیسه');
P('60.1.4','eine Maus und einen großen Hut','un ratón y un sombrero grande','یک موش و یک کلاه بزرگ');
P('60.2.4','Weil er im See schwimmen lernen wollte.','Porque quería aprender a nadar en el lago.','چون می‌خواست در دریاچه شنا یاد بگیرد.');
P('60.3.5','Er kämpfte lange mit einem Schwert und gewann den Kampf.','Luchó mucho rato con una espada y ganó.','مدت زیادی با شمشیر جنگید و برنده شد.');
P('61.0.4','Er musste auf die Eule aufpassen und Nüsse knacken.','Tenía que vigilar al búho y cascar nueces.','باید مراقب جغد می‌بود و گردو می‌شکست.');
P('61.1.5','Emil war so freundlich und fleißig bei der Arbeit.','Emil era muy simpático y trabajador.','امیل در کار خیلی مهربان و زحمتکش بود.');
P('61.2.5','Wie sie selbst heimlich hinter Emil herflog.','Cómo volaba ella misma a escondidas detrás de Emil.','اینکه خودش پنهانی دنبال امیل پرواز می‌کرد.');
P('61.3.4','Emil in eine andere Höhle zu schicken.','Mandar a Emil a otra cueva.','امیل را به غار دیگری بفرستند.');
P('62.0.4','Er sprach mutig mit dem Anführer.','Habló con valentía con el jefe.','شجاعانه با رئیس دزدها حرف زد.');
P('62.2.4','Ali Baba hatte die Tür von außen fest verschlossen.','Alí Babá había cerrado bien la puerta desde fuera.','علی‌بابا در را از بیرون محکم بسته بود.');
P('62.3.5','Sie schaute durch ein Fenster in den Garten.','Miró por una ventana al jardín.','از پنجره به باغ نگاه کرد.');
P('63.0.4','Er wohnt in der Küche und ist ganz freundlich.','Vive en la cocina y es muy simpático.','در آشپزخانه زندگی می‌کند و خیلی مهربان است.');
P('63.1.4','Alle wollen sofort wieder nach Hause fahren.','Todos quieren volver a casa enseguida.','همه می‌خواهند فوراً به خانه برگردند.');
P('63.2.4','Herr Becker ruft sie laut aus der Küche.','El señor Becker los llama fuerte desde la cocina.','آقای بکر از آشپزخانه بلند صدایشان می‌زند.');
P('63.3.4','ein Ritter in Rüstung auf der Treppe','un caballero con armadura en la escalera','یک شوالیه با زره روی پله‌ها');
P('64.0.4','Die Liliputaner zogen ihn mit vielen Booten an Land.','Los liliputienses lo arrastraron a tierra con muchas barcas.','لی‌لی‌پوتی‌ها با قایق‌های زیاد او را به ساحل کشیدند.');
P('64.1.4','Er hatte sich im Sturm am Bein verletzt.','Se había herido la pierna en la tormenta.','در طوفان پایش زخمی شده بود.');
P('64.3.5','Er besiegte einen Drachen, der die Stadt angriff.','Venció a un dragón que atacaba la ciudad.','اژدهایی را که به شهر حمله کرده بود شکست داد.');
P('65.0.4','Er wurde ganz heiß und ging immer wieder aus.','Se calentaba mucho y se apagaba una y otra vez.','خیلی داغ می‌شد و مدام خاموش می‌شد.');
P('65.1.5','Ein gefährlicher Virus steckt im Computer.','Hay un virus peligroso en el ordenador.','یک ویروس خطرناک در کامپیوتر است.');
P('65.2.4','Sie spielt die ganze Nacht am Computer.','Juega toda la noche con el ordenador.','تمام شب با کامپیوتر بازی می‌کند.');
P('65.3.5','Er mag Papa nicht und will ihn ärgern.','No le cae bien papá y quiere fastidiarle.','بابا را دوست ندارد و می‌خواهد اذیتش کند.');
P('66.1.4','Er hatte ein großes Schwert am Gürtel.','Llevaba una gran espada en el cinturón.','یک شمشیر بزرگ به کمرش بود.');
P('66.2.4','einen neuen Gürtel und einen Sack Gold','un cinturón nuevo y un saco de oro','یک کمربند نو و یک کیسه طلا');
P('66.3.5','Er kämpfte mit Nadel und Schere gegen beide Riesen.','Luchó con aguja y tijeras contra los dos gigantes.','با سوزن و قیچی با هر دو غول جنگید.');
P('67.1.5','Sie wurden fröhlich und tanzten auf der Straße.','Se pusieron alegres y bailaron en la calle.','شاد شدند و در خیابان رقصیدند.');
P('67.2.5','Sie hörte ihn im Park laut niesen und schniefen.','Le oyó estornudar y sorberse los mocos en el parque.','صدای عطسه و فین‌فینش را در پارک شنید.');
P('67.3.5','Er wollte die Menschen in der Stadt ärgern.','Quería fastidiar a la gente de la ciudad.','می‌خواست مردم شهر را اذیت کند.');
P('68.0.5','Geppetto sprach nachts ein geheimes Zauberwort.','Geppetto dijo por la noche una palabra mágica secreta.','ژپتو شب یک ورد مخفی خواند.');
P('68.1.5','Er schickte ihn jeden Tag ins Puppentheater.','Le mandaba cada día al teatro de marionetas.','هر روز او را به تئاتر عروسکی می‌فرستاد.');
P('68.2.4','Er verlor es auf dem Weg zur Schule.','Lo perdió de camino al colegio.','در راه مدرسه گمش کرد.');
P('68.3.5','Er wurde jedes Mal ein Stück kleiner.','Cada vez se hacía un poco más pequeño.','هر بار کمی کوچک‌تر می‌شد.');
P('69.0.5','Er hatte die Rede zu Hause auf dem Tisch vergessen.','Se había olvidado el discurso en casa encima de la mesa.','سخنرانی را در خانه روی میز جا گذاشته بود.');
P('69.1.4','Dann kommt nächste Woche wieder, dann erkläre ich alles.','Entonces volved la semana que viene y os lo explico todo.','پس هفتهٔ بعد بیایید، آن وقت همه چیز را توضیح می‌دهم.');
P('69.3.4','Er hielt eine ganz kurze Rede über seinen Esel.','Dio un discurso muy corto sobre su burro.','یک سخنرانی خیلی کوتاه دربارهٔ الاغش کرد.');
P('70.0.5','Dort wohnt ein Geist, der nachts das Licht anmacht.','Allí vive un fantasma que enciende la luz por la noche.','آنجا روحی زندگی می‌کند که شب‌ها چراغ را روشن می‌کند.');
P('70.1.5','Er schreibt etwas in sein Notizbuch.','Escribe algo en su cuaderno.','چیزی در دفترچه‌اش می‌نویسد.');
P('70.2.4','Er hat es einmal im Fernsehen gesehen.','Lo vio una vez en la tele.','یک بار در تلویزیون دیده بود.');
P('71.0.5','Sie halfen dem Schneider beim Nähen.','Ayudaban al sastre a coser.','در خیاطی به خیاط کمک می‌کردند.');
P('71.1.5','Sie versteckten sein Maßband und seine Schere im Bach.','Escondieron su cinta métrica y sus tijeras en el arroyo.','متر و قیچی‌اش را در جوی قایم کردند.');
P('71.2.4','Er wollte im Bach schwimmen gehen.','Quería ir a nadar al arroyo.','می‌خواست در جوی شنا کند.');
P('72.0.4','Dass das Spiel bestimmt unentschieden ausgeht.','Que el partido seguro que acaba en empate.','که بازی حتماً مساوی می‌شود.');
P('72.1.4','Sie haben den besten Trainer im ganzen Dschungel.','Tienen el mejor entrenador de toda la selva.','بهترین مربی کل جنگل را دارند.');
P('72.2.4','Die Elefanten sollen so lange rennen, bis sie müde sind.','Que los elefantes corran hasta cansarse.','فیل‌ها آن‌قدر بدوند تا خسته شوند.');
P('72.3.5','Ein Elefant stolpert über seinen Rüssel und schießt ein Eigentor.','Un elefante tropieza con su trompa y mete gol en propia puerta.','یک فیل روی خرطومش سکندری می‌خورد و گل به خودی می‌زند.');
P('73.0.4','Er hatte im Sturm Schiffbruch erlitten.','Había naufragado en una tormenta.','کشتی‌اش در طوفان غرق شده بود.');
P('73.1.4','eine große weiße Wolke','una gran nube blanca','یک ابر بزرگ سفید');
P('73.2.4','Ein anderes Schiff holte ihn am Strand ab.','Otro barco fue a buscarle a la playa.','یک کشتی دیگر از ساحل سوارش کرد.');
P('73.3.4','Gut: frisches Obst. Gefährlich: der Vogel Roch.','Bueno: fruta fresca. Peligroso: el ave Roc.','خوب: میوهٔ تازه. خطرناک: پرندهٔ رخ.');
P('74.0.4','Weil er keinen Stift und kein Heft hatte.','Porque no tenía lápiz ni cuaderno.','چون نه مداد داشت نه دفتر.');
P('74.1.5','aus einem alten Computer und einem Drucker','con un ordenador viejo y una impresora','از یک کامپیوتر قدیمی و یک چاپگر');
P('74.2.5','Er hatte das Heft im Toaster vergessen.','Se había olvidado el cuaderno en el tostador.','دفترش را در توستر جا گذاشته بود.');
P('74.3.4','Die Maschine schrieb einen neuen Aufsatz über Toast.','La máquina escribió otra redacción sobre tostadas.','ماشین یک انشای جدید دربارهٔ نان تست نوشت.');
P('75.0.4','klug wie eine Eule und lustig wie ein Clown','lista como un búho y divertida como un payaso','باهوش مثل جغد و بامزه مثل دلقک');
P('75.1.4','Sie malte sich das Gesicht gelb und grün an.','Se pintó la cara de amarillo y verde.','صورتش را زرد و سبز رنگ کرد.');
P('75.3.4','Die sieben Zwerge weckten sie mit einem Lied.','Los siete enanitos la despertaron con una canción.','هفت کوتوله با یک آواز بیدارش کردند.');
P('76.0.5','ein schnelles Pferd und eine Kuh','un caballo rápido y una vaca','یک اسب تندرو و یک گاو');
P('76.3.4','Er bekam dafür sein Gold zurück.','A cambio recuperó su oro.','در عوض طلایش را پس گرفت.');
P('77.0.4','Sie trägt Schmuck aus Gold und eine Krone.','Lleva joyas de oro y una corona.','جواهرات طلا و یک تاج دارد.');
P('77.1.5','Sie langweilen sich und wollen nach Hause.','Se aburren y quieren irse a casa.','حوصله‌شان سر رفته و می‌خواهند به خانه بروند.');
P('77.2.5','die echte Mumie, die dreitausend Jahre alt ist','la momia de verdad, de tres mil años','مومیایی واقعی که سه هزار سال دارد');
P('77.3.4','Sie versteckt sich auch unter dem Glaskasten.','Ella también se esconde debajo de la vitrina.','خودش هم زیر جعبهٔ شیشه‌ای قایم می‌شود.');
P('78.0.4','Gold machen und fliegen','hacer oro y volar','طلا ساختن و پرواز کردن');
P('78.1.4','Man darf als Tier niemals sprechen.','Siendo animal no se puede hablar nunca.','در شکل حیوان هرگز نباید حرف زد.');
P('78.2.4','Der Zauberer nahm es ihnen im Schlaf weg.','El mago se la quitó mientras dormían.','جادوگر موقع خواب آن را از آن‌ها گرفت.');
P('78.3.4','Es stand noch einmal auf dem Zettel im Kästchen.','Estaba otra vez en la nota de la cajita.','دوباره روی یادداشت داخل جعبه نوشته بود.');
P('79.0.5','dreimal um den Brunnen laufen und Wasser trinken','dar tres vueltas al pozo y beber agua','سه بار دور چاه دویدن و آب نوشیدن');
P('79.1.4','Er hat kein Pony und keinen Swimmingpool.','No tiene poni ni piscina.','نه اسبچه دارد نه استخر.');
P('79.2.4','Oma hat ihr ein Pony verboten.','La abuela le ha prohibido un poni.','مادربزرگ اسبچه را برایش ممنوع کرده.');
P('79.3.4','Er zieht mit seiner Familie nach Hamburg.','Se muda con su familia a Hamburgo.','با خانواده‌اش به هامبورگ اسباب‌کشی می‌کند.');
P('80.0.5','Sie halfen dem Sheriff, Diebe zu fangen.','Ayudaban al sheriff a atrapar ladrones.','به کلانتر کمک می‌کردند دزدها را بگیرد.');
P('80.1.4','Er wollte mit dem Gold den Armen helfen.','Quería ayudar a los pobres con el oro.','می‌خواست با طلا به فقرا کمک کند.');
P('80.2.4','Er schickte einen Freund an seiner Stelle.','Mandó a un amigo en su lugar.','یک دوستش را به جای خودش فرستاد.');
P('80.3.5','Er schoss weiter als alle anderen Schützen.','Disparó más lejos que todos los demás.','از همهٔ تیراندازها دورتر زد.');
P('81.0.4','wild, schnell und gefährlich','salvaje, rápido y peligroso','وحشی، تند و خطرناک');
P('81.1.4','Seine Schneeschuhe gehen kaputt und er fällt hin.','Se le rompen las raquetas y se cae.','کفش برفی‌اش خراب می‌شود و زمین می‌خورد.');
P('81.2.4','Weil er mit der Mütze spielen will.','Porque quiere jugar con el gorro.','چون می‌خواهد با کلاه بازی کند.');
P('81.3.4','Damit Felix nicht wieder wegläuft.','Para que Felix no vuelva a escaparse.','تا فلیکس دوباره فرار نکند.');
P('82.0.5','Aladins echter Onkel','el tío de verdad de Aladino','عموی واقعی علاءالدین');
P('82.1.5','Edelsteine von den Bäumen sammeln.','Recoger piedras preciosas de los árboles.','از درخت‌ها جواهر بچیند.');
P('82.2.5','Der Zauberer ließ ihn am nächsten Morgen raus.','El mago le dejó salir a la mañana siguiente.','جادوگر صبح روز بعد او را بیرون آورد.');
P('82.3.4','Er bat die Prinzessin ganz freundlich darum.','Se la pidió muy amablemente a la princesa.','خیلی مؤدبانه از شاهزاده‌خانم خواست.');
P('83.0.5','einen Pokal aus Silber','una copa de plata','یک جام نقره‌ای');
P('83.1.5','Sie gibt ihm jeden Tag Dünger aus dem Laden.','Le echa cada día abono de la tienda.','هر روز به آن کود مغازه می‌دهد.');
P('83.3.5','Ihr Kürbis war schwerer als der von Moosbichler.','Su calabaza pesaba más que la de Moosbichler.','کدویش از کدوی موس‌بیشلر سنگین‌تر بود.');
P('84.0.5','Sie war krank und lag im Bett.','Estaba enferma en la cama.','بیمار بود و در رختخواب بود.');
P('84.1.4','Sie machte ihn noch viel schlimmer.','La hizo todavía mucho peor.','آن را خیلی بدتر کرد.');
P('84.2.4','Er brauchte im Winter viel Feuerholz.','Necesitaba mucha leña en invierno.','در زمستان هیزم زیادی لازم داشت.');
P('84.3.4','nur die Köche in der Küche','solo los cocineros de la cocina','فقط آشپزهای آشپزخانه');
P('85.0.5','Es wurde nie mehr Nacht, und die Sonne schien immer.','Ya nunca se hizo de noche y el sol siempre brillaba.','دیگر هیچ‌وقت شب نشد و خورشید همیشه می‌تابید.');
P('85.1.4','einen Brief vom Mond und Fußspuren im Schnee','una carta de la luna y huellas en la nieve','نامه‌ای از ماه و رد پا در برف');
P('85.2.5','Er wollte die Kinder ärgern und erschrecken.','Quería fastidiar y asustar a los niños.','می‌خواست بچه‌ها را اذیت کند و بترساند.');
P('85.3.4','Sie nahmen ihm den Mond mit Gewalt weg.','Le quitaron la luna a la fuerza.','ماه را به زور از او گرفتند.');
P('86.0.4','alt, mit einem langen weißen Bart','viejo, con una larga barba blanca','پیر، با ریش بلند سفید');
P('86.1.5','Sie machten unsichtbar und konnten fliegen.','Hacían invisible y podían volar.','آدم را نامرئی می‌کردند و می‌توانستند پرواز کنند.');
P('86.3.5','Er lief mit den Pantoffeln einfach davon.','Se escapó sin más con las zapatillas.','خیلی ساده با دمپایی‌ها فرار کرد.');
P('87.0.4','eine warme Decke','una manta calentita','یک پتوی گرم');
P('87.1.4','Sie ist wütend auf den Mann vom Zirkus.','Está enfadada con el hombre del circo.','از دست مرد سیرک عصبانی است.');
P('87.2.5','Sie frisst alle Möbel und läuft dann weg.','Se come todos los muebles y luego se escapa.','همهٔ مبل‌ها را می‌خورد و بعد فرار می‌کند.');
P('87.3.5','Rosa darf für immer in der Wohnung bleiben.','Que Rosa se puede quedar para siempre en el piso.','رُزا برای همیشه در آپارتمان می‌ماند.');
P('88.0.4','Der König hatte ihn zum Ritter gemacht.','El rey le había nombrado caballero.','پادشاه او را شوالیه کرده بود.');
P('88.1.5','Rocinante auf einem großen Pferd','Rocinante en un caballo grande','روسینانته سوار یک اسب بزرگ');
P('88.3.5','Er besiegte den Riesen und bekam viel Gold.','Venció al gigante y recibió mucho oro.','غول را شکست داد و طلای زیادی گرفت.');
P('89.0.4','Der Bürgermeister schaut heute zu.','Hoy viene a verlo el alcalde.','امروز شهردار تماشا می‌کند.');
P('89.1.4','Er kommt jeden Dienstag zu spät zum Training.','Llega tarde al entrenamiento cada martes.','هر سه‌شنبه دیر به تمرین می‌آید.');
P('89.2.5','Kian muss noch viel fester aufs Tor schießen.','Que Kian tiene que chutar mucho más fuerte.','کیان باید خیلی محکم‌تر به دروازه شوت بزند.');
P('89.3.5','Kian schießt beide Tore ganz allein.','Kian marca los dos goles él solo.','کیان هر دو گل را تنهایی می‌زند.');
P('90.0.4','ein deutscher Lehrer aus Kochel','un profesor alemán de Kochel','یک معلم آلمانی از کوخل');
P('90.3.5','Der Simurgh war schon lange weggeflogen.','El Simurg se había ido volando hacía mucho.','سیمرغ خیلی وقت پیش پرواز کرده و رفته بود.');
P('7.3.4','Er ist wütend, weil der Vogel in sein Maul geflogen ist.','Está enfadado porque el pájaro se le ha metido en la boca.','عصبانی است، چون پرنده توی دهانش پرواز کرده.');
P('11.0.4','Er hat sich auf dem Weg zum Markt im Wald verlaufen.','Se ha perdido en el bosque de camino al mercado.','در راه بازار در جنگل گم شده است.');
P('22.1.5','aus Papier, einem Kissen und einer leeren Saftflasche','con papel, una almohada y una botella de zumo vacía','از کاغذ، یک بالش و یک بطری خالی آبمیوه');
P('24.1.4','im Schrank, im Mülleimer und auf dem Fensterbrett','en el armario, en la papelera y en la ventana','در کمد، در سطل زباله و لب پنجره');
P('27.2.4','Er läuft so schnell er kann, aber der Hase ist schneller.','Corre todo lo que puede, pero la liebre es más rápida.','تا جایی که می‌تواند تند می‌دود، اما خرگوش سریع‌تر است.');
P('30.1.5','Sie füttern den Bären mit Honig und Wurst aus dem Regal.','Le dan al oso miel y salchichas de la estantería.','به خرس عسل و سوسیس از قفسه می‌دهند.');
P('32.1.5','in den Keller, wo Opa sein Werkzeug aufbewahrt','al sótano, donde el abuelo guarda sus herramientas','به زیرزمین، جایی که پدربزرگ ابزارهایش را نگه می‌دارد');
P('33.3.4','Sie hat Heimweh nach ihren Freunden auf dem Acker.','Echa de menos a sus amigos del campo.','دلش برای دوستانش در مزرعه تنگ شده.');
P('36.3.5','Beide Gerichte haben der Jury genau gleich gut geschmeckt.','A los dos platos el jurado les dio exactamente la misma nota.','هر دو غذا به داورها دقیقاً به یک اندازه خوشمزه بودند.');
P('38.2.5','Er hatte im Regen seine Brille verloren und sah nichts.','Había perdido las gafas con la lluvia y no veía nada.','عینکش را زیر باران گم کرده بود و چیزی نمی‌دید.');
P('38.3.4','Ilja köpfte den Ball nach einer Ecke hoch ins Tor.','Ilja metió de cabeza el balón tras un córner.','ایلیا بعد از یک کرنر با سر توپ را به دروازه زد.');
P('39.2.5','Sie bauten große Fenster in alle Wände des Rathauses.','Hicieron ventanas grandes en todas las paredes.','در همهٔ دیوارهای شهرداری پنجره‌های بزرگ ساختند.');
P('42.3.4','Opa erzählt allen, dass Finn mit der Maschine gereist ist.','El abuelo cuenta a todos que Finn viajó con la máquina.','پدربزرگ به همه می‌گوید که فین با ماشین سفر کرده.');
P('48.2.5','Niemand bemerkte ihn, und er saß wieder ganz hinten.','Nadie se fijó en él y volvió a sentarse al fondo.','هیچ‌کس متوجه او نشد و دوباره ته سالن نشست.');
P('48.3.4','Er will zeigen, dass sein Mantel mehr wert ist als das Essen.','Quiere mostrar que su abrigo vale más que la comida.','می‌خواهد نشان دهد که پالتویش از غذا باارزش‌تر است.');
P('51.0.4','Er ist aus Holz, mit Knöpfen als Augen und einer Glocke.','Es de madera, con botones de ojos y una campana.','از چوب است، با دکمه به جای چشم و یک زنگوله.');
P('51.2.5','Sie ist wütend auf Opa und will nicht mehr mit ihm reden.','Está enfadada con el abuelo y no quiere hablarle.','از دست پدربزرگ عصبانی است و دیگر نمی‌خواهد با او حرف بزند.');
P('52.0.5','Sie hatte im Schloss heimlich Gold aus der Kammer genommen.','Había cogido oro a escondidas en el castillo.','پنهانی در قصر از اتاق طلا برداشته بود.');
P('52.1.5','ihre Krone, ihr Kleid und einen Korb voller Gold','su corona, su vestido y una cesta llena de oro','تاجش، لباسش و یک سبد پر از طلا');
P('54.2.5','Er hatte Angst vor dem Löwen und wollte gar nicht hin.','Tenía miedo del león y no quería ir.','از شیر می‌ترسید و اصلاً نمی‌خواست برود.');
P('55.1.5','Beide Burgen sind gleich hoch und haben einen Tunnel.','Los dos castillos son igual de altos y tienen túnel.','هر دو قلعه به یک اندازه بلندند و تونل دارند.');
P('57.1.4','einen Schal, eine Wasserflasche und einen Fahrradschlüssel','una bufanda, una botella de agua y una llave de bici','یک شال‌گردن، یک بطری آب و یک کلید دوچرخه');
P('58.1.4','die goldene Kugel und eine Krone aus dem Schatz des Königs','la pelota de oro y una corona del tesoro del rey','توپ طلایی و یک تاج از گنج پادشاه');
P('59.2.4','Frau Lindner rannte zehn Runden und gewann ein Wettrennen.','La señora Lindner corrió diez vueltas y ganó una carrera.','خانم لیندنر ده دور دوید و یک مسابقه را برد.');
P('60.3.4','Er holte den König und seine Soldaten zu Hilfe.','Llamó al rey y a sus soldados para que le ayudaran.','پادشاه و سربازانش را به کمک آورد.');
P('62.2.5','Die Räuber hatten ihm mit einem Trick den Weg versperrt.','Los ladrones le habían cerrado el paso con un truco.','دزدها با یک حقه راهش را بسته بودند.');
P('65.0.5','Der Bildschirm blieb schwarz, und die Maus funktionierte nicht.','La pantalla se quedaba negra y el ratón no funcionaba.','صفحه سیاه می‌ماند و ماوس کار نمی‌کرد.');
P('68.1.4','Er schnitzte ihm jeden Tag ein neues Spielzeug aus Holz.','Le tallaba cada día un juguete nuevo de madera.','هر روز یک اسباب‌بازی چوبی تازه برایش می‌تراشید.');
P('74.1.4','aus Lego-Steinen, einem Radio und einer alten Uhr','con piezas de Lego, una radio y un reloj viejo','از قطعه‌های لگو، یک رادیو و یک ساعت قدیمی');
P('74.2.4','Die Maschine hatte die Seiten mit Toast verschmiert.','La máquina había manchado las páginas de tostada.','ماشین صفحه‌ها را با نان تست کثیف کرده بود.');
P('78.0.5','unsichtbar werden und durch Wände gehen','hacerse invisible y atravesar paredes','نامرئی شدن و از دیوار رد شدن');
P('79.2.5','Sie hat Angst, dass das Pony nicht in den Garten passt.','Tiene miedo de que el poni no quepa en el jardín.','می‌ترسد اسبچه در باغ جا نشود.');
P('80.0.4','Sie bauten Bögen und verkauften sie auf dem Markt.','Hacían arcos y los vendían en el mercado.','کمان می‌ساختند و در بازار می‌فروختند.');
P('81.1.5','Er will allein schneller sein und läuft dem Onkel weg.','Quiere ir más rápido solo y se escapa del tío.','می‌خواهد تنها سریع‌تر برود و از عمویش جدا می‌شود.');
P('81.2.5','Weil die Mütze nach Wurst riecht und er Hunger hat.','Porque el gorro huele a salchicha y tiene hambre.','چون کلاه بوی سوسیس می‌دهد و گرسنه است.');
P('82.1.4','Alle Edelsteine von den Bäumen pflücken und mitbringen.','Coger todas las piedras preciosas de los árboles y traerlas.','همهٔ جواهرات درخت‌ها را بچیند و بیاورد.');
P('82.3.5','Er schlich nachts ins Schloss und suchte in allen Zimmern.','Se coló de noche en el castillo y buscó en todas las salas.','شب پنهانی وارد قصر شد و همهٔ اتاق‌ها را گشت.');
P('83.1.4','Sie stellt ihn in ein warmes Gewächshaus vom Nachbarn.','La pone en el invernadero calentito del vecino.','آن را در گلخانهٔ گرم همسایه می‌گذارد.');
P('84.0.4','Sie wohnte zu weit weg und kam immer zu spät.','Vivía demasiado lejos y siempre llegaba tarde.','خیلی دور زندگی می‌کرد و همیشه دیر می‌رسید.');
P('84.1.5','Sie schenkte der Prinzessin dafür eine goldene Spindel.','A cambio le regaló a la princesa un huso de oro.','در عوض یک دوک طلایی به شاهزاده‌خانم هدیه داد.');
P('85.0.4','Alle Sterne fielen herunter und das Wasser wurde zu Eis.','Todas las estrellas se cayeron y el agua se heló.','همهٔ ستاره‌ها افتادند و آب یخ زد.');
P('85.1.5','Krümel von Keksen, ein Seil und eine Leiter am Ufer','migas de galleta, una cuerda y una escalera en la orilla','خرده‌بیسکویت، یک طناب و یک نردبان کنار ساحل');
P('87.1.5','Sie hat Fieber, weil sie zu lange draußen gespielt hat.','Tiene fiebre por jugar demasiado tiempo fuera.','تب دارد، چون زیادی بیرون بازی کرده.');
P('87.2.4','Sie trompetet so laut, dass alle Fenster kaputtgehen.','Barrita tan fuerte que se rompen todas las ventanas.','آن‌قدر بلند شیپور می‌زند که همهٔ پنجره‌ها می‌شکنند.');
P('88.3.4','Sancho half ihm, und gemeinsam warfen sie die Mühle um.','Sancho le ayudó y juntos tiraron el molino.','سانچو کمکش کرد و با هم آسیاب را انداختند.');
P('89.2.4','Der Torwart von Bergdorf ist der beste der ganzen Liga.','El portero de Bergdorf es el mejor de toda la liga.','دروازه‌بان برگ‌دورف بهترین دروازه‌بان کل لیگ است.');
P('90.3.4','Sie hatten sich verflogen und waren auf dem falschen Berg.','Se habían equivocado de camino y estaban en otro monte.','راه را گم کرده بودند و روی کوه اشتباهی بودند.');
P('3.1.4','dem Torwart Tim','al portero Tim','دروازه‌بان، تیم');
P('8.1.4','im Bett von einem der Kinder','en la cama de uno de los niños','در تخت یکی از بچه‌ها');
P('12.1.4','ein Radio und ihr Strickzeug','una radio y su labor de punto','یک رادیو و کاموا و میل بافتنی‌اش');
P('13.0.4','Sie zieht ihn kräftig am Schwanz.','Le tira fuerte de la cola.','دمش را محکم می‌کشد.');
P('14.1.4','Mama erwischt ihn und schimpft laut mit ihm.','Mamá le pilla y le regaña fuerte.','مامان او را می‌گیرد و بلند دعوایش می‌کند.');
P('14.3.4','Jonas hat den Kühlschrank aus Versehen ausgeschaltet.','Jonas ha apagado la nevera sin querer.','یوناس یخچال را اشتباهی خاموش کرده.');
P('15.1.5','ein Teller mit Reis','un plato de arroz','یک بشقاب برنج');
P('16.0.4','mitten auf dem Fußballplatz im Dorf','en medio del campo de fútbol del pueblo','وسط زمین فوتبال روستا');
P('16.1.4','Sie hat ihre Brille vergessen.','Se ha olvidado las gafas.','عینکش را فراموش کرده.');
P('17.1.5','Der Rabe fliegt sofort mit dem Käse weg.','El cuervo se va volando enseguida con el queso.','کلاغ فوراً با پنیر پرواز می‌کند.');
P('17.2.4','Er hat Angst vor dem Fuchs.','Tiene miedo del zorro.','از روباه می‌ترسد.');
P('20.0.4','Ein starker Wind pustet sie weg.','Un viento fuerte se la lleva.','یک باد شدید او را با خودش می‌برد.');
P('20.2.4','eine goldene Münze','una moneda de oro','یک سکهٔ طلا');
P('25.1.4','nur der Kaiser und die Betrüger','solo el emperador y los estafadores','فقط امپراتور و آن دو کلاهبردار');
P('26.1.5','Es mag den Bahnhof nicht.','No le gusta la estación.','ایستگاه را دوست ندارد.');
P('28.2.5','Er wird müde und schläft ein.','Se cansa y se duerme.','خسته می‌شود و خوابش می‌برد.');
P('28.3.4','Er malt eine große Maus dazu.','Pinta un ratón grande al lado.','یک موش بزرگ کنارش می‌کشد.');
P('29.1.5','Sie verkaufen den Esel auf dem Markt.','Venden el burro en el mercado.','الاغ را در بازار می‌فروشند.');
P('29.2.4','Der Vater läuft zu langsam.','El padre anda muy despacio.','پدر خیلی آهسته راه می‌رود.');
P('30.0.4','an einem Montag kurz vor Mitternacht','un lunes poco antes de medianoche','یک دوشنبه کمی قبل از نیمه‌شب');
P('33.1.5','Sie hat Schnupfen.','Tiene catarro.','سرما خورده.');
P('34.2.5','Sie wurden in der Milch ganz weich.','Se pusieron blandos en la leche.','در شیر کاملاً نرم شدند.');
P('35.0.4','Sie wollen selbst auch Baron werden.','Ellos también quieren ser barones.','خودشان هم می‌خواهند بارون شوند.');
P('35.2.4','Er ritt auf seinem Pferd hinterher.','Fue detrás a caballo.','سوار اسبش دنبالش رفت.');
P('36.0.5','alle Kinder aus der Klasse 3a','todos los niños de la clase 3a','همهٔ بچه‌های کلاس سوم الف');
P('36.2.4','Die Jury hat keine Lust zu essen.','El jurado no tiene ganas de comer.','داورها حوصلهٔ غذا خوردن ندارند.');
P('37.0.4','Die Bauern haben ihn darum gebeten.','Se lo han pedido los campesinos.','کشاورزها از او خواسته‌اند.');
P('37.1.5','Sie schimpfen mit den Schafen.','Regañan a las ovejas.','سر گوسفندها داد می‌زنند.');
P('37.3.4','Sie sind gerade alle auf dem Markt in der Stadt.','Están todos en el mercado de la ciudad.','همه در بازار شهر هستند.');
P('39.0.4','Sie waren sehr faul und schliefen lange.','Eran muy vagos y dormían mucho.','خیلی تنبل بودند و زیاد می‌خوابیدند.');
P('40.3.4','Kemal, um Lea zu erschrecken','Kemal, para asustar a Lea','کمال، برای اینکه لئا را بترساند');
P('43.1.4','Er weinte vor Angst.','Lloraba de miedo.','از ترس گریه می‌کرد.');
P('45.0.4','an seinem Geruch','por su olor','از بویش');
P('47.1.4','Der Bus fährt rückwärts in die Garage.','El autobús entra marcha atrás en el garaje.','اتوبوس عقب‌عقب به پارکینگ می‌رود.');
P('47.3.5','Er erzählt ihr einen Witz.','Le cuenta un chiste.','برایش یک جوک تعریف می‌کند.');
P('48.0.4','mit seinem Esel und einem Korb Datteln','con su burro y una cesta de dátiles','با الاغش و یک سبد خرما');
P('48.1.4','Der Gastgeber umarmte ihn.','El anfitrión le abrazó.','میزبان او را بغل کرد.');
P('50.0.5','Beide wurden gleich lieb behandelt und teilten die Arbeit.','A las dos las trataban igual y compartían el trabajo.','با هر دو یکسان رفتار می‌شد و کار را تقسیم می‌کردند.');
P('53.1.4','so groß wie die Tafel','tan grande como la pizarra','به اندازهٔ تخته');
P('55.0.5','Es ist Sonntag.','Es domingo.','یکشنبه است.');
P('55.2.4','der Hausmeister der Schule','el conserje del colegio','سرایدار مدرسه');
P('55.3.5','Sie werfen viel härter.','Tiran mucho más fuerte.','خیلی محکم‌تر پرتاب می‌کنند.');
P('57.0.5','Es ist das schnellste Fahrrad der Schule.','Es la bici más rápida del colegio.','سریع‌ترین دوچرخهٔ مدرسه است.');
P('58.1.5','einen Kuss von der Prinzessin','un beso de la princesa','یک بوسه از شاهزاده‌خانم');
P('60.1.5','ein Schwert und ein Pferd','una espada y un caballo','یک شمشیر و یک اسب');
P('61.0.5','Er musste Nüsse von den Bäumen schütteln.','Tenía que sacudir nueces de los árboles.','باید گردوها را از درخت‌ها تکان می‌داد.');
P('61.1.4','Die Eule saß jeden Abend auf dem Baum.','El búho se sentaba cada tarde en el árbol.','جغد هر عصر روی درخت می‌نشست.');
P('62.3.4','Sie kochte für die Räuber.','Cocinaba para los ladrones.','برای دزدها آشپزی می‌کرد.');
P('63.2.5','Sie haben Durst.','Tienen sed.','تشنه‌اند.');
P('63.3.5','ein Hund, der durch die Burg lief','un perro que corría por el castillo','سگی که در قلعه می‌دوید');
P('64.3.4','Er baute den Liliputanern ein neues Schloss.','Les construyó a los liliputienses un castillo nuevo.','برای لی‌لی‌پوتی‌ها یک قصر نو ساخت.');
P('65.3.4','Papa hat ihn gerufen.','Papá le ha llamado.','بابا صدایش کرده.');
P('66.2.5','ein Pferd und eine Rüstung','un caballo y una armadura','یک اسب و یک زره');
P('67.1.4','Sie merkten es gar nicht.','Ni se dieron cuenta.','اصلاً متوجه نشدند.');
P('68.2.5','Er gab es Geppetto zurück.','Se lo devolvió a Geppetto.','آن را به ژپتو پس داد.');
P('69.1.5','Ihr seid alle sehr klug.','Sois todos muy listos.','همهٔ شما خیلی باهوشید.');
P('69.3.5','Er schickte einen Freund, der die Rede hielt.','Mandó a un amigo a dar el discurso.','یک دوستش را فرستاد تا سخنرانی کند.');
P('70.0.4','Er gehört ihrer Familie.','Es de su familia.','مال خانوادهٔ اوست.');
P('71.0.4','Sie gingen jeden Tag angeln.','Iban a pescar cada día.','هر روز به ماهیگیری می‌رفتند.');
P('71.1.4','Sie bauten eine neue Brücke.','Construyeron un puente nuevo.','یک پل نو ساختند.');
P('72.1.5','Sie sind besonders schnell.','Son especialmente rápidos.','خیلی سریع‌اند.');
P('77.0.5','Sie hat eine goldene Maske auf.','Lleva una máscara de oro.','یک ماسک طلایی به صورت دارد.');
P('77.1.4','Sie sind wütend auf Herrn Pharao.','Están enfadados con el señor Pharao.','از دست آقای فرعون عصبانی‌اند.');
P('77.2.4','Herr Pharao, der ein Taschentuch braucht','el señor Pharao, que necesita un pañuelo','آقای فرعون که دستمال لازم دارد');
P('77.3.5','Sie ruft laut die Lehrerin.','Llama a la profe a gritos.','بلند معلم را صدا می‌کند.');
P('79.0.4','Man muss dreimal in die Hände klatschen.','Hay que dar tres palmadas.','باید سه بار دست زد.');
P('79.1.5','Er ist krank und muss im Bett bleiben.','Está enfermo y tiene que quedarse en la cama.','بیمار است و باید در رختخواب بماند.');
P('80.2.5','Er versteckte sich hinter einem Baum.','Se escondió detrás de un árbol.','پشت یک درخت قایم شد.');
P('83.0.4','einen Korb voller Kürbisse','una cesta llena de calabazas','یک سبد پر از کدو');
P('84.3.5','nur der Prinz','solo el príncipe','فقط شاهزاده');
P('85.2.4','Der Mond war ihm zu hell.','La luna le molestaba por lo brillante.','نور ماه برایش زیادی بود.');
P('86.1.4','Der Stock konnte sprechen.','El bastón podía hablar.','عصا می‌توانست حرف بزند.');
P('90.0.5','der Wiedehopf','la abubilla','هدهد');
