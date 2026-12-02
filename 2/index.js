let input = (await Bun.file("input.txt").text()).slice(0, -1);
let order = "roygbv"
let current = "r"
let sum = 0

for(let i of input) {
    if(i == current) sum += 6
    else if(order.indexOf(i) < order.indexOf(current)) sum += 6 - order.indexOf(current) + order.indexOf(i)
    else sum += order.indexOf(i) - order.indexOf(current)
    current = i
}

console.log(sum)

let distanceOrder = "rvbgyo"
let counts = {}
for(let i of input) {
    if(counts[i]) counts[i]++
    else(counts[i]) = 1
}
let finalString = ""
for(let i of distanceOrder) {
    finalString += i.repeat(counts[i])
}

sum = 0
current = "r"
for(let i of finalString) {
    if(i == current) sum += 6
    else if(order.indexOf(i) < order.indexOf(current)) sum += 6 - order.indexOf(current) + order.indexOf(i)
    else sum += order.indexOf(i) - order.indexOf(current)
    current = i
}
console.log(sum)
