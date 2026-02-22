function mergeSort(array){
    if (array.length == 1 || array.length == 0) return array;
    let firstHalf = array.slice(0, Math.floor(array.length/2));
    let sortedFHalf = mergeSort(firstHalf)
    let secondHalf = array.slice(Math.floor(array.length/2))
    let sortedShalf = mergeSort(secondHalf)
    let mergedArray = []
    let i = 0, j = 0
    while ( i < sortedFHalf.length && j < sortedShalf.length){
            if(sortedFHalf[i] < sortedShalf[j]){
                mergedArray.push(sortedFHalf[i])
                i++;
            }
            else {mergedArray.push(sortedShalf[j])
                j++;
        }
    }

while (i < sortedFHalf.length) {
    mergedArray.push(sortedFHalf[i]);
    i++;
}

while (j < sortedShalf.length) {
    mergedArray.push(sortedShalf[j]);
    j++;
}
    
    return mergedArray;

    
}

console.log(mergeSort([4]))