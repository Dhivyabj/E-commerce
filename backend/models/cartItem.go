package models

import "gorm.io/gorm"

// Each item inside a cart
type CartItem struct {
    gorm.Model
    CartID   uint
    ItemID   uint
    Quantity int

    // Relation to Item
    Item Item `gorm:"foreignKey:ItemID"`
}