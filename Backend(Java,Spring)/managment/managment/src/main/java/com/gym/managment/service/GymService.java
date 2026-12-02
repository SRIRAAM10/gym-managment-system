package com.gym.managment.service;

import com.gym.managment.model.Gym;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.gym.managment.repository.GymRepo;

import java.util.List;

@Service
public class GymService {
    @Autowired
    GymRepo repo;
    public List<Gym> findAll() {
        return repo.findAll();
    }

    public Gym find(int id) {
        return repo.findById(id).orElse(null);
    }

    public Gym postMembers(Gym gym) {
      return repo.save(gym);
    }

    public Gym putMembers(int id, Gym gym) {
        return repo.save(gym);
    }

    public void deleteMembers(int id) {
      repo.deleteById(id);
    }
}
