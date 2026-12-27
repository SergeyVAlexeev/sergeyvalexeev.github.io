# CARE practice | R with geepack and lmtest | run in a fresh extracted folder
# Rscript --vanilla CARE.R [mean|rd|rr|rate|all]
# Writes R-*.csv, replacing earlier practice outputs of the same name.
choice <- if(length(commandArgs(TRUE))) commandArgs(TRUE)[1] else "all"
models <- c("mean","rd","rr","rate")
stopifnot(choice %in% c(models,"all"))
d <- read.csv("practice.csv")
d <- d[order(d$clinic), ]
G <- length(unique(d$clinic))
stopifnot(nrow(d)==120, !anyDuplicated(d$id), all(is.finite(as.matrix(d))),
          all(d$arm %in% 0:1), all(d$event %in% 0:1),
          all(d$events>=0 & d$events==floor(d$events)), all(d$years>0))
ids <- sort(unique(d$clinic))
G <- length(ids)
stopifnot(G==12, all(tapply(d$arm,d$clinic,function(x) length(unique(x)))==1),
          min(table(d$arm[match(ids,d$clinic)]))>=2)

# Tables 2/8 and 5/10 formats. Midpoint at an exact quartile boundary.
describe <- function(x) {
  q <- quantile(x,c(0,.25,.5,.75,1),type=2,names=FALSE)
  c(q[1:3],mean(x),q[4:5],if(abs(mean(x))>1e-10) sd(x)/abs(mean(x)) else NA_real_)
}
analyse <- function(model) {
  ratio <- model %in% c("rr","rate")
  y <- switch(model,mean="outcome",rd="event",rr="event",rate="events")
  form <- reformulate(c("arm","baseline"),response=y)
  # Clarify: linear diagnostic regression, including for binary risks.
  # For counts the linear screen uses raw counts, without exposure adjustment.
  linear <- function(x) {
    m <- lm(form,data=x,na.action=na.fail)
    stopifnot(!anyNA(coef(m)))
    m
  }
  fit <- function(x) {
    if(!ratio) return(linear(x))
    if(any(tapply(x[[y]],x$arm,sum)==0)) stop("No events in an arm")
    x$off <- if(model=="rate") log(x$years) else 0
    m <- glm(form,data=x,family=poisson(link="log"),offset=off,
             control=glm.control(epsilon=1e-12),na.action=na.fail)
    stopifnot(m$converged,!m$boundary,all(is.finite(coef(m))))
    m
  }
  armcoef <- function(m) unname(coef(m)["arm"])
  full <- fit(d)
  if(model=="rr" && any(fitted(full)>1)) warning("Review fitted risks above one")
  b <- armcoef(full)
  screen <- linear(d)
  z <- residuals(lm(arm~baseline,d))
  stopifnot(sum(z^2)>0)
  total <- function(v) as.numeric(tapply(v,d$clinic,sum))
  # Leave out all people from one clinic, using the same model each time.
  drop <- t(vapply(ids,function(k) tryCatch({
    x <- d[d$clinic!=k,]
    c(armcoef(linear(x)),armcoef(fit(x)))
  },error=function(e) stop(model,", clinic ",k,": ",conditionMessage(e))),numeric(2)))
  back <- if(ratio) exp else identity
  tab <- data.frame(clinic=ids,arm=d$arm[match(ids,d$clinic)],n=as.integer(table(d$clinic)),
      leverage=total(hatvalues(screen)),partial=total(z^2)/sum(z^2),
      linear_out=drop[,1],effect_out=back(drop[,2]),change=back(drop[,2])-back(b))
  stopifnot(abs(sum(tab$partial)-1)<1e-9,abs(sum(tab$leverage)-screen$rank)<1e-9)
  dist <- data.frame(stat=c("Min","Q1","Median","Mean","Q3","Max","CoV"),
                     lapply(tab[3:7],describe))
  # Apply: CV3 is centred on the full coefficient, on the log scale for ratios.
  se <- sqrt((G-1)/G*sum((drop[,2]-b)^2))
  stopifnot(is.finite(se),se>0)
  h <- qt(.975,G-1)*se
  tag <- model
  print(tab,digits=6,row.names=FALSE)
  print(dist,digits=6,row.names=FALSE)
  save <- function(x,suffix) write.csv(x,paste0("R-",tag,"-",suffix,".csv"),row.names=FALSE,na="")
  save(tab,"clinics")
  save(dist,"summary")
  result <- data.frame(model=tag,estimate=back(b),se=se,lower=back(b-h),upper=back(b+h))
  save(result,"result")
  result
}
results <- do.call(rbind,lapply(if(choice=="all") models else choice,analyse))
# Continuous Refine. Keep the same rows and predictors. Match Stata CV1.
if(choice %in% c("mean","all")) {
  g <- geepack::geeglm(outcome ~ arm + baseline, data=d, id=clinic,
    corstr="exchangeable", control=geepack::geese.control(epsilon=1e-10))
  stopifnot(g$geese$error == 0)
  Vg <- vcov(g) * G/(G-1)
  ci <- lmtest::coefci(g, vcov.=Vg, df=G-1)["arm", ]
  c(coef(g)["arm"], ci)
  refine <- data.frame(model="gee",estimate=unname(coef(g)["arm"]),se=sqrt(Vg["arm","arm"]),lower=ci[1],upper=ci[2])
  write.csv(refine,"R-gee-result.csv",row.names=FALSE)
  results <- rbind(results,refine)
}
print(results,digits=8,row.names=FALSE)
