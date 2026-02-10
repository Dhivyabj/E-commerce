package models

import (
	"gorm.io/gorm"
)

type Cart struct {
	gorm.Model
	UserID uint
	Items  []CartItem `gorm:"foreignKey:CartID"`
}

