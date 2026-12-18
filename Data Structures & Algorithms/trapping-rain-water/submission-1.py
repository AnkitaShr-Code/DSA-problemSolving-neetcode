class Solution:
    def trap(self, height: List[int]) -> int:
        n = len(height)
        maxL = [0] * n
        maxR = [0] * n

        maxL[0] = height[0]
        maxR[n-1] = height[n-1]

        for i in range(1, n):
            maxL[i] = max(maxL[i-1], height[i])
            maxR[n-i-1] = max(maxR[n-i], height[n-i-1])

        total = 0
        for i in range(0, n):
            waterTrapped = min(maxL[i], maxR[i]) - height[i]
            total += max(waterTrapped, 0)
        
        return total