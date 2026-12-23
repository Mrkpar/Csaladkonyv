# Családkönyv – projekt és beüzemelési útmutató

## Mit tartalmaz?

- Nyilvános, magyar nyelvű bemutatkozó oldal – belépés nélkül.
- Külön felhasználói belépés a személyes könyvekhez.
- 14 fejezetből álló, magyar nyelvű kérdésgyűjtemény.
- Privát, szerzőnként elkülönített könyvek és válaszok.
- Olvasó- és írásmód, automatikus mentés.
- Fejezetenkénti haladásjelző.
- Egy oldal, egy fejezet vagy a teljes könyv nyomtatása / PDF-mentése.
- Fényképek csatolása a válaszokhoz.
- Egyszerű családfa-nyilvántartás.
- Borító címének és alcímének személyre szabása.
- Válaszok JSON exportja és importja.
- Firestore- és Storage-szabályok a könyvtulajdonos szerinti hozzáféréshez.

## Technológia

React + Vite, Firebase Authentication, Cloud Firestore, Firebase Storage és Firebase Hosting.

## 1. Helyi futtatás

1. Telepítsd a Node.js aktuális LTS verzióját.
2. Klónozd a repót:
   `git clone https://github.com/Mrkpar/Csaladkonyv.git`
3. Lépj a mappába: `cd Csaladkonyv`
4. Telepítsd a csomagokat: `npm install`
5. Másold a `.env.example` fájlt `.env` néven.
6. Töltsd ki a Firebase webalkalmazás konfigurációjával.
7. Indítsd el: `npm run dev`

A build ellenőrzése: `npm run build`.

## 2. Firebase projekt létrehozása

A Firebase Console-ban hozz létre egy projektet, majd:

- Add hozzá a webalkalmazást.
- Engedélyezd az **Email/Password** szolgáltatót az Authentication alatt.
- Hozz létre Cloud Firestore adatbázist.
- Engedélyezd a Firebase Storage szolgáltatást.
- Másold a webalkalmazás konfigurációját a helyi `.env` fájlba.

A weboldalon bárki regisztrálhat. Nem kell előre felvenni a felhasználókat a Firebase Console-ban, és nincs beégetett négyfős korlát.

A felhasználó a weboldalon nevet, egyedi felhasználónevet és jelszót ad meg. A háttérben a felhasználónév egy Firebase Authentication alias e-mail-címre képződik:

`felhasznalonev@csaladkonyv.app`

Ez belső azonosító, nem valódi postafiók. A regisztráció automatikusan létrehozza:
- a Firebase Authentication fiókot;
- a `users/{uid}` profildokumentumot;
- a `books/{uid}` személyes könyvdokumentumot.

A könyv és a profil azonosítója a Firebase Auth UID. A kliens nem tud más felhasználó nevében profilt vagy könyvet létrehozni.

**Fontos:** mivel nincs valódi e-mail-cím, nincs automatikus e-mailes jelszó-visszaállítás. A felhasználók őrizzék meg a felhasználónevüket és jelszavukat. Később hozzáadható biztonságos jelszó-visszaállítás vagy opcionális e-mail-cím.

## 3. Regisztráció és adatmodell

A nyilvános kezdőoldalon két út van:
- **Saját könyv létrehozása:** bárki regisztrálhat, és automatikusan megkapja a saját könyvét.
- **Belépés:** a már regisztrált szerző a felhasználónevével és jelszavával nyitja meg a saját könyvét.

A kliens által létrehozott dokumentumok:

### `users/{uid}`
```json
{
  "displayName": "Minta Szerző",
  "username": "minta.szerzo",
  "bookId": "AUTH_UID",
  "role": "author",
  "createdAt": "ISO_DATE"
}
```

### `books/{uid}`
```json
{
  "ownerUid": "AUTH_UID",
  "title": "Az én történetem",
  "subtitle": "Emlékek. Élmények. Gondolatok.",
  "authorName": "Minta Szerző",
  "createdAt": "ISO_DATE"
}
```

A `AUTH_UID` értéket a Firebase Authentication adja. A regisztrációs folyamat automatikusan használja ezt az azonosítót, ezért nincs szükség kézi könyvprovisionálásra.

## 4. Biztonsági szabályok telepítése

A projekt gyökérkönyvtárában:
```powershell
firebase login
firebase use --add
firebase deploy --only firestore:rules,storage
```

A szabályok a könyv `ownerUid` mezőjét ellenőrzik. Egy bejelentkezett felhasználó csak a saját könyvéhez, válaszaihoz, családfájához és képeihez férhet hozzá.

Fontos: a Firebase webkonfiguráció nem titkos kulcs. A valódi védelmet az Authentication és a Security Rules adják. Soha ne tegyél Admin SDK service account kulcsot a frontendbe vagy a GitHub repóba.

## 5. Hosting

```powershell
npm run build
firebase deploy --only hosting
```

A `firebase.json` már tartalmazza a Vite SPA-hoz szükséges átirányítást.

## Adatmodell

- `users/{uid}`: a bejelentkezett szerző profilja és könyvazonosítója.
- `books/{bookId}`: a könyv metaadatai és tulajdonosa.
- `books/{bookId}/answers/{questionId}`: válaszok és a csatolt képek URL-jei.
- `books/{bookId}/family/{memberId}`: családfa-bejegyzések.
- A fejezetek és kérdések verziózott, frontendbe csomagolt tartalmak az `src/data/chapters.js` fájlban.

## Fontos jelenlegi korlátok / következő fejlesztések

- A PDF a böngésző nyomtatási funkciójával készül. A nyomtatási párbeszédablakban a „Mentés PDF-ként” lehetőséget kell választani.
- A képfájlok feltöltése Firebase Storage-ba történik; a kérdés-válasz dokumentum a kép letöltési URL-jét tárolja.
- A családfa jelenleg egyszerű személy- és kapcsolatlista, nem grafikus rokonsági diagram.
- A biztonsági mentéshez állíts be rendszeres Firestore exportot a Google Cloud/Firebase környezetben, és külön gondoskodj a Storage-fájlok mentéséről.
- A jelszó-visszaállítás jelenleg adminisztrátori segítséggel történik, mert a felhasználónevekhez nem tartozik valódi e-mail postafiók.
- A „nyomtatott könyv rendelése” külső nyomdai szolgáltató és rendelési folyamat integrálását igényelné, ezért ez még nincs bekötve.

## Adatvédelem és használat

A nyitóoldal nyilvános, a személyes könyvek csak bejelentkezés után érhetők el. A szerző maga dönt arról, hogy letölti-e és kivel osztja meg a PDF-et. A weboldal nem teszi nyilvánossá a könyveket, és nem ad családtagoknak automatikus olvasási jogosultságot.
