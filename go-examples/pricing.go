package pricing

import "math"

func DiscountPercent(oldPrice, currentPrice int64) int {
	if oldPrice <= 0 || currentPrice < 0 || currentPrice >= oldPrice {
		return 0
	}

	saved := oldPrice - currentPrice
	return int(math.Round(100 * float64(saved) / float64(oldPrice)))
}

func LineTotal(unitPrice, quantity int64) (int64, bool) {
	if unitPrice < 0 || quantity <= 0 || unitPrice > math.MaxInt64/quantity {
		return 0, false
	}

	return unitPrice * quantity, true
}
