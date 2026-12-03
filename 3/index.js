let input = (await Bun.file("input.txt").text()).slice(0, -1);

let grid = input.split("\n").map(x => x.split(""))


let count = 0;
for(let i = 0; i < grid.length; i++) {
    for(let j = 0; j < grid[i].length; j++) {
        if(grid[i][j] != "#") continue;
        for(let k = 0; k < grid.length; k++) {
            if(k == i) continue;
            for(let l = 0; l < grid.length; l++) {
                if(j == l) continue;
                if(grid[k][l] != "#") continue
                if(grid[i][l] == "#" && grid[k][j] == "#" && i - k == j - l) {
                    count++
                }
            }
        }
    }
}
console.log(count / 2)

count = 0
for(let i = 0; i < grid.length; i++) {
    for(let j = 0; j < grid[i].length; j++) {
        if(grid[i][j] != "#") continue;
        for(let k = 0; k < grid.length; k++) {
            for(let l = 0; l < grid.length; l++) {
                if(grid[k][l] != "#") continue
                if(i == k && j == l) continue

                let center = [i / 2 + k / 2, j / 2 + l / 2]
                let distancefromCenter = [center[0] - i, center[1] - j]
                let x1 = center[0] - distancefromCenter[1]
                let x2 = center[1] + distancefromCenter[0]
                let x3 = center[0] + distancefromCenter[1]
                let x4 = center[1] - distancefromCenter[0]
                if(x1 < 0 || x2 < 0 || x3 < 0 || x4 < 0 || x1 >= grid.length || x2 >= grid[0].length || x3 >= grid.length || x4 >= grid[0].length || x1 % 1 != 0 || x2 % 1 != 0 || x3 % 1 != 0 || x4 % 1 != 0) continue


                if(grid[x1][x2] == "#" && grid[x3][x4] == "#") {
                    count++
                }
            }
        }
    }
}
console.log(count / 4)
