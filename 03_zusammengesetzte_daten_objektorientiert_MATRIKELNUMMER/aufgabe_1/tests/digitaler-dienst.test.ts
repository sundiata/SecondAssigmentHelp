import {
  BeratungsTerminal,
  DigitalerDienst,
  OnlineAntrag,
  bearbeitungskapazitaet,
  bearbeitungskapazitaetBeratungsTerminal,
  bearbeitungskapazitaetOnlineAntrag,
} from "../src/digitaler-dienst";

const onlineEid: OnlineAntrag = {
  typ: "online-antrag",
  fachverfahren: "Personalausweis",
  authentifizierung: "eID",
  behoerdenkennung: "BEH-100",
};

const onlineEidOhneKennung: OnlineAntrag = {
  typ: "online-antrag",
  fachverfahren: "Führungszeugnis",
  authentifizierung: "eID",
  behoerdenkennung: undefined,
};

const onlineBundId: OnlineAntrag = {
  typ: "online-antrag",
  fachverfahren: "Wohngeld",
  authentifizierung: "BundID",
  behoerdenkennung: undefined,
};

const terminalBundId: BeratungsTerminal = {
  typ: "beratungs-terminal",
  fachverfahren: "Elterngeld",
  authentifizierung: "BundID",
  behoerdenkennung: "BEH-200",
};

const terminalAusweis: BeratungsTerminal = {
  typ: "beratungs-terminal",
  fachverfahren: "Anmeldung",
  authentifizierung: "Vor-Ort-Ausweis",
  behoerdenkennung: undefined,
};

describe("bearbeitungskapazitaetOnlineAntrag", () => {
  test("eID schafft 6000 Vorgänge", () => {
    expect(bearbeitungskapazitaetOnlineAntrag(onlineEid)).toBe(6000);
  });

  test("BundID schafft 4000 Vorgänge", () => {
    expect(bearbeitungskapazitaetOnlineAntrag(onlineBundId)).toBe(4000);
  });

  test("fehlende Behördenkennung ändert die Kapazität nicht", () => {
    expect(bearbeitungskapazitaetOnlineAntrag(onlineEidOhneKennung)).toBe(6000);
  });
});

describe("bearbeitungskapazitaetBeratungsTerminal", () => {
  test("BundID schafft 1200 Vorgänge", () => {
    expect(bearbeitungskapazitaetBeratungsTerminal(terminalBundId)).toBe(1200);
  });

  test("Vor-Ort-Ausweis schafft 10000 Vorgänge", () => {
    expect(bearbeitungskapazitaetBeratungsTerminal(terminalAusweis)).toBe(10000);
  });
});

describe("bearbeitungskapazitaet", () => {
  test.each<[string, DigitalerDienst, number]>([
    ["Online-Antrag mit eID", onlineEid, 6000],
    ["Online-Antrag mit eID ohne Kennung", onlineEidOhneKennung, 6000],
    ["Online-Antrag mit BundID", onlineBundId, 4000],
    ["Beratungs-Terminal mit BundID", terminalBundId, 1200],
    ["Beratungs-Terminal mit Vor-Ort-Ausweis", terminalAusweis, 10000],
  ])("%s", (_name, dienst, erwartet) => {
    expect(bearbeitungskapazitaet(dienst)).toBe(erwartet);
  });
});
