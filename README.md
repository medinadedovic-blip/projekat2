 






Web – programiranje 
PROJEKAT 2




Student : Medina Đedović





Tuzla, januar 2026.godina
1. UVOD I CILJ PROJEKTA

Projekat Personal Life Dashboard predstavlja savremeno rješenje dizajnirano za upravljanje svakodnevnim životnim navikama i produktivnošću. Osnovna ideja projekta je pružiti korisniku centralizovano mjesto na kojem može pratiti svoje fiziološke potrebe (san, hidratacija), nutritivne planove, te dnevne obaveze i navike.
Ovaj rad predstavlja nastavak i nadogradnju prethodnog projekta, uvodeći kompleksne koncepte kroz Angular framework. Aplikacija je osmišljena tako da bude intuitivna i prilagodljiva korisniku, nudeći mu jasnu povratnu informaciju o njegovom napretku kroz vizuelne statistike.
2. SISTEM PRIJAVE I INTEGRACIJA (Login & Registracija)

Prvi korak u interakciji sa aplikacijom je sistem autentifikacije. Forme za registraciju i prijavu su  kreirane koristeći standardne HTML i CSS, dok je logika upravljanja podacima implementirana putem JavaScripta.
Poseban akcenat u ovom dijelu stavljen je na korisničko iskustvo. Nakon što korisnik unese ispravne podatke, sistem koristi localStorage za perzistenciju korisničke sesije. Da bi proces prijave bio prirodniji, implementirana je funkcija odgođenog preusmjeravanja:
JavaScript
setTimeout(() => {
    window.open('http://localhost:4200/dashboard', '_blank');
}, 1000);
Korištenje setTimeout funkcije omogućava korisniku da pročita povratnu poruku o uspješnoj prijavi, čime se izbjegava nagli prelaz koji može biti zbunjujući. Ovaj segment povezuje statični dio projekta sa dinamičkim Angular okruženjem.
 

3. ARHITEKTURA DASHBOARD-A I MODULARNOST

Nakon prijave, korisnik pristupa centralnom Dashboard-u. Arhitektura ovog dijela aplikacije oslanja se na modularni pristup i korištenje Standalone komponenti, što je trenutni standard u modernom Angular razvoju.
Glavna funkcionalnost dashboard-a zasnovana je na dinamičkoj listi objekata pod nazivom allTrackers. Umjesto statičkog pisanja koda za svaku karticu, aplikacija koristi *ngFor direktivu koja prolazi kroz niz podataka i automatski generiše interfejs. Ovaj pristup omogućava:
•	Skalabilnost: Dodavanje novih modula zahtijeva samo dopunu niza u TypeScript fajlu.
•	Čist kod: Smanjuje se dupliciranje HTML elemenata.
•	Dinamičku interakciju: Svaka kartica ima svoj active status kojim upravlja funkcija toggleTracker.
 

4. DETALJAN OPIS TRACKER MODULA
Dashboard se sastoji od šest ključnih modula (trackera), od kojih svaki rješava specifičnu potrebu korisnika:
1.	Habit Tracker: Fokusira se na mikro-navike (vježbanje, čitanje, meditacija). Implementiran je sistem provjere (checkbox) koji korisniku pruža osjećaj postignuća.

 
2.	Sleep Tracker: Omogućava unos broja sati spavanja. Podaci se akumuliraju u historiju koja služi kao osnova za kasniju statističku analizu.
 
3.	Water Intake: Interaktivni alat za praćenje hidratacije. Sadrži progress bar koji se dinamički izračunava u odnosu na dnevni cilj od 8 čaša.
 
4.	Meal Planner: Digitalni dnevnik ishrane podijeljen na doručak, ručak i večeru, omogućavajući korisniku planiranje nutritivnog unosa.
 
5.	Task Planner: Napredni "To-Do" sistem sa funkcijama dodavanja i brisanja zadataka. Koristi interfejs za definisanje strukture zadatka (text, completed).
 
6.	Student Fun Zone: Poseban modul namijenjen odmoru i kreativnosti, koji nudi eksterne alate poput digitalne bijele table (Whiteboard) i edukativnih kvizova.
 
5. STATISTIKA I GENERISANJE IZVJEŠTAJA

Jedna od najkompleksnijih funkcionalnosti projekta je stranica Statistika. Ona prikuplja sirove podatke pohranjene u localStorage i transformiše ih u vizuelne informacije.
Za prikaz trendova spavanja korištena je biblioteka Chart.js. Integracija je izvršena kroz AfterViewInit životni ciklus komponente kako bi se osiguralo da je platno (canvas) spremno za crtanje. Grafikoni su stilizovani u skladu sa plavim vizuelnim identitetom aplikacije.
 
Korisnicima je omogućeno preuzimanje izvještaja u PDF formatu. Ovo je postignuto kombinacijom dvije biblioteke:
•	html2canvas: Snima trenutni prikaz statističkog dijela ekrana i pretvara ga u sliku.
•	jsPDF: Kreira dokument A4 formata i u njega umeće generisanu sliku.
Ova funkcija demonstrira sposobnost aplikacije da komunicira sa fajl sistemom klijenta i generiše korisne dokumente.

6. PERSONALIZACIJA I KORISNIČKI PROFIL

Stranica Profil omogućava korisniku da personalizuje svoje iskustvo. Putem ngModel direktive (dvostrano vezivanje podataka), korisnik može ažurirati svoje ime, prezime i status studenta. Ovi podaci se automatski reflektuju u pozdravnoj poruci u headeru aplikacije. Također, profil sadrži listu "Zadnjih aktivnosti" koja dinamički provjerava koji su trackeri korišteni, dajući korisniku uvid u njegovu angažovanost.
 
 
7. DIZAJN I DARK MODE IMPLEMENTACIJA
Vizuelni identitet aplikacije zasnovan je na modernim plavim tonovima koji asociraju na profesionalnost i fokus. Da bi se osigurao komfor korisnika u različitim uslovima osvjetljenja, implementiran je Dark Mode.
Sistem koristi CSS varijable (custom properties) definisane u :root selektoru. Promjena teme se vrši putem TypeScript funkcije koja postavlja data-theme atribut na nivou cijelog dokumenta. Ovo je napredna tehnika koja omogućava trenutnu promjenu kompletnog dizajna bez ponovnog učitavanja stranice ili gubitka stanja aplikacije.
 
