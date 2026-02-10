package routes

import (
	"github.com/gin-gonic/gin"
	"ecommerce-app/controllers"
)

func ItemRoutes(r *gin.Engine) {
	r.GET("/items", controllers.GetItems)
}