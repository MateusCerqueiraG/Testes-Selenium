package com.mat.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

public class ModalPage {

    WebDriver driver;
    WebDriverWait wait;

    public ModalPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(5));
    }

    // ERROR
    By errorModal = By.id("errorModal");
    By errorText = By.id("errorText");

    // SUCCESS
    By successModal = By.id("successModal");
    By successText = By.id("successText");

    // ORDERS
    By ordersModal = By.id("ordersModal");

    // ---------------- ERROR ----------------
    public boolean erroVisivel() {
        wait.until(ExpectedConditions.visibilityOfElementLocated(errorModal));
        return driver.findElement(errorModal).isDisplayed();
    }

    public String getErroMensagem() {
        wait.until(ExpectedConditions.visibilityOfElementLocated(errorText));
        return driver.findElement(errorText).getText();
    }

    // ---------------- SUCCESS ----------------
    public boolean successVisivel() {
        wait.until(ExpectedConditions.visibilityOfElementLocated(successModal));
        return driver.findElement(successModal).isDisplayed();
    }

    public String getSuccessMessage() {
        wait.until(ExpectedConditions.visibilityOfElementLocated(successText));
        return driver.findElement(successText).getText();
    }

    // ---------------- ORDERS ----------------
    public boolean ordersModalVisivel() {
        wait.until(ExpectedConditions.visibilityOfElementLocated(ordersModal));
        return driver.findElement(ordersModal).isDisplayed();
    }
}