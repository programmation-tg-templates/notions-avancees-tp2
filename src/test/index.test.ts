// Tests unitaires écrits par l'enseignant. Ne modifiez pas ce fichier.

import { convertToCelsius } from "../index";

describe("convertToCelsius", () => {
  test("devrait convertir l'exemple de base correctement", () => {
    const fahrenheitTemps = [32, 50, 71.6, 23];
    const expectedCelsiusTemps = [0, 10, 22, -5];
    const results = convertToCelsius(fahrenheitTemps);
    expect(results.length).toEqual(expectedCelsiusTemps.length);
    for (let i = 0; i < results.length; i++) {
      expect(results[i]).toBeCloseTo(expectedCelsiusTemps[i], 1);
    }
  });

  test("devrait retourner un tableau vide pour un tableau vide", () => {
    expect(convertToCelsius([])).toEqual([]);
  });

  test("devrait convertir le point de congélation de l'eau (32°F = 0°C)", () => {
    const results = convertToCelsius([32]);
    const expected = [0];
    expect(results.length).toEqual(expected.length);
    for (let i = 0; i < results.length; i++) {
      expect(results[i]).toBeCloseTo(expected[i], 1);
    }
  });

  test("devrait convertir le point d'ébullition de l'eau (212°F = 100°C)", () => {
    const results = convertToCelsius([212]);
    const expected = [100];
    expect(results.length).toEqual(expected.length);
    for (let i = 0; i < results.length; i++) {
      expect(results[i]).toBeCloseTo(expected[i], 1);
    }
  });

  test("devrait gérer les températures négatives en Fahrenheit", () => {
    const results = convertToCelsius([-40, -4, 14]);
    const expected = [-40, -20, -10];
    expect(results.length).toEqual(expected.length);
    for (let i = 0; i < results.length; i++) {
      expect(results[i]).toBeCloseTo(expected[i], 1);
    }
  });

  test("devrait gérer une seule température", () => {
    const results = convertToCelsius([68]);
    const expected = [20];
    expect(results.length).toEqual(expected.length);
    for (let i = 0; i < results.length; i++) {
      expect(results[i]).toBeCloseTo(expected[i], 1);
    }
  });

  test("devrait convertir plusieurs températures variées", () => {
    const results = convertToCelsius([0, 32, 100, 212]);
    const expected = [-17.78, 0, 37.78, 100];
    expect(results.length).toEqual(expected.length);
    for (let i = 0; i < results.length; i++) {
      expect(results[i]).toBeCloseTo(expected[i], 1);
    }
  });

  test("devrait gérer des températures décimales en Fahrenheit", () => {
    const results = convertToCelsius([98.6, 77, 86.9]);
    const expected = [37, 25, 30.5];
    expect(results.length).toEqual(expected.length);
    for (let i = 0; i < results.length; i++) {
      expect(results[i]).toBeCloseTo(expected[i], 1);
    }
  });

  test("devrait retourner un nouveau tableau sans modifier l'original", () => {
    const original = [32, 50, 71.6];
    const originalCopy = [...original];
    const results = convertToCelsius(original);

    expect(original).toEqual(originalCopy);
    expect(results).not.toBe(original);
  });

  test("devrait gérer des températures extrêmes", () => {
    const results = convertToCelsius([-459.67, 1000]);
    const expected = [-273.15, 537.78];
    expect(results.length).toEqual(expected.length);
    for (let i = 0; i < results.length; i++) {
      expect(results[i]).toBeCloseTo(expected[i], 1);
    }
  });

  test("devrait préserver la longueur du tableau", () => {
    const input = [32, 50, 68, 86, 104];
    const expected = [0, 10, 20, 30, 40];
    const results = convertToCelsius(input);
    expect(results.length).toEqual(expected.length);
    for (let i = 0; i < results.length; i++) {
      expect(results[i]).toBeCloseTo(expected[i], 1);
    }
  });

  test("devrait utiliser la formule correcte (Celsius = (F - 32) × 5/9)", () => {
    const fahrenheit = 77;
    const expectedCelsius = ((fahrenheit - 32) * 5) / 9;
    const results = convertToCelsius([fahrenheit]);
    const expected = [expectedCelsius];
    expect(results.length).toEqual(expected.length);
    for (let i = 0; i < results.length; i++) {
      expect(results[i]).toBeCloseTo(expected[i], 10);
    }
  });
});
