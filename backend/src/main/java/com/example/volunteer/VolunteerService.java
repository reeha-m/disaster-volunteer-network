package com.example.volunteer;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VolunteerService {
    private final VolunteerRepository repo;
    private final SimpMessagingTemplate template;

    public VolunteerService(VolunteerRepository repo, SimpMessagingTemplate template) {
        this.repo = repo;
        this.template = template;
    }

    public Volunteer addOrUpdate(Volunteer v) {
        Volunteer saved = repo.save(v);
        template.convertAndSend("/topic/volunteers", saved); // broadcast updated volunteer
        return saved;
    }

    public List<Volunteer> listAll() {
        return repo.findAll();
    }
}
