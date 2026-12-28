# Intellectual map

**Reading route.** Start with the [two perspectives on uncertainty](https://www.alexeev.pw/care/ai/PAPER.md#page-3), then compare [the four steps](https://www.alexeev.pw/care/ai/PAPER.md#page-5) with the [fixed-ICC experiment](https://www.alexeev.pw/care/ai/PAPER.md#page-13). Section 7 below indexes the exhibits. Section 8 connects them.

> Teaching notes based on Alexeev & Morton (2026). Interpretations and teaching advice are editorial. Section references in the text point to the published article. [Paper and page images](https://www.alexeev.pw/care/ai/PAPER.md) · [Interactive tutorial](https://www.alexeev.pw/care/tutorial/)

Sergey Alexeev and Rachael L. Morton, *Cluster Trials Inference With CARE*, *Statistics in Medicine* 45 (2026), e70610. [paper](https://www.alexeev.pw/care/ai/PAPER.md)

## 1. The central argument

The paper identifies a growing discrepancy between the design of cluster-randomised trials (CRTs) and the statistical practices used to evaluate them. Pragmatic trials deliberately accommodate variation in how institutions operate, whom they recruit and how interventions are delivered. Yet their analysis frequently depends on assumptions about the resulting data structure that become increasingly difficult to defend as these design constraints are relaxed (§1, pp. 1–2).

The authors locate the principal danger in **overconfidence about the treatment effect**. Randomisation supplies the basis for causal estimation, but the precision attributed to that estimate depends on how the analysis accommodates dependence between observations, unequal cluster contributions and the limited number of independently randomised units (§2, pp. 2–3).

Their proposed solution, CARE, reorganises the statistical analysis plan (SAP) around four operations.

1. **Clarify** how the realised clusters contribute to estimation.
2. **Apply** a common benchmark using a generalised linear model (GLM) with an identity or log link and cluster jackknife variance estimation, CV3.
3. **Refine** when additional assumptions have a specific analytical justification.
4. **Evaluate** the results together, explaining any dependence of the substantive conclusion on those additional assumptions.

The distinctive contribution is the relationship between these operations. The paper combines established estimators, diagnostic techniques and principles of sensitivity analysis into a reporting protocol that assigns different evidential responsibilities to different analyses (Figure 1, p. 2, §2.3, pp. 5–6).

**Interpretation.** CARE effectively changes what counts as a complete trial result. A treatment estimate accompanied by a confidence interval and a description of the fitted model leaves an important question unanswered. How much of the apparent evidence survives when the analyst relaxes the assumptions responsible for its precision? CARE makes an answer to that question part of the primary analytical record.

## 2. Why pragmatic trials motivate a different analytical tradition

### The practical problem

The introduction reports rapid growth in CRTs, including an increase in annual ClinicalTrials.gov registrations from 30 in 2009 to 196 in 2019. The proportion classified as pragmatic rose from approximately 1% in 2007 to nearly 15% in the most recent year examined. Meanwhile, methodological reviews suggest that approximately 65% of studies use generalised linear mixed-effects models (GLMEs), 25% use generalised estimating equations (GEEs), and 10% fail to accommodate within-cluster correlation (§1, p. 1, references 1–4).

Targeted maximum likelihood estimation (TMLE) enters the argument as a revealing example. Its attractions include flexibility and robustness to certain forms of model misspecification, but the authors identify technical demands, tuning and limited software availability as obstacles to adoption. They argue that existing practice already stretches the analytical capacity available to many trial teams (§1, p. 1).

This motivates a methodological criterion that becomes important throughout the paper. An estimator's performance under ideal implementation is only part of its value. Its usefulness also depends on whether ordinary analysts can obtain a stable, reproducible result when the actual trial departs from expectations.

### The quasi-experimental analogy

Table 1 contrasts classical experiments with quasi-experiments along six dimensions, including design knowledge, sample size, data cost, assumptions, external validity and the relative priority given to efficiency and robustness (p. 2).

The analogy concerns analytical conditions. Pragmatic CRTs retain randomisation while acquiring features associated with observational and quasi-experimental research, including limited operational control and complex dependence. The authors therefore look to a literature accustomed to conducting inference under uncertain covariance structures (§1, p. 2).

The distinction matters because Table 1 is an organising contrast. It does not establish that pragmatic trials have become quasi-experiments in their causal identification strategy, or that every pragmatic trial has large samples, inexpensive data or maximal external validity.

**Interpretation.** The paper separates two intellectual inheritances that are usually bundled together in clinical trials. It retains the experimental justification for causal estimation while importing the quasi-experimental tradition's caution about uncertainty estimation. CARE is the institutional mechanism for bringing these traditions together within an SAP.

## 3. The statistical argument

### 3.1 What randomisation settles and what remains uncertain

The authors describe randomisation as guaranteeing unbiased estimation and treat the methods as targeting a common estimand for exposition (§§2–3). The cautions here about weighting and marginal versus conditional contrasts are interpretive qualifications.

Section 2 begins with the clinically defined causal estimand, ordinarily an average treatment effect across individuals or clusters. The authors acknowledge that GEE generally produces population-averaged estimates, GLME cluster-specific estimates and TMLE can accommodate either. They treat these distinctions as usually negligible under randomisation for their exposition (§2, p. 2).

That simplification allows them to concentrate on the variance–covariance matrix (VCM). Section 3 makes the corresponding analytical decision explicit by assuming that the conditional mean is correctly specified by the known trial design (p. 6).

This is an important boundary on the argument. The paper does not establish general equivalence between individual-weighted and cluster-weighted estimands, or between conditional and marginal effects under nonlinear links. Its comparisons are organised around a common clinical treatment question, sometimes expressed through different statistical parameters.

### 3.2 The two matrices contain the paper's basic thought experiment

Equation (1) depicts six independent observations with identical variances. Equation (2) distributes six observations among three clusters of sizes one, three and two, permitting different individual variances and different within-cluster covariances (p. 3).

The second matrix makes three forms of heterogeneity visible.

- **H1, variance heterogeneity.** Individual observations may have different variances.
- **H2, size heterogeneity.** Clusters contain different numbers of observations.
- **H3, correlation heterogeneity.** Dependence can differ between pairs of observations and between clusters.

Two further difficulties arise from the research setting.

- **H4, structural uncertainty.** The relevant dependence structure may be unknown.
- **H5, limited replication.** There may be relatively few randomised clusters from which to learn about uncertainty.

The zeros between blocks in equation (2) are equally informative. The proposed robustness concerns arbitrary dependence *within* clusters. The illustration retains separation between clusters (§2, p. 3).

Changing the regression link alone does not resolve this problem. A model can describe the outcome on a clinically useful scale while still overstating the information supplied by correlated observations.

The authors consequently define three requirements for a pragmatic estimator. It should accommodate dependence and imbalance (P1), remain computationally stable (P2), and be available in standard statistical software (P3). The third requirement also serves their longer-term ambition of comparability across trials (§2, p. 3).

### 3.3 The model-based route and the price of precision

The simplified intraclass correlation coefficient (ICC) provides the entry point to §2.1. Its familiar variance-components representation compresses a potentially elaborate covariance structure into common variance components and a common within-cluster correlation. The authors associate this simplification with conventional reporting and modelling practice (§2.1, pp. 3–4).

GLMEs introduce dependence through random effects. GEEs permit explicit selection of a working correlation matrix, including exchangeable, autoregressive and unstructured forms. The paper recognises the attraction of these approaches. Correct restrictions can improve efficiency, and more flexible structures can represent richer patterns of dependence.

The difficulty is that the credibility and computational feasibility of those restrictions may deteriorate together. Section 2.1 distinguishes several mechanisms (p. 4).

- A simple covariance model can misrepresent uncertainty.
- A sufficiently elaborate model may fail to converge or produce solutions sensitive to starting values.
- Nonlinear estimation with sparse data can introduce incidental parameter problems even when covariance assumptions are appropriate.
- Bayesian regularisation introduces dependence on priors as well as the likelihood and hierarchical structure.
- TMLE introduces consequential estimation and implementation choices despite its theoretical robustness properties.

The intellectual connection is between Coombs's account of gaining information through assumptions and Manski's Law of Decreasing Credibility. Precision obtained through stronger restrictions has to be assessed alongside the credibility of those restrictions (§2.1, p. 4, references 22–24, p. 17).

**Counterfactual.** If the covariance structure were sufficiently well known, computationally tractable and appropriate to the realised data, the paper's own efficiency argument would favour taking advantage of that knowledge. CARE preserves this possibility through Refine.

### 3.4 The design-based route

Section 2.2 builds its alternative in stages (pp. 4–5).

Heteroskedasticity-consistent estimators allow individual variances to differ. HC0 uses squared residuals, while subsequent variants address finite-sample distortions, culminating in the jackknife-related HC3. These estimators alone leave within-cluster dependence untreated.

Cluster-robust variance estimators extend the same logic to correlated observations. CV0 provides the basic estimator, CV1 introduces a scaling correction, and CV3 uses leave-one-cluster-out information to address sensitivity to influential clusters. The authors argue that CV3 improves finite-sample behaviour under heterogeneity while approaching CV0 in large, balanced settings (§2.2, p. 5).

The resulting division of labour is central. The GLM supplies a working conditional mean and an interpretable treatment parameter. Cluster-robust variance estimation accommodates uncertainty without requiring a fully specified within-cluster covariance model.

This also explains several otherwise peripheral discussions. The authors see less need for negative binomial modelling solely to accommodate overdispersion, for distributional goodness-of-fit tests as arbiters of inferential validity, or for constrained binary likelihoods when robust Poisson estimation supplies a risk ratio (§2.2, p. 5).

The qualification appears in the same section. A valid mean specification and suitable variance estimator remain necessary. If treatment varies across too few clusters, deleting a cluster may make estimation impossible. Bootstrap and degrees-of-freedom alternatives exist, but the authors consider their routine implementation across linear and Poisson settings less satisfactory under P3 (p. 5).

## 4. CARE as a sequence of analytical decisions

Figure 1 inserts Clarify and Apply between design-stage simulation and evaluation, with Refine as an optional extension (p. 2). The rationale is temporal. Simulations describe anticipated data structures. Only the completed trial reveals the realised distribution of influence.

### Clarify

The diagnostics answer different questions (§2.3, p. 5, §3.1.1, pp. 6–7).

| Diagnostic | Question addressed |
|---|---|
| Cluster size | How many observations does each cluster contribute? |
| Leverage | How much capacity does the cluster have to affect the fitted regression? |
| Partial leverage | How much identifying weight does it receive for the treatment coefficient specifically? |
| Cluster-out effect | What treatment estimate remains when this cluster is omitted? |
| Coefficient of variation (CoV) | How dispersed is a particular diagnostic across clusters? |

Partial leverage measures potential influence on the coefficient. The cluster-out estimate shows the realised sensitivity of that coefficient to deletion. These can differ substantially.

CARE also assigns missingness to Clarify. The benchmark uses observed data, acknowledging that some quantities may be only partially identified. Imputation belongs in Refine because it introduces assumptions about unobserved outcomes (§2.3, p. 5).

The paper supplies a philosophy of dealing with incomplete identification. It does not develop formal identification bounds or establish that an observed-data analysis recovers the full-population effect under arbitrary missingness.

### Apply

The recommended specification follows the clinical scale of interest (§2.3, pp. 5–6).

| Outcome | Working model | Effect scale |
|---|---|---|
| Continuous | Identity-link GLM, equivalent to OLS | Mean difference |
| Binary | Identity-link GLM | Risk difference |
| Binary | Log-link GLM, robust Poisson | Risk ratio |
| Count | Log-link GLM | Rate ratio |

The log link requires a positive conditional mean. The identity link also accommodates outcomes taking negative values. Both links can be considered for suitable positive outcomes, with their relative efficiency depending on the data (§§2.3 and 3.2.2, pp. 6, 9).

CV3 supplies the mandated uncertainty estimator. For the reported cluster-robust CV1 and CV3 analyses, the authors specify two-sided tests and 95% confidence intervals using a $t$ distribution with $G-1$ degrees of freedom, where $G$ is the number of clusters (§3.1.2, p. 7).

### Refine

The optional status of Refine is integral to the protocol. The authors even describe the R as silent in the manner of Australian pronunciation (§1, p. 2). Refine requires a clear analytical reason. Section 2.3 gives six example triggers (p. 6).

- **R1.** Benchmark uncertainty prevents a clinical decision, including assessment against a prespecified trial margin.
- **R2.** Interpretation of the estimand or missing-data process requires additional assumptions.
- **R3.** Very few clusters, imbalance or concentrated influence make alternative checks informative.
- **R4.** Diffuse influence and defensible assumptions create an opportunity for improved efficiency.
- **R5.** Prespecified design knowledge supports additional structure, including stratification or moment restrictions.
- **R6.** The registered SAP or regulatory requirements mandate an additional model.

Refine encompasses randomisation-based checks as well as GEE, GLME, Bayesian and TMLE analyses. Any refinement must be computationally stable for the realised data.

### Evaluate

Agreement supports reporting the benchmark with greater confidence. Disagreement assigns the analyst a more difficult task. They must identify which extra assumptions produce the different conclusion and explain their credibility using the diagnostics and any relevant prespecified knowledge (§2.3, p. 6).

There is a small but meaningful distinction between the permission to omit unnecessary confirmatory refinements and the requirement to report refinements alongside Apply when undertaken. The broader reporting principle is that additional modelling cannot conceal or displace the benchmark (§§2.3 and 5, pp. 6, 16).

**Interpretation.** CARE permits adaptation after observing the data while constraining how that adaptation can affect the published conclusion. Its safeguard against selective specification searching is the continued visibility of the original benchmark.

## 5. Four case studies, four different inferential problems

### Case I. Nine Dutch schools and the consequences of changing uncertainty estimation

The Ten Hoor trial supplies a continuous outcome, fat-free mass, with 716 observations across nine schools. Public data and an SPSS file permit reconstruction of the published analysis (§3.1, p. 6, reference 56, p. 18).

Table 2 shows school sizes from 30 to 149 and partial leverage from 0.049 to 0.204. The largest school's identifying weight is approximately 4.2 times the smallest's. Omitting school 2 produces a treatment estimate of 1.108, while omitting school 6 gives 0.543. Neither omission reverses the effect in this example. The importance lies in the more than twofold variation in magnitude (§3.1.1, p. 7).

Table 3 presents the central disagreement.

| Analysis | Estimate | 95% confidence interval | $p$ |
|---|---:|---:|---:|
| Identity GLM CV3 | 0.860 | −0.241 to 1.961 | 0.109 |
| Identity GLME | 0.933 | 0.042 to 1.824 | 0.040 |

The estimates are close. The evidential conclusions differ.

The most distinctive demonstration is the placebo exercise. With four treated and five control schools, there are 126 possible treatment allocations. The paper reports null rejection rates of 4.9% for the benchmark and 62% for the GLME against a nominal 5% level. The exercise is illustrative and falls outside CARE's mandatory steps (§§3.1.2–3.1.4, pp. 7–8).

Table 4 provides a particularly informative counterfactual. Retaining the GLME coefficient of 0.933 while replacing its uncertainty estimator with CV3 increases the standard error to 0.537 and produces $p=0.120$. A log-link GLM CV3 gives a marginal effect of 0.878 and $p=0.111$ (p. 8).

The paper also reports that education was discussed as a covariate but absent from the original final code. Including it causes the authors' reconstructed GLME to fail. Their suggestion that computational difficulties explain the original omission is explicitly conjectural (§3.1.5, p. 8).

**What this case establishes.** The published significance is sensitive to analytical choices, and the reported placebo comparison supplies unusually direct evidence about calibration for this realised trial structure. The exercise does not establish the true clinical effect or separately identify every covariance restriction responsible for the GLME's behaviour.

### Case II. Thirty-four clusters can still supply highly concentrated information

The Tannenbaum trial examines symptom improvement among older women receiving combined continence promotion compared with control. The original dataset was available, but the analysis code was unavailable. The final specification is reconstructed from the publication (§3.2, p. 8, reference 58, p. 18).

The nominal cluster count is substantially larger than in Case I. Nevertheless, Table 5 reports a partial-leverage CoV of 1.065, compared with 0.487 in the schools trial. Cluster sizes range from one to nine. Partial leverage ranges from zero to 0.124 (§3.2.1, p. 9).

Table 6 appears reassuring at first. The log-link GLM CV3 gives a risk-scale ratio of 3.874, a marginal effect of 0.245 and $p=0.023$. The reconstructed logit GLM CV1 gives an odds ratio of 5.986, a marginal effect of 0.213 and $p=0.007$. Both support improvement (§§3.2.2–3.2.4, p. 9).

The underlying evidence is more complicated.

- Complete separation reduces the logit sample from 116 to 109.
- The benchmark's placebo rejection rate is 5.2% across 10,000 configurations.
- The logit CV1 model's reported false-positive rate is 41%.
- The intended exchangeable GEE fails computationally (§§3.2.2–3.2.5, pp. 9–10).

Table 7 then varies components of the analysis. Switching the logit GLM from CV1 to CV3 changes $p$ from 0.007 to 0.055. A logit GLME moves from 0.015 to 0.104 under the same variance-estimator change. An identity-link GLM CV3 retains all 116 observations and gives a risk difference of 0.219 with $p=0.046$ (p. 10).

**Why the case is indispensable.** It prevents an interpretation of CARE as a procedure designed to overturn positive findings. The benchmark supports the intervention even though the reconstructed conventional analysis exhibits poor calibration. Agreement on the clinical conclusion can coexist with profound disagreement about how much confidence a particular procedure deserves.

The original investigators' stated fallback to working independence when the ICC was non-positive helps explain the reconstruction. The precise final implementation remains an inference from their description (§3.2.5, p. 10).

### Case III. Eight Australian wards and the contribution of additional information

The CHERISH trial randomised eight wards across four hospitals. The outcome examined is hospital-associated delirium. The original investigators ran requested analyses and supplied outputs because the dataset and scripts were unavailable publicly (§3.3, p. 10, reference 62, p. 19).

Table 8 gives the smallest partial-leverage CoV among the four cases, 0.297. Yet deleting ward 7 almost eliminates the estimated effect, producing −0.008. Deleting ward 8 gives −0.012. Neither ward has the highest leverage (pp. 10–11).

This example separates the capacity to influence an estimate from the actual consequences of removal.

Table 9 compares an observed-data log-link GLM CV3 with a Bayesian logit GLME (p. 11).

| Feature | Apply | Refine |
|---|---|---|
| Observations | 517 | 559 |
| Marginal effect | −0.056 | −0.086 |
| Ratio estimate | 0.754, log-link risk ratio (labelled IRR) | 0.530, Bayesian mixed-model odds ratio |
| 95% interval | 0.179 to 3.181 | 0.310 to 0.900 |
| Reported probability | $p=0.658$ | Posterior tail probability 0.019 |

The Bayesian analysis imputes approximately 7.5% of the enlarged sample and incorporates priors and hierarchical distributional assumptions. Its credible interval excludes one, while the benchmark confidence interval permits effects in substantially different directions (§§3.3.2–3.3.4, p. 11).

The table's probability columns require careful reading. A posterior probability of an effect in the opposite direction and a frequentist null-test probability have different meanings. The ratio estimates also use different links.

**Interpretation.** This is the clearest example of CARE's connection to partial identification. The additional precision comes with additional information supplied through modelling decisions. Because several decisions change together, the comparison cannot quantify the separate contributions of imputation, priors, link choice and hierarchical structure. CARE permits the Bayesian conclusion while requiring its conditional character to remain visible.

### Case IV. Sixteen Tanzanian clinics and almost unchanged effect estimates

The Healthy Options trial evaluates the nine-month PHQ-9 depression score using publicly available data from 633 observations across 16 antenatal clinics (§3.4, pp. 11–12, reference 63, p. 19).

Table 10 shows clinic sizes from nine to 78. Partial leverage ranges from 0.003 to 0.252, with a CoV of 1.118. One clinic therefore receives approximately one-quarter of the identifying weight.

Table 11 gives perhaps the cleanest clinical illustration of the paper's original premise (p. 12).

| Analysis | Mean difference | Standard error | $p$ |
|---|---:|---:|---:|
| Identity GLM CV3 | −1.079 | 0.704 | 0.146 |
| Exchangeable Gaussian GEE CV1 | −1.022 | 0.402 | 0.023 |

The analyses use the same sample and produce nearly identical estimated reductions. The benchmark interval extends from −2.579 to 0.421, whereas the GEE interval extends from −1.879 to −0.165.

The authors foreground the benchmark because concentrated leverage makes conventional CV1 calibration questionable (§3.4.4, p. 12).

**Interpretation.** This case strips away several complications present elsewhere. There is no change in sample size, outcome scale or direction of effect. The main disagreement concerns the precision with which the trial can distinguish improvement from sampling variation. The comparison changes both working correlation and variance estimation, so it cannot isolate their individual contributions.

**Calibration caveat.** Section 3.4.3 describes large-sample Wald calibration for the refinement. Section 3.1.2 gives a general t reference with G − 1 degrees of freedom for reported CV1 and CV3 results. Table 11 alone cannot separate the contributions of these choices.

## 6. The simulation argument

### 6.1 Why another simulation is needed

The real-data placebo exercises preserve complicated empirical structures, but those structures vary simultaneously. Section 4 introduces a synthetic experiment to isolate the consequences of changing cluster-size imbalance.

Table 12 establishes the empirical motivation. Across three reviews, median cluster counts are 21, 25 and 24, while typical observations per cluster are approximately 30–35. These quantiles describe differences across trials. They reveal little about the distribution of cluster sizes *within* a trial (p. 12).

The authors' example of two clusters averaging five observations makes the identification problem immediate. The same mean accommodates both 5/5 and 1/9 allocations (§4, pp. 12–13).

### 6.2 What is held constant

Section 4.1 considers $G=8,14,24,40$, with $N=30G$. Half the clusters are randomly treated. The outcome follows a normal random-effects model containing a constant, eight binary covariates with cluster-specific probabilities, a cluster effect and an individual error. The variance components are chosen to maintain an ICC of 0.15 (p. 13).

Equation (3) assigns cluster sizes using exponentially increasing weights controlled by $\gamma$, with integer allocation and the final cluster absorbing the remainder. The authors vary $\gamma$ from zero to eight. The treatment effect is zero throughout.

The simulation holds the assumed ICC at 0.15 and the mean clinic size at 30. The reported clinic sizes range from 30 to 30 at balance, 2 to 124 at γ = 4, and 1 to 215 at γ = 8 (Table 13). Use the observed trial examples for influence diagnostics.

**The decisive counterfactual** holds the ICC, average cluster size, cluster count within each panel and true treatment effect fixed while changing the distribution of observations across clusters. Any resulting change in rejection behaviour cannot be explained by a change in the stipulated ICC.

The simulation also makes a subtle point about model complexity. Even a normal random-effects generating process with a common stipulated ICC can create serious inferential difficulties through unequal cluster sizes. The argument does not require every form of heterogeneity introduced in §2 to occur simultaneously.

### 6.3 Computational feasibility precedes statistical calibration

Figure 2 examines Stata's default exchangeable Gaussian GEE with 24 clusters. Around $\gamma=4$, approximately 15% of fits fail. The authors report additional, unshown simulations in which no models converged at approximately this imbalance or above with 14 clusters, alongside similar GLME difficulties (§4.2, pp. 13–14).

This demonstration establishes an ordering of practical problems. A correction to a fitted model's covariance estimator is unavailable when the original fitting procedure fails. Custom optimisation might recover some fits, but doing so introduces the trial-specific implementation decisions that motivate P2 and P3.

### 6.4 Comparing corrections when every model fits

Figures 3–6 use identity-link GEE with an independent working correlation. All these fits converged. Consequently, differences in null rejection rates are unconditional on fitting success, an important distinction from Figure 7 (§4.2, pp. 14–15).

The paper reports 100,000 replications per cluster-count and imbalance combination for the independent working correlation GEE comparisons. At a nominal 5% rejection rate, the reported Monte Carlo standard error is approximately 0.0007 (§4.1, p. 13).

The eight-cluster scenario is especially revealing. CV1 rejects approximately 9% of the time under balance and more than 30% by $\gamma=6$. The Morel–Bokossa–Neerchal correction (MBN) produces essentially no rejections across this scenario. CV3 and Mancl–DeRouen (MD) remain closest to nominal size, although neither is exact (Figure 3, §4.2, pp. 14–15).

Table 14 summarises mean absolute deviation from 0.05. Its note specifies an average over $\gamma=0,\ldots,6$, despite the wider imbalance range considered in the simulation design (p. 15).

| Estimator | 8 clusters | 14 clusters | 24 clusters | 40 clusters |
|---|---:|---:|---:|---:|
| CV3 | 0.0100 | 0.0105 | 0.0079 | 0.0051 |
| MD | 0.0094 | 0.0302 | 0.0080 | 0.0048 |
| Fay–Graubard | 0.0473 | 0.0185 | 0.0182 | 0.0143 |
| Kauermann–Carroll | 0.0360 | 0.0202 | 0.0224 | 0.0168 |
| TMLE | | 0.0148 | 0.0167 | |
| MBN | 0.0500 | 0.0286 | 0.0285 | 0.0205 |
| CV1 | 0.1467 | 0.0943 | 0.0583 | 0.0359 |

MD marginally outperforms CV3 at eight and 40 clusters, but becomes markedly conservative at 14. CV3's appeal is its consistently competitive performance across designs.

The authors explain several omissions. CV0 would reject at least as often as CV1, non-robust model-based GEE errors reportedly produce rejection rates exceeding 60% in most configurations, and quadratic inference functions are excluded on robustness grounds. The graphical panels use different vertical scales, making within-panel comparisons especially important (§4.2, p. 15).

### 6.5 TMLE and the problem of selective convergence

Figure 7 combines convergence rates and null rejection rates for a common R implementation using `SL.glm` and `SL.glmnet` (§4.2, p. 15, Figure 7, p. 16).

With 24 balanced clusters, convergence is approximately 72%. It is lower with 14 clusters, falls below 50% for $\gamma>2$ in that design, and the authors report complete failure under extreme imbalance at $\gamma\geq7$.

The most important feature is the apparent return of rejection rates towards 5% as imbalance becomes extreme. This coincides with very low fitting success. The surviving analyses may describe an increasingly selective subset of simulated trials.

**Interpretation.** The combination of Figures 2–7 gives computational feasibility an evidential role. A procedure that returns convincing results only on the datasets it can successfully analyse faces a different assessment from one evaluated on every randomised dataset. Table 14's TMLE entries therefore require the accompanying convergence evidence.

The findings concern the implementation and simulation settings examined. They do not establish that every TMLE implementation, covariance model or alternative tuning strategy must behave identically.

## 7. Compact coverage ledger

| Item | PDF page | Function in the argument |
|---|---:|---|
| Table 1 | 2 | Establishes the quasi-experimental analogy and its emphasis on robustness. |
| Figure 1 | 2 | Locates mandatory diagnostics and benchmarking within the SAP. |
| Equations (1)–(2) | 3 | Expose the covariance restrictions hidden by simplified descriptions. |
| Table 2 | 7 | Makes individual school contributions and deletion sensitivity observable. |
| Table 3 | 7 | Demonstrates disagreement between the benchmark and published mixed model. |
| Table 4 | 8 | Examines alternative uncertainty estimation and a different working link. |
| Table 5 | 9 | Shows concentrated identifying weight despite 34 clusters. |
| Table 6 | 9 | Demonstrates agreement on benefit despite differing procedures and samples. |
| Table 7 | 10 | Separates computational failure, separation, link choice and variance sensitivity. |
| Table 8 | 10 | Shows that influential deletions can occur without exceptional leverage. |
| Table 9 | 11 | Exposes the assumptions accompanying Bayesian and imputation-driven precision. |
| Table 10 | 12 | Documents extreme concentration of identifying weight across clinics. |
| Table 11 | 12 | Shows nearly unchanged clinical estimates alongside different uncertainty. The comparison cannot isolate the covariance model, variance correction or calibration. |
| Table 12 | 12 | Grounds simulation dimensions in published CRT reviews. |
| Equation (3) | 13 | Introduces controlled imbalance at fixed total sample size. |
| Table 13 | 13 | Connects simulated imbalance to the diagnostics used in real trials. |
| Figure 2 | 13 | Demonstrates failure of default exchangeable GEE estimation. |
| Figure 3 | 14 | Tests corrections at the eight-cluster boundary. |
| Figure 4 | 14 | Reveals sensitivity of correction performance at 14 clusters. |
| Figure 5 | 14 | Examines the clinically typical 24-cluster setting. |
| Figure 6 | 15 | Tests whether greater replication resolves imbalance sensitivity. |
| Table 14 | 15 | Compares average absolute calibration errors across methods and designs. |
| Figure 7 | 16 | Connects TMLE calibration to the declining availability of successful fits. |

## 8. Connections that organise the paper as a whole

### Deletion unifies diagnosis and inference

The same underlying operation appears twice. Clarify removes clusters to reveal dependence of the treatment estimate on particular randomised units. Apply uses cluster deletion in estimating uncertainty. The diagnostic evidence and the benchmark therefore address closely related features of the realised trial (§§2.2–2.3, p. 5, §3.1.1, p. 7).

This connection explains why partial leverage is more central to CARE than a descriptive table of cluster sizes. A large cluster matters through its contribution to the particular coefficient under investigation.

### The ICC and the cluster count answer incomplete questions

The fixed-ICC simulation demonstrates that a common correlation summary can coexist with sharply different rejection rates. Cases II and IV show that nominal cluster counts can obscure concentrated identifying information. Case III supplies the complementary warning that relatively modest dispersion in partial leverage can coexist with substantial realised deletion sensitivity (Tables 5, 8, 10 and 13).

Together these demonstrations support reporting several diagnostics. The paper supplies no universal CoV threshold at which a refinement becomes unacceptable, and it does not calculate a single formal effective cluster count for the cases.

### Robustness has several meanings

The paper distinguishes, sometimes implicitly, between robustness to covariance misspecification, control of finite-sample false-positive rates, stability of numerical estimation and reproducibility by ordinary users. A method can perform well on one dimension while struggling on another. Case II and Figure 7 make this especially clear (§3.2, pp. 8–10, §4.2, pp. 15–16).

### The bibliography supplies three complementary traditions

The references reveal how the argument is assembled.

- White, Liang and Zeger, and subsequent sandwich and jackknife work supply the statistical foundations (references 7–18, p. 17).
- Coombs, Manski, Leamer and the design-based and credibility literature supply the account of assumptions, precision and sensitivity (references 22–24, p. 17, references 27–34 and 55, p. 18).
- Clinical trial reporting, practical estimation and small-sample correction research connect those foundations to contemporary trial workflows (references 1–6 and 19–21, p. 17, references 39–41 and 49–52, p. 18, references 61–70, p. 19).

An important connection is that Liang and Zeger appear in the foundations of the cluster-robust approach itself. The paper's empirical use of independent-working-correlation GEE reinforces this shared history. Its substantive distinction concerns which covariance assumptions and uncertainty estimators the analysis relies upon.

## 9. What the paper ultimately establishes

The conclusion presents CARE as a practical response to fragile inference, with implications for comparability, evidence synthesis and transparent integration of Bayesian methods. The cited FDA draft guidance provides regulatory context for the latter ambition (§5, pp. 16–17, reference 70, p. 19).

The evidence most directly supports three propositions.

1. Published trial conclusions can depend materially on uncertainty estimation even when treatment estimates remain similar.
2. Unequal cluster sizes can substantially distort null rejection rates under a fixed ICC and a comparatively simple generating process.
3. CV3 provides consistently competitive calibration in the reported controlled comparisons, alongside a workflow that remains available when more elaborate procedures encounter computational difficulties.

The broader recommendation extends beyond the direct experiments. The synthetic study examines Gaussian outcomes under a null treatment effect. It does not provide a general comparison of power, treatment-effect bias, every outcome family or all possible dependence structures. The authors explicitly acknowledge that very few clusters and very few treated or control clusters defeat any promise of uniformly exact calibration (§5, p. 16).

The data availability statement identifies Zenodo record 16668954 for replication materials (p. 17). That statement should be read alongside the case-specific accounts of unavailable original code, investigator-supplied analyses and incomplete public reproducibility of the Bayesian evaluation (§§3.2–3.3, pp. 8–11). The acknowledgements also identify consultation with trial practitioners as informing CARE's development. No funding or conflicts of interest are reported (p. 17).

Stepped-wedge and staggered implementation designs remain future work. The final references connect that extension to research on treatment-effect heterogeneity and variation in adoption timing (§5, p. 17, references 71–73, p. 19).

**Teaching synthesis.** The most revealing sequence for understanding the paper is to read Table 11 first, then Table 8, followed by Table 13 and Figure 7. These establish four separate questions. How can nearly identical treatment estimates support different conclusions? Which clusters actually sustain an estimated effect? What can change while the ICC remains fixed? Which simulated datasets disappear from the assessment when fitting fails?

CARE brings those questions into a single analytical sequence. Its deepest proposal is that the evidential contribution of additional assumptions should remain visible whenever those assumptions change what a trial appears to establish.


Source: Sergey Alexeev and Rachael L. Morton, Cluster Trials Inference With CARE (2026), https://doi.org/10.1002/sim.70610. These notes are explanatory material.
