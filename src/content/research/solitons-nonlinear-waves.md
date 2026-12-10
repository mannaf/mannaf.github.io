---
title: Solitons and nonlinear wave dynamics
summary: Analytical soliton solutions, stability and bifurcation analysis for nonlinear and fractional partial differential equations from optics, fluid dynamics and mathematical physics.
status: ongoing
themes: [Nonlinear Dynamics, Soliton Theory, Fractional PDEs, Bifurcation Analysis]
publications:
  - 2023-optical-solitons-phi-4
  - 2024-optical-solitons-smch
  - 2024-self-control-soliton-liquid-crystal
  - 2025-fractional-klein-gordon
  - 2024-soliton-stability-analysis
  - 2025-smch-phase-plane-bifurcation
  - 2025-diffusion-degradation-solitons
  - 2025-m-fractional-paraxial-wave
  - 2023-m-fractional-lonngren-wave
  - 2026-gbkp-solitons-bifurcation
order: 2
---

## Overview
This strand studies nonlinear wave equations that model optical pulses, water waves and fluid flows — including the Phi-4, simplified modified Camassa–Holm, Klein–Gordon, paraxial wave and generalized B-type Kadomtsev–Petviashvili equations, many in M-fractional form. The work derives closed-form soliton solutions, examines how model parameters reshape them, and uses phase-plane and bifurcation analysis to study their stability.

A typical object of study is the travelling-wave reduction $u(x,t) = U(\xi)$ with $\xi = x - ct$, which turns a nonlinear PDE into an ODE whose phase portrait reveals solitary-wave and periodic solutions.

## Methods
- **Reduction to ordinary differential equations.** A travelling-wave transformation (with a Galilean transformation where needed) turns each nonlinear PDE into an ODE that can be solved in closed form.
- **Analytical solution techniques.** Across the papers: the unified method, the improved Bernoulli sub-equation function (IBSEF) method, the extended fractional Riccati expansion method, the modified extended auxiliary mapping method, the extended tanh and modified extended tanh methods, the new form of modified Kudryashov's method, the simplest equation method and the sine-Gordon expansion method. Solutions come out as hyperbolic, trigonometric, exponential and rational functions with free parameters.
- **Fractional calculus.** Truncated M-fractional, conformable and beta fractional derivatives are used to study how the fractional order reshapes the waves.
- **Stability and dynamics.** Phase-plane and bifurcation analysis of the associated Hamiltonian system identifies the equilibrium points (saddles, centres, foci, nodes) that govern each family of solutions; modulation instability analysis and perturbations test stability and expose chaotic behaviour.
- **Visualization.** Solutions are explored in two- and three-dimensional plots, mostly in MATLAB, to see how each parameter changes the wave profile.

## Results
- **Rich families of soliton solutions.** Kink and anti-kink waves, bright and dark solitons, breathers, periodic, lump and rogue waves, W-shaped and multi-bell waves — many of them reported for the first time for the model concerned.
- **Physical parameters change the wave.** In the simplified modified Camassa–Holm model, the wind parameter controls wave amplification while friction governs energy dissipation; in the (2+1)-dimensional Chaffee–Infante equation, the diffusion and degradation coefficients switch the solution between kink, breather and periodic forms.
- **Fractional order matters.** For the M-fractional gBKP, paraxial-wave and Klein–Gordon models, the fractional parameters visibly reshape the solitons, connecting the analysis to optical communication and fluid flows.
- **Stability is established.** Bifurcation and phase-portrait analysis identifies the equilibrium structure behind each solution family, and modulation instability analysis confirms the stability of the solutions of the M-fractional Lonngren-wave equation.
