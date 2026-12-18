class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let n = height.length;

        let maxL = [], maxR = [];
        maxL[0] = height[0];
        maxR[n-1] = height[n-1];

        for(let i = 1; i<n; i++) {
            maxL[i] = Math.max(maxL[i-1], height[i]);
            maxR[n-i-1] = Math.max(maxR[n-i], height[n-i-1]);
        }

        let total = 0;
        for(let i =0; i<n; i++) {
            let waterTrapped = Math.min(maxL[i], maxR[i]) - height[i];
            total += Math.max(waterTrapped, 0);
        }
        return total;
    }
}
