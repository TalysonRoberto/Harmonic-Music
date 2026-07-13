import {
  calcularCampoHarmonico,
  notaParaTonal,
  tonalParaExibicao,
  notaValida,
  extrairVideoId,
} from "../lib/musica";

describe("notaParaTonal", () => {
  it("retorna nota sem alteração para natural", () => {
    expect(notaParaTonal("C", "natural")).toBe("C");
  });

  it("retorna nota com # para sustenido", () => {
    expect(notaParaTonal("F", "sustenido")).toBe("F#");
  });

  it("retorna nota com b para bemol", () => {
    expect(notaParaTonal("B", "bemol")).toBe("Bb");
  });
});

describe("tonalParaExibicao", () => {
  it("converte acidentes escritos em texto para símbolos musicais", () => {
    expect(tonalParaExibicao("C# Dm Ebm F# G Ab Bb")).toBe("C♯ Dm E♭m F♯ G A♭ B♭");
  });
});

describe("notaValida", () => {
  it("aceita notas válidas", () => {
    expect(notaValida("C", "natural")).toBe(true);
    expect(notaValida("F", "sustenido")).toBe(true);
    expect(notaValida("B", "bemol")).toBe(true);
  });

  it("rejeita notas inválidas", () => {
    expect(notaValida("E", "sustenido")).toBe(false);
    expect(notaValida("B", "sustenido")).toBe(false);
    expect(notaValida("C", "bemol")).toBe(false);
    expect(notaValida("F", "bemol")).toBe(false);
  });
});

describe("calcularCampoHarmonico", () => {
  it("calcula campo harmônico de C maior corretamente", () => {
    const campo = calcularCampoHarmonico("C", "natural", "maior");
    expect(campo).toHaveLength(7);
    expect(campo.map((a) => a.cifra)).toEqual([
      "C",
      "Dm",
      "Em",
      "F",
      "G",
      "Am",
      "Bdim",
    ]);
    expect(campo.map((a) => a.grau)).toEqual(["I", "II", "III", "IV", "V", "VI", "VII"]);
  });

  it("calcula campo harmônico de A menor natural corretamente", () => {
    const campo = calcularCampoHarmonico("A", "natural", "menor");
    expect(campo).toHaveLength(7);
    expect(campo.map((a) => a.cifra)).toEqual([
      "Am",
      "Bdim",
      "C",
      "Dm",
      "Em",
      "F",
      "G",
    ]);
    expect(campo.map((a) => a.grau)).toEqual(["i", "ii", "iii", "iv", "v", "vi", "vii"]);
  });

  it("retorna lista vazia para tonalidade inválida", () => {
    expect(calcularCampoHarmonico("E", "sustenido", "maior")).toEqual([]);
  });
});

describe("extrairVideoId", () => {
  it("extrai id de link padrão do YouTube", () => {
    expect(extrairVideoId("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
  });

  it("extrai id de link curto do youtu.be", () => {
    expect(extrairVideoId("https://youtu.be/dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
  });

  it("extrai id de link embed", () => {
    expect(extrairVideoId("https://www.youtube.com/embed/dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
  });

  it("retorna null para link inválido", () => {
    expect(extrairVideoId("https://google.com")).toBeNull();
    expect(extrairVideoId("")).toBeNull();
  });
});
