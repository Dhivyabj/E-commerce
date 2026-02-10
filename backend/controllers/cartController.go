package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"ecommerce-app/models"
)

// AddToCart adds an item to the user's cart
func AddToCart(c *gin.Context) {
	var input struct {
		ItemID   uint `json:"ItemID"`
		Quantity int  `json:"Quantity"`
	}
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not authenticated"})
		return
	}

	// Find or create cart for user
	var cart models.Cart
	models.DB.FirstOrCreate(&cart, models.Cart{UserID: userID.(uint)})

	// Check if item already exists in cart
	var existingItem models.CartItem
	if err := models.DB.Where("cart_id = ? AND item_id = ?", cart.ID, input.ItemID).First(&existingItem).Error; err == nil {
		// Update quantity if item exists
		existingItem.Quantity += input.Quantity
		models.DB.Save(&existingItem)
	} else {
		// Add new item
		cartItem := models.CartItem{
			CartID:   cart.ID,
			ItemID:   input.ItemID,
			Quantity: input.Quantity,
		}
		models.DB.Create(&cartItem)
	}

	c.JSON(http.StatusOK, gin.H{"message": "Item added to cart"})
}

// GetCart returns all items in the user's cart
func GetCart(c *gin.Context) {
	userID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not authenticated"})
		return
	}

	var cart models.Cart
	if err := models.DB.Preload("Items.Item").First(&cart, "user_id = ?", userID).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not fetch cart"})
		return
	}

	// Return only cart items with details
	c.JSON(http.StatusOK, cart.Items)
}