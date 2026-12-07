// =============================================================================
// Aufgabe 3: Behörden-Cloud und Speicherlast-Analyse
// =============================================================================
//
// Datenanalyse:
// Eine Ampelfarbe ist eine Aufzählung: "gruen", "gelb" oder "rot".
// (Im Aufgabentext steht "grün"; im Programm heißt die Kategorie "gruen".)
//
// Eine Speicherbelegung ist eine der folgenden (gemischte Daten):
// - aufgeteilt in Datenbank-Speicher und Dokumenten-Archiv, bezogen auf
//   die Gesamtkapazität
// - angegeben in Gigabyte pro 100 GB Gesamtkapazität
// - angegeben über das Ampelsystem
//
// Datenbank und Archiv bestehen aus:
// - typ: immer "datenbank-und-archiv"
// - datenbankGb: number (belegte Gigabyte in der Datenbank)
// - archivGb: number (belegte Gigabyte im Dokumenten-Archiv)
// Beide Angaben sind absolute Mengen. Die Auslastung entsteht erst
// zusammen mit der Gesamtkapazität des Fachverfahrens.
//
// Gigabyte pro 100 GB bestehen aus:
// - typ: immer "pro-100-gb"
// - gbPro100Gb: number
//
// Eine Ampel-Angabe besteht aus:
// - typ: immer "ampel"
// - farbe: Ampelfarbe
//
// Ein Fachverfahren ist ein zusammengesetzter Datentyp mit:
// - name: string
// - gesamtkapazitaetGb: number (Gesamtkapazität in Gigabyte, größer als 0)
// - speicherbelegung: Speicherbelegung
//
// Bedeutung der Ampel, jeweils Speicherbelegung pro 100 GB:
// - gruen: weniger als 5 GB
// - gelb:  von 5 GB bis einschließlich 22,5 GB
// - rot:   mehr als 22,5 GB
// Genau 5 GB und genau 22,5 GB sind gelb, weil "weniger als 5" und
// "mehr als 22,5" die Ränder der anderen beiden Farben sind.

export type AmpelFarbe = "gruen" | "gelb" | "rot";

export type SpeicherDatenbankUndArchiv = {
  typ: "datenbank-und-archiv";
  datenbankGb: number;
  archivGb: number;
};

export type SpeicherPro100Gb = {
  typ: "pro-100-gb";
  gbPro100Gb: number;
};

export type SpeicherAmpel = {
  typ: "ampel";
  farbe: AmpelFarbe;
};

export type Speicherbelegung =
  | SpeicherDatenbankUndArchiv
  | SpeicherPro100Gb
  | SpeicherAmpel;

export type Fachverfahren = {
  name: string;
  gesamtkapazitaetGb: number;
  speicherbelegung: Speicherbelegung;
};

// Beispiele aus der Aufgabenstellung.
export const eAkteBund: Fachverfahren = {
  name: "E-Akte Bund",
  gesamtkapazitaetGb: 500,
  speicherbelegung: {
    typ: "datenbank-und-archiv",
    datenbankGb: 25,
    archivGb: 25,
  },
};

export const xBauPortal: Fachverfahren = {
  name: "XBau-Portal",
  gesamtkapazitaetGb: 100,
  speicherbelegung: {
    typ: "datenbank-und-archiv",
    datenbankGb: 15.29,
    archivGb: 24.9,
  },
};

export const elsterSchnittstelle: Fachverfahren = {
  name: "Elster-Schnittstelle",
  gesamtkapazitaetGb: 1000,
  speicherbelegung: {
    typ: "pro-100-gb",
    gbPro100Gb: 2.8,
  },
};

export const terminBuchung: Fachverfahren = {
  name: "Termin-Buchung",
  gesamtkapazitaetGb: 470,
  speicherbelegung: {
    typ: "ampel",
    farbe: "gruen",
  },
};

// Kurzbeschreibung:
// Berechnet die Gesamtspeicherbelegung pro 100 GB, wenn die Belegung
// als Datenbankmenge und Archivmenge zur Gesamtkapazität angegeben ist.
//
// Datenanalyse:
// belegung ist SpeicherDatenbankUndArchiv (zusammengesetzte Daten).
// gesamtkapazitaetGb ist eine Zahl > 0.
// Formel:
//   (datenbankGb + archivGb) / gesamtkapazitaetGb * 100
// Beispiel E-Akte Bund: (25 + 25) / 500 * 100 = 10
// Beispiel XBau-Portal: (15,29 + 24,9) / 100 * 100 = 40,19
//
// Signatur:
// gesamtspeicherbelegungPro100Gb:
//   (belegung: SpeicherDatenbankUndArchiv, gesamtkapazitaetGb: number) => number
export function gesamtspeicherbelegungPro100Gb(
  belegung: SpeicherDatenbankUndArchiv,
  gesamtkapazitaetGb: number
): number {
  // Schablone zusammengesetzte Daten:
  // belegung.typ, belegung.datenbankGb, belegung.archivGb
  // Schablone atomare Zahl: gesamtkapazitaetGb
  return ((belegung.datenbankGb + belegung.archivGb) / gesamtkapazitaetGb) * 100;
}

// Kurzbeschreibung:
// Ordnet eine Speicherbelegung in GB pro 100 GB einer Ampelfarbe zu.
//
// Datenanalyse:
// gbPro100 ist eine Zahl (atomar). Intervalle:
// - gbPro100 < 5      -> "gruen"
// - 5 <= gbPro100 <= 22.5 -> "gelb"
// - gbPro100 > 22.5   -> "rot"
//
// Signatur:
// ampelAusGbPro100: (gbPro100: number) => AmpelFarbe
export function ampelAusGbPro100(gbPro100: number): AmpelFarbe {
  // Schablone Fallunterscheidung auf einer Zahl (Intervalle):
  if (gbPro100 < 5) {
    return "gruen";
  } else if (gbPro100 <= 22.5) {
    return "gelb";
  } else {
    return "rot";
  }
}

// Kurzbeschreibung:
// Bestimmt die Ampelkategorie (rot, gelb oder gruen) eines Fachverfahrens.
//
// Datenanalyse:
// fachverfahren ist ein Fachverfahren (zusammengesetzte Daten).
// Die Kategorie hängt von der Speicherbelegung ab (gemischte Daten):
// - Datenbank und Archiv:
//     zuerst Gesamtspeicherbelegung pro 100 GB, dann Ampelintervall
// - GB pro 100 GB:
//     direkt das Ampelintervall
// - Ampel:
//     die angegebene Farbe
// Der Name geht nicht in die Kategorie ein.
//
// Signatur:
// ampelKategorie: (fachverfahren: Fachverfahren) => AmpelFarbe
export function ampelKategorie(fachverfahren: Fachverfahren): AmpelFarbe {
  // Schablone zusammengesetzte Daten:
  // fachverfahren.name, fachverfahren.gesamtkapazitaetGb, fachverfahren.speicherbelegung
  const belegung = fachverfahren.speicherbelegung;

  // Schablone gemischte Daten (Fallunterscheidung nach belegung.typ):
  if (belegung.typ === "datenbank-und-archiv") {
    const pro100Gb = gesamtspeicherbelegungPro100Gb(
      belegung,
      fachverfahren.gesamtkapazitaetGb
    );
    return ampelAusGbPro100(pro100Gb);
  } else if (belegung.typ === "pro-100-gb") {
    // Schablone zusammengesetzte Daten: belegung.gbPro100Gb
    return ampelAusGbPro100(belegung.gbPro100Gb);
  } else {
    // Schablone zusammengesetzte Daten: belegung.farbe
    // Schablone Aufzählung: die Farbe ist bereits die Kategorie.
    return belegung.farbe;
  }
}
