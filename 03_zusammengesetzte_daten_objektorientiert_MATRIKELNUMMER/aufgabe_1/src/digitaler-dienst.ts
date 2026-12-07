// =============================================================================
// Aufgabe 1: Digitale Dienste im Bürgeramt
// =============================================================================
//
// Datenanalyse:
// Ein digitaler Dienst ist einer der folgenden (gemischte Daten):
// - ein Online-Antrag
// - ein Beratungs-Terminal
//
// Ein Online-Antrag ist ein zusammengesetzter Datentyp mit:
// - typ: immer "online-antrag" (unterscheidet die Variante)
// - fachverfahren: string
// - authentifizierung: Aufzählung "eID" oder "BundID"
// - behoerdenkennung: string oder undefined (optional, darf fehlen)
//
// Ein Beratungs-Terminal ist ein zusammengesetzter Datentyp mit:
// - typ: immer "beratungs-terminal"
// - fachverfahren: string
// - authentifizierung: Aufzählung "Vor-Ort-Ausweis" oder "BundID"
// - behoerdenkennung: string oder undefined (optional, darf fehlen)
//
// Zur Vereinfachung hat jeder Dienst genau eine Authentifizierungsart.
// Online-Antrag und Beratungs-Terminal erlauben nicht dieselben Arten,
// deshalb sind es zwei getrennte Varianten und nicht ein gemeinsames Feld.

export type OnlineAuthentifizierung = "eID" | "BundID";

export type TerminalAuthentifizierung = "Vor-Ort-Ausweis" | "BundID";

export type OnlineAntrag = {
  typ: "online-antrag";
  fachverfahren: string;
  authentifizierung: OnlineAuthentifizierung;
  behoerdenkennung: string | undefined;
};

export type BeratungsTerminal = {
  typ: "beratungs-terminal";
  fachverfahren: string;
  authentifizierung: TerminalAuthentifizierung;
  behoerdenkennung: string | undefined;
};

export type DigitalerDienst = OnlineAntrag | BeratungsTerminal;

// Kurzbeschreibung:
// Berechnet die monatliche Bearbeitungskapazität eines Online-Antrags
// (Anzahl der Vorgänge).
//
// Datenanalyse:
// antrag ist ein OnlineAntrag (zusammengesetzte Daten).
// Für die Kapazität ist nur die Authentifizierung relevant (Aufzählung):
// - "eID"    -> 6000 Vorgänge
// - "BundID" -> 4000 Vorgänge
// Fachverfahren und Behördenkennung ändern die Kapazität nicht.
//
// Signatur:
// bearbeitungskapazitaetOnlineAntrag: (antrag: OnlineAntrag) => number
export function bearbeitungskapazitaetOnlineAntrag(antrag: OnlineAntrag): number {
  // Schablone zusammengesetzte Daten:
  // antrag.typ, antrag.fachverfahren, antrag.authentifizierung, antrag.behoerdenkennung
  // Schablone Aufzählung (authentifizierung):
  if (antrag.authentifizierung === "eID") {
    return 6000;
  } else {
    return 4000;
  }
}

// Kurzbeschreibung:
// Berechnet die monatliche Bearbeitungskapazität eines Beratungs-Terminals
// (Anzahl der Vorgänge).
//
// Datenanalyse:
// terminal ist ein BeratungsTerminal (zusammengesetzte Daten).
// Für die Kapazität ist nur die Authentifizierung relevant (Aufzählung):
// - "BundID"          -> 1200 Vorgänge
// - "Vor-Ort-Ausweis" -> 10000 Vorgänge
// Fachverfahren und Behördenkennung ändern die Kapazität nicht.
//
// Signatur:
// bearbeitungskapazitaetBeratungsTerminal: (terminal: BeratungsTerminal) => number
export function bearbeitungskapazitaetBeratungsTerminal(
  terminal: BeratungsTerminal
): number {
  // Schablone zusammengesetzte Daten:
  // terminal.typ, terminal.fachverfahren, terminal.authentifizierung, terminal.behoerdenkennung
  // Schablone Aufzählung (authentifizierung):
  if (terminal.authentifizierung === "BundID") {
    return 1200;
  } else {
    return 10000;
  }
}

// Kurzbeschreibung:
// Berechnet die monatliche Bearbeitungskapazität eines digitalen Dienstes
// (Anzahl der Vorgänge).
//
// Datenanalyse:
// dienst ist ein DigitalerDienst (gemischte Daten):
// - Online-Antrag       -> Kapazität des Online-Antrags
// - Beratungs-Terminal  -> Kapazität des Beratungs-Terminals
//
// Signatur:
// bearbeitungskapazitaet: (dienst: DigitalerDienst) => number
export function bearbeitungskapazitaet(dienst: DigitalerDienst): number {
  // Schablone gemischte Daten (Fallunterscheidung nach dienst.typ):
  if (dienst.typ === "online-antrag") {
    return bearbeitungskapazitaetOnlineAntrag(dienst);
  } else {
    return bearbeitungskapazitaetBeratungsTerminal(dienst);
  }
}
