package utez.vbo.back.modules;

import org.springframework.stereotype.Service;


@Service
public class OpService {


    public int suma(OpDTO op) {
        return op.getNum1() + op.getNum2();
    }
}
