function solution(N: number, K: number): string[] {
    if (N === 0) {
        return [""];
    }
    let result: string[] = [];
    solution(N - 1, K - 1).forEach(function(p: string) {
        "abc".split('').forEach(function(l: string) {
            if (p.length === N) {
                result.push(p);
                return;
            }
            if (p.slice(-1) !== l) {
                result.push(p.concat(l));
            }
        });
    });
    result.sort();
    return result.slice(0, K);
}


console.log(solution(3, 20));