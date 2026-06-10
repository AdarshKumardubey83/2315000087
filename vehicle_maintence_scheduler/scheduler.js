function solve(vehicles, hours) {

    let n = vehicles.length;

    let dp = Array(n + 1)
        .fill()
        .map(() => Array(hours + 1).fill(0));

    for (let i = 1; i <= n; i++) {

        let duration = vehicles[i - 1].Duration;
        let impact = vehicles[i - 1].Impact;

        for (let h = 0; h <= hours; h++) {

            if (duration <= h) {
                dp[i][h] = Math.max(
                    dp[i - 1][h],
                    impact + dp[i - 1][h - duration]
                );
            } else {
                dp[i][h] = dp[i - 1][h];
            }
        }
    }

    return dp[n][hours];
}

module.exports = solve;