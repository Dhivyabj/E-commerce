package controllers

import (
    "net/http"
    "time"
    "fmt"

    "github.com/gin-gonic/gin"
    "golang.org/x/crypto/bcrypt"
    "github.com/golang-jwt/jwt/v4"
    "ecommerce-app/models"
)

var jwtSecret = []byte("secret")

func CreateUser(c *gin.Context) {
    var input struct {
        Username string `json:"Username"`
        Password string `json:"Password"`
    }
    c.BindJSON(&input)

    hashed, _ := bcrypt.GenerateFromPassword([]byte(input.Password), 10)
    user := models.User{Username: input.Username, Password: string(hashed)}
    models.DB.Create(&user)

    c.JSON(http.StatusOK, user)
}

func ListUsers(c *gin.Context) {
    var users []models.User
    models.DB.Find(&users)
    c.JSON(http.StatusOK, users)
}

func LoginUser(c *gin.Context) {
    var input struct {
        Username string `json:"Username"`
        Password string `json:"Password"`
    }
    c.BindJSON(&input)

    fmt.Printf("Login input: %+v\n", input) // optional debug log

    var user models.User
    models.DB.Where("username = ?", input.Username).First(&user)
    if user.ID == 0 {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid username/password"})
        return
    }

    err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(input.Password))
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid username/password"})
        return
    }

    token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
        "user_id":  user.ID,
        "username": user.Username,
        "exp":      time.Now().Add(time.Hour * 72).Unix(),
    })
    tokenString, _ := token.SignedString(jwtSecret)

    user.Token = tokenString
    models.DB.Save(&user)

    c.JSON(http.StatusOK, gin.H{"Token": tokenString}) // capital T to match frontend
}