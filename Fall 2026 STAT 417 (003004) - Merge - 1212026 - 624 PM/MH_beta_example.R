
# beta, bernoulli example
alpha_prior <- 1
beta_prior <- 4
plt_seq <- seq(0, 1, length.out = 300)
plot(plt_seq, dbeta(plt_seq, shape1 = alpha_prior,
                    shape2 = beta_prior), 
     type = 'l', xlab = 'theta', ylab = 'f(theta)')

prior_mean <- alpha_prior / (alpha_prior + beta_prior)
prior_mean
prior_var <- alpha_prior * beta_prior /
  (alpha_prior + beta_prior)^2 /
  (alpha_prior + beta_prior + 1)
prior_var

n <- 5
X <- 2
alpha_post <- alpha_prior + X
beta_post <- beta_prior + (n - X)
lines(plt_seq, dbeta(plt_seq, shape1 = alpha_post,
                     shape2 = beta_post),
      col = '2')
post_mean <- alpha_post / (alpha_post + beta_post)
post_mean
post_var <- alpha_post * beta_post /
  (alpha_post + beta_post)^2 /
  (alpha_post + beta_post + 1)
abline(v = post_mean, col = 3)
q0.025 <- qbeta(0.025, shape1 = alpha_post,
                shape2 = beta_post)
q0.975 <- qbeta(0.975, shape1 = alpha_post,
                shape2 = beta_post)
c(q0.025, q0.975)
abline(v = c(q0.025, q0.975), col = 4)
legend('topright', 
       col = 1:4, 
       lty = 1,
       legend = c('Prior', 'Posterior', 'Post mean', 
         '95% Cred Int'))


# metropolis-Hastings
set.seed(10) # seed for reproducibility
n_iter <- 30000 # number of samples
theta_vec <- rep(0, n_iter)
acceptance_rate <- rep(0, n_iter)
theta_vec[1] <- .3 # starting point
for (i in 2:n_iter) {
  theta_prop <- rnorm(n = 1, # move from where we're at
                      mean = theta_vec[i-1],
                      sd = .05)
  ratio <- (theta_prop)^(alpha_post - 1) * 
    (1 - theta_prop)^(beta_post - 1) / 
    ((theta_vec[i-1])^(alpha_post - 1) * 
       (1 - theta_vec[i-1])^(beta_post - 1))# is proposal good?
  # ratio <- dbeta(theta_prop, 3, 7)/ # is proposal good?
  #   dbeta(theta_vec[i-1], 3, 7)
  accept <- runif(1) < ratio # accept w/prob ratio
  if (theta_prop < 0 | theta_prop > 1) {
    accept <- 0
  }
  if(accept) {
    theta_vec[i] <- theta_prop
    acceptance_rate[i] <- 1
  } else {
    theta_vec[i] <- theta_vec[i-1]
  }
}
plot(theta_vec, cex = .1)
hist(theta_vec, n = 100)

post_mean_MCMC <- mean(theta_vec)
post_mean_MCMC
post_mean
abline(v = post_mean_MCMC, col = 3)
post_var_MCMC <- var(theta_vec)
post_var
quantile(theta_vec, probs = c(0.025, 0.975))
c(q0.025, q0.975)
abline(v = quantile(theta_vec, probs = c(0.025, 0.975)), 
       col = 4)
