package com.example.volunteer;

import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/volunteers")
public class VolunteerController {
    private final VolunteerService service;

    public VolunteerController(VolunteerService service) {
        this.service = service;
    }

    @PostMapping("/upsert")
    public ResponseEntity<Volunteer> upsert(@RequestBody Volunteer v) {
        return ResponseEntity.ok(service.addOrUpdate(v));
    }

    @GetMapping("/list")
    public ResponseEntity<List<Volunteer>> list() {
        return ResponseEntity.ok(service.listAll());
    }

    @MessageMapping("/upsert")
    public void receiveFromWs(Volunteer v) {
        service.addOrUpdate(v);
    }
}
