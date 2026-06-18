package com.error404.sistemausuario.service;

import com.error404.sistemausuario.entity.Usuario;
import com.error404.sistemausuario.repository.UsuarioRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SistemaService {
    private final UsuarioRepository repository;

    @Transactional
    public Usuario cadastrar(Usuario usuario) {
        return repository.save(usuario);
    }

    public List<Usuario> listarTodos() {
        return repository.findAll();
    }

    @Transactional
    public Usuario editar(Long id, Usuario usuario) {
        Usuario usuarioAtualizar = repository.findById(id).orElseThrow(() -> new RuntimeException("Paciente nao cadastrado!"));
        usuarioAtualizar.setNome(usuario.getNome());
        usuarioAtualizar.setCpf(usuario.getCpf());
        usuarioAtualizar.setTelefone(usuario.getTelefone());
        usuarioAtualizar.setCep(usuario.getCep());
        usuarioAtualizar.setRua(usuario.getRua());
        usuarioAtualizar.setBairro(usuario.getBairro());
        usuarioAtualizar.setCidade(usuario.getCidade());
        usuarioAtualizar.setEstado(usuario.getEstado());
        usuarioAtualizar.setNumero(usuario.getNumero());
        return repository.save(usuarioAtualizar);
    }

    @Transactional
    public void remover(Long id) {
        repository.deleteById(id);
    }

    public List<Usuario> buscarUsuariosPorNome(String nome) {
        return repository.findByNomeIgnoreCase(nome);
    }
}
