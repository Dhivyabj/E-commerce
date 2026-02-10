package models

import (
	"gorm.io/gorm"
)

type User struct {
	gorm.Model
	Username string `gorm:"unique"`
	Password string
	// Token is not stored in DB, only used in responses
	Token string `gorm:"-"`
}