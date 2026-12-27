interface Movie {
  title: string;
  features: Vector;
}
import { dot } from "../dot.ts";
import type { Vector } from "../type.ts";
import { magnitude } from "../vector.ts";

const movies: Movie[] = [
  { title: "The Matrix", features: [5, 0, 5, 1, 3] },
  { title: "Superbad", features: [0, 5, 0, 2, 1] },
  { title: "Interstellar", features: [2, 0, 5, 2, 5] },
  { title: "Guardians of the Galaxy", features: [4, 4, 5, 1, 2] },
  { title: "The Notebook", features: [0, 1, 0, 5, 5] },
  { title: "Mad Max: Fury Road", features: [5, 0, 3, 0, 2] },
];

function cosineSimilarity(a: Vector, b: Vector): number {
  const denom = magnitude(a) * magnitude(b);
  return denom === 0 ? 0 : dot(a, b) / denom;
}

interface Recommendation {
  title: string;
  matchPercent: number;
}

function recommendMovies(
  userTaste: Vector,
  catalog: Movie[],
  limit = 3,
): Recommendation[] {
  return catalog
    .map((movie) => ({
      title: movie.title,
      matchPercent: Math.round(
        cosineSimilarity(userTaste, movie.features) * 100,
      ),
    }))
    .sort((a, b) => b.matchPercent - a.matchPercent)
    .slice(0, limit);
}

const userTaste: Vector = [5, 0, 5, 0, 2];

const topPicks = recommendMovies(userTaste, movies);
console.table(topPicks);
