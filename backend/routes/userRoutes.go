package routes

import (
    "github.com/gin-gonic/gin"
    "ecommerce-app/controllers"
)

func UserRoutes(r *gin.Engine) {
    r.POST("/users", controllers.CreateUser)
    r.GET("/users", controllers.ListUsers)
    r.POST("/users/login", controllers.LoginUser)
}