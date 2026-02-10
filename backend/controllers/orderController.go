package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"ecommerce-app/models"
)

// Checkout converts the user's cart into an order
func Checkout(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not authenticated"})
		return
	}

	// Find cart for user
	var cart models.Cart
	if err := models.DB.Where("user_id = ?", userID).Preload("Items.Item").First(&cart).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Cart not found"})
		return
	}
	if cart.ID == 0 || len(cart.Items) == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Cart is empty"})
		return
	}

	// Create order
	order := models.Order{UserID: userID.(uint)}
	if err := models.DB.Create(&order).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not create order"})
		return
	}

	// Convert cart items into order items
	for _, cartItem := range cart.Items {
		orderItem := models.OrderItem{
			OrderID:  order.ID,
			ItemID:   cartItem.ItemID,
			Quantity: cartItem.Quantity,
		}
		models.DB.Create(&orderItem)
	}

	// Clear cart items
	models.DB.Delete(&models.CartItem{}, "cart_id = ?", cart.ID)

	c.JSON(http.StatusOK, gin.H{
		"message":  "Order created successfully",
		"order_id": order.ID,
	})
}

// ListOrders returns all orders for the authenticated user
func ListOrders(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not authenticated"})
		return
	}

	var orders []models.Order
	if err := models.DB.Where("user_id = ?", userID).Preload("Items.Item").Find(&orders).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not fetch orders"})
		return
	}

	c.JSON(http.StatusOK, orders)
}