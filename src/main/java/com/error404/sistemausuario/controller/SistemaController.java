package com.error404.sistemausuario.controller;

import com.error404.sistemausuario.entity.Usuario;
import com.error404.sistemausuario.service.SistemaService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/pacientes")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class SistemaController {
    private final SistemaService service;

    @PostMapping
    public Usuario cadastrar(@RequestBody Usuario usuario) {
        return service.cadastrar(usuario);
    }

    @GetMapping
    public List<Usuario> listar() {
        return service.listarTodos();
    }

    @PutMapping("/{id}")
    public Usuario editarUsuario(@PathVariable Long id, @RequestBody Usuario usuario) {
        return service.editar(id, usuario);
    }

    @DeleteMapping("/{id}")
    public void remover(@PathVariable Long id) {
        service.remover(id);
    }

    @GetMapping("/buscarNome")
    public List<Usuario> buscarPorNome(@RequestParam String nome) {
        List<Usuario> usuarios = service.buscarUsuariosPorNome(nome);
        return usuarios;
    }
}
