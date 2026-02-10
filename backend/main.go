package main

import (
	"time"

	"github.com/gin-gonic/gin"
	"github.com/gin-contrib/cors"
	"ecommerce-app/models"
	"ecommerce-app/routes"
)

func main() {
	r := gin.Default()

	// Connect DB
	models.ConnectDatabase()

	// ✅ Drop and recreate items table
	models.DB.Migrator().DropTable(&models.Item{})
	models.DB.AutoMigrate(&models.Item{})

	// ✅ Seed items
	items := []models.Item{
		{Name: "Laptop", Price: 75000},
		{Name: "Smartphone", Price: 30000},
		{Name: "Headphones", Price: 2000},
		{Name: "Keyboard", Price: 1500},
		{Name: "Monitor", Price: 12000},
	}
	models.DB.Create(&items)

	// Enable CORS
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	// Register routes
	routes.UserRoutes(r)
	routes.ItemRoutes(r)
	routes.CartRoutes(r)
	routes.OrderRoutes(r)

	r.Run(":8080")
}