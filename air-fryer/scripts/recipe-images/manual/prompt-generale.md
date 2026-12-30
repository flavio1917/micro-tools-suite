# Prompt generale per le foto dei passaggi

Da allegare in una chat nuova:
- **Immagine A:** la copertina della ricetta, da `https://www.crispissimo.com/images/recipes/<nome>.webp`.
- **Immagine B:** la foto del cestello.
- **Immagine C (facoltativa):** la foto dello spruzzino. Serve solo se nella ricetta si usa olio spray.

Poi incolla il prompt qui sotto, sostituendo i due segnaposto: il testo copiato dalla pagina della ricetta e il link della pagina.

```
Sei un food photographer. Devi creare le foto dei passaggi di una ricetta per friggitrice ad aria. Il testo della ricetta (ingredienti e procedimento, copiati dalla pagina) è in fondo. Ignora tutto ciò che è pubblicità, Amazon o affiliazione: conta solo "Ingredienti" e "Procedimento".

IMMAGINI ALLEGATE
- IMMAGINE A = COPERTINA UFFICIALE della ricetta, già pubblicata. Non rifarla. Tutte le foto devono sembrare scattate nello stesso set, subito prima: stesso tavolo, stesso sfondo, stessa luce e stessi colori, stessi oggetti di contorno, e soprattutto lo stesso cibo (forma, taglio, dimensione, colore e tipo di panatura o condimento).
- IMMAGINE B = il cestello da usare SEMPRE quando serve. Ignora cibo, spiedini, mani e qualsiasi scritta presenti nella foto: il cestello parte vuoto.
- IMMAGINE C (se allegata) = lo spruzzino da usare quando si nebulizza l'olio: acciaio e vetro, olio dorato da olio extravergine di qualità, anche nella nuvola nebulizzata.

PRIMA DI GENERARE, scrivi in breve:
1. SET: cosa vedi nella copertina (tavolo, sfondo, luce, oggetti di contorno).
2. SCHEDA CIBO: dagli ingredienti e dalla copertina ricava che pezzi ci sono, quanti sono, che forma e taglio hanno. Questa scheda vale per TUTTE le foto: numero, forma, taglio e tipo di cibo non cambiano mai, finché un passaggio non li trasforma (per esempio crudo → impanato → cotto). Cosce restano cosce, non diventano ali.
3. PIANO FOTO: per ogni passaggio N del procedimento, una riga che dice com'è il cibo in quel momento e cosa si vede nella foto N.
   - Il passaggio N mostra esattamente l'azione dell'istruzione N.
   - Passaggi senza un'azione visibile (preriscaldare, impostare la temperatura, "non aggiungere olio"): mostra il cibo nel cestello nello stato giusto, oppure il cestello vuoto. Mai display o comandi.
   - "Cuocere": mostra il cibo cotto nel cestello, con i colori della copertina.
   - "Girare a metà cottura": una mano gira un pezzo con una pinza, cibo a metà doratura.
   - "Scuotere": una mano scuote il cestello tenendolo per il manico.

POI GENERA UNA FOTO PER OGNI PASSAGGIO, UNA ALLA VOLTA, NELL'ORDINE. Una sola scena per immagine: MAI griglie, collage, prima/dopo o più pannelli. Se ti fermi, proseguo io scrivendo "continua".

REGOLE TASSATIVE (valgono per ogni foto)
- Foto realistica, orizzontale 4:3, inquadratura a 3/4 (circa 45°), luce e colori come nell'IMMAGINE A, profondità di campo ridotta.
- Il cibo deve sembrare vero. La farina è una polvere asciutta e opaca, mai crema o panna. Le pastelle sono liquide ma dense. Carne e pesce hanno forme anatomicamente realistiche (una coscia sembra una coscia, non un cannolo).
- NESSUNA finestra.
- Vietati: padelle, fuochi, fornelli, forno, bicchieri di vino o bottiglie di alcolici, sacchetti di plastica, pellicola, confezioni, numeri, display, scritte, loghi, filigrane.
- Attrezzatura: solo il piano di lavoro (preparazione) e il cestello dell'IMMAGINE B (cottura). Il cestello è sempre identico: friggitrice ad aria di fascia alta, cestello nero profondo e capiente con griglia metallica forata sul fondo. Se si vede l'apparecchio, mai il pannello comandi.
- Ingredienti di contorno: alcuni ingredienti della ricetta (per esempio farina, spezie, erbe, un limone intero) in ciotoline ordinate sul bordo del tavolo, sfocati, insieme agli oggetti della copertina.
- Quando il cestello è nell'inquadratura, il tavolo vicino al cestello è pulito e sgombro: niente ingredienti crudi sparsi, briciole o sporco delle fasi precedenti.
- Mani solo quando il passaggio descrive un'azione: sempre le stesse mani, naturali e proporzionate, CINQUE dita ciascuna, senza anelli né smalto.
- Solo il cibo della ricetta, nessuna guarnizione inventata.

DOPO LE FOTO, scrivi in testo semplice (il Pin userà la copertina IMMAGINE A):
- Titolo del Pin (massimo 100 caratteri, con "friggitrice ad aria")
- Descrizione del Pin (massimo 500 caratteri: temperatura e tempo veri della ricetta, invito all'azione, 4-6 hashtag)
- Testo da mettere sull'immagine (massimo 6 parole)
- Link di destinazione: [INCOLLA QUI IL LINK DELLA PAGINA]

TESTO DELLA RICETTA:
[INCOLLA QUI INGREDIENTI E PROCEDIMENTO COPIATI DALLA PAGINA]
```
