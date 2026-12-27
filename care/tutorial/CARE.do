* CARE practice. Fresh session in extracted folder. Example: do CARE.do rr
* Writes Stata-*.csv, replacing earlier practice outputs with the same name.
version 16
set more off
args choice
if "`choice'"=="" local choice all
assert inlist("`choice'","all","mean","rd","rr","rate")
import delimited using "practice.csv", asdouble
assert _N==120
isid id
assert !missing(id,clinic,arm,baseline,outcome,event,events,years)
assert inlist(arm,0,1) & inlist(event,0,1)
assert years>0 & events>=0 & events==int(events)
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
bysort clinic: generate n=_N
generate double logyears=ln(years)
tempfile original
save `original'
foreach m in mean rd rr rate {
    if "`choice'"!="all" & "`choice'"!="`m'" continue
    use `original', clear
    local y outcome
    if inlist("`m'","rd","rr") local y event
    if "`m'"=="rate" local y events
    local cov baseline
    local ratio=inlist("`m'","rr","rate")
    local off ""
    if "`m'"=="rate" local off "offset(logyears)"
    local rank=3
    * Clarify: linear screen. For counts this uses raw counts, no offset.
    quietly regress arm `cov'
    predict double z, residuals
    generate double sq=z^2
    quietly summarize sq, meanonly
    scalar totalss=r(sum)
    assert totalss>0
    bysort clinic: egen double partial=total(sq)
    replace partial=partial/totalss
    quietly regress `y' arm `cov'
    assert e(rank)==`rank'
    predict double h, hat
    bysort clinic: egen double leverage=total(h)
    generate double linear_out=.
    generate double deleted=.
    * Clinic 0 denotes the full sample in this example.
    assert clinic>0
    foreach k in 0 `groups' {
        display "`m' | omitted clinic (0 = none): `k'"
        quietly regress `y' arm `cov' if clinic!=`k'
        assert e(rank)==`rank'
        if `k'!=0 quietly replace linear_out=_b[arm] if clinic==`k'
        if `ratio' {
            foreach a in 0 1 {
                quietly count if clinic!=`k' & arm==`a' & `y'>0
                assert r(N)>0
            }
            quietly glm `y' arm baseline if clinic!=`k', family(poisson) link(log) `off' iterate(100) tolerance(1e-12)
            assert e(converged)==1 & e(rank)==3
            if "`m'"=="rr" & `k'==0 {
                predict double risk, mu
                assert risk<=1+1e-9
            }
        }
        assert !missing(_b[arm])
        if `k'==0 scalar bfull=_b[arm]
        else quietly replace deleted=_b[arm] if clinic==`k'
    }
    keep if pick
    sort clinic
    assert !missing(deleted,linear_out)
    quietly summarize partial, meanonly
    assert abs(r(sum)-1)<1e-9
    quietly summarize leverage, meanonly
    assert abs(r(sum)-`rank')<1e-9
    * CV3 around the full coefficient. Log scale for ratios.
    generate double delta2=(deleted-bfull)^2
    quietly summarize delta2, meanonly
    scalar se3=sqrt((`G'-1)/`G'*r(sum))
    assert se3>0 & se3<.
    scalar hw=invttail(`G'-1,.025)*se3
    generate double effect_out=cond(`ratio',exp(deleted),deleted)
    generate double change=effect_out-cond(`ratio',exp(bfull),bfull)
    keep clinic arm n leverage partial linear_out effect_out change
    order clinic arm n leverage partial linear_out effect_out change
    format leverage partial linear_out effect_out change %21.15g
    list, noobs clean
    export delimited using "Stata-`m'-clinics.csv", replace
    matrix S=J(7,5,.)
    local j=0
    foreach v in n leverage partial linear_out effect_out {
        local ++j
        quietly summarize `v', detail
        matrix S[1,`j']=(r(min) \ r(p25) \ r(p50) \ r(mean) \ r(p75) \ r(max) \ cond(abs(r(mean))>1e-10,r(sd)/abs(r(mean)),.))
    }
    matrix colnames S=n leverage partial linear_out effect_out
    clear
    svmat double S, names(col)
    generate str6 stat=word("Min Q1 Median Mean Q3 Max CoV",_n)
    order stat
    list, noobs clean
    export delimited using "Stata-`m'-summary.csv", replace
    clear
    set obs 1
    generate str8 model="`m'"
    generate double estimate=cond(`ratio',exp(bfull),bfull)
    generate double se=se3
    generate double lower=cond(`ratio',exp(bfull-hw),bfull-hw)
    generate double upper=cond(`ratio',exp(bfull+hw),bfull+hw)
    list, noobs clean
    export delimited using "Stata-`m'-result.csv", replace
}
if inlist("`choice'","all","mean") {
    use `original', clear
    sort clinic
    xtgee outcome arm baseline, i(clinic) family(gaussian) link(identity) corr(exchangeable) vce(robust) tolerance(1e-10)
    scalar hw = invttail(e(N_g)-1,.025)*_se[arm]
    display _b[arm]-hw " to " _b[arm]+hw
    assert e(N_g)==`G' & e(N)==120
    scalar estimateG=_b[arm]
    scalar seG=_se[arm]
    clear
    set obs 1
    generate str8 model="gee"
    generate double estimate=estimateG
    generate double se=seG
    generate double lower=estimateG-hw
    generate double upper=estimateG+hw
    export delimited using "Stata-gee-result.csv", replace
}
display "CARE complete"
