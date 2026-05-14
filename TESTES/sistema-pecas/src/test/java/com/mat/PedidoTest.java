package com.mat;

import org.junit.Test;

import com.mat.pages.LoginPage;
import com.mat.pages.PedidoPage;
import com.mat.pages.ModalPage;

public class PedidoTest extends BaseTest {

    @Test
    public void criarPedidoSucesso() {

        LoginPage login = new LoginPage(driver);
        PedidoPage pedido = new PedidoPage(driver);
        ModalPage modal = new ModalPage(driver);

        login.login("admin", "123");

        pedido.criarPedido("Turbo", "2");

        assert modal.getSuccessMessage().contains("Pedido criado com sucesso!");
    }

    @Test
    public void abrirModal() {

        LoginPage login = new LoginPage(driver);
        PedidoPage pedido = new PedidoPage(driver);
        ModalPage modal = new ModalPage(driver);

        login.login("admin", "123");

        pedido.abrirPedidos();

        assert modal.ordersModalVisivel();
    }
}