# Practitioner map for a trial team

**Start here.** If the analysis is already planned, ask for two outputs alongside it. Get the cluster diagnostic table and the observed-data CARE estimate with its interval. Compare the conclusions. The [request in section 9](#9-the-minimum-request-to-send-your-statistician) is ready to adapt. The outputs can go in a supplement. Keep any material disagreement visible in the main report.

> Teaching notes based on Alexeev & Morton (2026). Interpretations and teaching advice are editorial. Section references in the text point to the published article. [Paper and page images](https://www.alexeev.pw/care/ai/PAPER.md) · [Interactive tutorial](https://www.alexeev.pw/care/tutorial/)

The main practical message of Alexeev and Morton’s [paper](https://www.alexeev.pw/care/ai/PAPER.md), *Cluster Trials Inference With CARE*, is that **a cluster-randomised trial can contain considerably less independent information about treatment effects than its participant and cluster counts suggest**. A conventional analysis may produce a plausible treatment estimate while substantially overstating its precision.

The authors propose adding two routine steps to the statistical analysis plan (SAP), followed by an optional refinement and an explicit assessment of whether the conclusions depend on modelling assumptions. The aim is to make the strength of the evidence easier to judge without requiring every trial team to adopt more complicated statistical methods. (§1, Figure 1, pp. 1–2)

The protocol below follows the paper. Practical additions for organising the team's work and suggested reporting language are labelled **Editorial suggestion**.

## 1. What everyone on the trial team should remember

| Remember | What this changes in practice |
|---|---|
| Participants in the same cluster may provide correlated information. | Ask how the analysis accounts for dependence within the randomised units. Ordinary participant-level standard errors are inadequate. (§2, pp. 3–5) |
| Two trials with the same number of clusters and participants can have very different inferential reliability. | Examine the distribution of cluster sizes and influence before interpreting the treatment effect. (§4, Table 13, pp. 12–13) |
| A large cluster can have considerable influence, but size alone does not identify the most consequential cluster. | Request treatment-specific influence diagnostics and leave-one-cluster-out estimates. (§3.1.1, Table 2, p. 7) |
| A narrower confidence interval may depend on stronger assumptions. | Ask which assumptions produced the apparent gain in precision and whether the observed data support them. (§2.1, p. 4) |
| Successful model fitting does not establish reliable inference. | Check computational stability and the credibility of the uncertainty estimates separately. (§4.2, pp. 13–15) |
| Very few clusters remain a fundamental limitation. | Communicate uncertainty explicitly, even when using the recommended benchmark. (§5, p. 16) |

The authors particularly emphasise pragmatic trials, where differences between hospitals, schools, wards or communities may be substantial and difficult to anticipate during planning. (§1, Table 1, p. 2)

## 2. Put CARE into the analysis plan

CARE stands for **Clarify, Apply, Refine, Evaluate**. Clarify and Apply are mandatory within the authors’ proposed framework. Refine is conditional. Evaluate determines what the team can reasonably conclude. (§2.3, pp. 5–6)

| Stage | Team decision | Minimum output |
|---|---|---|
| **Clarify** | How unevenly do clusters contribute to the analysis? | Cluster-size and influence summary |
| **Apply** | What does the design-based benchmark show? | Treatment estimate and cluster-jackknife uncertainty |
| **Refine** | Is there a substantive reason to introduce additional assumptions? | Justified, stable alternative analysis, if needed |
| **Evaluate** | Does the clinical conclusion depend on those assumptions? | Side-by-side results and an explanation of agreement or disagreement |

CARE extends the usual progression from protocol development and design simulations to final analysis. It retains design-stage simulations and adds an examination of the data actually obtained. (Figure 1, p. 2)

**Editorial suggestion.** Agree on the following before reviewing treatment results.

- The primary clinical outcome, assessment time and treatment comparison.
- Whether the target is an average effect across individuals or across clusters.
- The effect scale that clinicians and patients need to interpret.
- Any clinically important benefit, harm, superiority or non-inferiority threshold.
- The planned benchmark, the circumstances warranting refinement and how failed models will be documented.

These decisions make it easier to distinguish a clinically motivated refinement from a search for a favourable result. (§2, p. 2, §2.3, p. 6)

## 3. Clarify the information available

### Ask for one diagnostic table

**Editorial suggestion.** These fields and display options adapt Tables 2 and 5.

The paper recommends deletion-based diagnostics available through `summclust` in R and Stata. The statistician should examine the following four quantities. (§3.1.1, Tables 2 and 5, pp. 7–9)

| Quantity | Question it answers |
|---|---|
| Observations per cluster | How unequal are the cluster sizes? |
| Leverage | Which clusters have the greatest potential to affect fitted values generally? |
| Partial leverage for treatment | How concentrated is the information used to estimate the treatment coefficient? |
| Cluster-out effect | What would the estimated treatment effect be if each cluster were omitted in turn? |

For a small trial, display individual clusters. For a larger trial, report the minimum, quartiles, median, mean, maximum and coefficient of variation (CoV), following Table 5.

The CoV summarises relative dispersion. The paper gives particular attention to the CoV of partial leverage because uneven treatment-specific influence can undermine conventional inference. It supplies examples of concerning values but does not establish a universal threshold for accepting or rejecting an analysis. (§3.1.1, p. 7, §3.2.1, p. 9)

### Read the table in clinical terms

**Editorial suggestion.** At the results meeting, ask three questions.

1. Does a small number of clusters account for much of the treatment information?
2. Does omitting any one cluster substantially change the estimated magnitude, direction or clinical interpretation?
3. Is there a documented clinical, recruitment or operational explanation for that dependence?

An influential cluster warrants scrutiny. Its influence alone is insufficient grounds for excluding it from the analysis.

The intraclass correlation coefficient (ICC) cannot answer these questions. In the paper’s synthetic simulations, the ICC remained fixed at 0.15 while cluster imbalance and inferential performance changed substantially. Retain the ICC where reporting requirements call for it, and supplement it with the observed influence diagnostics. (§2.1, p. 3, §4.1, Table 13, p. 13)

### Keep missingness visible

CARE uses the observed data in Clarify and Apply. Imputation and missing-data modelling belong in Refine, where their assumptions must be explicit. The authors acknowledge that some target quantities may consequently remain only partially identified. (§2.3, pp. 5–6)

**Editorial suggestion.** Request participant and cluster counts before and after exclusions, with missingness summarised by arm and cluster. Ask whether the observed-data analysis can answer the original clinical question. An observed-data benchmark does not establish that missingness is harmless.

## 4. Apply the benchmark

Ask the statistician for a **generalised linear model (GLM) with an identity or log link and CV3 cluster-robust variance estimation**. CV3 is the leave-one-cluster-out jackknife. It allows uncertainty estimation without specifying a particular pattern of correlation within every cluster. (§2.2–2.3, pp. 5–6)

### Choose the effect scale first

| Outcome and clinical question | CARE benchmark | Report |
|---|---|---|
| Continuous outcome, absolute between-arm difference | Identity-link GLM | Mean difference |
| Binary outcome, absolute benefit or harm | Identity-link GLM | Risk difference |
| Binary outcome, relative benefit or harm | Log-link GLM using robust Poisson estimation | Risk ratio |
| Count outcome, relative rate | Log-link GLM | Rate ratio |

For suitable positive continuous outcomes, a log link can also support a multiplicative comparison. The log link requires a positive conditional mean. The identity link accommodates outcomes that can take negative values. The paper finds no universally preferable link across eligible outcomes. (§2.3, pp. 5–6, §3.2.2, p. 9)

### Specify what ‘robust’ means

A request for robust standard errors alone is too ambiguous.

- Ordinary heteroskedasticity-consistent standard errors do not accommodate within-cluster dependence.
- Conventional cluster-robust CV1 errors can substantially underestimate uncertainty when influence is concentrated.
- CARE specifically recommends CV3 for its benchmark.

The paper’s case studies use two-sided tests and 95% confidence intervals based on a *t* distribution with the number of clusters minus one degrees of freedom for CV1 and CV3 results. Ask the statistician to state the calibration used. (§2.2, p. 5, §3.1.2, p. 7)

**Important boundary.** The paper assumes an appropriately specified conditional mean in its applications. CV3 addresses uncertainty estimation. It cannot establish that the chosen treatment comparison, outcome definition or mean model answers the intended clinical question. (§2.2, p. 5, §3, p. 6)

## 5. Refine only when there is a reason

The paper identifies six reasons to consider additional analysis. (§2.3, R1–R6, p. 6)

| Trigger | Practical response |
|---|---|
| The benchmark is too imprecise for a decision. | Investigate whether defensible modelling assumptions can improve precision. |
| The estimand or missing-data problem requires further assumptions. | State and justify the assumptions needed to interpret the estimand or address missingness. Describe any imputation or missing-data model used. |
| Very few clusters, severe imbalance or concentrated influence make inference fragile. | Consider an alternative inferential check, including randomisation-based methods. |
| Influence is diffuse and additional assumptions appear plausible. | Assess whether a more efficient model offers a worthwhile gain. |
| Prespecified design knowledge supports additional structure. | Incorporate justified information such as stratification. |
| The registered SAP or regulatory requirements specify another analysis. | Report that analysis alongside the benchmark. |

Possible refinements include generalised estimating equations (GEE), generalised linear mixed-effects models (GLME), Bayesian approaches and targeted maximum likelihood estimation (TMLE). CARE accommodates these methods when justified and computationally stable. (§2.3, p. 6)

**Editorial suggestion.** Require a short explanation for each refinement covering its purpose, additional assumptions, changes to the analysis population, convergence and effect on the clinical conclusion. If there is no substantive trigger, stop after the benchmark and proceed to Evaluate.

## 6. Evaluate the results together

**Editorial suggestion.** The following reporting format is one way to implement Evaluate.

Present the benchmark and any refinements in the same results table. Include the effect measure, estimate, uncertainty interval, participant count and cluster count. Identify the variance estimator, missing-data approach and any computational difficulties. (§2.3, p. 6, Tables 3, 6, 9 and 11)

### When the analyses agree

The paper allows omission of a purely confirmatory refinement when conclusions agree (§2.3). Retain any required analysis.

The authors recommend foregrounding the benchmark and recording concordance. A refinement that adds nothing consequential need not dominate the report. (§3.2.4, pp. 9–10)

**Editorial suggestion for reporting**

> Both analyses support a benefit. The estimated magnitude and uncertainty are reported for each method. Our main conclusion is based on the prespecified CARE benchmark and remains unchanged under the additional modelling assumptions.

### When the analyses disagree

Under CARE, the burden of justification falls on the assumption-rich refinement. Establish what changed and whether the diagnostics or prespecified trial knowledge support that change. (§2.3, p. 6, §5, p. 16)

**Editorial suggestion for reporting**

> The estimated treatment effects were similar, but the analyses differed in precision. The cluster-jackknife confidence interval included no effect. The alternative analysis excluded no effect under additional assumptions about within-cluster dependence. Given the observed concentration of cluster influence, we regard the stronger conclusion as assumption-dependent.

If imputation, effect scale or analysis population also changed, say so explicitly. A difference between a risk ratio and an odds ratio cannot be interpreted simply as a change in precision.

Avoid describing an inconclusive benchmark as proof of no benefit. Explain which clinically important effects remain compatible with the interval.

## 7. Learn the four warning signs from the cases

### Nine schools: a significant finding can depend on the variance model

For fat-free mass, the benchmark estimated a difference of 0.860 (95% CI −0.241 to 1.961, *p* = 0.109). The mixed-effects analysis estimated 0.933 (95% CI 0.042 to 1.824, *p* = 0.040).

The point estimates were close. The paper reports placebo rejection rates of 4.9% for the benchmark and 62% for the mixed-effects analysis against a nominal 5% level. (§3.1.2–3.1.4, Tables 2–3, pp. 7–8)

**Practical lesson:** ask whether the evidence for efficacy survives a different treatment of uncertainty.

### Thirty-four clusters: agreement can conceal computational problems

In the continence trial, the log-link CV3 benchmark indicated improvement, with a risk ratio of 3.874 (95% CI 1.218 to 12.321). The reconstructed logistic analysis also indicated improvement, but separation reduced its sample from 116 to 109. The exchangeable GEE failed computationally.

Partial-leverage CoV was 1.065. The paper reports placebo rejection rates of 5.2% for the benchmark and 41% for the logistic CV1 analysis. (§3.2, Tables 5–7, pp. 8–10)

**Practical lesson:** retain the supported clinical conclusion while disclosing weaknesses in the alternative analysis. The authors reconstructed the specification because the original analysis code was unavailable.

### Eight wards: imputation and priors can change the evidence

For hospital-associated delirium, the benchmark risk ratio, labelled IRR in Table 9, was 0.754 (95% CI 0.179 to 3.181) using 517 observations. The Bayesian mixed-effects analysis reported an odds ratio of 0.530 (95% credible interval 0.310 to 0.900) using 559 observations after imputation.

Omitting ward 7 nearly eliminated the estimated effect. The original investigators supplied the requested analysis outputs. (§3.3, Tables 8–9, pp. 10–11)

**Practical lesson:** describe the Bayesian evidence as conditional on the imputation, priors and hierarchical model. Distinguish credible intervals from confidence intervals and posterior tail probabilities from frequentist *p* values.

### Sixteen clinics: almost identical estimates can produce different headlines

In the Tanzanian depression trial, one clinic accounted for approximately one quarter of the treatment-specific weight. The partial-leverage CoV was 1.118.

The CV3 benchmark estimated a PHQ-9 difference of −1.079 (95% CI −2.579 to 0.421). The exchangeable GEE with CV1 estimated −1.022 (95% CI −1.879 to −0.165). (§3.4, Tables 10–11, pp. 11–12)

**Practical lesson:** communicate the estimated one-point reduction alongside the considerable uncertainty about its magnitude and direction.

## 8. What to skip and where to seek specialist advice

**Editorial suggestions for this section**

**Skip routinely**

- Placebo reassignment experiments. The paper uses these illustratively and explicitly excludes them from mandatory CARE requirements. (§3.1.2, p. 8)
- Running every available refinement simply because software permits it. (§2.3, p. 6)
- Selecting covariates solely to improve model fit or using fit statistics as evidence of reliable clustered inference. (§2.2, p. 5, §3.1.5, p. 8)
- Treating successful convergence, a small *p* value or a narrow interval as sufficient validation. (§4.2, pp. 13–15)

**Seek specialist advice early** when treatment is replicated across very few clusters in either arm. Deleting a cluster may make the treatment effect undefined, undermining CV3 itself. No method guarantees exact calibration in these circumstances. The paper also identifies stepped-wedge and other staggered roll-out designs as future extensions of CARE. (§2.2, p. 5, §5, pp. 16–17)

The simulation evidence supports a practical preference, with limits. Under the studied normal random-effects designs, CV3 was best or close to best for controlling false positives across 8, 14, 24 and 40 clusters. With eight clusters, CV1 rejected a true null around 9% of the time even under balance and over 30% under substantial imbalance. CV3 was also imperfect. These findings concern the simulated configurations and implementations studied. (§4.1–4.2, Figures 2–7, Table 14, pp. 13–16)

## 9. The minimum request to send your statistician

**Editorial suggestion.** This can serve as a short analysis brief.

> Please provide the cluster-size distribution, leverage, treatment partial leverage and leave-one-cluster-out treatment estimates, including their coefficients of variation. Identify any clusters that materially affect clinical interpretation.
>
> Report an observed-data identity- or log-link GLM appropriate to our prespecified effect measure, with CV3 cluster-jackknife inference. Include the estimate, 95% confidence interval, reference distribution, participant and cluster counts, and any limitations of the deletion calculations.
>
> Present any required or justified additional analyses alongside the benchmark. Document changes in assumptions, effect scale, sample, missing-data handling and computational stability. Explain whether those changes alter the clinical conclusion and what supports any stronger claim.

The team’s decision is then straightforward to frame. **What does the trial support under the CARE benchmark, and what additional assumptions are needed to claim more?** (§2.3, p. 6, §5, pp. 16–17)


Source: Sergey Alexeev and Rachael L. Morton, Cluster Trials Inference With CARE (2026), https://doi.org/10.1002/sim.70610. These notes are explanatory material.
