package models

import (
	"log"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDatabase() {
	database, err := gorm.Open(sqlite.Open("test.db"), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	// Auto-migrate models
	database.AutoMigrate(&User{}, &Item{}, &Cart{}, &CartItem{}, &Order{}, &OrderItem{})

	DB = database

	// Seed demo items if table is empty
	seedItems()
}

func seedItems() {
	var count int64
	DB.Model(&Item{}).Count(&count)
	if count == 0 {
		items := []Item{
			{Name: "Laptop", Price: 75000},
			{Name: "Smartphone", Price: 30000},
			{Name: "Headphones", Price: 2000},
			{Name: "Shoes", Price: 1500},
			{Name: "Backpack", Price: 1200},
		}
		DB.Create(&items)
	}
}