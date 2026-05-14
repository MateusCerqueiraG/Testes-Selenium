package com.mat.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class PedidoPage {

    WebDriver driver;

    public PedidoPage(WebDriver driver) {
        this.driver = driver;
    }

    By piece = By.id("piece");
    By quantity = By.id("quantity");
    By createBtn = By.xpath("//button[contains(text(),'Criar pedido')]");
    By verPedidosBtn = By.xpath("//button[contains(text(),'Ver pedidos')]");

    public void criarPedido(String p, String q) {
        driver.findElement(piece).sendKeys(p);
        driver.findElement(quantity).sendKeys(q);
        driver.findElement(createBtn).click();
    }

    public void abrirPedidos() {
        driver.findElement(verPedidosBtn).click();
    }
}