import {
  Arbeitsmittel,
  Bestickung,
  preis,
  hatBestickung,
} from "../src/arbeitsmittel";

const keineBestickung: Bestickung = { typ: "keine" };
const bestickungAnna: Bestickung = { typ: "mit-namen", name: "Anna Berger" };

describe("hatBestickung", () => {
  test("keine Bestickung ist nicht vorhanden", () => {
    expect(hatBestickung(keineBestickung)).toBe(false);
  });

  test("Bestickung mit Namen ist vorhanden", () => {
    expect(hatBestickung(bestickungAnna)).toBe(true);
  });
});

describe("preis", () => {
  test("Projekt-Hoodie ohne Bestickung kostet 30 Euro", () => {
    const hoodie: Arbeitsmittel = {
      typ: "projekt-hoodie",
      groesse: "M",
      farbe: "blau",
      bestickung: keineBestickung,
    };
    expect(preis(hoodie)).toBe(30);
  });

  test("Projekt-Hoodie mit Bestickung kostet 55 Euro", () => {
    const hoodie: Arbeitsmittel = {
      typ: "projekt-hoodie",
      groesse: "L",
      farbe: "lila",
      bestickung: bestickungAnna,
    };
    expect(preis(hoodie)).toBe(55);
  });

  test("Größe und Farbe ändern den Hoodie-Preis nicht", () => {
    const kleinWeiss: Arbeitsmittel = {
      typ: "projekt-hoodie",
      groesse: "S",
      farbe: "weiss",
      bestickung: keineBestickung,
    };
    const grossRosa: Arbeitsmittel = {
      typ: "projekt-hoodie",
      groesse: "L",
      farbe: "rosa",
      bestickung: keineBestickung,
    };
    expect(preis(kleinWeiss)).toBe(preis(grossRosa));
  });

  test.each<[string, Arbeitsmittel, number]>([
    [
      "Smartcard-Hülle S",
      { typ: "smartcard-huelle", groesse: "S", farbe: "gruen" },
      2,
    ],
    [
      "Smartcard-Hülle M",
      { typ: "smartcard-huelle", groesse: "M", farbe: "blau" },
      3,
    ],
    [
      "Smartcard-Hülle L",
      { typ: "smartcard-huelle", groesse: "L", farbe: "weiss" },
      5,
    ],
  ])("%s", (_name, artikel, erwartet) => {
    expect(preis(artikel)).toBe(erwartet);
  });

  test("USB-Stick bis 10 GB kostet 0,50 Euro", () => {
    const stick: Arbeitsmittel = {
      typ: "usb-stick",
      untereGrenzeGb: 4,
      obereGrenzeGb: 10,
      farbe: "gruen",
    };
    expect(preis(stick)).toBe(0.5);
  });

  test("USB-Stick unter 10 GB kostet 0,50 Euro", () => {
    const stick: Arbeitsmittel = {
      typ: "usb-stick",
      untereGrenzeGb: 1,
      obereGrenzeGb: 8,
      farbe: "rosa",
    };
    expect(preis(stick)).toBe(0.5);
  });

  test("USB-Stick über 10 GB kostet 1 Euro", () => {
    const stick: Arbeitsmittel = {
      typ: "usb-stick",
      untereGrenzeGb: 8,
      obereGrenzeGb: 16,
      farbe: "lila",
    };
    expect(preis(stick)).toBe(1);
  });
});
