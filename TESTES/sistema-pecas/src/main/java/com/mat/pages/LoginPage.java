package com.mat.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LoginPage {

    WebDriver driver;

    public LoginPage(WebDriver driver) {
        this.driver = driver;
    }

    By user = By.id("user");
    By password = By.id("password");
    By btnLogin = By.xpath("//button[contains(text(),'Entrar')]");
    By error = By.id("error");

    public void login(String u, String p) {
        driver.findElement(user).sendKeys(u);
        driver.findElement(password).sendKeys(p);
        driver.findElement(btnLogin).click();
    }

    public String getError() {
        return driver.findElement(error).getText();
    }
}