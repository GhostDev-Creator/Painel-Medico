package com.error404.sistemausuario.controller;

import com.error404.sistemausuario.config.JwtUtil;
import com.error404.sistemausuario.dto.AuthDto;
import com.error404.sistemausuario.dto.TokenDto;
import com.error404.sistemausuario.entity.Operador;
import com.error404.sistemausuario.repository.OperadorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AuthController {

    private final OperadorRepository operadorRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @PostMapping("/cadastrar")
    public ResponseEntity<?> cadastrarProfissional(@RequestBody AuthDto dto) {
        if(operadorRepository.findByUsername(dto.getUsername()).isPresent()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Usuário já cadastrado!");
        }

        Operador novoOperador = new Operador();
        novoOperador.setUsername(dto.getUsername());
        novoOperador.setPassword(passwordEncoder.encode(dto.getPassword()));

        operadorRepository.save(novoOperador);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthDto dto) {
        Optional<Operador> operadorOpt = operadorRepository.findByUsername(dto.getUsername());

        if (operadorOpt.isPresent() && passwordEncoder.matches(dto.getPassword(), operadorOpt.get().getPassword())) {
            String token = jwtUtil.gerarToken(operadorOpt.get().getUsername());
            return ResponseEntity.ok(new TokenDto(token));
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Usuário ou senha inválidos.");
    }
}