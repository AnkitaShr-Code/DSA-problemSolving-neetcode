class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let left = 0, right = numbers.length -1;

        while(left < right) {
            let sum = numbers[left] + numbers[right];
            if(target === sum) {
                return [left + 1, right + 1];
            } else {
                if(sum < target) {
                    left += 1;
                } else {
                    right -= 1;
                }
            }
        }
    }
}
