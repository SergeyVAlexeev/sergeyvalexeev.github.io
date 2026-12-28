# CARE questions from trial teams

## How much imbalance is too much?

CARE does not set a universal cutoff. Compare the observed range and coefficient of variation with the recruitment assumptions. Then inspect treatment partial leverage and how far each deletion moves the estimate relative to a clinically important difference.

## What counts as high partial leverage?

Treatment partial leverage measures each clinic’s potential influence on the treatment estimate. The shares sum to one. With 16 clinics an equal share is 6.25%. The largest share in the Tanzanian trial is 25.2%, about four times that reference. This comparison helps prioritise checks. It is not a threshold for exclusion.

## Can leverage exceed one?

Yes. A clinic’s leverage adds the hat values of all its patients. In a full-rank linear model the clinic leverages sum to the number of fitted coefficients. Treatment partial leverage is a share of a single coefficient’s information and sums to one.

## Should I remove an influential clinic?

Check coding, eligibility, missing outcomes and unusual recruitment first. Keep valid observations under the approved analysis rules. Show how much the estimate changes and explain any prespecified sensitivity analysis.

## Should I report every clinic or a distribution?

Use one row per clinic when the table is short and safe to share. Show how many observations each clinic contributed, its influence on the overall fit (leverage), its potential influence on the treatment estimate (partial leverage) and the estimate when you leave it out.
For a longer or sensitive table, summarise each column across clinics. Give the minimum, quartiles, maximum and coefficient of variation where meaningful. Check individual clinics privately. The largest clinic need not be the one whose omission changes the estimate most. The coefficient of variation divides the standard deviation by the absolute mean. Omit it when the mean is near zero.
Individual schools: https://www.alexeev.pw/care/tutorial/#school-rows
Clinic distribution: https://www.alexeev.pw/care/tutorial/#diagnostics

## What can we check before unblinding?

Start with masked recruitment, retention, site sizes and missingness. Treatment partial leverage needs allocation information. Deletion estimates use outcomes as well. Agree who can access those data and when, in line with the blinding plan.

## Why Poisson regression for a binary outcome?

A log link models a ratio of risks. Here the two arms are compared at the same baseline score. Exponentiating the treatment coefficient gives their ratio. CARE uses whole-clinic CV3 for uncertainty because the default Poisson variance does not describe binary outcomes clustered within clinics.

## Why not use logistic regression?

Its exponentiated coefficient is an odds ratio. If the question concerns risks, choose a risk difference or risk ratio in advance. Retain a protocol-required logistic analysis and explain its target. A conversion to marginal risks requires an explicit standardisation plan.

## Which should I choose, risk difference or risk ratio?

Ask whether the decision depends on additional events per 100 people or the proportional change in risk. A fall from 10% to 8% is a difference of −2 percentage points and a ratio of 0.80. Specify the primary scale before seeing results.

## What if fitted risks exceed one?

Inspect full and deletion fits for impossible predictions, extrapolation and sparse covariate patterns. Do not clip predictions and present them as probabilities. Review model adequacy and the prespecified alternative with the statistician before interpreting risks.

## What if a clinic has no events?

Keep the clinic. Check event totals in each arm after every omission. An entire arm with zero events can prevent a finite log ratio. Report which comparison failed and follow the prespecified fallback.

## What if a jackknife refit fails?

Record the clinic, sample, arm support, convergence status and any lost predictors. Investigate coding and identification. Omitting that refit changes CV3. If a valid refit is impossible, report the limitation and implement the agreed fallback.

## What if we have only eight clusters?

Check how many independent allocations remain per arm and which clinics dominate. Explore the eight-clinic simulation (https://www.alexeev.pw/care/tutorial/#simulations) to see how false-positive rates change with imbalance. Its performance depends on the settings studied. Prespecify the reference distribution and consider a design-specific sensitivity analysis.

## Can I adjust for baseline covariates?

Yes. Prespecify predictors, coding, handling of missing values and how to estimate the target contrast. Keep the model and target fixed across deletions. Check that every refit can still estimate the coefficient. Baseline adjustment is part of Apply here. The continuous Refine model keeps it.

## How do I account for unequal follow-up?

For a rate, record events and positive time at risk in consistent units. Use log time as an offset with coefficient fixed at one. Review informative loss to follow-up separately. For a binary risk, define a common time horizon and how incomplete observation is handled.

## Is Refine compulsory?

Refine is optional in CARE. If your protocol requires a different model, run it as planned. That requirement alone justifies Refine. You do not need an inconclusive Apply result first. If Apply is already your planned model, you need a separate reason to add another one.

## What if Apply and Refine disagree?

Check that both analyses address the same question, sample, scale and weighting. Compare the estimates and uncertainty separately. Identify the added assumptions and explain whether the decision changes at the clinical threshold. Keep both results visible.

## Which result belongs in the abstract?

Identify the prespecified primary analysis and report the effect with its interval. If the conclusion depends on the method, give both estimates and explain the uncertainty. Report additional outcomes separately. See the Tanzania example and suggested wording at https://www.alexeev.pw/care/tutorial/#gee-comparison

## How do I handle matched pairs or stratified allocation?

Preserve the actual randomisation restrictions. Decide how pairs or strata enter the model, which units can be deleted and how inference will be calibrated. A deletion that removes the only comparison in a stratum requires a design-specific plan.

## Can I use CARE in a stepped-wedge trial?

Use Clarify to map recruitment and missingness by clinic, period and rollout sequence. Specify time effects, exposure duration and the target contrast. Staggered rollout needs its own analysis of changes over time. The parallel-arm scripts do not implement a stepped-wedge estimator.

## We measure each patient repeatedly

Decide whether you want the difference at one visit, an average over visits or a difference in trajectories. Specify time, visit weights and dropout assumptions accordingly. When clinics are the independent randomised units, extra visits do not create extra allocations. Leave out the whole clinic, including every visit of every patient in it.

Within-patient dependence may differ from dependence between patients in one clinic. A longitudinal model may help if you can justify it. The practice scripts expect one record per participant. They cannot interpret stacked visits for you.

## Can I use the scripts for survival outcomes?

No. Specify the time horizon, treatment contrast and censoring assumptions. A count model with exposure time estimates a rate ratio and does not implement survival analysis.

## We have missing outcomes or lost a clinic

Show who was observed, when, and how losses differ across arms and clinics. Explain what the observed data can identify. If the planned question needs additional assumptions, specify them and examine sensitivity to them, including any imputation model. CV3 cannot restore unobserved outcomes.

## Our SAP already specifies GEE, mixed models or Bayesian analysis

Retain the prespecified analysis. Identify which effect it estimates and how it uses the data. Check whether the comparison changes the population, weighting or scale. Describe the working correlation, random effects or priors that could account for a difference. Give the reason for preferring one analysis when results disagree.

Interactive examples: https://www.alexeev.pw/care/tutorial/#scope
