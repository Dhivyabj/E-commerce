package routes

import (
	"ecommerce-app/controllers"
	"ecommerce-app/middleware"

	"github.com/gin-gonic/gin"
)

func OrderRoutes(r *gin.Engine) {
	// Group routes under /orders
	orderGroup := r.Group("/")
	orderGroup.Use(middleware.AuthMiddleware())

	// Checkout (convert cart into order)
	orderGroup.POST("/checkout", controllers.Checkout)

	// List all orders for authenticated user
	orderGroup.GET("/orders", controllers.ListOrders)
}