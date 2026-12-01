let input = await Bun.file("input.txt").text();
let IDs = {}
for (let line of input.split("\n")) {
    if(IDs[line]) {
        IDs[line]++
    } else {
        IDs[line] = 1
    }
}

let sorted = Object.entries(IDs).sort((a, b) => a[1] < b[1])
console.log(parseInt(sorted[0][0]) * parseInt(sorted[1][0]) * parseInt(sorted[2][0]))

sorted = sorted.reverse().filter(a => a[0])
console.log(sorted)
console.log(parseInt(sorted[0][0]) * parseInt(sorted[1][0]) * parseInt(sorted[2][0]))
