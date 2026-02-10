package models

import "gorm.io/gorm"

type Order struct {
	gorm.Model
	UserID uint
	Items  []OrderItem `gorm:"foreignKey:OrderID"`
}

type OrderItem struct {
	gorm.Model
	OrderID  uint
	ItemID   uint
	Quantity int
	Item     Item `gorm:"foreignKey:ItemID"`
}