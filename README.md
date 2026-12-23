# Családkönyv – Az én történetem

Egy privát, magyar nyelvű digitális emlékkönyv, amelyben a szülők a saját tempójukban írhatják le életük történeteit, emlékeit és gondolatait.

## Főbb funkciók

- Nyilvános, magyar nyelvű bemutatkozó oldal; belépés csak a személyes könyv megnyitásakor.
- Külön, jelszóval védett könyv minden szerzőnek.
- 14 fejezetes magyar kérdésgyűjtemény.
- Olvasó- és írásmód, automatikus mentés.
- Fejezetenkénti haladásjelző.
- PDF-mentés egy oldalról, fejezetről vagy a teljes könyvről.
- Fényképek csatolása, egyszerű családfa, borító testreszabása.
- Válaszok JSON exportja és importja.
- Firebase Security Rules a könyvtulajdonos szerinti hozzáféréshez.

## Technológia

React, Vite, Firebase Authentication, Cloud Firestore, Firebase Storage és Firebase Hosting.

## Indítás

```powershell
npm install
Copy-Item .env.example .env
# Töltsd ki a .env fájlt a Firebase webalkalmazás konfigurációjával.
npm run dev
```

Build: `npm run build`.

**Részletes Firebase-beállítás, felhasználó- és könyvprovisionálás, szabályok és telepítés:** [docs/PROJECT.md](docs/PROJECT.md)

A személyes könyvek nem nyilvánosak. A szülők a weboldalon felhasználónevet látnak; a háttérben a Firebase Authentication a `felhasznalonev@csaladkonyv.app` alias címet használja.
