* CARE teaching example. Use a fresh Stata session in the extracted folder.
* Fictional, complete data only. One continuous score per person.
version 16
set more off
import delimited using "practice.csv", asdouble
assert _N==120
isid id
assert !missing(id,clinic,arm,baseline,outcome)
assert inlist(arm,0,1)
bysort clinic: assert arm==arm[1]
egen pick=tag(clinic)
count if pick
local G=r(N)
assert `G'==12
foreach a in 0 1 {
    count if pick & arm==`a'
    assert r(N)>=2
}
levelsof clinic, local(groups)
bysort clinic: gen size=_N
matrix results=J(2,4,.)
forvalues j=1/2 {
    local cov ""
    * Refine is preplanned here because baseline is prognostic.
    if `j'==2 local cov "baseline"
    * Clarify. Residualise treatment on the other predictors.
    quietly regress arm `cov'
    predict double z, residuals
    gen double sq=z^2
    quietly summarize sq, meanonly
    scalar totalss=r(sum)
    assert totalss>0
    bysort clinic: egen double partial=total(sq)
    replace partial=partial/totalss
    * Apply. Gaussian identity GLM via least squares.
    quietly regress outcome arm `cov'
    assert e(rank)==`j'+1
    scalar bfull=_b[arm]
    predict double h, hat
    bysort clinic: egen double leverage=total(h)
    gen double omit=.
    foreach k of local groups {
        quietly regress outcome arm `cov' if clinic!=`k'
        assert e(rank)==`j'+1
        quietly replace omit=_b[arm] if clinic==`k'
    }
    assert !missing(omit)
    gen double change=omit-bfull
    list clinic size leverage partial omit change if pick, noobs clean
    * CV3 centres the deletion estimates on the full fit.
    gen double delta2=change^2
    quietly summarize delta2 if pick, meanonly
    scalar se3=sqrt((`G'-1)/`G'*r(sum))
    assert se3>0 & se3<.
    scalar hw=invttail(`G'-1,.025)*se3
    matrix results[`j',1]=(bfull,se3,bfull-hw,bfull+hw)
    drop z sq partial h leverage omit change delta2
}
* Evaluate. Report both fits regardless of significance.
matrix rownames results=Apply Refine
matrix colnames results=estimate cv3 lower upper
matrix list results, format(%12.6f)
