package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"ecommerce-app/models"
)

// GetItems returns all items from DB
func GetItems(c *gin.Context) {
	var items []models.Item
	if err := models.DB.Find(&items).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not fetch items"})
		return
	}
	c.JSON(http.StatusOK, items)
}