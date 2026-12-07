import {
  Fachverfahren,
  SpeicherDatenbankUndArchiv,
  ampelAusGbPro100,
  ampelKategorie,
  eAkteBund,
  elsterSchnittstelle,
  gesamtspeicherbelegungPro100Gb,
  terminBuchung,
  xBauPortal,
} from "../src/fachverfahren";

describe("Beispiele aus der Aufgabenstellung", () => {
  test("E-Akte Bund ist modelliert", () => {
    expect(eAkteBund).toEqual({
      name: "E-Akte Bund",
      gesamtkapazitaetGb: 500,
      speicherbelegung: {
        typ: "datenbank-und-archiv",
        datenbankGb: 25,
        archivGb: 25,
      },
    });
  });

  test("XBau-Portal ist modelliert", () => {
    expect(xBauPortal.name).toBe("XBau-Portal");
    expect(xBauPortal.gesamtkapazitaetGb).toBe(100);
    expect(xBauPortal.speicherbelegung).toEqual({
      typ: "datenbank-und-archiv",
      datenbankGb: 15.29,
      archivGb: 24.9,
    });
  });

  test("Elster-Schnittstelle ist modelliert", () => {
    expect(elsterSchnittstelle).toEqual({
      name: "Elster-Schnittstelle",
      gesamtkapazitaetGb: 1000,
      speicherbelegung: {
        typ: "pro-100-gb",
        gbPro100Gb: 2.8,
      },
    });
  });

  test("Termin-Buchung ist modelliert", () => {
    expect(terminBuchung).toEqual({
      name: "Termin-Buchung",
      gesamtkapazitaetGb: 470,
      speicherbelegung: {
        typ: "ampel",
        farbe: "gruen",
      },
    });
  });
});

describe("gesamtspeicherbelegungPro100Gb", () => {
  test("E-Akte Bund: 50 GB von 500 GB sind 10 GB pro 100 GB", () => {
    const belegung = eAkteBund.speicherbelegung as SpeicherDatenbankUndArchiv;
    expect(
      gesamtspeicherbelegungPro100Gb(belegung, eAkteBund.gesamtkapazitaetGb)
    ).toBe(10);
  });

  test("XBau-Portal: 40,19 GB pro 100 GB", () => {
    const belegung = xBauPortal.speicherbelegung as SpeicherDatenbankUndArchiv;
    expect(
      gesamtspeicherbelegungPro100Gb(belegung, xBauPortal.gesamtkapazitaetGb)
    ).toBeCloseTo(40.19, 5);
  });

  test("10 GB Datenbank bei 200 GB Kapazität sind 5 GB pro 100 GB", () => {
    const belegung: SpeicherDatenbankUndArchiv = {
      typ: "datenbank-und-archiv",
      datenbankGb: 10,
      archivGb: 0,
    };
    expect(gesamtspeicherbelegungPro100Gb(belegung, 200)).toBe(5);
  });
});

describe("ampelAusGbPro100", () => {
  test("weniger als 5 GB ist gruen", () => {
    expect(ampelAusGbPro100(0)).toBe("gruen");
    expect(ampelAusGbPro100(4.999)).toBe("gruen");
  });

  test("genau 5 GB ist gelb", () => {
    expect(ampelAusGbPro100(5)).toBe("gelb");
  });

  test("zwischen 5 und 22,5 GB ist gelb", () => {
    expect(ampelAusGbPro100(10)).toBe("gelb");
    expect(ampelAusGbPro100(22.5)).toBe("gelb");
  });

  test("mehr als 22,5 GB ist rot", () => {
    expect(ampelAusGbPro100(22.5000001)).toBe("rot");
    expect(ampelAusGbPro100(40.19)).toBe("rot");
  });
});

describe("ampelKategorie", () => {
  test("E-Akte Bund ist gelb", () => {
    expect(ampelKategorie(eAkteBund)).toBe("gelb");
  });

  test("XBau-Portal ist rot", () => {
    expect(ampelKategorie(xBauPortal)).toBe("rot");
  });

  test("Elster-Schnittstelle ist gruen", () => {
    expect(ampelKategorie(elsterSchnittstelle)).toBe("gruen");
  });

  test("Termin-Buchung bleibt gruen", () => {
    expect(ampelKategorie(terminBuchung)).toBe("gruen");
  });

  test("eine gelbe Ampelangabe bleibt gelb", () => {
    const fachverfahren: Fachverfahren = {
      name: "Melderegister",
      gesamtkapazitaetGb: 200,
      speicherbelegung: { typ: "ampel", farbe: "gelb" },
    };
    expect(ampelKategorie(fachverfahren)).toBe("gelb");
  });

  test("eine rote Ampelangabe bleibt rot", () => {
    const fachverfahren: Fachverfahren = {
      name: "Grundbuch",
      gesamtkapazitaetGb: 800,
      speicherbelegung: { typ: "ampel", farbe: "rot" },
    };
    expect(ampelKategorie(fachverfahren)).toBe("rot");
  });

  test("genau 22,5 GB pro 100 GB ist gelb", () => {
    const fachverfahren: Fachverfahren = {
      name: "Grenze gelb",
      gesamtkapazitaetGb: 100,
      speicherbelegung: { typ: "pro-100-gb", gbPro100Gb: 22.5 },
    };
    expect(ampelKategorie(fachverfahren)).toBe("gelb");
  });

  test("mehr als 22,5 GB pro 100 GB ist rot", () => {
    const fachverfahren: Fachverfahren = {
      name: "Grenze rot",
      gesamtkapazitaetGb: 100,
      speicherbelegung: { typ: "pro-100-gb", gbPro100Gb: 22.6 },
    };
    expect(ampelKategorie(fachverfahren)).toBe("rot");
  });
});
