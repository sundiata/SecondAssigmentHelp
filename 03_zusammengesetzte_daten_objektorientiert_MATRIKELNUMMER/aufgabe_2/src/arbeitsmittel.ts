// =============================================================================
// Aufgabe 2: Bestellung digitaler Arbeitsmittel in einer Beratungsagentur
// =============================================================================
//
// Datenanalyse, Teil 1: optionale Bestickung als gemischte Daten.
// Eine Bestickung ist eine der folgenden:
// - keine Bestickung
// - eine Bestickung mit dem Namen der beratenden Person
//
// Keine Bestickung besteht aus:
// - typ: immer "keine"
//
// Eine Bestickung mit Namen besteht aus:
// - typ: immer "mit-namen"
// - name: string (Name der beratenden Person)
//
// So wird die Option nicht als fehlendes Feld modelliert, sondern als
// Union-Typ mit zwei Varianten, analog zur Vorlesung.

export type KeineBestickung = {
  typ: "keine";
};

export type BestickungMitNamen = {
  typ: "mit-namen";
  name: string;
};

export type Bestickung = KeineBestickung | BestickungMitNamen;

// Kurzbeschreibung:
// Entscheidet, ob eine optionale Bestickung mit dem Namen der
// beratenden Person vorhanden ist.
//
// Datenanalyse:
// bestickung ist eine Bestickung (gemischte Daten):
// - typ "mit-namen" -> true
// - typ "keine"     -> false
// Der Name selbst wird nicht weiter ausgewertet: sobald die Variante
// "mit-namen" vorliegt, ist eine Bestickung vorhanden.
//
// Signatur:
// hatBestickung: (bestickung: Bestickung) => boolean
export function hatBestickung(bestickung: Bestickung): boolean {
  // Schablone gemischte Daten (Fallunterscheidung nach bestickung.typ):
  if (bestickung.typ === "mit-namen") {
    // Schablone zusammengesetzte Daten: bestickung.name
    return true;
  } else {
    return false;
  }
}

// Datenanalyse, Teil 2: digitale Arbeitsmittel.
// Eine Größe ist eine Aufzählung: "S", "M" oder "L".
// Eine Farbe ist eine Aufzählung: "gruen", "blau", "lila", "rosa" oder "weiss".
//
// Ein Arbeitsmittel ist eine der folgenden (gemischte Daten):
// - ein Projekt-Hoodie
// - eine Smartcard-Hülle
// - ein USB-Stick
//
// Ein Projekt-Hoodie besteht aus:
// - typ: immer "projekt-hoodie"
// - groesse: Größe
// - farbe: Farbe
// - bestickung: Bestickung (gemischte Daten, siehe oben)
//
// Eine Smartcard-Hülle besteht aus:
// - typ: immer "smartcard-huelle"
// - groesse: Größe
// - farbe: Farbe
//
// Ein USB-Stick besteht aus:
// - typ: immer "usb-stick"
// - untereGrenzeGb: number (untere Grenze der passenden Speicherkapazität in GB)
// - obereGrenzeGb: number (obere Grenze der passenden Speicherkapazität in GB)
// - farbe: Farbe
// Es gilt untereGrenzeGb <= obereGrenzeGb und beide Grenzen sind >= 0.
// Die "Größe" des Sticks für den Preis ist die obere Grenze.

export type Groesse = "S" | "M" | "L";

export type Farbe = "gruen" | "blau" | "lila" | "rosa" | "weiss";

export type ProjektHoodie = {
  typ: "projekt-hoodie";
  groesse: Groesse;
  farbe: Farbe;
  bestickung: Bestickung;
};

export type SmartcardHuelle = {
  typ: "smartcard-huelle";
  groesse: Groesse;
  farbe: Farbe;
};

export type UsbStick = {
  typ: "usb-stick";
  untereGrenzeGb: number;
  obereGrenzeGb: number;
  farbe: Farbe;
};

export type Arbeitsmittel = ProjektHoodie | SmartcardHuelle | UsbStick;

// Kurzbeschreibung:
// Berechnet den Preis eines Projekt-Hoodies in Euro.
//
// Datenanalyse:
// hoodie ist ein ProjektHoodie (zusammengesetzte Daten).
// Der Preis hängt nur von der Bestickung ab (gemischte Daten):
// - keine Bestickung -> 30 Euro
// - Bestickung mit Namen -> 55 Euro
// Größe und Farbe ändern den Preis nicht.
//
// Signatur:
// preisProjektHoodie: (hoodie: ProjektHoodie) => number
export function preisProjektHoodie(hoodie: ProjektHoodie): number {
  // Schablone zusammengesetzte Daten:
  // hoodie.typ, hoodie.groesse, hoodie.farbe, hoodie.bestickung
  // Schablone gemischte Daten (Bestickung):
  if (hatBestickung(hoodie.bestickung)) {
    return 55;
  } else {
    return 30;
  }
}

// Kurzbeschreibung:
// Berechnet den Preis einer Smartcard-Hülle in Euro.
//
// Datenanalyse:
// huelle ist eine SmartcardHuelle (zusammengesetzte Daten).
// Der Preis hängt nur von der Größe ab (Aufzählung):
// - "S" -> 2 Euro
// - "M" -> 3 Euro
// - "L" -> 5 Euro
// Die Farbe ändert den Preis nicht.
//
// Signatur:
// preisSmartcardHuelle: (huelle: SmartcardHuelle) => number
export function preisSmartcardHuelle(huelle: SmartcardHuelle): number {
  // Schablone zusammengesetzte Daten:
  // huelle.typ, huelle.groesse, huelle.farbe
  // Schablone Aufzählung (groesse):
  if (huelle.groesse === "S") {
    return 2;
  } else if (huelle.groesse === "M") {
    return 3;
  } else {
    return 5;
  }
}

// Kurzbeschreibung:
// Berechnet den Preis eines USB-Sticks in Euro.
//
// Datenanalyse:
// stick ist ein UsbStick (zusammengesetzte Daten).
// Der Preis richtet sich nach der oberen Grenze der Speicherkapazität
// (atomare Zahl, Fallunterscheidung):
// - obere Grenze bis einschließlich 10 GB -> 0,50 Euro
// - obere Grenze über 10 GB              -> 1 Euro
// Untere Grenze und Farbe ändern den Preis nicht.
//
// Signatur:
// preisUsbStick: (stick: UsbStick) => number
export function preisUsbStick(stick: UsbStick): number {
  // Schablone zusammengesetzte Daten:
  // stick.typ, stick.untereGrenzeGb, stick.obereGrenzeGb, stick.farbe
  // Schablone Fallunterscheidung auf einer Zahl:
  if (stick.obereGrenzeGb <= 10) {
    return 0.5;
  } else {
    return 1;
  }
}

// Kurzbeschreibung:
// Berechnet den Preis eines Arbeitsmittels in Euro.
//
// Datenanalyse:
// artikel ist ein Arbeitsmittel (gemischte Daten):
// - Projekt-Hoodie    -> Preis des Hoodies
// - Smartcard-Hülle   -> Preis der Hülle
// - USB-Stick         -> Preis des Sticks
//
// Signatur:
// preis: (artikel: Arbeitsmittel) => number
export function preis(artikel: Arbeitsmittel): number {
  // Schablone gemischte Daten (Fallunterscheidung nach artikel.typ):
  if (artikel.typ === "projekt-hoodie") {
    return preisProjektHoodie(artikel);
  } else if (artikel.typ === "smartcard-huelle") {
    return preisSmartcardHuelle(artikel);
  } else {
    return preisUsbStick(artikel);
  }
}
