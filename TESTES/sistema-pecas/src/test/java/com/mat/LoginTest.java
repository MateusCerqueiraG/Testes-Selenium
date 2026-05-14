package com.mat;

import org.junit.Test;
import org.openqa.selenium.By;

import com.mat.pages.LoginPage;
import com.mat.pages.ModalPage;

public class LoginTest extends BaseTest {

    @Test
    public void loginValido() {

        LoginPage login = new LoginPage(driver);

        login.login("admin", "123");

        boolean entrouNoSistema =
                driver.findElement(By.id("appPage")).isDisplayed();

        assert entrouNoSistema;
    }

    @Test
    public void loginInvalido() {

        LoginPage login = new LoginPage(driver);
        ModalPage modal = new ModalPage(driver);

        login.login("fake", "123");

        assert modal.erroVisivel();
        assert modal.getErroMensagem().length() > 0;
    }

    @Test
    public void loginVazio() {

        LoginPage login = new LoginPage(driver);
        ModalPage modal = new ModalPage(driver);

        login.login("", "");

        assert modal.erroVisivel();
        assert modal.getErroMensagem().length() > 0;
    }
}