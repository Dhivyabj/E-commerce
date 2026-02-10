package routes

import (
    "github.com/gin-gonic/gin"
    "ecommerce-app/controllers"
    "ecommerce-app/middleware"
)

func CartRoutes(r *gin.Engine) {
    r.POST("/carts", middleware.AuthMiddleware(), controllers.AddToCart)
    r.GET("/carts", middleware.AuthMiddleware(), controllers.GetCart)
}