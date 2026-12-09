import type { ChapterRef } from "@/app/components/notesFilter";
import type { Example } from "../components/DefinitionCard";

interface Definition extends ChapterRef {
  number: number;
  term: string;
  definition: string;
  examples?: Example[];
}

export const definitions: Definition[] = [
  {
    number: 1,
    chapter: 4,
    section: 1,
    term: "Euclidean Norm",
    definition: `\\text{The Euclidean norm on } \\mathbb{R}^n\\text{, denoted by } \\lVert \\mathbf{x} \\rVert \\\\
                 \\text{for } \\mathbf{x} = (x_1, \\ldots, x_n) \\in \\mathbb{R}^n\\text{, is defined as} \\\\
                 \\lVert \\mathbf{x} \\rVert := \\left( \\sum_{j=1}^{n} x_j^2 \\right)^{1/2} = \\sqrt{x_1^2 + x_2^2 + \\cdots + x_n^2}`,
  },
  {
    number: 2,
    chapter: 4,
    section: 1,
    term: "Distance",
    definition: `\\text{The distance between two points} \\\\
                 \\mathbf{x} = (x_1, \\ldots, x_n),\\ \\mathbf{y} = (y_1, \\ldots, y_n) \\in \\mathbb{R}^n \\text{ is defined as} \\\\
                 \\begin{aligned}
                   \\lVert \\mathbf{x} - \\mathbf{y} \\rVert &= \\lVert (x_1 - y_1, \\ldots, x_n - y_n) \\rVert \\\\
                   &= \\left( \\sum_{i=1}^{n} (x_i - y_i)^2 \\right)^{1/2} \\\\
                   &= \\sqrt{(x_1 - y_1)^2 + (x_2 - y_2)^2 + \\cdots + (x_n - y_n)^2}
                 \\end{aligned}`,
  },
  {
    number: 3,
    chapter: 4,
    section: 1,
    term: "Dot Product / Inner Product",
    definition: `\\text{For two vectors } \\mathbf{x} = (x_1, \\ldots, x_n),\\ \\mathbf{y} = (y_1, \\ldots, y_n) \\in \\mathbb{R}^n\\text{,} \\\\
                 \\text{the dot product, denoted by } \\langle \\mathbf{x}, \\mathbf{y} \\rangle \\text{, is defined as} \\\\
                 \\langle \\mathbf{x}, \\mathbf{y} \\rangle := \\sum_{j=1}^{n} x_j y_j = x_1 y_1 + \\cdots + x_n y_n \\\\[1em]
                 \\text{Recall, the dot product is linear in each variable:} \\\\
                 \\text{for } \\mathbf{x}, \\mathbf{y}, \\mathbf{z} \\in \\mathbb{R}^n,\\ t, s \\in \\mathbb{R}\\text{,} \\\\
                 \\begin{aligned}
                   \\langle t\\mathbf{x} + s\\mathbf{y}, \\mathbf{z} \\rangle &= t \\langle \\mathbf{x}, \\mathbf{z} \\rangle + s \\langle \\mathbf{y}, \\mathbf{z} \\rangle \\\\
                   \\langle \\mathbf{x}, t\\mathbf{y} + s\\mathbf{z} \\rangle &= t \\langle \\mathbf{x}, \\mathbf{y} \\rangle + s \\langle \\mathbf{x}, \\mathbf{z} \\rangle
                 \\end{aligned} \\\\[1em]
                 \\text{Also, it is symmetric:} \\\\
                 \\text{for } \\mathbf{x} = (x_1, \\ldots, x_n),\\ \\mathbf{y} = (y_1, \\ldots, y_n) \\in \\mathbb{R}^n\\text{,} \\\\
                 \\langle \\mathbf{x}, \\mathbf{y} \\rangle = \\sum_{j=1}^{n} x_j y_j = \\sum_{j=1}^{n} y_j x_j = \\langle \\mathbf{y}, \\mathbf{x} \\rangle \\\\[1em]
                 \\text{Also note, for } \\mathbf{x} = (x_1, \\ldots, x_n) \\in \\mathbb{R}^n\\text{,} \\\\
                 \\langle \\mathbf{x}, \\mathbf{x} \\rangle = \\sum_{j=1}^{n} x_j \\cdot x_j = \\sum_{j=1}^{n} x_j^2 = \\lVert \\mathbf{x} \\rVert^2`,
  },
  {
    number: 4,
    chapter: 4,
    section: 1,
    term: "Collinear",
    definition: `\\text{Let } \\mathbf{x}, \\mathbf{y} \\in \\mathbb{R}^n. \\\\
                 \\mathbf{x} \\text{ and } \\mathbf{y} \\text{ are collinear iff } \\ \\exists t \\in \\mathbb{R} \\text{ such that } \\mathbf{y} = t \\mathbf{x}.

    `,
  },
  {
    number: 5,
    chapter: 4,
    section: 1,
    term: "Orthonormal",
    definition: `\\text{A set } \\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_n\\} \\subseteq \\mathbb{R}^n \\text{ of vectors} \\\\
                 \\text{is orthonormal iff} \\\\
                 \\langle \\mathbf{v}_i, \\mathbf{v}_j \\rangle = \\delta_{ij} := \\begin{cases} 1 & \\text{if } i = j \\\\ 0 & \\text{if } i \\neq j. \\end{cases} \\\\[1em]
                 \\text{Note } \\lVert \\mathbf{v}_j \\rVert = \\sqrt{\\langle \\mathbf{v}_j, \\mathbf{v}_j \\rangle} = \\sqrt{1} = 1`,
  },
  {
    number: 6,
    chapter: 4,
    section: 1,
    term: "Orthonormal Basis (ONB)",
    definition: `\\text{A set } S = \\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_n\\} \\subseteq \\mathbb{R}^n \\text{ of vectors} \\\\
                 \\text{is an orthonormal basis (ONB) if } S \\\\
                 \\text{is orthonormal and } \\operatorname{span}(S) = \\mathbb{R}^n.`,
  },
  {
    number: 7,
    chapter: 4,
    section: 1,
    term: "Linearly Independent",
    definition: `\\text{A set } S = \\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_n\\} \\subseteq \\mathbb{R}^n \\text{ of vectors} \\\\
                 \\text{is linearly independent iff for } a_1, \\ldots, a_n \\in \\mathbb{R}, \\\\
                 \\sum_{j=1}^{n} a_j \\mathbf{v}_j = \\mathbf{0} \\implies a_j = 0 \\ \\forall j.`,
  },
  {
    number: 8,
    chapter: 4,
    section: 1,
    term: "Basis",
    definition: `\\text{A set } S = \\{\\mathbf{v}_1, \\ldots, \\mathbf{v}_n\\} \\subseteq \\mathbb{R}^n \\text{ of vectors} \\\\
                 \\text{is a basis iff } S \\text{ is } [[definition 7|linearly independent]] \\\\
                 \\text{and } \\operatorname{span}(S) = \\mathbb{R}^n.`,
  },
  {
    number: 9,
    chapter: 4,
    section: 2,
    term: "Convergence of a Sequence",
    definition: `\\text{A sequence of points } (\\mathbf{x}_k) \\subseteq \\mathbb{R}^n \\\\
                 \\text{converges to a point } \\mathbf{a} \\in \\mathbb{R}^n \\text{ if} \\\\
                 \\forall \\varepsilon > 0,\\ \\exists N \\in \\mathbb{N},\\ \\forall k \\geq N,\\ \\lVert \\mathbf{x}_k - \\mathbf{a} \\rVert < \\varepsilon. \\\\
                 \\text{In this case, we notate this by } \\lim_{k \\to \\infty} \\mathbf{x}_k = \\mathbf{a}. \\\\
                 \\text{We may also write } \\mathbf{x}_k \\xrightarrow[k \\to \\infty]{} \\mathbf{a} \\text{ or } \\mathbf{x}_k \\to \\mathbf{a}.`,
  },
  {
    number: 10,
    chapter: 4,
    section: 2,
    term: "Cauchy Sequence",
    definition: `\\text{A sequence } (\\mathbf{x}_k) \\subseteq \\mathbb{R}^n \\text{ is Cauchy if} \\\\
                 \\forall \\varepsilon > 0,\\ \\exists N \\in \\mathbb{N},\\ \\forall k, l \\geq N,\\ \\lVert \\mathbf{x}_k - \\mathbf{x}_l \\rVert < \\varepsilon.`,
  },
  {
    number: 11,
    chapter: 4,
    section: 2,
    term: "Complete",
    definition: `\\text{A set } S \\subseteq \\mathbb{R}^n \\text{ is complete if every} \\\\
                 [[definition 10|Cauchy sequence]] \\text{ in } S \\text{ } [[definition 9|converges]] \\text{ to a point in } S. \\\\[0.5em]
                 (\\mathbf{x}_k) \\subseteq S,\\ (\\mathbf{x}_k) \\text{ Cauchy} \\implies \\exists \\mathbf{a} \\in \\mathbb{R}^n,\\ \\lim_{k \\to \\infty} \\mathbf{x}_k = \\mathbf{a} \\in S`,
  },
  {
    number: 12,
    chapter: 4,
    section: 3,
    term: "Limit Point",
    definition: `\\text{A point } \\mathbf{x} \\in \\mathbb{R}^n \\text{ is a limit point of a set } A \\subseteq \\mathbb{R}^n \\\\
                 \\text{if } \\exists (\\mathbf{a}_k) \\subseteq A \\text{ such that } \\lim_{k \\to \\infty} \\mathbf{a}_k = \\mathbf{x}.`,
  },
  {
    number: 13,
    chapter: 4,
    section: 3,
    term: "Closed",
    definition: `\\text{A set } A \\subseteq \\mathbb{R}^n \\text{ is closed if it contains} \\\\
                 \\text{all of its [[definition 12|limit points]].} \\\\[1em]
                 \\text{In other words,} \\text{ Closed means } \\{\\text{limit pts of } A\\} \\subseteq A. \\\\[1em]
                 \\text{Note for any } \\mathbf{a} \\in A, \\text{ we may consider the constant} \\\\
                 \\text{sequence } \\mathbf{a}_k \\equiv \\mathbf{a}\\ \\forall k \\text{ to see } \\mathbf{a} \\in \\{\\text{limit pts of } A\\}. \\\\
                 \\text{That is, } \\{\\text{limit pts of } A\\} \\supseteq A \\text{ always holds.} \\\\
                 \\text{So } A \\text{ is closed iff } A = \\{\\text{limit pts of } A\\}, \\text{ and to show} \\\\
                 A \\text{ is closed we only need to show all limit points are in } A.`,
    examples: [
      {
        title: "∅ and ℝⁿ are closed",
        content: `\\text{$\\emptyset$ has no sequences in it, so it has no limit points, and it} \\\\
                  \\text{is closed vacuously.} \\\\
                  \\text{For $\\mathbb{R}^n$: if $\\mathbf{a}$ is a limit point of $\\mathbb{R}^n$, there is $(\\mathbf{a}_k) \\subseteq \\mathbb{R}^n$} \\\\
                  \\text{with $\\mathbf{a}_k \\to \\mathbf{a}$, and $\\mathbf{a} \\in \\mathbb{R}^n$ automatically.}`,
      },
      {
        title: "Closed intervals and the closed ball",
        content: `\\text{$[a, b]$ is closed in $\\mathbb{R}$, and the closed unit ball} \\\\
                  \\{ \\mathbf{x} \\in \\mathbb{R}^n : \\lVert \\mathbf{x} \\rVert \\leq 1 \\} \\\\
                  \\text{is closed in $\\mathbb{R}^n$.}`,
      },
      {
        title: "Non-example: the open ball",
        content: `\\text{The open unit ball $\\{ \\mathbf{x} \\in \\mathbb{R}^n : \\lVert \\mathbf{x} \\rVert < 1 \\}$ is not closed.} \\\\
                  \\text{In $\\mathbb{R}^2$, take $\\mathbf{x}_k = \\left( 1 - \\frac{1}{k}, 0 \\right)$. Each $\\mathbf{x}_k$ is in the open} \\\\
                  \\text{ball, but $\\mathbf{x}_k \\to (1, 0)$, and $\\lVert (1, 0) \\rVert = 1 \\not< 1$.} \\\\
                  \\text{So the open ball is missing one of its limit points.}`,
      },
    ],
  },
  {
    number: 14,
    chapter: 4,
    section: 3,
    term: "Closure",
    definition: `\\text{Let } A \\subseteq \\mathbb{R}^n. \\text{ The closure of } A \\text{ is the set } \\overline{A} \\\\
                 \\text{consisting of all of its [[definition 12|limit points]].} \\\\[1em]
                 \\text{Note } A \\text{ [[definition 13|closed]]} \\iff \\overline{A} \\subseteq A.`,
    examples: [
      {
        title: "The closure of [7, 10)",
        content: `\\text{Show $\\overline{[7, 10)} = [7, 10]$.} \\\\[0.5em]
                  \\text{\\textit{$\\supseteq$.} $[7, 10) \\subseteq \\overline{[7, 10)}$ by taking constant sequences. For} \\\\
                  \\text{the point $10$: take $a_k = 10 - \\frac{1}{k}$. Then $a_k \\in [7, 10)$ for all $k \\geq 1$} \\\\
                  \\text{and $\\lim_{k \\to \\infty} a_k = 10$, so $10 \\in \\overline{[7, 10)}$. Hence} \\\\
                  \\text{$\\overline{[7, 10)} \\supseteq [7, 10]$.} \\\\[0.5em]
                  \\text{\\textit{$\\subseteq$.} Let $x \\in \\overline{[7, 10)}$. Then there is $(a_k) \\subseteq [7, 10)$ with} \\\\
                  \\text{$a_k \\to x$; the goal is $x \\in [7, 10]$.} \\\\
                  \\text{We have $7 \\leq a_k < 10$ for all $k$, and limits preserve non-strict} \\\\
                  \\text{inequalities, so $7 \\leq \\lim_{k \\to \\infty} a_k = x \\leq 10$.} \\\\
                  \\text{(The strict $a_k < 10$ only survives as $x \\leq 10$; that is exactly} \\\\
                  \\text{how $10$ gets in.)} \\\\[0.5em]
                  \\text{So $\\overline{[7, 10)} = [7, 10]$.} \\ \\blacksquare`,
      },
    ],
  },
  {
    number: 15,
    chapter: 4,
    section: 3,
    term: "Dense",
    definition: `\\text{A set } A \\text{ is dense in } B \\text{ if } A \\subseteq B \\subseteq \\overline{A}. \\\\[1em]
                 \\text{e.g. } \\mathbb{Q} \\text{ is dense in } \\mathbb{R}, \\text{ since } \\overline{\\mathbb{Q}} = \\mathbb{R}.`,
    examples: [
      {
        title: "ℚ is dense in ℝ",
        content: `\\text{We show $\\overline{\\mathbb{Q}} = \\mathbb{R}$. Let $y \\in \\mathbb{R}$. For each $k$, there is a rational} \\\\
                  \\text{$q_k$ with $y - \\frac{1}{k} < q_k < y$ (density of $\\mathbb{Q}$ in $\\mathbb{R}$).} \\\\
                  \\text{Then $|q_k - y| < \\frac{1}{k}$, so $\\lim_{k \\to \\infty} q_k = y$ and $y \\in \\overline{\\mathbb{Q}}$.}`,
      },
    ],
  },
  {
    number: 16,
    chapter: 4,
    section: 3,
    term: "The Ball",
    definition: `\\text{The ball about } \\mathbf{a} \\in \\mathbb{R}^n \\text{ of radius } r \\text{ is the set} \\\\
                 B_r(\\mathbf{a}) := \\{ \\mathbf{x} \\in \\mathbb{R}^n \\mid \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r \\}.`,
  },
  {
    number: 17,
    chapter: 4,
    section: 3,
    term: "Open",
    definition: `\\text{A set } U \\subseteq \\mathbb{R}^n \\text{ is open if} \\\\
                 \\forall \\mathbf{a} \\in U,\\ \\exists r = r(\\mathbf{a}) > 0,\\ [[definition 16|$B_r(\\mathbf{a})$]] \\subseteq U. \\\\[1em]
                 \\text{\\textit{Negation.}} \\\\
                 \\begin{aligned}
                   U \\text{ is not open} &\\iff \\exists \\mathbf{a} \\in U,\\ \\forall r > 0,\\ B_r(\\mathbf{a}) \\not\\subseteq U \\\\
                   &\\iff \\exists \\mathbf{a} \\in U,\\ \\forall r > 0,\\ \\exists \\mathbf{b} \\in B_r(\\mathbf{a}) \\\\
                   &\\qquad \\text{such that } \\mathbf{b} \\notin U.
                 \\end{aligned}`,
    examples: [
      {
        title: "∅ and ℝⁿ are open",
        content: `\\text{$\\emptyset$ vacuously. For $\\mathbb{R}^n$: let $\\mathbf{a} \\in \\mathbb{R}^n$ and $r = 1 > 0$; then} \\\\
                  \\text{$B_1(\\mathbf{a}) \\subseteq \\mathbb{R}^n$.}`,
      },
      {
        title: "Open intervals, and a segment that is not open",
        content: `\\text{$(a, b) \\subseteq \\mathbb{R}$ is open in $\\mathbb{R}$: for $x \\in (a, b)$, take} \\\\
                  \\text{$r = \\min\\{x - a, b - x\\}$.} \\\\[0.5em]
                  \\text{But the segment $\\{(x, 0) : a < x < b\\} \\subseteq \\mathbb{R}^2$ is \\textit{not} open in} \\\\
                  \\text{$\\mathbb{R}^2$: every ball $B_r((x, 0))$ contains the point $(x, \\frac{r}{2})$, which is} \\\\
                  \\text{not on the segment.}`,
      },
      {
        title: "Balls are open",
        content: `\\text{For any $R > 0$ and $\\mathbf{a} \\in \\mathbb{R}^n$, the ball $B_R(\\mathbf{a})$ is an open set} \\\\
                  \\text{in $\\mathbb{R}^n$.} \\\\[0.5em]
                  \\text{\\textit{Sketch.} For $\\mathbf{x} \\in B_R(\\mathbf{a})$, the distance from $\\mathbf{x}$ to the edge of the} \\\\
                  \\text{ball is $R - \\lVert \\mathbf{x} - \\mathbf{a} \\rVert > 0$. A ball of that radius around $\\mathbf{x}$ fits} \\\\
                  \\text{inside $B_R(\\mathbf{a})$.} \\\\[1em]
                  \\text{\\textit{Proof.}} \\\\
                  \\text{Let $\\mathbf{x} \\in B_R(\\mathbf{a})$ and set $r = R - \\lVert \\mathbf{x} - \\mathbf{a} \\rVert$. Since $\\lVert \\mathbf{x} - \\mathbf{a} \\rVert < R$,} \\\\
                  \\text{$r > 0$. Let $\\mathbf{y} \\in B_r(\\mathbf{x})$. By the [[theorem 3|triangle inequality]],} \\\\
                  \\lVert \\mathbf{y} - \\mathbf{a} \\rVert \\leq \\lVert \\mathbf{y} - \\mathbf{x} \\rVert + \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r + \\lVert \\mathbf{x} - \\mathbf{a} \\rVert = R. \\\\
                  \\text{So $\\mathbf{y} \\in B_R(\\mathbf{a})$. Thus $B_r(\\mathbf{x}) \\subseteq B_R(\\mathbf{a})$, and $B_R(\\mathbf{a})$ is open.} \\ \\blacksquare`,
      },
      {
        title: "Non-example: neither open nor closed",
        content: `\\text{There are sets that are neither open nor closed, e.g. $[0, 1)$.} \\\\
                  \\text{Note $\\overline{[0, 1)} = [0, 1] \\neq [0, 1)$, so $[0, 1)$ is not closed.} \\\\
                  \\text{And for any $r > 0$, $B_r(0) = (-r, r) \\not\\subseteq [0, 1)$ (it contains $-\\frac{r}{2}$),} \\\\
                  \\text{so $[0, 1)$ is not open.} \\\\
                  \\text{More generally, $[a, b)$ is neither open nor closed in $\\mathbb{R}$ for $a < b$.}`,
      },
    ],
  },
  {
    number: 18,
    chapter: 4,
    section: 3,
    term: "Interior",
    definition: `\\text{The interior of a set } X \\subseteq \\mathbb{R}^n \\text{ is the largest} \\\\
                 \\text{[[definition 17|open]] set contained in } X, \\text{ and is denoted } \\operatorname{int}(X).`,
  },
  {
    number: 19,
    chapter: 4,
    section: 4,
    term: "Compact",
    definition: `K \\subseteq \\mathbb{R}^n \\text{ is compact if} \\\\
                 \\forall (\\mathbf{x}_n) \\subseteq K,\\ \\exists (\\mathbf{x}_{n_m}) \\subseteq K \\text{ such that } \\lim_{m \\to \\infty} \\mathbf{x}_{n_m} = \\mathbf{x} \\in K.`,
    examples: [
      {
        title: "(0, 1] is not compact",
        content: `\\text{Take $S = (0, 1]$ and $x_k = \\frac{1}{k}$ for $k \\in \\mathbb{N}$.} \\\\
                  \\text{Then $x_k \\to 0$, so every subsequence of $(x_k)$ must also} \\\\
                  \\text{converge to $0$.} \\\\
                  \\text{Note $0 \\notin S$. So $S$ is not cpt.} \\\\
                  \\text{Notice that $S$ is also not [[definition 13|closed]].}`,
      },
      {
        title: "ℕ is not compact",
        content: `\\text{Take $S = \\mathbb{N}$ and $x_k = k$ for $k \\in \\mathbb{N}$.} \\\\
                  \\text{Since every subsequence satisfies $x_{k_j} = k_j \\geq j$, every} \\\\
                  \\text{subsequence is unbounded, so no subsequence converges.} \\\\
                  \\text{So $S$ is not cpt.} \\\\
                  \\text{Notice that $S$ is also not [[definition 20|bounded]].}`,
      },
    ],
  },
  {
    number: 20,
    chapter: 4,
    section: 4,
    term: "Bounded",
    definition: `S \\subseteq \\mathbb{R}^n \\text{ is bounded if } \\exists R > 0 \\text{ such that } S \\subseteq [[definition 16|$B_R(\\mathbf{0})$]]. \\\\[0.5em]
                 \\text{Recall, } B_R(\\mathbf{0}) = \\{ \\mathbf{x} \\in \\mathbb{R}^n \\mid \\lVert \\mathbf{x} \\rVert < R \\}.`,
  },
  {
    number: 21,
    chapter: 4,
    section: 4,
    term: "The Cube",
    definition: `\\text{The set} \\\\
                 \\begin{aligned}
                   [a, b]^n &= [a, b] \\times \\cdots \\times [a, b] \\quad n\\text{-times} \\\\
                   &= \\{ \\mathbf{x} \\in \\mathbb{R}^n : x_m \\in [a, b], \\text{ for } m = 1, \\ldots, n \\} \\\\
                   &= \\{ \\mathbf{x} \\in \\mathbb{R}^n : \\text{each coordinate of } \\mathbf{x} \\text{ is in } [a, b] \\}
                 \\end{aligned} \\\\
                 \\text{is called the $n^{\\text{th}}$-dimensional cube.}`,
  },
  {
    number: 22,
    chapter: 5,
    section: 1,
    term: "Limit of a Function",
    definition: `\\text{Let $S \\subseteq \\mathbb{R}^n$ and $f : S \\to \\mathbb{R}^m$.} \\\\
                 \\text{Let $\\mathbf{a}$ be a [[definition 12|limit point]] of $S \\setminus \\{\\mathbf{a}\\}$.} \\\\
                 \\text{Then a point $\\mathbf{v} \\in \\mathbb{R}^m$ is the limit of $f$ at $\\mathbf{a}$ if} \\\\
                 \\forall \\varepsilon > 0,\\ \\exists r > 0 \\text{ such that } \\lVert f(\\mathbf{x}) - \\mathbf{v} \\rVert < \\varepsilon \\\\
                 \\text{whenever } 0 < \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r \\text{ and } \\mathbf{x} \\in S. \\\\
                 \\text{We write } \\lim_{\\mathbf{x} \\to \\mathbf{a}} f(\\mathbf{x}) = \\mathbf{v}.`,
    examples: [
      {
        title: "The Heaviside function has no limit at 0",
        content: `\\text{The Heaviside function } H(x) = \\begin{cases} 0, & x < 0 \\\\ 1, & x \\geq 0. \\end{cases} \\\\
                  \\lim_{x \\to 0} H(x) \\text{ DNE.} \\\\[1em]
                  \\text{\\textit{Sol.}} \\\\
                  \\text{WTS the def of limit does not hold for $\\lim_{x \\to 0} H(x)$.} \\\\
                  \\text{That is, we WTS} \\\\
                  \\forall L \\in \\mathbb{R}\\ \\exists \\varepsilon > 0,\\ \\forall r > 0,\\ \\exists x \\in \\mathbb{R} \\text{ s.t.} \\\\
                  0 < |x - 0| < r \\text{ and } |H(x) - L| \\geq \\varepsilon, \\\\
                  \\text{or WTS BWOC $\\nexists L \\in \\mathbb{R}$ that satisfies the definition.} \\\\
                  \\text{In this example we proceed BWOC.} \\\\
                  \\text{Suppose $\\lim_{x \\to 0} H(x) = L$ for some $L \\in \\mathbb{R}$. Then} \\\\
                  \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall x,\\ 0 < |x - 0| < r \\implies |H(x) - L| < \\varepsilon. \\\\
                  \\text{Visually we can see $H(x)$ goes from $0$ to $1$ across the origin.} \\\\
                  \\text{So we want an $\\varepsilon \\in (0, 1)$ for our contradiction.} \\\\
                  \\text{In particular, for $\\varepsilon = \\frac{1}{2}$, $\\exists r > 0$, $\\forall x$, $0 < |x - 0| < r$ we} \\\\
                  \\text{have $|H(x) - L| < \\frac{1}{2}$.} \\\\
                  \\text{Now we pick two points one on the lower leg $x_1$ and one on} \\\\
                  \\text{the upper leg $x_2$. Specifically, take $x_1 = -\\frac{r}{2}$ and $x_2 = \\frac{r}{2}$.} \\\\
                  \\text{So $|H(x_1) - L| < \\frac{1}{2}$ and $|H(x_2) - L| < \\frac{1}{2}$} \\\\
                  \\begin{aligned}
                  &\\iff |0 - L| < \\tfrac{1}{2} \\text{ and } |1 - L| < \\tfrac{1}{2} \\\\
                  &\\iff -\\tfrac{1}{2} < L < \\tfrac{1}{2} \\text{ and } -\\tfrac{1}{2} < L - 1 < \\tfrac{1}{2} \\\\
                  &\\iff -\\tfrac{1}{2} < L < \\tfrac{1}{2} \\text{ and } \\tfrac{1}{2} < L < \\tfrac{3}{2}.
                  \\end{aligned} \\\\
                  \\text{So $L \\in (-\\frac{1}{2}, \\frac{1}{2}) \\cap (\\frac{1}{2}, \\frac{3}{2}) = \\emptyset$, a contradiction!} \\ \\blacksquare \\\\[1em]
                  \\text{\\textit{Another Solution.}} \\\\
                  \\text{WTS $\\lim_{x \\to 0} H(x)$ DNE.} \\\\
                  \\text{BWOC suppose $\\exists L \\in \\mathbb{R}$ s.t. $\\lim_{x \\to 0} H(x) = L$. So} \\\\
                  \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall x \\in \\mathbb{R},\\ 0 < |x - 0| < r \\implies |H(x) - L| < \\varepsilon. \\\\
                  \\text{Since $H(x)$ jumps from $0$ to $1$ we want our $\\varepsilon$ ball to be} \\\\
                  \\text{between $0$ and $1$.} \\\\
                  \\text{In particular, for $\\varepsilon = \\frac{1}{2}$, $\\exists r > 0$, $\\forall x \\in \\mathbb{R}$,} \\\\
                  0 < |x - 0| < r \\implies |H(x) - L| < \\tfrac{1}{2}. \\\\
                  \\text{Now take $x_1 = -\\frac{r}{2}$ and $x_2 = \\frac{r}{2}$.} \\\\
                  \\text{So $|H(x_1) - L| < \\frac{1}{2}$ and $|H(x_2) - L| < \\frac{1}{2}$} \\\\
                  \\iff |0 - L| < \\tfrac{1}{2} \\text{ and } |1 - L| < \\tfrac{1}{2}. \\\\
                  \\text{But by [[theorem 3|triangle inequality]],} \\\\
                  \\begin{aligned}
                  1 = |1 - 0| = |1 - L + L - 0| &\\leq |1 - L| + |L - 0| \\\\
                  &= |H(x_2) - L| + |L - H(x_1)| \\\\
                  &< \\tfrac{1}{2} + \\tfrac{1}{2} = 1.
                  \\end{aligned} \\\\
                  \\text{Thus, $\\lim_{x \\to 0} H(x)$ DNE.} \\ \\blacksquare`,
      },
      {
        title: "x²/(x² + y²)",
        content: `\\text{Consider $f : \\mathbb{R}^2 \\to \\mathbb{R}$ defined by} \\\\
                  f(x, y) = \\begin{cases} \\dfrac{x^2}{x^2 + y^2} & \\text{if } (x, y) \\neq (0, 0) \\\\ 0 & \\text{if } (x, y) = (0, 0). \\end{cases} \\\\
                  \\text{1. Show $f$ is cts on $\\mathbb{R}^2 \\setminus \\{\\mathbf{0}\\}$.} \\\\
                  \\text{2. Show $\\lim_{\\mathbf{x} \\to \\mathbf{0}} f(\\mathbf{x})$ DNE.} \\\\[1em]
                  \\text{\\textit{Proof of (1).}} \\\\
                  \\text{Let $\\mathbf{a} = (p, q) \\in \\mathbb{R}^2 \\setminus \\{\\mathbf{0}\\}$. WTS $\\forall \\varepsilon > 0$, $\\exists r > 0$,} \\\\
                  \\text{$\\forall \\mathbf{x} = (y, z) \\in \\mathbb{R}^2 \\setminus \\{\\mathbf{0}\\}$ with $\\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r$, we have} \\\\
                  \\text{$|f(\\mathbf{x}) - f(\\mathbf{a})| < \\varepsilon$.} \\\\[0.5em]
                  \\text{[Scratch.} \\\\
                  \\begin{aligned}
                  |f(\\mathbf{x}) - f(\\mathbf{a})| &= \\left| \\frac{y^2}{y^2 + z^2} - \\frac{p^2}{p^2 + q^2} \\right| \\\\
                  &= \\left| \\frac{y^2(p^2 + q^2) - p^2(y^2 + z^2)}{(y^2 + z^2)(p^2 + q^2)} \\right| \\\\
                  &= \\frac{|y^2 q^2 - z^2 p^2|}{\\lVert \\mathbf{x} \\rVert^2 \\lVert \\mathbf{a} \\rVert^2}.
                  \\end{aligned} \\\\
                  \\text{Since $\\mathbf{a}$ fixed and $\\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r$,} \\\\
                  \\lVert \\mathbf{a} \\rVert \\leq \\lVert \\mathbf{x} - \\mathbf{a} \\rVert + \\lVert \\mathbf{x} \\rVert < r + \\lVert \\mathbf{x} \\rVert \\implies \\lVert \\mathbf{a} \\rVert - r < \\lVert \\mathbf{x} \\rVert. \\\\
                  \\text{So for $r < \\frac{\\lVert \\mathbf{a} \\rVert}{2}$ we have} \\\\
                  \\lVert \\mathbf{a} \\rVert - r > \\lVert \\mathbf{a} \\rVert - \\frac{\\lVert \\mathbf{a} \\rVert}{2} = \\frac{\\lVert \\mathbf{a} \\rVert}{2}, \\text{ so } \\frac{\\lVert \\mathbf{a} \\rVert}{2} < \\lVert \\mathbf{x} \\rVert. \\\\
                  \\text{Also since $\\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r$, $|y - p| < r$ and $|z - q| < r$, because} \\\\
                  \\text{this is analogous to saying the distance between vectors} \\\\
                  \\text{being bounded implies their corresponding components} \\\\
                  \\text{have bounded distance.} \\\\
                  \\text{Then $y^2 q^2 - z^2 p^2 = (y^2 - p^2) q^2 - (z^2 - q^2) p^2$, and} \\\\
                  |y^2 - p^2| = |y - p| \\, |y + p| < r(r + 2\\lVert \\mathbf{a} \\rVert), \\\\
                  \\text{using $|y + p| \\leq |y - p| + 2|p|$ and $|p| \\leq \\lVert \\mathbf{a} \\rVert$.} \\\\
                  \\text{Same for $|z^2 - q^2|$. So for $r \\leq 1$,} \\\\
                  |y^2 q^2 - z^2 p^2| < r(1 + 2\\lVert \\mathbf{a} \\rVert) \\lVert \\mathbf{a} \\rVert^2, \\text{ and} \\\\
                  |f(\\mathbf{x}) - f(\\mathbf{a})| < \\frac{4(1 + 2\\lVert \\mathbf{a} \\rVert)}{\\lVert \\mathbf{a} \\rVert^2} r.] \\\\[0.5em]
                  \\text{Choose } r = \\min\\left\\{ 1, \\frac{\\lVert \\mathbf{a} \\rVert}{2}, \\frac{\\varepsilon \\lVert \\mathbf{a} \\rVert^2}{4(1 + 2\\lVert \\mathbf{a} \\rVert)} \\right\\}. \\\\
                  \\text{Then for $\\mathbf{x} \\neq \\mathbf{0}$ with $\\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r$, by the scratch work} \\\\
                  |f(\\mathbf{x}) - f(\\mathbf{a})| < \\frac{4(1 + 2\\lVert \\mathbf{a} \\rVert)}{\\lVert \\mathbf{a} \\rVert^2} r \\leq \\varepsilon. \\\\
                  \\text{So $f$ is cts on $\\mathbb{R}^2 \\setminus \\{\\mathbf{0}\\}$.} \\ \\blacksquare \\\\[1em]
                  \\text{\\textit{Proof of (2).}} \\\\
                  \\text{Note $f(x, 0) = 1$ for $x \\neq 0$ and $f(0, y) = 0$ for $y \\neq 0$: the} \\\\
                  \\text{function is $1$ along the $x$-axis and $0$ along the $y$-axis, the} \\\\
                  \\text{same jump as the [[definition 22|Heaviside function]].} \\\\[0.5em]
                  \\text{Suppose $\\lim_{\\mathbf{x} \\to \\mathbf{0}} f(\\mathbf{x}) = L$. With $\\varepsilon = \\frac{1}{2}$, there is $r > 0$} \\\\
                  \\text{such that $0 < \\lVert \\mathbf{x} \\rVert < r \\implies |f(\\mathbf{x}) - L| < \\frac{1}{2}$.} \\\\
                  \\text{Take $\\mathbf{x}_1 = (\\frac{r}{2}, 0)$ and $\\mathbf{x}_2 = (0, \\frac{r}{2})$. Both satisfy $0 < \\lVert \\mathbf{x} \\rVert < r$,} \\\\
                  \\text{and $f(\\mathbf{x}_1) = 1$, $f(\\mathbf{x}_2) = 0$. Then} \\\\
                  \\begin{aligned}
                  1 = |1 - 0| &\\leq |1 - L| + |L - 0| \\\\
                  &= |f(\\mathbf{x}_1) - L| + |L - f(\\mathbf{x}_2)| \\\\
                  &< \\tfrac{1}{2} + \\tfrac{1}{2} = 1,
                  \\end{aligned} \\\\
                  \\text{a contradiction. So $\\lim_{\\mathbf{x} \\to \\mathbf{0}} f(\\mathbf{x})$ DNE.} \\ \\blacksquare`,
      },
    ],
  },
  {
    number: 23,
    chapter: 5,
    section: 1,
    term: "Continuous at a Point",
    definition: `\\text{Let $S \\subseteq \\mathbb{R}^n$ and $f : S \\to \\mathbb{R}^m$.} \\\\
                 \\text{$f$ is continuous at $\\mathbf{a} \\in S$ if} \\\\
                 \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall \\mathbf{x} \\in S, \\\\
                 \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r \\implies \\lVert f(\\mathbf{x}) - f(\\mathbf{a}) \\rVert < \\varepsilon.`,
  },
  {
    number: 24,
    chapter: 5,
    section: 1,
    term: "Continuous on a Set",
    definition: `\\text{Let $S \\subseteq \\mathbb{R}^n$ and $f : S \\to \\mathbb{R}^m$.} \\\\
                 \\text{$f$ is continuous on $S$ if} \\\\
                 \\forall \\mathbf{a} \\in S,\\ \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall \\mathbf{x} \\in S, \\\\
                 \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r \\implies \\lVert f(\\mathbf{x}) - f(\\mathbf{a}) \\rVert < \\varepsilon.`,
    examples: [
      {
        title: "1/‖x‖ is continuous",
        content: `\\text{Define $f : \\mathbb{R}^n \\setminus \\{\\mathbf{0}\\} \\to \\mathbb{R}$ by $f(\\mathbf{x}) = \\frac{1}{\\lVert \\mathbf{x} \\rVert}$.} \\\\
                  \\text{Show $f$ cts on its domain.} \\\\[1em]
                  \\text{\\textit{Goal.}} \\\\
                  \\text{WTS } \\forall \\mathbf{a} \\in \\mathbb{R}^n \\setminus \\{\\mathbf{0}\\},\\ \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall \\mathbf{x} \\in \\mathbb{R}^n \\setminus \\{\\mathbf{0}\\}, \\\\
                  \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r \\implies |f(\\mathbf{x}) - f(\\mathbf{a})| < \\varepsilon. \\\\
                  \\text{Take $\\mathbf{a} \\in \\mathbb{R}^n \\setminus \\{\\mathbf{0}\\}$ and $\\varepsilon > 0$ arbitrary. Goal is to choose} \\\\
                  \\text{$r > 0$ s.t. $\\forall \\mathbf{x} \\in \\mathbb{R}^n \\setminus \\{\\mathbf{0}\\}$,} \\\\
                  \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r \\implies |f(\\mathbf{x}) - f(\\mathbf{a})| < \\varepsilon. \\\\[1em]
                  \\text{\\textit{Scratch.}} \\\\
                  \\begin{aligned}
                  |f(\\mathbf{x}) - f(\\mathbf{a})| &= \\left| \\frac{1}{\\lVert \\mathbf{x} \\rVert} - \\frac{1}{\\lVert \\mathbf{a} \\rVert} \\right| = \\frac{\\big| \\lVert \\mathbf{a} \\rVert - \\lVert \\mathbf{x} \\rVert \\big|}{\\lVert \\mathbf{x} \\rVert \\lVert \\mathbf{a} \\rVert} \\\\
                  &\\leq \\frac{\\lVert \\mathbf{x} - \\mathbf{a} \\rVert}{\\lVert \\mathbf{x} \\rVert \\lVert \\mathbf{a} \\rVert} \\quad \\text{([[exercise 3|reverse triangle inequality]])}.
                  \\end{aligned} \\\\
                  \\text{Need a lower bound on $\\lVert \\mathbf{x} \\rVert$: $\\lVert \\mathbf{x} \\rVert \\geq \\lVert \\mathbf{a} \\rVert - \\lVert \\mathbf{x} - \\mathbf{a} \\rVert$, so if} \\\\
                  \\text{$r \\leq \\frac{\\lVert \\mathbf{a} \\rVert}{2}$ then $\\lVert \\mathbf{x} \\rVert > \\frac{\\lVert \\mathbf{a} \\rVert}{2}$ and} \\\\
                  |f(\\mathbf{x}) - f(\\mathbf{a})| < \\frac{2r}{\\lVert \\mathbf{a} \\rVert^2}, \\\\
                  \\text{which is $\\leq \\varepsilon$ when $r \\leq \\frac{\\varepsilon \\lVert \\mathbf{a} \\rVert^2}{2}$.} \\\\[1em]
                  \\text{\\textit{Proof.}} \\\\
                  \\text{Choose } r = \\min\\left\\{ \\frac{\\lVert \\mathbf{a} \\rVert}{2}, \\frac{\\varepsilon \\lVert \\mathbf{a} \\rVert^2}{2} \\right\\} > 0. \\\\
                  \\text{Let $\\mathbf{x} \\in \\mathbb{R}^n \\setminus \\{\\mathbf{0}\\}$ with $\\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r$. Then} \\\\
                  \\text{$\\lVert \\mathbf{x} \\rVert \\geq \\lVert \\mathbf{a} \\rVert - \\lVert \\mathbf{x} - \\mathbf{a} \\rVert > \\frac{\\lVert \\mathbf{a} \\rVert}{2}$, so} \\\\
                  |f(\\mathbf{x}) - f(\\mathbf{a})| \\leq \\frac{\\lVert \\mathbf{x} - \\mathbf{a} \\rVert}{\\lVert \\mathbf{x} \\rVert \\lVert \\mathbf{a} \\rVert} < \\frac{2r}{\\lVert \\mathbf{a} \\rVert^2} \\leq \\varepsilon. \\\\
                  \\text{Hence $f$ is cts on $\\mathbb{R}^n \\setminus \\{\\mathbf{0}\\}$.} \\ \\blacksquare`,
      },
      {
        title: "e^(−1/x) is continuous",
        content: `\\text{Show that } f(x) = \\begin{cases} 0 & x \\leq 0 \\\\ e^{-1/x} & x > 0 \\end{cases} \\text{ is cts on $\\mathbb{R}$.} \\\\[1em]
                  \\text{\\textit{Case 1: a < 0.}} \\\\
                  \\text{Let $\\varepsilon > 0$.} \\\\
                  \\text{[Scratch. $|f(x) - f(a)| = |0 - 0| = 0$ as long as $x < 0$, so we need} \\\\
                  \\text{$r$ small enough that $|x - a| < r$ forces $x < 0$.]} \\\\
                  \\text{Choose $r = |a|$. If $|x - a| < r$, then $x < a + |a| = 0$, so} \\\\
                  |f(x) - f(a)| = |0 - 0| = 0 < \\varepsilon. \\\\[1em]
                  \\text{\\textit{Case 2: a > 0.}} \\\\
                  \\text{For $x > 0$, $f = g \\circ h$ with $h(x) = -\\frac{1}{x}$ and $g(t) = e^t$, which} \\\\
                  \\text{are both cts ($h$ as in the [[definition 24|previous example]] with $n = 1$).} \\\\
                  \\text{By composition, $f$ is cts at $a$ (and $(0, \\infty)$ contains a ball} \\\\
                  \\text{around $a$, so the values for $x \\leq 0$ don't matter).} \\\\[1em]
                  \\text{\\textit{Case 3: a = 0.}} \\\\
                  \\text{Let $\\varepsilon > 0$. Since $0 \\leq f(x) < 1$, if $\\varepsilon \\geq 1$ any $r$ works, so} \\\\
                  \\text{assume $0 < \\varepsilon < 1$.} \\\\
                  \\text{[Scratch. For $x > 0$: } e^{-1/x} < \\varepsilon \\iff -\\frac{1}{x} < \\ln \\varepsilon \\iff x < -\\frac{1}{\\ln \\varepsilon}.] \\\\
                  \\text{Choose $r = -\\frac{1}{\\ln \\varepsilon} > 0$ and let $|x| < r$.} \\\\
                  \\text{If $x \\leq 0$, $|f(x) - f(0)| = 0 < \\varepsilon$.} \\\\
                  \\text{If $x > 0$, then $-\\frac{1}{x} < \\ln \\varepsilon$, so} \\\\
                  |f(x) - f(0)| = e^{-1/x} < e^{\\ln \\varepsilon} = \\varepsilon. \\\\[0.5em]
                  \\text{Hence $f$ is cts on $\\mathbb{R}$.} \\ \\blacksquare`,
      },
    ],
  },
  {
    number: 25,
    chapter: 5,
    section: 1,
    term: "Discontinuous at a Point",
    definition: `\\text{Let $S \\subseteq \\mathbb{R}^n$ and $f : S \\to \\mathbb{R}^m$.} \\\\
                 \\text{$f$ is discontinuous at $\\mathbf{a} \\in S$ if $f$ is not [[definition 23|continuous at]] $\\mathbf{a}$.} \\\\
                 \\text{That is,} \\\\
                 \\exists \\varepsilon > 0,\\ \\forall r > 0,\\ \\exists \\mathbf{x} \\in S \\text{ such that} \\\\
                 \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r \\text{ and } \\lVert f(\\mathbf{x}) - f(\\mathbf{a}) \\rVert \\geq \\varepsilon.`,
    examples: [
      {
        title: "Characteristic functions",
        content: `\\text{For any $A \\subseteq \\mathbb{R}^n$, the characteristic function of $A$ is} \\\\
                  \\chi_A : \\mathbb{R}^n \\to \\mathbb{R}, \\quad \\chi_A(\\mathbf{x}) = \\begin{cases} 1, & \\mathbf{x} \\in A \\\\ 0, & \\mathbf{x} \\notin A. \\end{cases} \\\\
                  \\text{Show that $\\chi_A$ is cts on $\\operatorname{int}(A)$ and $\\operatorname{int}(A^c)$ but discts} \\\\
                  \\text{on $\\partial A = \\overline{A} \\cap \\overline{A^c}$.} \\\\[1em]
                  \\text{\\textit{Cts on $\\operatorname{int}(A)$.}} \\\\
                  \\text{First, WTS $\\chi_A$ is cts on $\\operatorname{int}(A)$. That is, WTS} \\\\
                  \\forall \\mathbf{a} \\in \\operatorname{int}(A),\\ \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall \\mathbf{x} \\in \\mathbb{R}^n, \\\\
                  \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r \\implies |\\chi_A(\\mathbf{x}) - \\chi_A(\\mathbf{a})| < \\varepsilon. \\\\
                  \\text{Let $\\mathbf{a} \\in \\operatorname{int}(A)$ and $\\varepsilon > 0$. Since $\\operatorname{int}(A)$ is open, $\\exists r > 0$} \\\\
                  \\text{s.t. $B_r(\\mathbf{a}) \\subseteq \\operatorname{int}(A)$.} \\\\
                  \\text{So $\\forall \\mathbf{x} \\in \\mathbb{R}^n$ with $\\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r$, we have $\\mathbf{x} \\in \\operatorname{int}(A) \\subseteq A$.} \\\\
                  \\text{So $|\\chi_A(\\mathbf{x}) - \\chi_A(\\mathbf{a})| = |1 - 1| = 0 < \\varepsilon$.} \\\\
                  \\text{Hence, $\\chi_A$ is cts on $\\operatorname{int}(A)$.} \\\\[1em]
                  \\text{\\textit{Cts on $\\operatorname{int}(A^c)$.}} \\\\
                  \\text{Now WTS $\\chi_A$ is cts on $\\operatorname{int}(A^c)$. That is, WTS} \\\\
                  \\forall \\mathbf{a} \\in \\operatorname{int}(A^c),\\ \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall \\mathbf{x} \\in \\mathbb{R}^n \\text{ with } \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r, \\\\
                  \\text{we have } |\\chi_A(\\mathbf{x}) - \\chi_A(\\mathbf{a})| < \\varepsilon. \\\\
                  \\text{Let $\\mathbf{a} \\in \\operatorname{int}(A^c)$ and $\\varepsilon > 0$. Since $\\operatorname{int}(A^c)$ is open, $\\exists r > 0$} \\\\
                  \\text{s.t. $B_r(\\mathbf{a}) \\subseteq \\operatorname{int}(A^c)$.} \\\\
                  \\text{So $\\forall \\mathbf{x} \\in \\mathbb{R}^n$ with $\\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r$, we have $\\mathbf{x} \\in \\operatorname{int}(A^c) \\subseteq A^c$.} \\\\
                  \\text{So $|\\chi_A(\\mathbf{x}) - \\chi_A(\\mathbf{a})| = |0 - 0| = 0 < \\varepsilon$.} \\\\
                  \\text{Hence $\\chi_A$ is cts on $\\operatorname{int}(A^c)$.} \\\\[1em]
                  \\text{\\textit{Discts on $\\partial A$.}} \\\\
                  \\text{Now we proceed to show $\\chi_A$ is discts on $\\partial A = \\overline{A} \\cap \\overline{A^c}$.} \\\\
                  \\text{WTS $\\forall \\mathbf{a} \\in \\partial A = \\overline{A} \\cap \\overline{A^c}$, $\\exists \\varepsilon > 0$, $\\forall r > 0$, $\\exists \\mathbf{x} \\in \\mathbb{R}^n$ s.t.} \\\\
                  \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r \\text{ and } |\\chi_A(\\mathbf{x}) - \\chi_A(\\mathbf{a})| \\geq \\varepsilon. \\\\
                  \\text{Similarly to [[definition 22|past example]], our function maps to $0$ and $1$, so} \\\\
                  \\text{we will use an $\\varepsilon$ smaller than $1$ to show the jump.} \\\\
                  \\text{Let $\\mathbf{a} \\in \\partial A$ and let $\\varepsilon = \\frac{1}{2}$. Let $r > 0$ be arbitrary.} \\\\[0.5em]
                  \\text{We claim $B_r(\\mathbf{a})$ has points in $A$ and points in $A^c$.} \\\\
                  \\text{Since $\\mathbf{a} \\in \\overline{A}$, $\\exists (\\mathbf{x}_k) \\subseteq A$, $\\mathbf{x}_k \\to \\mathbf{a}$. So $\\exists N \\in \\mathbb{N}$, $\\forall k \\geq N$,} \\\\
                  \\text{$\\lVert \\mathbf{x}_k - \\mathbf{a} \\rVert < r$. That is, $\\exists N \\in \\mathbb{N}$, $\\forall k \\geq N$, $\\mathbf{x}_k \\in B_r(\\mathbf{a})$.} \\\\
                  \\text{Similarly, $\\mathbf{a} \\in \\overline{A^c}$, so $\\exists (\\mathbf{y}_k) \\subseteq A^c$, $\\mathbf{y}_k \\to \\mathbf{a}$. So $\\exists N \\in \\mathbb{N}$,} \\\\
                  \\text{$\\forall k \\geq N$, $\\lVert \\mathbf{y}_k - \\mathbf{a} \\rVert < r$.} \\\\
                  \\text{In particular, $\\exists N \\in \\mathbb{N}$, $\\forall k \\geq N$, $\\mathbf{y}_k \\in B_r(\\mathbf{a})$.} \\\\
                  \\text{Therefore, $B_r(\\mathbf{a})$ has points in $A$ and points in $A^c$.} \\\\
                  \\text{Now we check the def of discts on both cases.} \\\\[0.5em]
                  \\text{\\textit{Case 1: $\\mathbf{a} \\in A$.} Then since $\\mathbf{a} \\in \\partial A = \\overline{A} \\cap \\overline{A^c}$, $\\mathbf{a} \\in \\overline{A^c}$.} \\\\
                  \\text{So by the claim $\\exists \\mathbf{y} \\in B_r(\\mathbf{a})$ with $\\mathbf{y} \\in A^c$.} \\\\
                  \\text{Therefore, $|\\chi_A(\\mathbf{y}) - \\chi_A(\\mathbf{a})| = |0 - 1| = 1 \\geq \\frac{1}{2}$.} \\\\[0.5em]
                  \\text{\\textit{Case 2: $\\mathbf{a} \\in A^c$.} Then since $\\mathbf{a} \\in \\partial A$, $\\mathbf{a} \\in \\overline{A}$.} \\\\
                  \\text{By our claim, $\\exists \\mathbf{x} \\in B_r(\\mathbf{a})$ with $\\mathbf{x} \\in A$.} \\\\
                  \\text{So $|\\chi_A(\\mathbf{x}) - \\chi_A(\\mathbf{a})| = |1 - 0| = 1 \\geq \\frac{1}{2}$.} \\\\[0.5em]
                  \\text{Hence, $\\forall \\mathbf{a} \\in \\partial A$, $\\exists \\varepsilon > 0$, $\\forall r > 0$, $\\exists \\mathbf{x} \\in B_r(\\mathbf{a})$,} \\\\
                  |\\chi_A(\\mathbf{x}) - \\chi_A(\\mathbf{a})| \\geq \\varepsilon. \\\\
                  \\text{So $\\chi_A$ is discts at $\\partial A$.} \\ \\blacksquare`,
      },
    ],
  },
  {
    number: 26,
    chapter: 5,
    section: 1,
    term: "Isolated Point",
    definition: `\\mathbf{a} \\in S \\text{ is an isolated point if } \\exists r > 0 \\text{ such that} \\\\
                 [[definition 16|$B_r(\\mathbf{a})$]] \\cap S = \\{ \\mathbf{a} \\}.`,
  },
  {
    number: 27,
    chapter: 5,
    section: 1,
    term: "Lipschitz",
    definition: `\\text{A function $f : (S \\subseteq \\mathbb{R}^n) \\to \\mathbb{R}^m$ is Lipschitz if} \\\\
                 \\exists C > 0 \\text{ such that } \\forall \\mathbf{x}, \\mathbf{y} \\in S,\\ \\lVert f(\\mathbf{x}) - f(\\mathbf{y}) \\rVert \\leq C \\lVert \\mathbf{x} - \\mathbf{y} \\rVert. \\\\
                 \\text{The smallest such $C$ is called the Lipschitz constant.}`,
  },
  {
    number: 28,
    chapter: 5,
    section: 2,
    term: "Removable Singularity",
    definition: `\\text{A removable singularity is a value where the function} \\\\
                 \\text{may be redefined at the point of discontinuity to create a} \\\\
                 \\text{[[definition 24|continuous]] function.}`,
    examples: [
      {
        title: "A one-point spike",
        content: `\\text{$f : \\mathbb{R} \\to \\mathbb{R}$, $f(0) = 1$ and $f(x) = 0$ for $x \\neq 0$.} \\\\[1em]
                  \\text{\\textit{Sol.}} \\\\
                  \\text{This is discts because $\\lim_{x \\to 0} f(x) = 0 \\neq f(0)$.} \\\\[0.5em]
                  \\text{How to show $\\lim_{x \\to 0} f(x) = 0$?} \\\\
                  \\text{[[definition 22|Def of lim]]:} \\\\
                  \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall x \\in \\mathbb{R},\\ 0 < |x - 0| < r \\implies |f(x) - 0| < \\varepsilon. \\\\
                  \\text{Let $\\varepsilon > 0$ and take $r = 1$. Let $x \\in \\mathbb{R}$ s.t. $0 < |x| < r$.} \\\\
                  \\text{Then $|f(x) - 0| = |0 - 0| = 0 < \\varepsilon$.} \\\\
                  \\text{Which completes the proof that $\\lim_{x \\to 0} f(x) = 0$.} \\\\
                  \\text{However, $f(0) = 1 \\neq 0 = \\lim_{x \\to 0} f(x)$.} \\\\
                  \\text{Hence $f$ has a removable singularity at $0$.} \\ \\blacksquare`,
      },
    ],
  },
  {
    number: 29,
    chapter: 5,
    section: 2,
    term: "One-Sided Limits",
    definition: `\\text{The limit of $f$ at $a \\in \\mathbb{R}$ when $x \\in \\mathbb{R}$ approaches $a$ from the} \\\\
                 \\text{right equals $L \\in \\mathbb{R}$ if} \\\\
                 \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall x \\in \\mathbb{R} \\text{ with } a < x < a + r \\implies |f(x) - L| < \\varepsilon. \\\\
                 \\text{In this case we write } \\lim_{x \\to a^+} f(x) = L. \\\\[1em]
                 \\text{The limit of $f$ at $a \\in \\mathbb{R}$ when $x \\in \\mathbb{R}$ approaches $a$ from the} \\\\
                 \\text{left equals $L \\in \\mathbb{R}$ if} \\\\
                 \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall x \\in \\mathbb{R} \\text{ with } a - r < x < a \\implies |f(x) - L| < \\varepsilon. \\\\
                 \\text{In this case we write } \\lim_{x \\to a^-} f(x) = L. \\\\[1em]
                 \\text{Note if $a < x < a + r$ and $a - r < x < a$, then} \\\\
                 x \\in (a - r, a) \\cup (a, a + r) \\iff 0 < |x - a| < r. \\\\
                 \\text{So } \\lim_{x \\to a} f(x) = L \\text{ iff } \\lim_{x \\to a^-} f(x) = L = \\lim_{x \\to a^+} f(x). \\\\[1em]
                 \\text{We may also write} \\\\
                 f(c^-) := \\lim_{x \\to c^-} f(x), \\qquad f(c^+) := \\lim_{x \\to c^+} f(x).`,
  },
  {
    number: 30,
    chapter: 5,
    section: 2,
    term: "Jump Discontinuity",
    definition: `\\text{A function $f$ on $\\mathbb{R}$ has a jump discontinuity at $a$ if} \\\\
                 \\lim_{x \\to a^+} f(x) \\neq \\lim_{x \\to a^-} f(x) \\\\
                 \\text{(both [[definition 29|one-sided limits]] exist).}`,
  },
  {
    number: 31,
    chapter: 5,
    section: 2,
    term: "Piecewise Continuous",
    definition: `\\text{A function $f$ on an interval is piecewise continuous if on every} \\\\
                 \\text{bounded subinterval it has a finite number of} \\\\
                 \\text{discontinuities and all of them are} \\\\
                 \\text{[[definition 30|jump discontinuities]].}`,
    examples: [
      {
        title: "Heaviside function",
        content: `H(x) = \\begin{cases} 0, & x < 0 \\\\ 1, & x \\geq 0 \\end{cases} \\text{ is piecewise cts.} \\\\[0.5em]
                  \\text{For $x \\neq 0$, $H(x)$ is constant, and thus, cts.} \\\\
                  \\text{But $\\lim_{x \\to 0^+} H(x) = 1$ and $\\lim_{x \\to 0^-} H(x) = 0$.}`,
      },
      {
        title: "Ceiling function",
        content: `\\text{$f : \\mathbb{R} \\to \\mathbb{R}$, $f(x) = \\lceil x \\rceil$ is the ceiling function.} \\\\
                  \\text{(Graph: a staircase, $f(x) = k$ on $(k - 1, k]$.)} \\\\
                  \\text{$f$ is piecewise cts and has infinitely many jump} \\\\
                  \\text{discontinuities.}`,
      },
    ],
  },
  {
    number: 32,
    chapter: 5,
    section: 2,
    term: "Infinite Limit",
    definition: `\\text{Let $S \\subseteq \\mathbb{R}^n$, $f : S \\to \\mathbb{R}$. Let $\\mathbf{a} \\in \\overline{S \\setminus \\{\\mathbf{a}\\}}$.} \\\\
                 \\text{The limit of $f$ at $\\mathbf{a}$ is $+\\infty$ if} \\\\
                 \\forall R > 0,\\ \\exists r > 0,\\ \\forall \\mathbf{x} \\in S,\\ 0 < \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r \\\\
                 \\text{we have $f(\\mathbf{x}) > R$.} \\\\
                 \\text{Write $\\lim_{\\mathbf{x} \\to \\mathbf{a}} f(\\mathbf{x}) = +\\infty$.} \\\\
                 \\text{Similarly we can define $\\lim_{\\mathbf{x} \\to \\mathbf{a}} f(\\mathbf{x}) = -\\infty$.}`,
    examples: [
      {
        title: "1/‖x‖ → +∞ at 0",
        content: `\\text{$f : \\mathbb{R}^n \\setminus \\{\\mathbf{0}\\} \\to \\mathbb{R}$, $f(\\mathbf{x}) = \\frac{1}{\\lVert \\mathbf{x} \\rVert}$.} \\\\
                  \\text{In a [[definition 24|previous example]] we showed $f$ is cts on $\\mathbb{R}^n \\setminus \\{\\mathbf{0}\\}$.} \\\\
                  \\text{Now we show $\\lim_{\\mathbf{x} \\to \\mathbf{0}} f(\\mathbf{x}) = +\\infty$.} \\\\[1em]
                  \\text{\\textit{Proof.}} \\\\
                  \\text{Let $R > 0$.} \\\\
                  \\text{[Scratch. We want to conclude with $\\frac{1}{\\lVert \\mathbf{x} \\rVert} > R$, or equivalently,} \\\\
                  \\text{$\\lVert \\mathbf{x} \\rVert < \\frac{1}{R}$.]} \\\\
                  \\text{Let $r = \\frac{1}{R}$. Then for $\\mathbf{x} \\in S$ s.t. $0 < \\lVert \\mathbf{x} - \\mathbf{0} \\rVert < r$, we have} \\\\
                  \\lVert \\mathbf{x} \\rVert < \\frac{1}{R} \\iff R < \\frac{1}{\\lVert \\mathbf{x} \\rVert} = f(\\mathbf{x}). \\\\
                  \\text{Thus, $\\lim_{\\mathbf{x} \\to \\mathbf{0}} f(\\mathbf{x}) = +\\infty$.} \\ \\blacksquare`,
        figure: {
          src: "/one_over_abs_x.png",
          alt: "Graph of y = 1/|x| for -5 ≤ x ≤ 5: both branches shoot up to +∞ as x approaches 0 and flatten toward 0 as |x| grows",
          width: 800,
          height: 800,
          maxWidth: 320,
        },
      },
    ],
  },
  {
    number: 33,
    chapter: 5,
    section: 3,
    term: "Relatively Open",
    definition: `\\text{A subset $V \\subseteq \\mathbb{R}^n$ is open in $S$ if there exists an [[definition 17|open]]} \\\\
                 \\text{set $U \\subseteq \\mathbb{R}^n$ such that $U \\cap S = V$.}`,
    examples: [
      {
        title: "(0, 1] is open in [−1, 1]",
        content: `\\text{$V = (0, 1]$ is not open in $\\mathbb{R}^2$, but $V$ is open in $[-1, 1]$.} \\\\
                  \\text{We can take $B_1(1) \\subseteq \\mathbb{R}^2$ to get} \\\\
                  B_1(1) \\cap [-1, 1] = (0, 1].`,
      },
      {
        title: "(0, 1) is open in ℝ",
        content: `\\text{$V = (0, 1)$ is not open in $\\mathbb{R}^2$, but $V$ is open in $\\mathbb{R}$.} \\\\
                  \\text{We can take $B_{1/2}(\\frac{1}{2})$ to get} \\\\
                  B_{1/2}(\\tfrac{1}{2}) \\cap \\mathbb{R} = (0, 1).`,
      },
    ],
  },
  {
    number: 34,
    chapter: 5,
    section: 3,
    term: "Composition",
    definition: `\\text{Let $S \\subseteq \\mathbb{R}^n$, $T \\subseteq \\mathbb{R}^m$, $f : S \\to T$, $g : T \\to \\mathbb{R}^\\ell$.} \\\\
                 \\text{The composition $g \\circ f$ is the function} \\\\
                 g \\circ f : S \\to \\mathbb{R}^\\ell, \\quad (g \\circ f)(\\mathbf{x}) = g(f(\\mathbf{x})).`,
  },
  {
    number: 35,
    chapter: 5,
    section: 5,
    term: "Uniformly Continuous",
    definition: `\\text{Let $S \\subseteq \\mathbb{R}^n$. A function $f : S \\to \\mathbb{R}^m$ is uniformly continuous} \\\\
                 \\text{(unif cts) if} \\\\
                 \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall \\mathbf{x}, \\mathbf{y} \\in S, \\\\
                 \\lVert \\mathbf{x} - \\mathbf{y} \\rVert < r \\implies \\lVert f(\\mathbf{x}) - f(\\mathbf{y}) \\rVert < \\varepsilon.`,
    examples: [
      {
        title: "Remark (a): unif cts ⇒ cts",
        content: `\\text{Since our choice of $r$ is not dependent on $\\mathbf{y}$, uniform cty} \\\\
                  \\text{implies [[definition 24|cty]].} \\\\[1em]
                  \\text{\\textit{Proof.}} \\\\
                  \\text{Suppose $f : S \\subseteq \\mathbb{R}^n \\to \\mathbb{R}^m$ is unif cts. Then} \\\\
                  \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall \\mathbf{x}, \\mathbf{y} \\in S, \\\\
                  \\lVert \\mathbf{x} - \\mathbf{y} \\rVert < r \\implies \\lVert f(\\mathbf{x}) - f(\\mathbf{y}) \\rVert < \\varepsilon. \\\\
                  \\text{Let $\\mathbf{a} \\in S$. Let $\\varepsilon > 0$ and choose $r > 0$ satisfying $f$ unif cts.} \\\\
                  \\text{Then taking $\\mathbf{y} = \\mathbf{a}$, $\\forall \\mathbf{x} \\in S$,} \\\\
                  \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r \\implies \\lVert f(\\mathbf{x}) - f(\\mathbf{a}) \\rVert < \\varepsilon. \\\\
                  \\text{Therefore, $f$ is cts.} \\ \\blacksquare`,
      },
      {
        title: "Remark (b): not unif cts at a point",
        content: `\\text{$f$ can't be unif cts at a point.} \\\\[1em]
                  \\text{\\textit{Why.}} \\\\
                  \\text{If we fix $\\mathbf{a} \\in S$ (i.e. take $\\mathbf{y} = \\mathbf{a}$), the condition becomes} \\\\
                  \\forall \\varepsilon > 0,\\ \\exists r > 0,\\ \\forall \\mathbf{x} \\in S,\\ \\lVert \\mathbf{x} - \\mathbf{a} \\rVert < r \\implies \\lVert f(\\mathbf{x}) - f(\\mathbf{a}) \\rVert < \\varepsilon, \\\\
                  \\text{which is exactly [[definition 23|cty at $\\mathbf{a}$]]. So $f$ is only cts.} \\\\
                  \\text{The word "uniform" only adds something when $\\mathbf{y}$ ranges over all} \\\\
                  \\text{of $S$, so unif cty is a property of $f$ on a set, not at a point.}`,
      },
      {
        title: "Non-example: x² on ℝ",
        content: `\\text{$f : \\mathbb{R} \\to \\mathbb{R}$, $x \\mapsto x^2$, is not unif cts on $\\mathbb{R}$.} \\\\[1em]
                  \\text{\\textit{Proof.}} \\\\
                  \\text{WTS} \\\\
                  \\exists \\varepsilon > 0,\\ \\forall r > 0,\\ \\exists x, y \\in \\mathbb{R},\\ |x - y| < r \\text{ and } |f(x) - f(y)| \\geq \\varepsilon. \\\\
                  \\text{Choose $\\varepsilon = 1$. Let $r > 0$.} \\\\
                  \\text{Choose some $k \\in \\mathbb{N}$ s.t. $k > \\frac{1}{r}$ by Archimedean Property.} \\\\
                  \\text{Let $x = k + \\frac{1}{k}$ and $y = k$. Therefore,} \\\\
                  |x - y| = \\left| k + \\tfrac{1}{k} - k \\right| = \\tfrac{1}{k} < r, \\text{ by construction.} \\\\
                  \\text{Also,} \\\\
                  |f(x) - f(y)| = \\left| k^2 + 2 + \\tfrac{1}{k^2} - k^2 \\right| = 2 + \\tfrac{1}{k^2} \\geq 2 > \\varepsilon = 1. \\\\
                  \\text{Hence, $f$ is not unif cts.} \\ \\blacksquare`,
      },
    ],
  },
  {
    number: 36,
    chapter: 5,
    section: 5,
    term: "Extension",
    definition: `\\text{A function $\\tilde{f}$ is an extension of $f$ if} \\\\
                 \\text{a) } \\mathrm{Dom}(f) \\subseteq \\mathrm{Dom}(\\tilde{f}), \\\\
                 \\text{b) } \\forall x \\in \\mathrm{Dom}(f),\\ \\tilde{f}(x) = f(x).`,
    examples: [
      {
        title: "Extending x sin(1/x) to 0",
        content: `\\text{Consider $f : (0, \\infty) \\to \\mathbb{R}$, $x \\mapsto x \\sin(\\frac{1}{x})$. Define} \\\\
                  \\tilde{f} : [0, \\infty) \\to \\mathbb{R}, \\quad \\tilde{f}(x) = \\begin{cases} f(x), & x \\in (0, \\infty) \\\\ 0, & x = 0. \\end{cases}`,
      },
    ],
  },
  {
    number: 37,
    chapter: 5,
    section: 6,
    term: "Path",
    definition: `\\text{A path in $S \\subseteq \\mathbb{R}^n$ from $\\mathbf{a} \\in S$ to $\\mathbf{b} \\in S$ is the image of a} \\\\
                 \\text{[[definition 24|cts]] function $\\gamma : [0, 1] \\to S$ with $\\gamma(0) = \\mathbf{a}$ and $\\gamma(1) = \\mathbf{b}$.}`,
    examples: [
      {
        title: "Line segment from (0, 0) to (1, 1)",
        content: `\\text{$\\gamma : [0, 1] \\to \\mathbb{R}^2$ given by $\\gamma(t) = (t, t)$ is a path in $S = \\mathbb{R}^2$} \\\\
                  \\text{from $\\mathbf{a} = (0, 0)$ to $\\mathbf{b} = (1, 1)$.} \\\\
                  \\text{That is, $\\gamma([0, 1])$ is a path from $\\mathbf{a}$ to $\\mathbf{b}$.} \\\\
                  \\text{This is because $\\gamma(0) = (0, 0) = \\mathbf{a}$, $\\gamma(1) = (1, 1) = \\mathbf{b}$, and $\\gamma$ is cts.}`,
      },
      {
        title: "Parabola from (0, 0) to (1, 1)",
        content: `\\text{Take $S = \\mathbb{R}^2$ and $\\gamma : [0, 1] \\to \\mathbb{R}^2$ given by $\\gamma(t) = (t, t^2)$.} \\\\
                  \\text{$\\gamma(0) = (0, 0) = \\mathbf{a}$, $\\gamma(1) = (1, 1) = \\mathbf{b}$, and $\\gamma$ is cts.} \\\\
                  \\text{So $\\gamma([0, 1])$ is a path from $\\mathbf{a}$ to $\\mathbf{b}$.}`,
      },
    ],
  },
  {
    number: 38,
    chapter: 5,
    section: 7,
    term: "Monotone",
    definition: `\\text{A function $f : I \\to \\mathbb{R}$ on an interval $I \\subseteq \\mathbb{R}$ is} \\\\
                 \\text{a) increasing if $\\forall x, y \\in I$ with $x < y$, $f(x) \\leq f(y)$.} \\\\
                 \\text{b) decreasing if $\\forall x, y \\in I$ with $x < y$, $f(x) \\geq f(y)$.} \\\\
                 \\text{c) strictly increasing if $\\forall x, y \\in I$ with $x < y$, $f(x) < f(y)$.} \\\\
                 \\text{d) strictly decreasing if $\\forall x, y \\in I$ with $x < y$, $f(x) > f(y)$.} \\\\
                 \\text{e) monotone if $f$ is any of the above.} \\\\[1em]
                 \\text{\\textit{Remark.} A strictly monotone function (c or d) is one-to-one} \\\\
                 \\text{(injective), and hence a bijection onto its image.} \\\\
                 \\text{As such, strictly monotone functions have an} \\\\
                 \\text{inverse $f^{-1} : f(I) \\to I$.}`,
  },
  {
    number: 39,
    chapter: 5,
    section: 8,
    term: "Not Connected (Disconnected)",
    definition: `\\text{A set $A \\subseteq \\mathbb{R}^n$ is not connected if there are sets} \\\\
                 \\text{$U, V \\subseteq \\mathbb{R}^n$ s.t. the following hold.} \\\\
                 \\text{1) $U \\cap V = \\emptyset$ ($U, V$ are disjoint),} \\\\
                 \\text{2) $U, V$ are [[definition 17|open]],} \\\\
                 \\text{3) $A \\cap U \\neq \\emptyset$, $A \\cap V \\neq \\emptyset$,} \\\\
                 \\text{4) $A \\subseteq U \\cup V$.}`,
    examples: [
      {
        title: "[−1, 0] ∪ [3, 4] is not connected in ℝ",
        content: `\\text{Let $A = [-1, 0] \\cup [3, 4]$.} \\\\
                  \\text{Consider $U = (-2, 1)$ and $V = (2, 6)$.} \\\\
                  \\text{$U$ and $V$ are open disjoint sets, satisfying (1) and (2).} \\\\
                  \\text{For (3), observe} \\\\
                  A \\cap U = [-1, 0] \\neq \\emptyset \\quad \\text{and} \\quad A \\cap V = [3, 4] \\neq \\emptyset. \\\\
                  \\text{Finally,} \\\\
                  A = [-1, 0] \\cup [3, 4] \\subseteq (-2, 1) \\cup (2, 6) = U \\cup V. \\\\
                  \\text{Thus, $A$ is not connected.} \\ \\blacksquare`,
      },
    ],
  },
  {
    number: 40,
    chapter: 5,
    section: 8,
    term: "Connected",
    definition: `\\text{A set $A \\subseteq \\mathbb{R}^n$ is connected if $\\forall U, V \\subseteq \\mathbb{R}^n$ s.t.} \\\\
                 \\text{1) $U \\cap V = \\emptyset$ ($U, V$ are disjoint),} \\\\
                 \\text{2) $U, V$ are [[definition 17|open]],} \\\\
                 \\text{3) $A \\subseteq U \\cup V$,} \\\\
                 \\text{we have $A \\cap U = \\emptyset$ or $A \\cap V = \\emptyset$.}`,
  },
  {
    number: 41,
    chapter: 5,
    section: 8,
    term: "Totally Disconnected",
    definition: `\\text{A set $A \\subseteq \\mathbb{R}^n$ is totally disconnected if} \\\\
                 \\text{$\\forall \\mathbf{x}, \\mathbf{y} \\in A$ with $\\mathbf{x} \\neq \\mathbf{y}$, $\\exists U, V \\subseteq \\mathbb{R}^n$ s.t.} \\\\
                 \\text{1) $U \\cap V = \\emptyset$,} \\\\
                 \\text{2) $U, V$ [[definition 17|open]],} \\\\
                 \\text{3) $\\mathbf{x} \\in U$, $\\mathbf{y} \\in V$,} \\\\
                 \\text{4) $A \\subseteq U \\cup V$.}`,
    examples: [
      {
        title: "ℚ is totally disconnected",
        content: `\\text{Let $x, y \\in \\mathbb{Q}$ with $x \\neq y$. WLOG $x < y$.} \\\\
                  \\text{Choose an irrational $z \\in \\mathbb{R} \\setminus \\mathbb{Q}$ s.t. $z \\in (x, y)$} \\\\
                  \\text{by density of irrationals.} \\\\
                  \\text{Consider $U = (-\\infty, z)$ and $V = (z, \\infty)$.} \\\\
                  \\text{Note $U \\cap V = (-\\infty, z) \\cap (z, \\infty) = \\emptyset$ and both are open.} \\\\
                  \\text{Since $x < z$, $x \\in U$. Since $z < y$, $y \\in V$.} \\\\
                  \\text{Finally, since $z \\notin \\mathbb{Q}$, $\\mathbb{Q} \\subseteq \\mathbb{R} \\setminus \\{z\\} = U \\cup V$.} \\\\
                  \\text{Thus, $\\mathbb{Q}$ is totally disconnected.} \\ \\blacksquare`,
      },
      {
        title: "A closed set that is totally disconnected",
        content: `\\text{The [[definition 42|Cantor set]] $C$.} \\\\
                  \\text{$C$ is [[definition 13|closed]] and [[theorem 45|totally disconnected]].}`,
      },
    ],
  },
  {
    number: 42,
    chapter: 5,
    section: 8,
    term: "Cantor Set",
    definition: `\\text{Let $S_0 = [0, 1]$. For $j \\geq 1$, $S_j$ is obtained from $S_{j-1}$ by} \\\\
                 \\text{removing the open middle third of each of its intervals:} \\\\
                 S_1 = [0, \\tfrac{1}{3}] \\cup [\\tfrac{2}{3}, 1], \\\\
                 S_2 = [0, \\tfrac{1}{9}] \\cup [\\tfrac{2}{9}, \\tfrac{1}{3}] \\cup [\\tfrac{2}{3}, \\tfrac{7}{9}] \\cup [\\tfrac{8}{9}, 1], \\ \\ldots \\\\
                 \\text{So $S_j$ is a union of $2^j$ disjoint closed intervals of length $3^{-j}$.} \\\\
                 \\text{The Cantor set is} \\\\
                 C := \\bigcap_{j=0}^{\\infty} S_j. \\\\[1em]
                 \\text{\\textit{Remark.} $C$ is [[definition 13|closed]], as an [[theorem 8|intersection of closed sets]].} \\\\
                 \\text{The endpoints of the intervals of each $S_j$ are never removed,} \\\\
                 \\text{so they belong to $C$.}`,
  },
  {
    number: 43,
    chapter: 5,
    section: 8,
    term: "Convex",
    definition: `\\text{A set $A \\subseteq \\mathbb{R}^n$ is convex if} \\\\
                 \\forall \\mathbf{a}, \\mathbf{b} \\in A,\\ \\forall t \\in [0, 1],\\ t\\mathbf{b} + (1 - t)\\mathbf{a} \\in A. \\\\
                 \\text{That is, the straight line segment between any two points} \\\\
                 \\text{in $A$ belongs to $A$.}`,
    examples: [
      {
        title: "Balls are convex (Isaiah Original)",
        content: `\\text{Let $\\mathbf{y} \\in \\mathbb{R}^n$ and $r > 0$. We show the [[definition 16|ball]] $B_r(\\mathbf{y})$ is convex.} \\\\
                  \\text{Let $\\mathbf{a}, \\mathbf{b} \\in B_r(\\mathbf{y})$ and $t \\in [0, 1]$.} \\\\
                  \\text{By the [[theorem 3|triangle inequality]],} \\\\
                  \\begin{aligned} \\|t\\mathbf{b} + (1 - t)\\mathbf{a} - \\mathbf{y}\\| &= \\|t(\\mathbf{b} - \\mathbf{y}) + (1 - t)(\\mathbf{a} - \\mathbf{y})\\| \\\\
                  &\\leq t\\|\\mathbf{b} - \\mathbf{y}\\| + (1 - t)\\|\\mathbf{a} - \\mathbf{y}\\| \\\\
                  &< tr + (1 - t)r = r. \\end{aligned} \\\\
                  \\text{So $t\\mathbf{b} + (1 - t)\\mathbf{a} \\in B_r(\\mathbf{y})$.} \\ \\blacksquare`,
      },
    ],
  },
  {
    number: 44,
    chapter: 5,
    section: 8,
    term: "Path-Connected",
    definition: `\\text{A set $S \\subseteq \\mathbb{R}^n$ is path-connected if $\\forall \\mathbf{a}, \\mathbf{b} \\in S$,} \\\\
                 \\text{$\\exists$ a [[definition 37|path]] $\\gamma$ in $S$ from $\\mathbf{a}$ to $\\mathbf{b}$.} \\\\[1em]
                 \\text{\\textit{Remark.} The interval $[0, 1]$ is connected by a [[theorem 46|thm]].} \\\\
                 \\text{Therefore, $\\gamma([0, 1])$ is connected because $\\gamma$ is cts} \\\\
                 \\text{and $[0, 1]$ is connected ([[theorem 47|thm]]).} \\\\
                 \\text{That is, every path is a connected set.} \\\\[1em]
                 \\text{\\textit{Remark.}} \\\\
                 \\{\\text{[[definition 43|Convex]] Sets}\\} \\subseteq \\{\\text{Path-Connected Sets}\\} \\\\
                 \\subseteq \\{\\text{Connected Sets}\\}. \\\\
                 \\text{(See the examples below and this [[theorem 50|thm]].)}`,
    examples: [
      {
        title: "ℝⁿ is path-connected, and thus, connected",
        content: `\\text{Let $\\mathbf{a}, \\mathbf{b} \\in \\mathbb{R}^n$. The path $\\gamma : [0, 1] \\to \\mathbb{R}^n$ given by} \\\\
                  \\gamma(t) = t\\mathbf{b} + (1 - t)\\mathbf{a} \\\\
                  \\text{is cts and is such that $\\gamma(0) = \\mathbf{a}$ and $\\gamma(1) = \\mathbf{b}$.} \\\\
                  \\text{So $\\mathbb{R}^n$ is path-connected, and thus, [[theorem 50|connected]].} \\ \\blacksquare`,
      },
      {
        title: "Convex sets are path-connected",
        content: `\\text{$A \\subseteq \\mathbb{R}^n$ is [[definition 43|convex]] if any straight line segment} \\\\
                  \\text{between two points in the set belongs to the set.} \\\\
                  \\text{Let $\\mathbf{a}, \\mathbf{b} \\in A$. Then $\\gamma : [0, 1] \\to A$ given by} \\\\
                  \\gamma(t) = t\\mathbf{b} + (1 - t)\\mathbf{a} \\\\
                  \\text{is cts with $\\gamma(0) = \\mathbf{a}$ and $\\gamma(1) = \\mathbf{b}$,} \\\\
                  \\text{so it is a path in $A$ from $\\mathbf{a}$ to $\\mathbf{b}$.} \\\\
                  \\text{So $A$ is path-connected.} \\ \\blacksquare`,
      },
      {
        title: "Josh's Theorem: the doughnut",
        content: `\\text{The doughnut $D = \\{\\mathbf{x} \\in \\mathbb{R}^2 : 1 \\leq \\|\\mathbf{x}\\| \\leq 2\\}$ is not [[definition 43|convex]]} \\\\
                  \\text{but is path-connected.} \\\\[1em]
                  \\text{First, we show $D$ is not convex.} \\\\
                  \\text{Consider $\\mathbf{a} = (-\\frac{3}{2}, 0)$ and $\\mathbf{b} = (\\frac{3}{2}, 0)$.} \\\\
                  \\text{Note $\\|\\mathbf{a}\\| = \\|\\mathbf{b}\\| = \\frac{3}{2} \\in [1, 2]$, so $\\mathbf{a}, \\mathbf{b} \\in D$.} \\\\
                  \\text{Choose $t = \\frac{1}{2} \\in [0, 1]$. Then} \\\\
                  t\\mathbf{b} + (1 - t)\\mathbf{a} = \\tfrac{1}{2}(\\tfrac{3}{2}, 0) + \\tfrac{1}{2}(-\\tfrac{3}{2}, 0) = (0, 0). \\\\
                  \\text{But $\\|(0, 0)\\| = 0 < 1$, so $(0, 0) \\notin D$.} \\\\
                  \\text{Thus, $D$ is not convex.} \\\\ \\ \\\\
                  \\text{Now we show $D$ is path-connected.} \\\\
                  \\text{WTS $\\forall \\mathbf{a}, \\mathbf{b} \\in D$, $\\exists$ a path $\\gamma : [0, 1] \\to D$} \\\\
                  \\text{s.t. $\\gamma(0) = \\mathbf{a}$ and $\\gamma(1) = \\mathbf{b}$.} \\\\
                  \\text{Let $\\mathbf{a}, \\mathbf{b} \\in D$. In polar form,} \\\\
                  \\mathbf{a} = \\varphi_1 (\\cos\\theta_1, \\sin\\theta_1), \\quad \\mathbf{b} = \\varphi_2 (\\cos\\theta_2, \\sin\\theta_2), \\\\
                  \\text{where $\\varphi_1 = \\|\\mathbf{a}\\| \\in [1, 2]$ and $\\varphi_2 = \\|\\mathbf{b}\\| \\in [1, 2]$.} \\\\
                  \\text{Consider $\\gamma : [0, 1] \\to \\mathbb{R}^2$ given by} \\\\
                  \\gamma(t) = \\varphi(t) (\\cos\\theta(t), \\sin\\theta(t)), \\\\
                  \\text{where $\\varphi(t) = (1 - t) \\varphi_1 + t \\varphi_2$ and $\\theta(t) = (1 - t)\\theta_1 + t\\theta_2$.} \\\\
                  \\text{Note $\\gamma$ is cts, since it is a composition and} \\\\
                  \\text{multiplication of cts functions.} \\\\
                  \\text{Also, $\\gamma(0) = \\varphi_1 (\\cos\\theta_1, \\sin\\theta_1) = \\mathbf{a}$} \\\\
                  \\text{and $\\gamma(1) = \\varphi_2 (\\cos\\theta_2, \\sin\\theta_2) = \\mathbf{b}$.} \\\\
                  \\text{We check that $\\gamma(t) \\in D$. Let $t \\in [0, 1]$. Well,} \\\\
                  \\|\\gamma(t)\\| = \\varphi(t) = (1 - t) \\varphi_1 + t \\varphi_2, \\\\
                  \\text{and since $1 \\leq \\varphi_1, \\varphi_2 \\leq 2$,} \\\\
                  1 = (1 - t) + t \\leq (1 - t) \\varphi_1 + t \\varphi_2 \\leq 2(1 - t) + 2t = 2. \\\\
                  \\text{So $\\gamma(t) \\in D$, and $\\gamma$ is a path in $D$ from $\\mathbf{a}$ to $\\mathbf{b}$.} \\\\
                  \\text{Hence, $D$ is path-connected.} \\ \\blacksquare`,
      },
    ],
  },
  // Template:
  // {
  //   number: 1,
  //   chapter: 1,
  //   section: 1,
  //   term: "Term",
  //   definition: `\\text{Definition...}`,
  // },
];
