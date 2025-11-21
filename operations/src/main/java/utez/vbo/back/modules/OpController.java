package utez.vbo.back.modules;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/exu2-vbo/")
@CrossOrigin("*")
public class OpController {
    @Autowired
    private OpService opService;

    @PostMapping("")
    public ResponseEntity<?> suma(@RequestBody OpDTO op) {
        int result = opService.suma(op);
        return ResponseEntity.ok(result);
    }
}
