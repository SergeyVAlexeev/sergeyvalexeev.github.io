# Statistical analysis plan
Draft supplement for a parallel, two-arm cluster randomised trial with a continuous outcome. Replace all brackets, resolve open decisions and obtain statistician approval before unblinding. Retain the approved primary analysis and record any amendments.
## Trial record
[Trial title and registration]    /    [SAP version and date]
[Protocol and section]    /    [Statistician and sign-off date]
[Date of allocation access]    /    [Amendment history and rationale]
## Treatment question
At [time], we will estimate the mean difference in [outcome and units] between [intervention] and [control], in that order. [Direction] indicates improvement. A clinically important benefit is [threshold and justification]. A clinically important harm is [threshold and justification].
We target the [participant or cluster] average effect in [population]. We will handle [intercurrent events] using [strategy] and implement [weighting and justification]. The prespecified primary analysis is [method and role of CARE relative to it].
## Design and analysis population
We randomised [unit] using [allocation ratio, strata, blocks or matching]. We will account for this design using [method]. We expect [number] clusters and [size distribution] under [planning assumptions].
We will include [participants and clusters under prespecified rules]. We will handle missing outcomes, covariates and whole-cluster losses using [assumptions, method and sensitivity checks]. We will address repeated measures and multiplicity by [method or reason inapplicable].
# From recruitment to analysis
Use the observed trial structure to assess the planning assumptions. Complete these specifications before examining treatment results.
## C    Clarify the observed data
By arm, report clusters and participants randomised, retained and analysed. Compare actual cluster sizes [minimum, quartiles, maximum and variation] with [design-stage assumptions]. Show missingness and exclusions with reasons.
For [model and sample], report each cluster’s leverage, partial leverage for treatment and the estimate with that cluster omitted. Compare each deletion estimate with the full estimate. Flag [criterion] for investigation. Keep influential clusters in the primary analysis unless a prespecified exclusion applies.
## A    Apply the reference analysis
We will fit [Gaussian identity-link GLM or justified specification] with [treatment coding], [baseline covariates], [design terms] and [weights]. We will estimate [contrast] on [scale]. The independent cluster is [unit].
We will use CV3 with G independent clusters. Refit the specified model leaving out one cluster at a time. For a linear treatment coefficient, sum the squared differences from the full estimate, multiply by (G − 1)/G and take the square root for the standard error.
We will report a two-sided [95%] interval using [t with G − 1 degrees of freedom, if justified]. Document [software, version, command and options]. If a refit fails or loses identification, stop and document [prespecified fallback and review process]. Do not silently drop failed refits.
# When to refine and what to report
Keep the decision to use additional modelling separate from whether a result crosses a significance threshold.
## R    Refine only when justified
We will add [specific analysis] if [predefined reason or trigger]. Its purpose is [question]. It assumes [additional assumptions and supporting evidence]. Specify [working correlation, variance estimator, reference distribution, missing-data handling and convergence checks]. If the analysis fails, we will [fallback and disclosure].
Example only. If the Apply interval spans both prespecified clinically important benefit and harm, we will also report [named sensitivity analysis] alongside Apply. We will explain why its assumptions are credible given the observed clusters.
## E    Evaluate the evidence
Show Apply and any refinement together on [common scale]. Report the sample, cluster count, estimate, standard error and interval for each. Explain any differences in target, weights, missing data or population before comparing precision.
Assess both intervals against [clinical thresholds]. If conclusions differ, we will [prespecified interpretation rule]. Explain which assumptions account for differences where possible. Report discordance in the abstract and retain the original primary result.
## Record for the report
“Across [G] clusters and [N] participants, Apply estimated [effect and interval]. [Refinement and reason, or why omitted.] The conclusion [did or did not] change under [assumption]. We give greatest weight to [analysis] because [reason].”
Archive [code, versions, diagnostics, deviations and review log]. Source: Alexeev & Morton (2026), Cluster Trials Inference With CARE, Figure 1 and §2.3. https://doi.org/10.1002/sim.70610
