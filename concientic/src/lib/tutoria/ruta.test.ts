import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import {
  claveAudio,
  construirRuta,
  fechaCierre,
  formatearFecha,
  ordenOpciones,
  permutacion,
  planPorSemanas,
  rangoSemana,
  resolverTexto,
  siguienteCapsula,
  textoParcial,
} from "./ruta.ts";

type CapsulaJson = { id: string; eje: "E" | "I" | "H" };

const capsulas = JSON.parse(
  readFileSync(new URL("../../content/tutoria-v1/capsulas.json", import.meta.url), "utf8"),
) as CapsulaJson[];

const ids = (nivel: "0" | "1" | "2", objetivo: "E" | "I" | "H") =>
  construirRuta(capsulas, nivel, objetivo, "3").items.map((i) => i.id);

describe("construirRuta: 9 combinaciones de nivel por objetivo", () => {
  const niveles = ["0", "1", "2"] as const;
  const objetivos = ["E", "I", "H"] as const;

  for (const nivel of niveles) {
    for (const objetivo of objetivos) {
      it(`nivel ${nivel}, objetivo ${objetivo}`, () => {
        const ruta = construirRuta(capsulas, nivel, objetivo, "3");
        const orden = ruta.items.map((i) => i.id);

        assert.equal(orden.length, 10, "incluye las 10 cápsulas sin repetir");
        assert.equal(new Set(orden).size, 10);
        assert.equal(orden[orden.length - 1], "c10", "c10 siempre al final");

        if (nivel === "0" && objetivo !== "E") {
          assert.equal(orden[0], "c1", "sin uso previo, c1 va de primera");
        }
        const opcionales = ruta.items.filter((i) => i.opcional).map((i) => i.id);
        assert.deepEqual(opcionales, nivel === "2" ? ["c1"] : []);
        assert.equal(ruta.total, nivel === "2" ? 9 : 10);
      });
    }
  }

  it("el primer eje sigue lo que la persona quiere resolver", () => {
    assert.equal(ids("1", "E")[0], "c1");
    assert.equal(ids("1", "I")[0], "c4");
    assert.equal(ids("1", "H")[0], "c7");
  });
});

describe("semanas y fecha de cierre", () => {
  const hoy = new Date(2026, 11, 28);

  it("calcula semanas para 1, 3 y 6 cápsulas por semana", () => {
    assert.equal(construirRuta(capsulas, "1", "E", "1").semanas, 10);
    assert.equal(construirRuta(capsulas, "1", "E", "3").semanas, 4);
    assert.equal(construirRuta(capsulas, "1", "E", "6").semanas, 2);
  });

  it("no cuenta la cápsula opcional", () => {
    assert.equal(construirRuta(capsulas, "2", "E", "3").semanas, 3);
    assert.equal(construirRuta(capsulas, "2", "E", "1").semanas, 9);
  });

  it("fecha de cierre = hoy + semanas x 7 - 1", () => {
    assert.equal(formatearFecha(fechaCierre(hoy, 1)), "3 de enero");
    assert.equal(formatearFecha(fechaCierre(hoy, 4)), "24 de enero");
    assert.equal(formatearFecha(fechaCierre(hoy, 10)), "7 de marzo");
  });

  it("rango de cada semana", () => {
    assert.equal(rangoSemana(hoy, 0), "28 de diciembre al 3 de enero");
    assert.equal(rangoSemana(hoy, 1), "4 de enero al 10 de enero");
  });

  it("reparte el plan en semanas y deja c10 en la última", () => {
    const ruta = construirRuta(capsulas, "1", "E", "3");
    const plan = planPorSemanas(ruta);
    assert.equal(plan.length, 4);
    assert.deepEqual(
      plan.map((s) => s.length),
      [3, 3, 3, 1],
    );
    assert.equal(plan[3][0].id, "c10");
  });
});

describe("siguienteCapsula", () => {
  const ruta = construirRuta(capsulas, "2", "E", "3");

  it("omite la opcional y las hechas", () => {
    assert.equal(siguienteCapsula(ruta, []), "c2");
    assert.equal(siguienteCapsula(ruta, ["c2", "c3"]), "c4");
  });

  it("omite la cápsula actual y devuelve null al terminar", () => {
    assert.equal(siguienteCapsula(ruta, [], "c2"), "c3");
    const todas = ruta.items.map((i) => i.id);
    assert.equal(siguienteCapsula(ruta, todas), null);
  });
});

describe("textos y audio", () => {
  it("reemplaza @ y {fam}", () => {
    assert.equal(resolverTexto("@", "Ejemplo", "Comercio y ventas"), "Ejemplo");
    assert.equal(
      resolverTexto("quien trabaja en {fam}?", "x", "Comercio y ventas"),
      "quien trabaja en comercio y ventas?",
    );
    assert.equal(resolverTexto("Hola", "x", "y"), "Hola");
  });

  it("construye la clave de audio con y sin familia", () => {
    assert.equal(claveAudio("c1", 0, 1, "Hola", "co"), "c1-0-1");
    assert.equal(claveAudio("c1", 4, 1, "@", "co"), "c1-4-1-co");
    assert.equal(claveAudio("c1", 4, 0, "¿En {fam}?", "of"), "c1-4-0-of");
  });

  it("muestra el texto en proporción al audio y corta en el último espacio", () => {
    assert.equal(textoParcial("uno dos tres", 0), "");
    assert.equal(textoParcial("uno dos tres", 0.5), "uno");
    assert.equal(textoParcial("uno dos tres", 0.75), "uno dos");
    assert.equal(textoParcial("uno dos tres", 1), "uno dos tres");
  });
});

describe("orden fijo de las opciones de un reto", () => {
  it("es una permutación estable de 0, 1 y 2", () => {
    const a = ordenOpciones("of", 0, 1);
    assert.deepEqual(a, ordenOpciones("of", 0, 1));
    assert.deepEqual([...a].sort(), [0, 1, 2]);
    assert.deepEqual([...permutacion(3, 5)].sort(), [0, 1, 2]);
  });

  it("la opción correcta (0) no queda siempre primera", () => {
    const posiciones = new Set<number>();
    for (let reto = 0; reto < 10; reto++) {
      for (let decision = 0; decision < 3; decision++) {
        posiciones.add(ordenOpciones("of", reto, decision).indexOf(0));
      }
    }
    assert.ok(posiciones.size > 1);
  });
});

describe("contenido aprobado", () => {
  it("tiene 10 cápsulas con 3 preguntas y escenas con líneas", () => {
    assert.equal(capsulas.length, 10);
    for (const c of capsulas as unknown as Array<{
      evaluacion: unknown[];
      escenas: Array<{ lineas: unknown[] }>;
    }>) {
      assert.equal(c.evaluacion.length, 3);
      assert.ok(c.escenas.every((e) => e.lineas.length > 0));
    }
  });
});
