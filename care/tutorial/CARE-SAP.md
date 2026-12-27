# Statistical analysis plan
Draft supplement for a parallel, two-arm cluster randomised trial. Choose one outcome and contrast per analysis. Resolve bracketed fields and obtain statistical approval before unblinding.
## Trial record
[Trial title and registration]    /    [SAP version and date]
[Protocol and section]    /    [Statistician and sign-off date]
[Date of allocation access]    /    [Amendment history and rationale]
## Treatment question
At [time], estimate the [mean difference, risk difference, risk ratio or rate ratio] for [outcome, units and exposure window]. Compare [intervention] with [control] by subtraction or division in that order. Define [direction of benefit] and [clinically important benefit and harm thresholds with justification].
We target the [participant or cluster] average effect in [population]. We will handle [intercurrent events] using [strategy] and implement [weighting and justification]. The prespecified primary analysis is [method and role of CARE relative to it].
## Design and analysis population
We randomised [unit] using [allocation ratio, strata, blocks or matching]. We will account for this design using [method]. We expect [number] clusters and [size distribution] under [planning assumptions].
We will include [participants and clusters under prespecified rules]. We will handle missing outcomes, covariates and whole-cluster losses using [assumptions, method and sensitivity checks]. We will address repeated measures and multiplicity by [method or reason inapplicable].
# From recruitment to analysis
Use the observed trial structure to assess the planning assumptions. Complete these specifications before examining treatment results.
## C    Clarify the observed data
By arm, report clusters and participants randomised, retained and analysed. Compare actual cluster sizes [minimum, quartiles, maximum and variation] with [design-stage assumptions]. Show missingness and exclusions with reasons.
For [sample and linear diagnostic model], tabulate observations, leverage, treatment partial leverage and cluster-out effects. Report [cluster rows or distribution with quartiles, extremes, mean and CoV]. Compare each omitted-cluster estimate with the full fit on [target scale]. Investigate [flagging rule]. Retain valid clusters.
## A    Apply the reference analysis
For differences use [identity link for scores or binary risks]. For ratios use [log-link Poisson for binary risks or counts, with log exposure offset for rates]. Specify [coding, covariates, design terms, exposure and weights]. The independent unit is [cluster].
For G clusters, refit omitting each cluster in turn. For CV3, sum squared deviations of the refitted treatment coefficients from the full coefficient, multiply by (G − 1)/G and take the square root. For ratios, work on the log scale and exponentiate the estimate and interval limits.
Use [95%] intervals with [reference distribution and justification]. Record [software and options]. Check [sparse arms, identification, convergence and fitted risks]. For failed refits stop and use [prespecified review and fallback]. Never discard a failed refit.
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
