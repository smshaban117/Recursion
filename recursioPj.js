
function sumFib(n, prev = 0, curr = 1, sum = 0) {
    if (n === 0) return sum;
    return sumFib(n - 1, curr, prev + curr, sum + prev);
}

console.log(sumFib(6))

/*function fibs(n){
    let fibset = []
    let prev = 0
    let next = 1
    let sum = prev + next
    fibset.push(prev,next)
    for (let i = 2; i < n ; i++){
        let temp = prev + next
        prev = next
        next = temp
      sum += temp
      fibset.push(temp)
    }
        console.log(sum)
        console.log(fibset)
}

fibs(6) */

