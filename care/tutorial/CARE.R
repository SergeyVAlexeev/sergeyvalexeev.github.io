# CARE teaching example | base R | run from the extracted folder.
# Synthetic continuous scores, independent clinics, one row per person.
# No patient records. No missing outcomes. This is not the film dataset.
d <- read.csv("practice.csv")
stopifnot(nrow(d)==120, all(complete.cases(d)), all(d$arm %in% 0:1),
          !anyDuplicated(d$id), all(is.finite(as.matrix(d))))
g <- sort(unique(d$clinic))
G <- length(g)
stopifnot(G==12, all(tapply(d$arm,d$clinic,function(x) length(unique(x)))==1),
          min(table(d$arm[match(g,d$clinic)]))>=2)
analyse <- function(adjust=FALSE) {
  form <- if(adjust) outcome ~ arm + baseline else outcome ~ arm
  fit <- function(x) {
    m <- lm(form,data=x)
    stopifnot(!anyNA(coef(m)))
    m
  }
  # Clarify. Leverage sums the hat diagonal. Partial leverage isolates arm.
  m <- fit(d)
  z <- if(adjust) residuals(lm(arm ~ baseline,d)) else d$arm-mean(d$arm)
  stopifnot(sum(z^2)>0)
  b <- unname(coef(m)["arm"])
  drop <- sapply(g,function(k) unname(coef(fit(d[d$clinic!=k,]))["arm"]))
  byclinic <- function(v) as.numeric(tapply(v,d$clinic,sum))
  print(data.frame(clinic=g,n=as.integer(table(d$clinic)),
      leverage=byclinic(hatvalues(m)),partial=byclinic(z^2)/sum(z^2),
      omit=drop,change=drop-b),digits=6)
  # Apply. Gaussian identity GLM via least squares. CV3 centres on the full fit.
  se <- sqrt((G-1)/G*sum((drop-b)^2))
  stopifnot(se>0)
  h <- qt(.975,G-1)*se
  c(estimate=b,cv3=se,lower=b-h,upper=b+h)
}
# Refine. A baseline score was specified in advance as prognostic.
# Evaluate. Keep both fits visible regardless of the direction of change.
results <- rbind(Apply=analyse(),Refine=analyse(TRUE))
print(round(results,6))
